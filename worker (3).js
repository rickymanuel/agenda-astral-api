/*!
 * worker.js — Agenda Astral: API de eventos astronómicos y publicaciones.
 * Cloudflare Worker. Requiere el paquete astronomy-engine (MIT) y un KV llamado INFORMES
 * y el secreto ADMIN_TOKEN. Ver wrangler.toml.
 *
 * Rutas:
 *   GET  /api/eventos?pagina=1&tamano=10       eventos que todavía no ocurren (UTC), en orden
 *   GET  /api/publicaciones?pagina=1&tamano=10 publicaciones manuales, la más reciente primero
 *   POST /api/publicar                         nueva publicación manual (Authorization: Bearer ADMIN_TOKEN)
 *
 * Cron: cada 6 horas. Genera los eventos de los próximos 30 días.
 */
import * as A from 'astronomy-engine';
import { TEXTOS, DOMINIOS, ACCION, PLANTILLAS, PLANTILLAS_FASE, BALSAMICA_DIM } from './textos-lunares.js';

// ===== Cálculo de eventos (Astronomy Engine) =====
// El worker no sabe en qué país está nadie: guarda los eventos en UTC.
// La página convierte esas horas a la zona horaria del dispositivo (ver informes-cliente.js).

const SIGNOS = ['Aries','Tauro','Géminis','Cáncer','Leo','Virgo','Libra','Escorpio','Sagitario','Capricornio','Acuario','Piscis'];
const KM_POR_UA = 149597870.7;
const MS_H = 3600e3, MS_DIA = 24 * MS_H;
const norm = g => ((g % 360) + 360) % 360;

const lonDe = (A, cuerpo, fecha) => norm(A.Ecliptic(A.GeoVector(cuerpo, A.MakeTime(fecha), true)).elon);
const signoDe = lon => SIGNOS[Math.floor(norm(lon) / 30)];

const EXPLICACION = {
  fase: 'Las fases marcan momentos de cierre o de impulso según el signo en que caen.',
  nodo: 'Los nodos marcan los puntos donde la Luna cruza la eclíptica; son claves en la astrología dracónica.',
  apside: 'El apogeo y el perigeo indican cuándo la Luna está más lejos o más cerca de la Tierra.',
  ingreso: 'Un cambio de signo cambia el tono del cielo y de los temas que se activan.',
  'luna-signo': 'Durante este período la Luna pone el acento en los temas de ese signo; es un buen momento para observar cómo se sienten.',
};
const CATEGORIA = { fase: 'FASE LUNAR', nodo: 'NODOS LUNARES', apside: 'APOGEO / PERIGEO', ingreso: 'CAMBIO DE SIGNO', 'luna-signo': 'LUNA DEL DÍA', 'signo-periodo': 'TRÁNSITO POR SIGNO' };

// ---- Condiciones de cada fase: signo, modalidad, tramo del signo, Sol y ciclo lunar
const MODALIDAD = {
  'Aries': 'cardinal', 'Cáncer': 'cardinal', 'Libra': 'cardinal', 'Capricornio': 'cardinal',
  'Tauro': 'fija', 'Leo': 'fija', 'Escorpio': 'fija', 'Acuario': 'fija',
  'Géminis': 'mutable', 'Virgo': 'mutable', 'Sagitario': 'mutable', 'Piscis': 'mutable',
};
function tramoDeSigno(grado) {
  if (grado < 10) return 'inicio';
  if (grado < 20) return 'medio';
  return 'final';
}
function signoEn(lon) { return SIGNOS[Math.floor(norm(lon) / 30)]; }
function condicionesFase(A, fecha, esNueva = false) {
  const luna = lonDe(A, A.Body.Moon, fecha);
  const sol = lonDe(A, A.Body.Sun, fecha);
  const signoFase = signoEn(luna), gradoFase = norm(luna) % 30;
  // Inicio del ciclo: la luna nueva anterior (dentro de los 35 días previos)
  const nuevaAnterior = A.SearchMoonPhase(0, new Date(fecha.getTime() - 35 * MS_DIA), 40);
  let signoInicio = signoFase;
  if (!esNueva && nuevaAnterior && nuevaAnterior.date <= fecha) signoInicio = signoEn(lonDe(A, A.Body.Moon, nuevaAnterior.date));
  const modalidadFase = MODALIDAD[signoFase], modalidadInicio = MODALIDAD[signoInicio];
  const cardinalFase = modalidadFase === 'cardinal';
  const cruceModalidad = modalidadInicio !== modalidadFase;
  return {
    signoFase, modalidadFase, gradoFase: Math.floor(gradoFase), tramoFase: tramoDeSigno(gradoFase),
    solSigno: signoEn(sol), solGrado: Math.floor(norm(sol) % 30),
    signoInicio, modalidadInicio,
    cruceModalidad, cardinalFase,
    especial: cardinalFase || cruceModalidad,
  };
}

// ---- Fases lunares
function eventosFases(A, desde, hasta) {
  const nombres = { 0: 'Luna nueva', 45: 'Luna creciente', 90: 'Cuarto creciente', 135: 'Gibosa creciente', 180: 'Luna llena', 225: 'Gibosa menguante', 270: 'Cuarto menguante', 315: 'Luna balsámica' };
  const out = [];
  for (const ang of Object.keys(nombres).map(Number)) {
    let t = A.SearchMoonPhase(ang, desde, 40);
    while (t && t.date <= hasta) {
      out.push({ tipo: 'fase', fecha: t.date, titulo: nombres[ang], signo: signoDe(lonDe(A, A.Body.Moon, t.date)), condiciones: condicionesFase(A, t.date, ang === 0) });
      t = A.SearchMoonPhase(ang, new Date(t.date.getTime() + MS_DIA), 40);
    }
  }
  return out;
}

// ---- Nodos lunares
function eventosNodos(A, desde, hasta) {
  const out = [];
  let n = A.SearchMoonNode(desde);
  while (n && n.time.date <= hasta) {
    const norte = n.kind === A.NodeEventKind.Ascending;
    out.push({ tipo: 'nodo', fecha: n.time.date, titulo: norte ? 'Nodo norte lunar' : 'Nodo sur lunar',
               signo: signoDe(lonDe(A, A.Body.Moon, n.time.date)) });
    n = A.NextMoonNode(n);
  }
  return out;
}

// ---- Apogeo y perigeo
function eventosApsides(A, desde, hasta) {
  const out = [];
  let a = A.SearchLunarApsis(desde);
  while (a && a.time.date <= hasta) {
    const perigeo = a.kind === A.ApsisKind.Pericenter;
    out.push({ tipo: 'apside', fecha: a.time.date, titulo: perigeo ? 'Perigeo lunar' : 'Apogeo lunar',
               signo: signoDe(lonDe(A, A.Body.Moon, a.time.date)), km: Math.round(a.dist_au * KM_POR_UA) });
    a = A.NextLunarApsis(a);
  }
  return out;
}


// ---- Períodos de la Luna en cada signo: desde el ingreso hasta el siguiente ingreso
function cruces(A, cuerpo, desde, hasta, paso = 6 * MS_H) {
  // Devuelve los instantes en que el cuerpo entra en un nuevo signo, entre desde y hasta
  const out = [];
  let t0 = desde.getTime();
  let s0 = Math.floor(lonDe(A, cuerpo, new Date(t0)) / 30);
  while (t0 < hasta.getTime()) {
    const t1 = Math.min(t0 + paso, hasta.getTime());
    const s1 = Math.floor(lonDe(A, cuerpo, new Date(t1)) / 30);
    if (s1 !== s0) {
      let lo = t0, hi = t1;
      while (hi - lo > 60e3) {
        const mid = (lo + hi) / 2;
        if (Math.floor(lonDe(A, cuerpo, new Date(mid)) / 30) === s0) lo = mid; else hi = mid;
      }
      out.push({ fecha: new Date(hi), signo: SIGNOS[s1 % 12] });
    }
    t0 = t1; s0 = s1;
  }
  return out;
}

function periodosLunares(A, ahora, hasta) {
  // Busca desde 3 días antes para conocer el signo en el que ya está la Luna
  const desde = new Date(ahora.getTime() - 3 * MS_DIA);
  const signoInicial = SIGNOS[Math.floor(lonDe(A, A.Body.Moon, desde) / 30)];
  const ingresos = [{ fecha: desde, signo: signoInicial }, ...cruces(A, A.Body.Moon, desde, new Date(hasta.getTime() + 3 * MS_DIA))];
  const periodos = [];
  for (let i = 0; i < ingresos.length; i++) {
    const inicio = ingresos[i].fecha;
    const fin = i + 1 < ingresos.length ? ingresos[i + 1].fecha : new Date(hasta.getTime() + 3 * MS_DIA);
    if (fin > ahora && inicio < hasta) {
      periodos.push({ tipo: 'luna-signo', fecha: inicio < ahora ? ahora : inicio, inicio, fin,
                      titulo: `La Luna en ${ingresos[i].signo}`, signo: ingresos[i].signo });
    }
  }
  return periodos;
}


// ---- Tránsitos de astros por signo, con su regente (regencia tradicional)
const REGENTE = {
  'Aries': 'Marte', 'Tauro': 'Venus', 'Géminis': 'Mercurio', 'Cáncer': 'Luna', 'Leo': 'Sol', 'Virgo': 'Mercurio',
  'Libra': 'Venus', 'Escorpio': 'Marte', 'Sagitario': 'Júpiter', 'Capricornio': 'Saturno', 'Acuario': 'Saturno', 'Piscis': 'Júpiter',
};
const CUERPO_KEY = { 'Sol': 'Sun', 'Mercurio': 'Mercury', 'Venus': 'Venus', 'Marte': 'Mars', 'Júpiter': 'Jupiter',
  'Saturno': 'Saturn', 'Urano': 'Uranus', 'Neptuno': 'Neptune', 'Plutón': 'Pluto', 'Luna': 'Moon' };
const LENTOS = ['Saturno', 'Urano', 'Neptuno', 'Plutón'];
const MAX_SEG = 13;

// Intervalos en los que un astro está en cada signo, entre desde y hasta
function intervalosSigno(A, nombre, desde, hasta) {
  const cuerpo = A.Body[CUERPO_KEY[nombre]];
  const paso = LENTOS.includes(nombre) ? 24 * MS_H : 6 * MS_H;
  let signoAct = signoEn(lonDe(A, cuerpo, desde));
  let tAct = desde;
  const out = [];
  for (const c of cruces(A, cuerpo, desde, hasta, paso)) {
    out.push({ signo: signoAct, inicio: tAct, fin: c.fecha });
    signoAct = c.signo; tAct = c.fecha;
  }
  out.push({ signo: signoAct, inicio: tAct, fin: hasta });
  return out;
}

// Astros con informe de tránsito por signo (los más lentos no se incluyen)
const TRANSITO_ASTROS = ['Sol', 'Mercurio', 'Venus', 'Marte'];
const RETRO_ASTROS = ['Mercurio', 'Venus', 'Marte'];

// Períodos retrógrados: la longitud geocéntrica disminuye (muestreo diario)
function retrogrados(A, nombre, desde, hasta) {
  const cuerpo = A.Body[CUERPO_KEY[nombre]];
  const out = [];
  let t = desde.getTime(), enRetro = null;
  while (t < hasta.getTime()) {
    const l0 = lonDe(A, cuerpo, new Date(t)), l1 = lonDe(A, cuerpo, new Date(t + MS_DIA));
    const retro = (((l1 - l0) % 360) + 540) % 360 - 180 < 0;
    if (retro && enRetro === null) enRetro = t;
    if (!retro && enRetro !== null) { out.push({ inicio: new Date(enRetro), fin: new Date(t) }); enRetro = null; }
    t += MS_DIA;
  }
  if (enRetro !== null) out.push({ inicio: new Date(enRetro), fin: hasta });
  return out;
}

function eventosSigno(A, ahora, hasta) {
  const out = [];
  for (const nombre of TRANSITO_ASTROS) {
    const margen = 400 * MS_DIA;
    const ints = intervalosSigno(A, nombre, new Date(ahora.getTime() - margen), new Date(hasta.getTime() + margen));
    const retro = RETRO_ASTROS.includes(nombre) ? retrogrados(A, nombre, new Date(ahora.getTime() - margen), new Date(hasta.getTime() + margen)) : [];
    for (const i of ints) {
      if (!(i.fin > ahora && i.inicio < hasta)) continue;
      if (i.inicio < ahora && i.fin <= ahora) continue;
      const duracion = i.fin - i.inicio;
      let regente = null;
      const nombreRegente = REGENTE[i.signo];
      if (nombreRegente && nombreRegente !== nombre && duracion <= 400 * MS_DIA) {
        const segs = intervalosSigno(A, nombreRegente, new Date(i.inicio.getTime() - MS_DIA), new Date(i.fin.getTime() + MS_DIA))
          .filter(r => r.fin > i.inicio && r.inicio < i.fin)
          .map(r => ({ signo: r.signo, inicio: new Date(Math.max(r.inicio, i.inicio)).toISOString(), fin: new Date(Math.min(r.fin, i.fin)).toISOString() }))
          .slice(0, MAX_SEG);
        regente = { nombre: nombreRegente, segmentos: segs };
      }
      const retros = retro
        .filter(r => r.fin > i.inicio && r.inicio < i.fin)
        .map(r => ({ inicio: new Date(Math.max(r.inicio, i.inicio)).toISOString(), fin: new Date(Math.min(r.fin, i.fin)).toISOString() }));
      out.push({
        tipo: 'signo-periodo', fecha: i.inicio < ahora ? ahora : i.inicio,
        titulo: nombre, cuerpo: nombre, signo: i.signo,
        inicio: i.inicio, fin: i.fin, regente, retrogrados: retros,
      });
    }
  }
  return out;
}

// ---- Ingresos del Sol y los planetas en un nuevo signo (antiguo, sin uso)
const CUERPOS = [['Sol', 'Sun'], ['Mercurio', 'Mercury'], ['Venus', 'Venus'], ['Marte', 'Mars'],
                 ['Júpiter', 'Jupiter'], ['Saturno', 'Saturn'], ['Urano', 'Uranus'], ['Neptuno', 'Neptune'], ['Plutón', 'Pluto']];

function eventosIngresos(A, desde, hasta) {
  const out = [];
  const paso = 6 * MS_H;
  for (const [nombre, clave] of CUERPOS) {
    const cuerpo = A.Body[clave];
    let t0 = desde.getTime();
    let s0 = Math.floor(lonDe(A, cuerpo, new Date(t0)) / 30);
    while (t0 < hasta.getTime()) {
      const t1 = Math.min(t0 + paso, hasta.getTime());
      const s1 = Math.floor(lonDe(A, cuerpo, new Date(t1)) / 30);
      if (s1 !== s0) {
        let lo = t0, hi = t1;
        while (hi - lo > 60e3) {
          const mid = (lo + hi) / 2;
          if (Math.floor(lonDe(A, cuerpo, new Date(mid)) / 30) === s0) lo = mid; else hi = mid;
        }
        out.push({ tipo: 'ingreso', fecha: new Date(hi), titulo: `${nombre} ingresa en ${SIGNOS[s1 % 12]}`,
                   cuerpo: nombre, signo: SIGNOS[s1 % 12] });
      }
      t0 = t1; s0 = s1;
    }
  }
  return out;
}

// Informe en UTC: sin texto de día ni de hora local; eso lo pone la página
function aInforme(evento, publicado) {
  const esLunar = evento.tipo === 'luna-signo';
  const esTransito = evento.tipo === 'signo-periodo';
  const esPeriodo = esLunar || esTransito;
  const esIngreso = evento.tipo === 'ingreso';
  const signo = !esIngreso && !esPeriodo && evento.signo ? ` en ${evento.signo}` : '';
  const titulo = esTransito ? `${evento.cuerpo} en ${evento.signo}` : `${evento.titulo}${signo}`;
  return {
    id: esPeriodo
      ? `${evento.tipo}-${evento.cuerpo || evento.signo}-${evento.signo}-${evento.inicio.toISOString().slice(0, 16)}`
      : `${evento.tipo}-${(evento.cuerpo || evento.titulo).replace(/\s+/g, '-')}-${evento.fecha.toISOString().slice(0, 16)}`,
    tipo: evento.tipo,
    fase: evento.tipo === 'fase' ? evento.titulo : null,
    condiciones: evento.condiciones || null,
    categoria: esTransito ? 'TRÁNSITO POR SIGNO' : CATEGORIA[evento.tipo],
    titulo,
    signo: evento.signo || null,
    cuerpo: esTransito ? evento.cuerpo : null,
    regente: esTransito ? evento.regente : null,
    retrogrados: esTransito ? (evento.retrogrados || []) : [],
    km: evento.km || null,
    explicacion: EXPLICACION[evento.tipo] || null,
    evento: evento.fecha.toISOString(),
    inicio: esPeriodo ? evento.inicio.toISOString() : null,
    fin: esPeriodo ? evento.fin.toISOString() : null,
    publicado: publicado.toISOString(),
    fuente: 'automatico',
  };
}

// Todos los eventos de los próximos `dias` días, en UTC, ordenados por hora.
// Con 30 días de ventana y el cron cada 6 horas, la lista siempre tiene eventos por delante.
export function generarEventos(A, ahora = new Date(), dias = 30) {
  const hasta = new Date(ahora.getTime() + dias * MS_DIA);
  return [
    ...eventosFases(A, ahora, hasta),
    ...eventosNodos(A, ahora, hasta),
    ...eventosApsides(A, ahora, hasta),
    ...eventosSigno(A, ahora, hasta),
    ...periodosLunares(A, ahora, hasta),
  ]
    .filter(e => e.fecha >= ahora && e.fecha < hasta)
    .sort((a, b) => a.fecha - b.fecha)
    .map(e => aInforme(e, ahora));
}

// Une los eventos guardados con los nuevos: sin repetidos, ordenados por fecha.
export function fusionarEventos(actuales, nuevos) {
  const mapa = new Map();
  for (const e of [...nuevos, ...actuales]) mapa.set(e.id, e);
  return [...mapa.values()].sort((a, b) => a.evento.localeCompare(b.evento));
}

// Página de eventos que todavía no ocurren, en orden de fecha (para desplazarse hacia abajo).
export function paginarEventos(lista, ahora = new Date(), pagina = 1, tamano = 10) {
  const futuros = lista.filter(e => new Date(e.evento) >= ahora);
  const inicio = (pagina - 1) * tamano;
  const items = futuros.slice(inicio, inicio + tamano);
  return { total: futuros.length, pagina, tamano, items, hayMas: inicio + tamano < futuros.length };
}

// Publicaciones manuales: la más reciente primero.
export function paginarPublicaciones(lista, pagina = 1, tamano = 10) {
  const ordenadas = [...lista].sort((a, b) => b.publicado.localeCompare(a.publicado));
  const inicio = (pagina - 1) * tamano;
  return { total: ordenadas.length, pagina, tamano, items: ordenadas.slice(inicio, inicio + tamano),
           hayMas: inicio + tamano < ordenadas.length };
}


// ===== Textos alternados por fase y signo =====
function claveTexto(e) {
  return (e.tipo === 'fase' && e.fase && e.signo) ? `${e.fase}|${e.signo}` : null;
}
function elegirTexto(e, estado) {
  const clave = claveTexto(e);
  if (!clave) return null;
  // 1) Textos fijos (Luna nueva y Luna creciente): se alternan
  const fijos = TEXTOS[e.fase] && TEXTOS[e.fase][e.signo];
  if (fijos && fijos.length) {
    const sig = ((estado[clave] ?? -1) + 1) % fijos.length;
    estado[clave] = sig;
    return fijos[sig];
  }
  // 2) Combinación: acción de la fase + ámbito del signo + enlace con el ciclo
  const ambitos = DOMINIOS[e.signo] || [];
  const accion = ACCION[e.fase];
  if (!ambitos.length || !accion) return null;
  const sig = ((estado[clave] ?? -1) + 1) % ambitos.length;
  estado[clave] = sig;
  const origen = (e.condiciones && e.condiciones.signoInicio) || e.signo;
  const kp = `plantilla|${e.fase}`;
  const lista = PLANTILLAS_FASE[e.fase] || PLANTILLAS;
  const ip = ((estado[kp] ?? -1) + 1) % lista.length;
  estado[kp] = ip;
  const amb = ambitos[sig];
  const dim = BALSAMICA_DIM[e.signo] || {};
  return lista[ip]
    .replace(/\{disfrute\}/g, dim.disfrute || '')
    .replace(/\{cierre\}/g, dim.cierre || '')
    .replace(/\{intuicion\}/g, dim.intuicion || '')
    .replace(/\{A\}/g, accion.charAt(0).toUpperCase() + accion.slice(1))
    .replace(/\{a\}/g, accion.toLowerCase())
    .replace(/\{ambito\}/g, amb)
    .replace(/\{origen\}/g, origen);
}

// ===== Rutas y cron =====
const CLAVE_EVENTOS = 'eventos:lista';
const CLAVE_PUBLICACIONES = 'publicaciones:lista';
const MAX_EVENTOS = 500;
const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
};

const leer = (env, clave) => env.INFORMES.get(clave, 'json').then(v => v || []);

function numero(params, nombre, por_defecto, maximo) {
  const n = parseInt(params.get(nombre) || '', 10);
  return Number.isFinite(n) && n > 0 ? Math.min(n, maximo) : por_defecto;
}

export default {
  async fetch(request, env) {
    if (request.method === 'OPTIONS') return new Response(null, { headers: CORS });
    const url = new URL(request.url);
    const json = (datos, extra = {}) => Response.json(datos, { headers: { ...CORS, ...extra } });

    // Eventos que todavía no ocurren, ordenados por fecha. ?pagina=1&tamano=10
    if (url.pathname === '/api/eventos' && request.method === 'GET') {
      const lista = await leer(env, CLAVE_EVENTOS);
      const pagina = numero(url.searchParams, 'pagina', 1, 1000);
      const tamano = numero(url.searchParams, 'tamano', 10, 50);
      return json(paginarEventos(lista, new Date(), pagina, tamano), { 'Cache-Control': 'public, max-age=300' });
    }

    // Publicaciones manuales, la más reciente primero
    if (url.pathname === '/api/publicaciones' && request.method === 'GET') {
      const lista = await leer(env, CLAVE_PUBLICACIONES);
      const pagina = numero(url.searchParams, 'pagina', 1, 1000);
      const tamano = numero(url.searchParams, 'tamano', 10, 50);
      return json(paginarPublicaciones(lista, pagina, tamano), { 'Cache-Control': 'public, max-age=300' });
    }

    // Una publicación concreta, para su enlace de compartir
    if (url.pathname === '/api/publicacion' && request.method === 'GET') {
      const id = url.searchParams.get('id');
      const lista = await leer(env, CLAVE_PUBLICACIONES);
      const pub = lista.find(x => x.id === id);
      return pub ? json(pub) : new Response('No encontrado', { status: 404, headers: CORS });
    }

    // Publicación manual. Requiere el token de administrador.
    if (url.pathname === '/api/publicar' && request.method === 'POST') {
      if ((request.headers.get('Authorization') || '') !== `Bearer ${env.ADMIN_TOKEN}`) {
        return new Response('No autorizado', { status: 401, headers: CORS });
      }
      const cuerpo = await request.json();
      if (!cuerpo.titulo || !cuerpo.texto) {
        return new Response('Faltan título o texto', { status: 400, headers: CORS });
      }
      const ahora = new Date().toISOString();
      const publicacion = {
        id: `manual-${Date.now()}`,
        categoria: cuerpo.categoria || 'PUBLICACIÓN',
        signo: SIGNOS.includes(cuerpo.signo) ? cuerpo.signo : null,
        titulo: cuerpo.titulo,
        texto: cuerpo.texto,
        imagen: cuerpo.imagen || null,
        publicado: ahora,
        fuente: 'manual',
      };
      const actuales = await leer(env, CLAVE_PUBLICACIONES);
      await env.INFORMES.put(CLAVE_PUBLICACIONES, JSON.stringify([publicacion, ...actuales].slice(0, 500)));
      return Response.json(publicacion, { status: 201, headers: CORS });
    }

    return new Response('No encontrado', { status: 404, headers: CORS });
  },

  // Cron cada 6 horas: genera los eventos de los próximos 30 días y los une con los guardados
  async scheduled(event, env, ctx) {
    const ahora = new Date(event.scheduledTime);
    const nuevos = generarEventos(A, ahora, 30);
    const actuales = await leer(env, CLAVE_EVENTOS);
    const conocidos = new Set(actuales.map(e => e.id));
    const estado = (await env.INFORMES.get('textos:estado', 'json')) || {};
    for (const e of nuevos) {
      if (conocidos.has(e.id)) continue;
      const texto = elegirTexto(e, estado);
      if (texto) e.texto = texto;
    }
    const lista = fusionarEventos(actuales, nuevos).slice(-MAX_EVENTOS);
    ctx.waitUntil(Promise.all([
      env.INFORMES.put(CLAVE_EVENTOS, JSON.stringify(lista)),
      env.INFORMES.put('textos:estado', JSON.stringify(estado)),
    ]));
  },
};
