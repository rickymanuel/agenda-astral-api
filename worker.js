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
const CATEGORIA = { fase: 'FASE LUNAR', nodo: 'NODOS LUNARES', apside: 'APOGEO / PERIGEO', ingreso: 'CAMBIO DE SIGNO', 'luna-signo': 'LUNA DEL DÍA' };

// ---- Fases lunares
function eventosFases(A, desde, hasta) {
  const nombres = { 0: 'Luna nueva', 90: 'Cuarto creciente', 180: 'Luna llena', 270: 'Cuarto menguante' };
  const out = [];
  for (const ang of Object.keys(nombres).map(Number)) {
    let t = A.SearchMoonPhase(ang, desde, 40);
    while (t && t.date <= hasta) {
      out.push({ tipo: 'fase', fecha: t.date, titulo: nombres[ang], signo: signoDe(lonDe(A, A.Body.Moon, t.date)) });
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
function cruces(A, cuerpo, desde, hasta) {
  // Devuelve los instantes en que el cuerpo entra en un nuevo signo, entre desde y hasta
  const out = [];
  const paso = 6 * MS_H;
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

// ---- Ingresos del Sol y los planetas en un nuevo signo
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
  const esPeriodo = evento.tipo === 'luna-signo';
  const esIngreso = evento.tipo === 'ingreso';
  const signo = !esIngreso && !esPeriodo && evento.signo ? ` en ${evento.signo}` : '';
  return {
    id: esPeriodo
      ? `luna-signo-${evento.signo}-${evento.inicio.toISOString().slice(0, 16)}`
      : `${evento.tipo}-${(evento.cuerpo || evento.titulo).replace(/\s+/g, '-')}-${evento.fecha.toISOString().slice(0, 16)}`,
    tipo: evento.tipo,
    categoria: CATEGORIA[evento.tipo],
    titulo: `${evento.titulo}${signo}`,
    signo: evento.signo || null,
    km: evento.km || null,
    explicacion: EXPLICACION[evento.tipo],
    evento: evento.fecha.toISOString(),                       // UTC: cuándo aparece en la lista
    inicio: esPeriodo ? evento.inicio.toISOString() : null,   // UTC: entrada en el signo
    fin: esPeriodo ? evento.fin.toISOString() : null,         // UTC: salida del signo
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
    ...eventosIngresos(A, ahora, hasta),
    ...periodosLunares(A, ahora, hasta),
  ]
    .filter(e => e.fecha >= ahora && e.fecha < hasta)
    .sort((a, b) => a.fecha - b.fecha)
    .map(e => aInforme(e, ahora));
}

// Une los eventos guardados con los nuevos: sin repetidos, ordenados por fecha.
export function fusionarEventos(actuales, nuevos) {
  const mapa = new Map();
  for (const e of [...actuales, ...nuevos]) mapa.set(e.id, e);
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
    const lista = fusionarEventos(actuales, nuevos).slice(-MAX_EVENTOS);
    ctx.waitUntil(env.INFORMES.put(CLAVE_EVENTOS, JSON.stringify(lista)));
  },
};
