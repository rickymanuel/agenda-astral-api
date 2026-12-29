// Textos de las ocho fases lunares por signo.
// Cada lista tiene las variantes que el worker alterna. Fases sin textos usan la combinación de ámbitos.
// Para revisar lo que sale: node verificar-textos.mjs
export const FASES = ["Luna nueva", "Luna creciente", "Cuarto creciente", "Gibosa creciente", "Luna llena", "Gibosa menguante", "Cuarto menguante", "Luna balsámica"];
export const SIGNOS = ["Aries", "Tauro", "Géminis", "Cáncer", "Leo", "Virgo", "Libra", "Escorpio", "Sagitario", "Capricornio", "Acuario", "Piscis"];
export const TEXTOS = {
  "Luna nueva": {
    "Aries": [
      "Reflexionar sobre nuevas iniciativas y proyectos personales.",
      "Planificar actividades competitivas y desafíos.",
      "Pensar en cambios que permitan ganar independencia.",
      "Evaluar nuevas responsabilidades y posiciones de autoridad.",
      "Preparar decisiones que requieran valentía y determinación."
    ],
    "Tauro": [
      "Analizar la situación económica y planificar inversiones.",
      "Considerar adquisiciones, propiedades y bienes materiales.",
      "Reflexionar sobre la estabilidad financiera y laboral.",
      "Planificar mejoras en el hogar y condiciones de vida.",
      "Revisar hábitos relacionados con la alimentación y el bienestar."
    ],
    "Géminis": [
      "Elegir nuevos estudios y áreas de conocimiento.",
      "Planificar escritos, publicaciones y actividades intelectuales.",
      "Reflexionar sobre comunicaciones y relaciones con el entorno cercano.",
      "Organizar viajes cortos, desplazamientos y visitas.",
      "Considerar nuevas actividades que permitan diversificar las ocupaciones."
    ],
    "Cáncer": [
      "Reflexionar sobre asuntos familiares y necesidades del hogar.",
      "Planificar cambios en la vivienda y cuestiones domésticas.",
      "Analizar relaciones con familiares, especialmente con la madre.",
      "Considerar nuevas formas de protección y cuidado familiar.",
      "Prestar atención a las necesidades emocionales y al ambiente que te rodea."
    ],
    "Leo": [
      "Pensar en proyectos que permitan obtener reconocimiento.",
      "Planificar actividades creativas, artísticas y recreativas.",
      "Reflexionar sobre aspiraciones de liderazgo y autoridad.",
      "Analizar cuestiones sentimentales y románticas.",
      "Considerar nuevas formas de expresión personal y exposición pública."
    ],
    "Virgo": [
      "Organizar el trabajo y establecer nuevos métodos.",
      "Planificar estudios y actividades que requieran aprendizaje.",
      "Revisar hábitos, rutinas y cuestiones de organización cotidiana.",
      "Analizar la administración del dinero y los gastos.",
      "Considerar nuevas formas de prestar servicios y mejorar la eficiencia."
    ],
    "Libra": [
      "Reflexionar sobre las relaciones y los vínculos personales.",
      "Analizar acuerdos, asociaciones y compromisos.",
      "Considerar nuevas alianzas y posibilidades de cooperación.",
      "Planificar encuentros sociales y acercamientos.",
      "Pensar en cuestiones relacionadas con el arte, la belleza y la armonía."
    ],
    "Escorpio": [
      "Investigar asuntos económicos y recursos compartidos.",
      "Analizar deudas, préstamos, herencias y obligaciones financieras.",
      "Reflexionar sobre transformaciones y cambios importantes.",
      "Indagar en situaciones ocultas o asuntos que requieren discreción.",
      "Planificar investigaciones y negociaciones económicas."
    ],
    "Sagitario": [
      "Planificar viajes largos y experiencias en otros lugares.",
      "Considerar nuevos estudios superiores y formación especializada.",
      "Reflexionar sobre creencias, ideales y convicciones.",
      "Organizar actividades deportivas y proyectos que requieran movimiento.",
      "Explorar posibilidades relacionadas con el extranjero y otras culturas."
    ],
    "Capricornio": [
      "Establecer objetivos profesionales y laborales.",
      "Planificar ascensos, responsabilidades y posiciones de autoridad.",
      "Analizar la reputación y el reconocimiento público.",
      "Organizar las finanzas y establecer objetivos económicos.",
      "Reflexionar sobre ambiciones, compromisos y proyectos a largo plazo."
    ],
    "Acuario": [
      "Considerar la incorporación a grupos, asociaciones y sociedades.",
      "Planificar proyectos colectivos y actividades comunitarias.",
      "Establecer nuevos contactos y amistades.",
      "Explorar ideas originales e iniciativas innovadoras.",
      "Reflexionar sobre la libertad personal y la participación social."
    ],
    "Piscis": [
      "Reflexionar sobre cuestiones espirituales y religiosas.",
      "Planificar actividades artísticas, musicales y literarias.",
      "Dedicar tiempo a la introspección y la contemplación.",
      "Investigar cuestiones ocultas o asuntos que requieren discreción.",
      "Considerar actividades de ayuda, asistencia y acompañamiento."
    ]
  },
  "Luna creciente": {
    "Aries": [
      "Comienzan a surgir iniciativas y oportunidades para emprender proyectos.",
      "Primeros movimientos para conseguir independencia y autonomía.",
      "Aparecen desafíos que requieren decisiones y determinación.",
      "Comienzan gestiones para asumir responsabilidades o posiciones de autoridad.",
      "Surgen oportunidades para demostrar iniciativa y capacidad de acción."
    ],
    "Tauro": [
      "Comienzan a presentarse oportunidades económicas y laborales.",
      "Primeros movimientos para adquirir bienes, propiedades o recursos.",
      "Avances iniciales en proyectos destinados a conseguir estabilidad.",
      "Surgen posibilidades de mejorar las condiciones materiales y el confort.",
      "Comienzan contactos relacionados con negocios y adquisiciones."
    ],
    "Géminis": [
      "Comienzan nuevos estudios, cursos y actividades intelectuales.",
      "Aparecen oportunidades para escribir, comunicar y difundir ideas.",
      "Primeros contactos para establecer intercambios y negociaciones.",
      "Surgen posibilidades de realizar viajes cortos y desplazamientos.",
      "Comienzan a desarrollarse nuevas actividades y ocupaciones."
    ],
    "Cáncer": [
      "Comienzan movimientos relacionados con cambios en el hogar.",
      "Surgen oportunidades para acercamientos y encuentros familiares.",
      "Primeros pasos para mejorar las condiciones domésticas.",
      "Comienzan gestiones relacionadas con viviendas y propiedades familiares.",
      "Se manifiestan nuevas necesidades de protección y cuidado del entorno familiar."
    ],
    "Leo": [
      "Comienzan a surgir oportunidades para obtener reconocimiento.",
      "Primeros pasos para desarrollar proyectos creativos y artísticos.",
      "Aparecen ocasiones para asumir responsabilidades y destacarse.",
      "Surgen acercamientos sentimentales y nuevas oportunidades románticas.",
      "Comienzan actividades que permiten ganar popularidad y exposición pública."
    ],
    "Virgo": [
      "Comienzan a ponerse en práctica nuevos métodos de trabajo.",
      "Aparecen oportunidades laborales y actividades de servicio.",
      "Primeros avances en estudios y aprendizajes especializados.",
      "Comienzan a organizarse tareas, rutinas y cuestiones administrativas.",
      "Surgen posibilidades para mejorar la productividad y la organización económica."
    ],
    "Libra": [
      "Comienzan nuevos acercamientos y relaciones sociales.",
      "Surgen oportunidades para establecer acuerdos y asociaciones.",
      "Primeros contactos para iniciar negociaciones y compromisos.",
      "Comienzan a desarrollarse encuentros, reuniones y actividades compartidas.",
      "Aparecen oportunidades relacionadas con actividades artísticas, estéticas y sociales."
    ],
    "Escorpio": [
      "Comienzan investigaciones y averiguaciones sobre asuntos económicos.",
      "Aparecen oportunidades para negociar deudas, préstamos y recursos compartidos.",
      "Primeros movimientos para realizar transformaciones y reformas.",
      "Comienzan a descubrirse informaciones y situaciones que permanecían ocultas.",
      "Surgen posibilidades de iniciar negociaciones financieras y gestiones reservadas."
    ],
    "Sagitario": [
      "Comienzan a organizarse viajes largos y actividades en el extranjero.",
      "Aparecen oportunidades para iniciar estudios superiores y especializaciones.",
      "Primeros movimientos relacionados con actividades deportivas y recreativas.",
      "Surgen contactos con otras culturas y ambientes diferentes.",
      "Comienzan proyectos relacionados con ideales, creencias y actividades espirituales."
    ],
    "Capricornio": [
      "Comienzan a surgir oportunidades profesionales y laborales.",
      "Primeros pasos para conseguir reconocimiento y mejorar la posición social.",
      "Aparecen responsabilidades y posibilidades de asumir nuevas funciones.",
      "Comienzan gestiones para desarrollar proyectos económicos a largo plazo.",
      "Surgen contactos relacionados con autoridades, instituciones y estructuras profesionales."
    ],
    "Acuario": [
      "Comienzan nuevos contactos con grupos, asociaciones y sociedades.",
      "Aparecen oportunidades para incorporarse a proyectos colectivos.",
      "Primeros acercamientos para establecer amistades y relaciones comunitarias.",
      "Surgen iniciativas originales e ideas innovadoras.",
      "Comienzan actividades relacionadas con causas sociales y proyectos humanitarios."
    ],
    "Piscis": [
      "Comienzan actividades artísticas, musicales y literarias.",
      "Aparecen oportunidades para desarrollar intereses espirituales y religiosos.",
      "Primeros acercamientos a actividades de ayuda y asistencia.",
      "Surgen inquietudes relacionadas con investigaciones ocultas y cuestiones espirituales.",
      "Comienzan actividades que requieren contemplación, imaginación y sensibilidad."
    ]
  },
  "Cuarto creciente": {
    "Aries": [
      "Momento de defender las iniciativas propias y luchar por la independencia.",
      "Hay que enfrentar obstáculos y superar resistencias para sacar adelante nuevos proyectos.",
      "Las circunstancias exigen decisiones rápidas, coraje y capacidad para asumir riesgos.",
      "Es necesario actuar con determinación para conseguir mayor autonomía."
    ],
    "Tauro": [
      "Momento de trabajar para conseguir estabilidad económica y mejorar las condiciones materiales.",
      "Hay que enfrentar las dificultades que surgen al adquirir bienes, propiedades o recursos.",
      "Los proyectos económicos exigen constancia y decisiones que aseguren su continuidad.",
      "Los negocios y adquisiciones requieren resolver cuestiones prácticas, financieras y administrativas."
    ],
    "Géminis": [
      "Momento de poner en práctica lo aprendido y avanzar con más decisión en los estudios.",
      "Hay que defender las ideas, desarrollar argumentos y superar dificultades para comunicarlas.",
      "Las negociaciones exigen tomar decisiones, llegar a acuerdos y resolver diferencias.",
      "Los viajes cortos y los desplazamientos pueden requerir organización y soluciones ante imprevistos."
    ],
    "Cáncer": [
      "Momento de afrontar las necesidades familiares y trabajar por mejores condiciones en el hogar.",
      "Los cambios domésticos requieren decisiones y resolver dificultades relacionadas con la vivienda.",
      "Las relaciones familiares pueden exigir conversaciones y acuerdos para superar diferencias.",
      "Las necesidades de protección del entorno familiar exigen mayor dedicación y participación."
    ],
    "Leo": [
      "Momento de esforzarse para conseguir reconocimiento y demostrar las propias capacidades.",
      "Los proyectos creativos y artísticos necesitan determinación y exposición para desarrollarse.",
      "Hay que asumir responsabilidades y enfrentar la competencia para conseguir una posición destacada.",
      "Las actividades deportivas y recreativas requieren iniciativa y confianza para afrontar desafíos."
    ],
    "Virgo": [
      "Momento de afrontar las exigencias del trabajo y poner a prueba los métodos aplicados.",
      "Las actividades laborales requieren esfuerzo, organización y capacidad para resolver problemas prácticos.",
      "Los estudios especializados exigen dedicación, disciplina y aplicación de lo aprendido.",
      "Los asuntos de salud e higiene requieren constancia y atención para conseguir mejoras concretas."
    ],
    "Libra": [
      "Momento de trabajar para consolidar las relaciones y superar las dificultades de los vínculos.",
      "Los acuerdos y asociaciones exigen negociaciones, decisiones y disposición para resolver diferencias.",
      "Los compromisos requieren mayor participación y responsabilidad para poder sostenerse.",
      "Las actividades artísticas y estéticas necesitan dedicación y colaboración para lograr resultados."
    ],
    "Escorpio": [
      "Momento de enfrentar asuntos económicos complejos y resolver deudas, préstamos y recursos compartidos.",
      "Las investigaciones exigen profundizar en los problemas y afrontar lo que permanecía oculto.",
      "Las transformaciones requieren decisiones firmes para modificar lo que ya no funciona.",
      "Las negociaciones financieras pueden exigir superar dificultades y asumir compromisos importantes."
    ],
    "Sagitario": [
      "Momento de trabajar para concretar viajes largos y actividades en el extranjero.",
      "Los estudios superiores y las especializaciones exigen dedicación y decisiones para avanzar.",
      "Las actividades deportivas requieren disciplina y determinación para superar desafíos.",
      "Los contactos con otras culturas pueden exigir adaptaciones y decisiones para desenvolverse."
    ],
    "Capricornio": [
      "Momento de asumir responsabilidades y consolidar la posición profesional y laboral.",
      "Hay que superar obstáculos y demostrar capacidad para conseguir reconocimiento.",
      "Las nuevas funciones exigen esfuerzo, madurez y capacidad para responder a las autoridades.",
      "Los proyectos económicos a largo plazo requieren disciplina y trabajo sostenido para construir una base segura."
    ],
    "Acuario": [
      "Momento de participar activamente en grupos y sociedades, afrontando las exigencias de lo colectivo.",
      "Las iniciativas compartidas necesitan organización y colaboración para superar dificultades.",
      "Las ideas originales necesitan ponerse a prueba y enfrentar resistencias para ser aplicadas.",
      "Las causas sociales requieren acción y perseverancia para trabajar junto a otros."
    ],
    "Piscis": [
      "Momento de dar forma concreta a las actividades artísticas, musicales y literarias.",
      "Los intereses espirituales pueden exigir mayor dedicación y compromiso para llevar adelante las prácticas.",
      "Las actividades de ayuda requieren participación y disposición para atender las necesidades de otros.",
      "La inspiración necesita convertirse en realizaciones concretas, aunque aparezcan dificultades."
    ]
  },
  "Gibosa creciente": {
    "Aries": [
      "Facilidad para descubrir cómo comenzar algo nuevo y encontrar soluciones que permitan superar obstáculos.",
      "Talento para encontrar la manera de actuar con independencia y desarrollar iniciativas propias.",
      "Habilidad para reconocer oportunidades para emprender y tomar la delantera en situaciones competitivas.",
      "Capacidad para encontrar el coraje necesario para poner en marcha lo que antes parecía difícil."
    ],
    "Tauro": [
      "Facilidad para descubrir cómo generar recursos y encontrar oportunidades económicas.",
      "Habilidad para mejorar la rentabilidad de un negocio y reconocer el valor real de las cosas.",
      "Talento para encontrar soluciones prácticas que aumenten las comodidades y el confort.",
      "Capacidad para organizar actividades vinculadas con la gastronomía, la agricultura o las finanzas."
    ],
    "Géminis": [
      "Facilidad para establecer contactos y encontrar intermediarios que permitan concretar negocios.",
      "Habilidad para desarrollar canales de comunicación y poner en circulación ideas y propuestas.",
      "Talento para encontrar soluciones relacionadas con el transporte y la distribución.",
      "Capacidad para reconocer oportunidades dentro del vecindario o de la comunidad cercana."
    ],
    "Cáncer": [
      "Facilidad para encontrar soluciones a la organización doméstica y a las necesidades familiares.",
      "Habilidad para descubrir cómo mejorar la alimentación y atender las necesidades de los niños.",
      "Talento para hallar procedimientos que mejoren el bienestar en el ámbito del hogar.",
      "Capacidad para organizar los asuntos de la familia y resolver lo que hace falta en casa."
    ],
    "Leo": [
      "Facilidad para encontrar la manera de desarrollar actividades deportivas o recreativas.",
      "Habilidad para descubrir oportunidades de negocio vinculadas con el entretenimiento y los ambientes exclusivos.",
      "Talento para conseguir contactos con personas influyentes y acceder a ámbitos de prestigio.",
      "Capacidad para encontrar cómo sobresalir y obtener reconocimiento en lo que uno hace."
    ],
    "Virgo": [
      "Facilidad para descubrir cómo realizar mejor las tareas y encontrar procedimientos eficaces.",
      "Habilidad para identificar tratamientos adecuados y mejorar las condiciones de higiene y salud.",
      "Talento para hallar métodos de mantenimiento, limpieza y reparación que den buenos resultados.",
      "Capacidad para reconocer los detalles que permiten conseguir resultados más eficientes."
    ],
    "Libra": [
      "Facilidad para encontrar puntos de entendimiento y desarrollar acuerdos beneficiosos.",
      "Habilidad para resolver cuestiones amorosas, negociaciones y asociaciones.",
      "Talento para conciliar intereses y conseguir cooperación entre las partes.",
      "Capacidad para encontrar un camino justo que permita resolver un conflicto."
    ],
    "Escorpio": [
      "Facilidad para descubrir lo que permanece oculto y encontrar soluciones en situaciones complicadas.",
      "Habilidad para investigar a fondo y reconocer oportunidades vinculadas con herencias y recursos compartidos.",
      "Talento para desarrollar procedimientos que transformen una situación y la hagan funcionar.",
      "Capacidad para recuperar o restaurar bienes y resolver lo que requiere una intervención decisiva."
    ],
    "Sagitario": [
      "Facilidad para descubrir cómo organizar viajes y encontrar oportunidades para ampliar conocimientos.",
      "Habilidad para resolver cuestiones legales y desenvolverse en ámbitos filosóficos o institucionales.",
      "Talento para encontrar caminos de formación que lleven a una maestría o a una mayor especialización.",
      "Capacidad para reconocer el camino que amplía horizontes y permite alcanzar un mayor conocimiento."
    ],
    "Capricornio": [
      "Facilidad para descubrir cómo organizar proyectos duraderos y alcanzar objetivos profesionales.",
      "Habilidad para desenvolverse en estructuras jerárquicas y encontrar oportunidades de ascenso.",
      "Talento para reconocer los medios que llevan a la autoridad y al respeto profesional.",
      "Capacidad para construir una posición sólida mediante la experiencia y la responsabilidad."
    ],
    "Acuario": [
      "Facilidad para descubrir procedimientos innovadores y encontrar soluciones que no son evidentes.",
      "Habilidad para dar aplicación práctica a una idea, un invento o un proyecto tecnológico.",
      "Talento para resolver problemas de aparatos eléctricos, electrodomésticos e instalaciones.",
      "Capacidad para encontrar alternativas originales cuando los métodos tradicionales no alcanzan."
    ],
    "Piscis": [
      "Facilidad para descubrir cómo pintar, decorar o ambientar un espacio con recursos artísticos.",
      "Habilidad para encontrar combinaciones estéticas y desarrollar trabajos de restauración decorativa.",
      "Talento para organizar actividades de sanación o espiritualidad que transmitan calma y bienestar.",
      "Capacidad para ejercer influencia y encontrar la forma de comercializar artículos artísticos o decorativos."
    ]
  },
  "Luna llena": {
    "Aries": [
      "Se hacen visibles las necesidades de independencia y afirmación personal.",
      "Pueden salir a la luz la impaciencia, la competencia y las ganas de imponerse.",
      "Surgen personas que defienden abiertamente su voluntad y toman decisiones sin consultar.",
      "Aparecen situaciones que antes se evitaban y que ahora exigen enfrentarse."
    ],
    "Tauro": [
      "Se hacen visibles las necesidades económicas, materiales y de seguridad.",
      "Pueden salir a la luz asuntos de dinero, bienes, propiedades y gastos.",
      "Surgen personas que reclaman abiertamente lo que consideran suyo.",
      "Se exponen las preferencias y la importancia que cada uno da a su bienestar."
    ],
    "Géminis": [
      "Se exteriorizan pensamientos, opiniones y conversaciones que estaban reservados.",
      "Circulan noticias, comentarios y asuntos que estaban pendientes de discusión.",
      "Se hacen visibles negociaciones, escritos y comunicaciones con el entorno cercano.",
      "Muchas cuestiones se conocen a través de las palabras."
    ],
    "Cáncer": [
      "Se manifiestan abiertamente las necesidades familiares y afectivas.",
      "Salen a la luz situaciones que ocurrían dentro del ámbito privado del hogar.",
      "Surgen asuntos de viviendas, mudanzas, reformas y cuestiones del pasado familiar.",
      "Lo que se mantenía en la intimidad puede adquirir presencia pública."
    ],
    "Leo": [
      "Se hacen visibles las ambiciones personales y la necesidad de reconocimiento.",
      "Surgen personas que buscan llamar la atención, exhibir logros o demostrar capacidades.",
      "Se manifiestan abiertamente los intereses sentimentales y las expresiones artísticas.",
      "Aparecen actitudes de orgullo, generosidad o necesidad de admiración."
    ],
    "Virgo": [
      "Se exteriorizan las posibilidades laborales y los resultados del esfuerzo.",
      "Aparecen oportunidades de trabajo y propuestas de colaboración.",
      "Se hacen visibles cuestiones de empleados, servicios y organización cotidiana.",
      "Lo que se venía preparando en el trabajo comienza a mostrar resultados concretos."
    ],
    "Libra": [
      "Se manifiestan abiertamente las relaciones afectivas y los vínculos con otros.",
      "Salen a la luz parejas que hacen pública su relación y acuerdos que se formalizan.",
      "Pueden aparecer públicamente desacuerdos, separaciones o conflictos que estaban contenidos.",
      "Se hacen evidentes las intenciones de acercamiento o distanciamiento."
    ],
    "Escorpio": [
      "Salen a la luz asuntos ocultos, secretos e intimidades.",
      "Pueden aparecer revelaciones y descubrimientos que generan reacciones intensas.",
      "Surgen conflictos por deudas, herencias, bienes compartidos y compromisos financieros.",
      "Lo que algunas personas intentaban reservar puede quedar expuesto."
    ],
    "Sagitario": [
      "Se hacen visibles asuntos de justicia, leyes e instituciones.",
      "Pueden aparecer denuncias, demandas o resoluciones que adquieren conocimiento público.",
      "Se manifiestan abiertamente opiniones, creencias y posturas frente a cuestiones sociales.",
      "Salen a la luz noticias sobre viajes, estudios superiores y asuntos internacionales."
    ],
    "Capricornio": [
      "Se exteriorizan las ambiciones profesionales y las aspiraciones de poder.",
      "Surgen personas que manifiestan abiertamente su intención de ascender o ganar autoridad.",
      "Aparecen nombramientos, promociones y disputas por cargos o responsabilidades.",
      "Quedan en evidencia quiénes buscan avanzar y qué intereses hay detrás de las decisiones."
    ],
    "Acuario": [
      "Se manifiestan abiertamente los intereses colectivos y las aspiraciones sociales.",
      "Surgen personas que hacen públicas sus ideas y se incorporan a asociaciones o causas.",
      "Se hacen visibles proyectos compartidos, reuniones y propuestas que reúnen intereses comunes.",
      "Quedan expuestas diferencias ideológicas y necesidades de independencia frente a los grupos."
    ],
    "Piscis": [
      "Salen a la luz situaciones que permanecían ocultas y asuntos reservados.",
      "Se exteriorizan preocupaciones que habitualmente no se manifiestan.",
      "Aparecen cuestiones de instituciones asistenciales, internaciones o lugares de aislamiento.",
      "Se manifiestan abiertamente la sensibilidad, la compasión y las necesidades de ayuda."
    ]
  },
  "Gibosa menguante": {
    "Aries": [
      "Momento favorable para obtener frutos de iniciativas propias y sacar provecho de emprendimientos.",
      "Posibilidad de superar los obstáculos que impedían avanzar y aprovechar oportunidades competitivas.",
      "Buen momento para recoger los beneficios de haber tomado la iniciativa y abierto nuevos caminos.",
      "Conviene conseguir reconocimiento por las acciones realizadas anteriormente."
    ],
    "Tauro": [
      "Momento favorable para obtener beneficios de la administración económica y aprovechar recursos acumulados.",
      "Buen momento para vender productos, recoger cosechas y obtener frutos de actividades agrícolas.",
      "Conviene sacar provecho de negocios gastronómicos o financieros y mejorar la economía con una buena administración.",
      "Posibilidad de conseguir ganancias mediante actividades comerciales ya iniciadas."
    ],
    "Géminis": [
      "Momento favorable para sacar provecho de operaciones comerciales y de los contactos establecidos.",
      "Buen momento para concretar ventas y aprovechar canales de distribución ya abiertos.",
      "Posibilidad de obtener ventajas de negociaciones e intermediaciones relacionadas con el transporte.",
      "Conviene recoger resultados de gestiones comerciales realizadas anteriormente."
    ],
    "Cáncer": [
      "Momento favorable para obtener beneficios de asuntos familiares y resolver cuestiones domésticas.",
      "Posibilidad de conseguir ventajas mediante arreglos del hogar y recursos de la vivienda.",
      "Buen momento para recoger frutos de trabajos realizados en el ámbito familiar.",
      "Conviene resolver necesidades de los niños y consolidar mejoras en las condiciones domésticas."
    ],
    "Leo": [
      "Momento favorable para obtener ganancias de operaciones especulativas y de actividades deportivas.",
      "Posibilidad de aprovechar contactos importantes y conseguir beneficios con personas influyentes.",
      "Buen momento para obtener reconocimiento y ventajas en negocios de lujo o entretenimiento.",
      "Conviene sacar provecho de posiciones de prestigio ya alcanzadas."
    ],
    "Virgo": [
      "Momento favorable para recoger frutos del trabajo realizado y obtener ventajas laborales.",
      "Buen momento para resolver problemas de salud y conseguir resultados de tratamientos.",
      "Posibilidad de aprovechar los beneficios de una buena organización y de una alimentación cuidada.",
      "Conviene eliminar dificultades que afectaban el rendimiento o el bienestar."
    ],
    "Libra": [
      "Momento favorable para obtener beneficios de las relaciones sentimentales y solucionar cuestiones de pareja.",
      "Posibilidad de conseguir ventajas mediante acuerdos y asociaciones ya establecidas.",
      "Buen momento para encontrar resultados favorables en negociaciones y reconciliaciones.",
      "Conviene recoger frutos de vínculos cultivados anteriormente y buscar soluciones que beneficien a ambas partes."
    ],
    "Escorpio": [
      "Momento favorable para obtener beneficios de cambios realizados y sacar provecho de herencias.",
      "Posibilidad de recuperar bienes y resolver cuestiones económicas vinculadas con recursos compartidos.",
      "Buen momento para restaurar objetos de valor y eliminar situaciones que representaban dificultades.",
      "Conviene aprovechar descubrimientos e investigaciones realizadas anteriormente."
    ],
    "Sagitario": [
      "Momento favorable para obtener ventajas de viajes realizados y aprovechar conocimientos adquiridos.",
      "Posibilidad de conseguir resultados en cuestiones legales y acreditaciones.",
      "Buen momento para recoger frutos de estudios superiores, maestrías y actividades deportivas.",
      "Conviene sacar provecho de contactos culturales, filosóficos o institucionales."
    ],
    "Capricornio": [
      "Momento favorable para recoger frutos del trabajo profesional y obtener ventajas por cargos asumidos.",
      "Posibilidad de conseguir reconocimiento por responsabilidades cumplidas anteriormente.",
      "Buen momento para consolidar una posición social y alcanzar seguridad.",
      "Conviene aprovechar la experiencia acumulada y las relaciones institucionales."
    ],
    "Acuario": [
      "Momento favorable para obtener beneficios de inventos e ideas originales desarrolladas anteriormente.",
      "Posibilidad de sacar provecho de negocios vinculados con aparatos eléctricos y equipos electrónicos.",
      "Buen momento para comercializar innovaciones y conseguir ventajas frente a los métodos tradicionales.",
      "Conviene solucionar problemas mediante procedimientos originales ya probados."
    ],
    "Piscis": [
      "Momento favorable para obtener beneficios de trabajos artísticos, pintura y decoración de espacios.",
      "Posibilidad de conseguir ventajas mediante la venta de artículos religiosos, artísticos u objetos decorativos.",
      "Buen momento para sacar provecho de actividades de sanación y retiros espirituales.",
      "Conviene recoger frutos de restauraciones y arreglos estéticos realizados anteriormente."
    ]
  },
  "Cuarto menguante": {
    "Aries": [
      "Momento para concluir iniciativas personales y cerrar proyectos que requieren decisiones propias.",
      "Favorece desprenderse de compromisos que ya no permiten avanzar.",
      "No conviene iniciar emprendimientos nuevos ni tomar decisiones importantes para abrirse camino.",
      "Las iniciativas que comiencen ahora pueden perder fuerza o continuidad."
    ],
    "Tauro": [
      "Momento para concluir operaciones económicas, cerrar cuentas y terminar negocios.",
      "Favorece liquidar existencias y desprenderse de bienes que ya no se necesitan.",
      "No conviene abrir negocios nuevos ni realizar inversiones importantes con objetivos de largo plazo.",
      "Las actividades financieras que comiencen ahora pueden no encontrar condiciones para desarrollarse."
    ],
    "Géminis": [
      "Momento para terminar negociaciones, cancelar intermediaciones y concluir operaciones comerciales.",
      "Favorece cerrar contactos pendientes y finalizar gestiones con el entorno cercano.",
      "No conviene establecer canales de distribución ni comprar aparatos de comunicación.",
      "Los comercios o contactos nuevos que se inicien ahora pueden perder continuidad."
    ],
    "Cáncer": [
      "Momento para concluir cuestiones familiares y terminar arreglos domésticos pendientes.",
      "Favorece cerrar etapas de organización del hogar y solucionar necesidades de los niños.",
      "No conviene iniciar grandes reformas del hogar ni proyectos familiares de largo alcance.",
      "Los cambios que comiencen ahora pueden no tener condiciones para sostenerse."
    ],
    "Leo": [
      "Momento para concluir operaciones especulativas y terminar actividades deportivas.",
      "Favorece cerrar compromisos con ambientes exclusivos y desprenderse de actividades sin resultados.",
      "No conviene comenzar nuevas operaciones especulativas ni buscar asociaciones con personas de poder.",
      "Los proyectos de protagonismo que empiecen ahora pueden no lograr beneficios duraderos."
    ],
    "Virgo": [
      "Momento para concluir trabajos, terminar tareas pendientes y cerrar actividades laborales.",
      "Favorece finalizar trabajos de limpieza, mantenimiento y organización.",
      "No conviene iniciar un trabajo nuevo ni tratamientos que necesiten un desarrollo prolongado.",
      "Los procesos de organización que empiecen ahora pueden no tener continuidad."
    ],
    "Libra": [
      "Momento para concluir relaciones, resolver conflictos sentimentales y cerrar acuerdos.",
      "Favorece poner fin a situaciones de pareja sin solución y resolver asuntos judiciales pendientes.",
      "No conviene iniciar nuevas relaciones sentimentales ni establecer sociedades comerciales.",
      "Las negociaciones que comiencen ahora pueden carecer de la estabilidad necesaria."
    ],
    "Escorpio": [
      "Momento para concluir investigaciones y terminar procesos de transformación.",
      "Favorece desprenderse de bienes y resolver asuntos vinculados con herencias y recursos compartidos.",
      "No conviene iniciar operaciones de transformación importante ni negocios con recursos compartidos nuevos.",
      "Las investigaciones de largo alcance que comiencen ahora pueden no encontrar continuidad."
    ],
    "Sagitario": [
      "Momento para concluir viajes, terminar estudios y resolver cuestiones legales pendientes.",
      "Favorece completar acreditaciones y finalizar cursos o formaciones especializadas.",
      "No conviene comenzar viajes importantes ni iniciar estudios superiores o maestrías.",
      "Los procesos legales que comiencen ahora pueden requerir un desarrollo prolongado que no se sostenga."
    ],
    "Capricornio": [
      "Momento para terminar construcciones, concluir obras y completar estructuras ya avanzadas.",
      "Favorece consolidar una posición, completar responsabilidades y asentar bases duraderas.",
      "No conviene buscar ascensos sin preparación previa ni comenzar emprendimientos sin bases sólidas.",
      "Los proyectos de expansión rápida que comiencen ahora pueden no tener sostén."
    ],
    "Acuario": [
      "Momento para concluir relaciones de amistad y cerrar actividades dentro de organizaciones.",
      "Favorece desprenderse de ideas sin resultados y finalizar iniciativas tecnológicas.",
      "No conviene incorporarse a organizaciones con compromisos de largo plazo ni formar asociaciones colectivas.",
      "Los proyectos originales que dependan de otras personas pueden perder continuidad si se inician ahora."
    ],
    "Piscis": [
      "Momento para terminar trabajos de pintura, decoración y restauraciones.",
      "Favorece finalizar trabajos artísticos y desprenderse de objetos religiosos o decorativos que ya no se necesitan.",
      "No conviene iniciar grandes proyectos de decoración ni organizar retiros espirituales nuevos.",
      "Las actividades artísticas que comiencen ahora pueden no encontrar la continuidad necesaria."
    ]
  },
  "Luna menguante": {
    "Aries": [],
    "Tauro": [],
    "Géminis": [],
    "Cáncer": [],
    "Leo": [],
    "Virgo": [],
    "Libra": [],
    "Escorpio": [],
    "Sagitario": [],
    "Capricornio": [],
    "Acuario": [],
    "Piscis": []
  }
};
export const DOMINIOS = {
  "Aries": [
    "iniciativas",
    "competencia y desafíos",
    "autoridad y responsabilidades",
    "independencia personal",
    "decisiones rápidas",
    "conflictos que piden enfrentarse"
  ],
  "Tauro": [
    "dinero y finanzas",
    "adquisiciones y propiedades",
    "estabilidad material",
    "alimentación y bienestar",
    "placeres y disfrute",
    "amistades estables"
  ],
  "Géminis": [
    "estudios y aprendizajes",
    "libros y escritos",
    "comunicaciones",
    "viajes cortos",
    "intercambios y cambios",
    "actividades intelectuales"
  ],
  "Cáncer": [
    "el hogar y la familia",
    "el vínculo con la madre",
    "protección y cuidado",
    "emociones y sensibilidad",
    "vivienda y mudanzas",
    "viajes cercanos"
  ],
  "Leo": [
    "actividades deportivas",
    "reconocimiento y popularidad",
    "responsabilidades y liderazgo",
    "proyectos propios y dinero",
    "romances",
    "actividades artísticas",
    "exposición pública"
  ],
  "Virgo": [
    "trabajo y servicios",
    "organización y rutinas",
    "aprendizajes técnicos",
    "memoria y detalles",
    "administración del dinero",
    "salud y hábitos"
  ],
  "Libra": [
    "relaciones y vínculos",
    "acuerdos y asociaciones",
    "vida social",
    "diplomacia y negociación",
    "belleza y arte",
    "compromisos compartidos"
  ],
  "Escorpio": [
    "investigaciones",
    "asuntos reservados",
    "deudas y préstamos",
    "recursos compartidos",
    "reformas y transformaciones",
    "intimidad"
  ],
  "Sagitario": [
    "viajes largos",
    "deportes y movimiento",
    "estudios superiores",
    "creencias e ideales",
    "espiritualidad",
    "actividades simultáneas"
  ],
  "Capricornio": [
    "reconocimiento profesional",
    "reputación",
    "poder y ambición",
    "administración económica",
    "responsabilidades a largo plazo",
    "proyectos de largo alcance"
  ],
  "Acuario": [
    "sociedades y grupos",
    "amistades",
    "originalidad e innovación",
    "libertad personal",
    "proyectos colectivos",
    "causas comunitarias"
  ],
  "Piscis": [
    "espiritualidad",
    "música",
    "poesía y arte",
    "imaginación",
    "sensibilidad",
    "actividades contemplativas"
  ]
};
export const ACCION = {
  "Luna nueva": "Planificar",
  "Luna creciente": "Dar primeros pasos en",
  "Cuarto creciente": "Impulsar",
  "Gibosa creciente": "Ajustar",
  "Luna llena": "Poner de manifiesto",
  "Gibosa menguante": "Evaluar",
  "Cuarto menguante": "Cerrar",
  "Luna balsámica": "Tomar distancia de"
};
export const PLANTILLAS = [
  "{A} {ambito}. Lo sembrado en {origen} empieza a mostrarse.",
  "Los conflictos que existen en {ambito} dan pie a un movimiento nuevo que viene de {origen}.",
  "Empieza una fricción en {ambito}: lo que se planeó en {origen} choca con las posibilidades reales.",
  "Impulsos nuevos en {ambito}: lo gestado en {origen} empieza a tomar acción.",
  "Lo que se venía planeando en {ambito} comienza a hacerse realidad y muestra sus límites.",
  "{A} {ambito}: el ciclo que nació en {origen} llega a un punto de decisión.",
  "Aparece una tensión entre lo planeado en {origen} y lo que {ambito} permite en este momento.",
  "Momento para {a} en {ambito}, con lo que se sembró en {origen} como guía.",
  "Lo que se empezó a construir en {origen} se pone a prueba en {ambito}."
];
export const PLANTILLAS_FASE = {
  "Luna llena": [
    "Plena visibilidad en {ambito}: lo que se planeó desde {origen} se manifiesta a pleno.",
    "Se revela lo que estaba escondido en {ambito}; lo iniciado en {origen} sale a la luz.",
    "Se iluminan las cuestiones de {ambito}: el ciclo que empezó en {origen} alcanza su máxima expresión.",
    "Se abren posibilidades concretas en {ambito} que muestran el resultado de lo sembrado en {origen}.",
    "Momento de exposición en {ambito}: lo gestado en {origen} queda a la vista de todos.",
    "Una necesidad de expresión en {ambito} llega a su punto más alto y pide ser mostrada.",
    "Lo que estaba oculto en {ambito} se hace evidente, y con ello se abren puertas nuevas."
  ],
  "Luna balsámica": [
    "Disfrute reservado de {disfrute} en el ciclo iniciado en {origen}.",
    "Cierre definitivo del ciclo iniciado en {origen}: concluye {cierre}.",
    "Meditación e intuición sobre {intuicion}, en el ciclo iniciado en {origen}."
  ]
};
// Tres dimensiones de la luna balsámica por signo: disfrute, cierre e intuición.
export const BALSAMICA_DIM = {
  "Aries": {
    "disfrute": "los logros independientes conseguidos",
    "cierre": "las luchas y los enfrentamientos",
    "intuicion": "cómo recuperar la iniciativa y la autonomía"
  },
  "Tauro": {
    "disfrute": "los recursos y comodidades alcanzados",
    "cierre": "las deudas y las preocupaciones económicas",
    "intuicion": "oportunidades vinculadas con la administración de recursos"
  },
  "Géminis": {
    "disfrute": "los contactos y gestiones que dieron resultado",
    "cierre": "las comunicaciones y relaciones comerciales desgastantes",
    "intuicion": "información y movimientos que todavía no se ven"
  },
  "Cáncer": {
    "disfrute": "la tranquilidad y los beneficios del hogar",
    "cierre": "los conflictos familiares y las preocupaciones domésticas",
    "intuicion": "necesidades familiares y asuntos de los orígenes"
  },
  "Leo": {
    "disfrute": "los reconocimientos y las ventajas conseguidas",
    "cierre": "las rivalidades y la necesidad de protagonismo",
    "intuicion": "oportunidades especulativas y relaciones de poder"
  },
  "Virgo": {
    "disfrute": "los trabajos concluidos y las mejoras conseguidas",
    "cierre": "las obligaciones excesivas y los problemas de salud",
    "intuicion": "soluciones laborales y necesidades de cuidado"
  },
  "Libra": {
    "disfrute": "las satisfacciones sentimentales y los acuerdos alcanzados",
    "cierre": "los conflictos de pareja y las relaciones desgastantes",
    "intuicion": "sentimientos y necesidades de reconciliación"
  },
  "Escorpio": {
    "disfrute": "las recuperaciones, herencias y transformaciones logradas",
    "cierre": "las dependencias y las situaciones complicadas",
    "intuicion": "secretos y motivaciones que todavía no se conocen"
  },
  "Sagitario": {
    "disfrute": "los viajes, estudios y conocimientos adquiridos",
    "cierre": "las obligaciones legales o institucionales agotadoras",
    "intuicion": "cuestiones filosóficas y comprensión espiritual"
  },
  "Capricornio": {
    "disfrute": "los logros profesionales y la seguridad alcanzada",
    "cierre": "las responsabilidades y estructuras que agotaron su función",
    "intuicion": "cambios en las jerarquías y el sentido de las responsabilidades"
  },
  "Acuario": {
    "disfrute": "las amistades, proyectos colectivos e ideas ya realizadas",
    "cierre": "los compromisos grupales agotados",
    "intuicion": "nuevas perspectivas sociales y comportamientos colectivos"
  },
  "Piscis": {
    "disfrute": "las satisfacciones artísticas y espirituales",
    "cierre": "las confusiones, sacrificios y situaciones desgastantes",
    "intuicion": "la inspiración y la sensibilidad espiritual"
  }
};
