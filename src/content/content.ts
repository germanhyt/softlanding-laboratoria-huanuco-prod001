import { siteConfig } from "@config/site.config";

/**
 * Todo el copy visible de la landing Mujeres Tech Huánuco.
 * Fuente: Figma "Proyectos - Laboratoria" › WEB Laboratoria - Huanuco › Desktop - 32 (2375:5959)
 * y FAQ entregado por el cliente.
 */

export const navLinks = [
  { label: "¿Qué es Mujeres Tech Huánuco?", href: "#alianza" },
  { label: "¿Qué vivirás?", href: "#experiencia" },
  { label: "Experiencias", href: "#crecimiento" },
  { label: "Requisitos", href: "#requisitos" },
  { label: "¿Cómo participar?", href: "#postular" },
] as const;

export const logos = {
  laboWhite: { src: "/assets/logos/laboratoria-blanco.svg", alt: "Laboratoria", width: 256, height: 31 },
  laboBlack: { src: "/assets/logos/laboratoria-negro.svg", alt: "Laboratoria", width: 256, height: 32 },
} as const;

export const hero = {
  id: "inicio",
  pill: "100% becado",
  headlineBold: "¡Tu talento tiene mucho por descubrir!",
  headlineRegular: " ¡Impúlsalo con Mujeres Tech Huánuco!",
  subcopy:
    "La Cámara de Comercio e Industrias de Huánuco y Laboratoria te invitan a nuestro programa Mujeres Tech Huánuco de 6 semanas para fortalecer tu confianza, descubrir oportunidades y aprender a usar inteligencia artificial. ¡No necesitas experiencia previa!",
  cta: { label: "Postular", href: siteConfig.postularUrl },
  image: {
    src: "/assets/hero/hero-mujeres-tech-huanuco.webp",
    alt: "Mujer de Huánuco sonriendo mientras aprende con su laptop en Mujeres Tech Huánuco",
  },
  /** Franja de aliados (orden del Figma). */
  partners: [
    { src: "/assets/logos/ministerio-produccion.webp", alt: "Perú — Ministerio de la Producción", width: 213, height: 45, displayHeight: 45, className: "rounded-[7.6px]" },
    { src: "/assets/logos/proinnovate.webp", alt: "ProInnóvate", width: 136, height: 39, displayHeight: 39 },
    { src: "/assets/logos/huanuco-innova.webp", alt: "Huánuco Innova", width: 132, height: 49, displayHeight: 49 },
    { src: "/assets/logos/camara-comercio-huanuco.webp", alt: "Cámara de Comercio e Industrias de Huánuco", width: 520, height: 419, displayHeight: 58, noShrink: true },
    { src: "/assets/logos/laboratoria-blanco-aliados.svg", alt: "Laboratoria", width: 245, height: 30, displayHeight: 30 },
  ],
} as const;

export const proposito = {
  id: "mercado-laboral",
  headline: "El mercado laboral está cambiando. Tú también puedes descubrir nuevas oportunidades.",
  body: "La tecnología y la inteligencia artificial están transformando la manera en que trabajamos, aprendemos y emprendemos. Y cada vez existen más oportunidades para quienes se animan a desarrollar nuevas habilidades.",
  image: {
    src: "/assets/secciones/mercado/mercado-laboral--desktop.webp",
    alt: "Mujer profesional trabajando con su laptop frente a los cerros de Huánuco",
  },
  imageMobile: {
    src: "/assets/secciones/mercado/mercado-laboral.webp",
    alt: "Mujer profesional trabajando con su laptop frente a los cerros de Huánuco",
  },
} as const;

export const identificacion = {
  id: "identificacion",
  headlineRegular: "Si te identificas con alguna de estas situaciones,",
  headlineBold: " este programa es para ti:",
  cards: [
    {
      number: "1",
      text: "Siento que tengo mucho potencial, pero todavía no sé cómo aprovechar mis habilidades para desarrollarme profesionalmente y personalmente.",
    },
    {
      number: "2",
      text: "Quiero impulsar mis proyectos, pero no tengo claro por dónde empezar.",
    },
    {
      number: "3",
      text: "Me interesa aprender sobre tecnología e inteligencia artificial, pero no tengo experiencia y no sé cómo utilizarlas en mi día a día.",
    },
  ],
} as const;

export const alianza = {
  id: "alianza",
  eyebrow: "Una experiencia completa",
  headline: "Mujeres Tech Huánuco y Laboratoria, una alianza con una misma visión",
  paragraphs: [
    {
      bold: "Mujeres Tech Huánuco",
      text: " es una iniciativa impulsada por la Cámara de Comercio e Industrias de Huánuco, en el marco del proyecto DER 2.0, que busca abrir nuevas oportunidades para las mujeres de la región, fortaleciendo su confianza y desarrollando habilidades digitales e inteligencia artificial.",
    },
    {
      bold: "Laboratoria",
      text: " es una de las principales organizaciones de América Latina en empleabilidad y empoderamiento económico de mujeres. Desde 2014, ha acompañado a más de 10,000 mujeres en 11 países y conectado talento con más de 1,500 empresas.",
    },
  ],
  image: {
    src: "/assets/secciones/alianza/alianza-mujeres-tech-huanuco.webp",
    alt: "Grupo de mujeres participantes de un programa de Laboratoria",
  },
} as const;

export const experiencia = {
  id: "experiencia",
  headline: "Una experiencia para descubrir tu potencial y dar nuevos pasos hacia tu futuro.",
  intro:
    "Durante 6 semanas vivirás una experiencia de aprendizaje práctico y acompañamiento, diseñada para fortalecer tu confianza, explorar oportunidades profesionales y aprender a utilizar herramientas digitales e inteligencia artificial.",
  etapas: [
    {
      label: "Etapa 1",
      title: "Autoconfianza y sentido de agencia",
      body: "Reconoce tus fortalezas, valora tu experiencia y descubre todo lo que eres capaz de lograr. Aprenderás a confiar más en ti misma y a tomar un papel activo en tu desarrollo.",
    },
    {
      label: "Etapa 2",
      title: "Claridad profesional",
      body: "Explora tus intereses, identifica nuevas oportunidades de carrera y define objetivos concretos para avanzar hacia el futuro profesional que deseas construir.",
    },
    {
      label: "Etapa 3",
      title: "Habilidades digitales e inteligencia artificial",
      body: "Pierde el miedo a la tecnología y aprende a utilizar herramientas como ChatGPT y Claude. Descubre cómo aplicar la inteligencia artificial a tareas cotidianas, proyectos personales, emprendimientos y situaciones reales.",
    },
  ],
  acompanamiento: {
    title: "Acompañamiento durante el programa",
    body: "No estarás sola. Contarás con sesiones en vivo, ejercicios prácticos y espacios para aprender junto a otras mujeres, con el acompañamiento de facilitadoras y profesionales del mundo del trabajo.",
  },
} as const;

export const crecimiento = {
  id: "crecimiento",
  headline: "Las 6 semanas terminan. Tu crecimiento continúa.",
  body: "En Mujeres Tech Huánuco no aprenderás sola. Contarás con acompañamiento para resolver dudas, fortalecer tu confianza y reconocer tus avances, mientras compartes experiencias y construyes conexiones con otras mujeres que quieren crecer.",
  cards: [
    {
      title: "Sesiones y acompañamiento",
      body: "Espacios para fortalecer tu confianza, resolver dudas y avanzar hacia tus objetivos.",
      image: { src: "/assets/secciones/crecimiento/1-sesiones-acompanamiento.webp", alt: "Sesión virtual en vivo vista desde una laptop" },
      gradient: "linear-gradient(180deg, rgba(102,102,102,0.04) 20.561%, rgba(9,9,9,0.78) 69.176%, rgba(0,0,0,0.85) 86.556%)",
    },
    {
      title: "Comunidad de mujeres",
      body: "Conoce a otras mujeres de Huánuco, comparte experiencias y aprende en comunidad.",
      image: { src: "/assets/secciones/crecimiento/2-comunidad-mujeres.webp", alt: "Tres mujeres sonriendo juntas" },
      gradient: "linear-gradient(180deg, rgba(102,102,102,0.04) 19.664%, rgba(0,0,0,0.85) 85.863%)",
    },
    {
      title: "Encuentros con profesionales",
      body: "Conecta con profesionales inspiradores y aprende de sus experiencias.",
      image: { src: "/assets/secciones/crecimiento/3-encuentros-profesionales.webp", alt: "Auditorio lleno de mujeres en un encuentro con profesionales" },
      gradient: "linear-gradient(180deg, rgba(102,102,102,0.04) 35.594%, rgba(20,20,20,0.69) 70.709%, rgba(0,0,0,0.85) 91.389%)",
    },
    {
      title: "Una red que continúa",
      body: "Construye conexiones que puedan acompañarte en tu desarrollo incluso después de terminar el programa.",
      image: { src: "/assets/secciones/crecimiento/4-red-que-continua.webp", alt: "Mujeres conversando en un espacio de trabajo" },
      gradient: "linear-gradient(180deg, rgba(102,102,102,0.04) 21.493%, rgba(21,21,21,0.72) 64.741%, rgba(0,0,0,0.9) 91.302%)",
    },
  ],
} as const;

export const conecta = {
  id: "conecta",
  headline: "Aprende junto a profesionales y conecta con el ecosistema de innovación.",
  body: "Mujeres Tech Huánuco es una oportunidad para ampliar tus conocimientos y acercarte a personas que pueden inspirarte a descubrir nuevas posibilidades de desarrollo.",
  cards: [
    {
      pill: "Con Cámara de Comercio e Industrias de Huánuco y DER 2.0",
      title: "Innovación regional · Desarrollo del talento · Conexiones locales",
      body: "Forma parte de una iniciativa que busca potenciar las capacidades de las mujeres de Huánuco y acercarlas a las oportunidades de la transformación digital y el ecosistema regional de innovación.",
      image: { src: "/assets/secciones/conecta/innovacion-regional.webp", alt: "Dos mujeres conversando frente a una laptop", width: 555, height: 292 },
    },
    {
      pill: "Con Laboratoria y profesionales de la industria tecnológica",
      title: "Mentorías · Sesiones · Aprendizaje práctico",
      body: "Aprende de la experiencia de profesionales, recibe acompañamiento y descubre cómo la tecnología y la inteligencia artificial pueden ayudarte a enfrentar nuevos retos personales y profesionales.",
      image: { src: "/assets/secciones/conecta/mentorias-sesiones.webp", alt: "Grupo de mujeres sonriendo en una sesión de mentoría", width: 555, height: 313 },
    },
  ],
  note: "La participación de profesionales invitados y las actividades específicas estarán sujetas a la programación del proyecto.",
} as const;

export const requisitos = {
  id: "requisitos",
  headline: "¿Qué necesitas saber para participar?",
  cards: [
    {
      icon: { src: "/assets/iconos/req-postulacion.svg", width: 28, height: 28 },
      title: "Postulación e inicio del programa",
      items: [
        "Convocatoria: del 8 de diciembre de 2026 al 5 de enero de 2027.",
        "Inicio del programa: 19 de enero de 2027.",
        "Fin del programa: 25 de febrero de 2027.",
      ],
    },
    {
      icon: { src: "/assets/iconos/req-duracion.svg", width: 27, height: 26 },
      title: "Duración y modalidad del programa",
      items: [
        "6 semanas de formación virtual.",
        "36 horas de sesiones en vivo.",
        "4 horas adicionales de mentorías grupales.",
        "40 horas de formación en total.",
        "Ceremonia de cierre presencial en Huánuco.",
      ],
    },
    {
      icon: { src: "/assets/iconos/req-horarios.svg", width: 28, height: 26 },
      title: "Horarios de sesiones en vivo",
      items: [
        "Martes, miércoles y jueves.",
        "Horario: de 6:00 p. m. a 8:00 p. m.",
        "3 sesiones por semana, de 2 horas cada una.",
        "6 horas semanales de sesiones en vivo.",
      ],
    },
    {
      icon: { src: "/assets/iconos/req-requisitos.svg", width: 26, height: 26 },
      title: "Requisitos para postular",
      items: [
        "Ser mujer de 18 a 40 años.",
        "Residir en la región Huánuco.",
        "Contar con una computadora y conexión a internet.",
        "Tener disponibilidad para participar en las sesiones en vivo.",
      ],
    },
  ],
  arrows: { src: "/assets/decoradores/flechas-multiples.png", width: 1793, height: 120 },
} as const;

export const beca = {
  id: "postular",
  headlineBefore: "Una beca del ",
  headlineHighlight: "100%",
  headlineAfter: " para vivir Mujeres Tech Huánuco",
  ctaText: "Postular",
  steps: [
    {
      step: "Paso 1",
      title: "Completa tu postulación",
      body: "Cuéntanos sobre ti, tu situación actual, tus intereses y por qué te gustaría participar en Mujeres Tech Huánuco.",
    },
    {
      step: "Paso 2",
      title: "Revisaremos tu perfil",
      body: "Nuestro equipo evaluará tu postulación considerando los requisitos del programa y disponibilidad para las 6 semanas.",
    },
    {
      step: "Paso 3",
      title: "Conoce el resultado",
      body: "Te enviaremos un correo electrónico para informarte sobre el resultado del proceso de selección y los siguientes pasos para comenzar esta experiencia.",
    },
  ],
  arrowImage: { src: "/assets/decoradores/flecha-paso.png", width: 58, height: 81 },
  disclaimer:
    "Los cupos son limitados y la participación está sujeta al proceso de selección y a los criterios de priorización del programa.",
} as const;

export const resultados = {
  id: "resultados",
  headline: "Una experiencia respaldada por más de 10 años impulsando el talento femenino.",
  body: "Mujeres Tech Huánuco cuenta con la experiencia de Laboratoria, una organización que ha acompañado a miles de mujeres en América Latina a desarrollar habilidades y construir nuevas oportunidades.",
  background: {
    src: "/assets/secciones/resultados/experiencia-respaldada.webp",
    alt: "Grupo de egresadas de Laboratoria",
  },
  stats: [
    { value: "+10,000", label: "Mujeres beneficiadas por Laboratoria desde 2014.", icon: { src: "/assets/iconos/stat-mujeres.svg", width: 54, height: 68 } },
    { value: "11 países", label: "Alcanzados por los programas e iniciativas de Laboratoria en América Latina.", icon: { src: "/assets/iconos/stat-paises.svg", width: 76, height: 68 } },
    { value: "95%", label: "De satisfacción con los programas de Laboratoria.", icon: { src: "/assets/iconos/stat-satisfaccion.svg", width: 82, height: 64 } },
  ],
} as const;

/**
 * "Conoce más sobre Laboratoria". El Figma trae una tarjeta de ejemplo
 * (Forbes México / Beauty Intech); se usan notas de prensa reales sobre
 * Laboratoria en general (sin las de la campaña L'Oréal México).
 */
export const medios = {
  id: "medios",
  headline: "Conoce más sobre Laboratoria",
  subcopyBefore: "Nuestro impacto en la ",
  subcopyBold: "transformación profesional ",
  subcopyAfter: "de miles de mujeres también se cuenta en los medios.",
  ctaLabel: "Ir al artículo",
  articles: [
    {
      id: "infobae-ia",
      outlet: "Infobae Perú",
      label: "Prensa - 2026",
      title: "La IA no está reemplazando carreras, las está redefiniendo",
      excerpt:
        "Hoy en día, la tecnología se ha democratizado tanto que un director general, una estudiante universitaria y una programadora junior tienen acceso exactamente a las mismas herramientas de IA",
      url: "https://www.infobae.com/peru/2026/06/24/la-ia-no-esta-reemplazando-carreras-las-esta-redefiniendo/",
      image: { src: "/assets/secciones/medios/infobae.webp", alt: "Mujeres redefiniendo su carrera con inteligencia artificial" },
    },
    {
      id: "forbes-techo",
      outlet: "Forbes Perú",
      label: "Prensa - 2026",
      title: "Techo de cristal digital: El reto no es solo llegar, sino permanecer y liderar",
      excerpt:
        "El verdadero valor de romper este techo no es solo ver a más mujeres en la cima, sino consolidar equipos directivos más robustos...",
      url: "https://forbes.pe/red-forbes/2026-06-17/techo-de-cristal-digital-el-reto-no-es-solo-llegar-sino-permanecer-y-liderar/",
      image: { src: "/assets/secciones/medios/forbes.webp", alt: "Liderazgo femenino y visibilidad profesional" },
    },
    {
      id: "business-empresarial",
      outlet: "Business Empresarial",
      label: "Prensa - 2026",
      title: "Más mujeres en tecnología: la apuesta que está transformando el mercado laboral",
      excerpt:
        "Las mujeres representan una de las mayores reservas de capital humano para cubrir la creciente demanda de perfiles tecnológicos",
      url: "https://www.businessempresarial.com.pe/mas-mujeres-en-tecnologia-la-apuesta-que-esta-transformando-el-mercado-laboral/",
      image: { src: "/assets/secciones/medios/business-empresarial.webp", alt: "Perfil estratégico de mujeres en tecnología" },
    },
    {
      id: "dpl-reinventa",
      outlet: "DPL News",
      label: "Prensa - 2026",
      title: "Laboratoria reinventa su formación ante la IA: el futuro del empleo exige nuevas habilidades",
      excerpt:
        "Laboratoria transformó su modelo de formación para preparar a más mujeres ante el impacto de la IA en el empleo, con un programa gratuito enfocado en IA, habilidades digitales y upskilling.",
      url: "https://dplnews.com/laboratoria-formacion-ia-empleo-nuevas-habilidades/",
      image: { src: "/assets/secciones/medios/dpl.webp", alt: "Profesional sonriendo frente a una red de datos e iconos de habilidades" },
    },
    {
      id: "revista-economia",
      outlet: "Revista Economía",
      label: "Prensa - 2026",
      title: "Más mujeres en tecnología: la apuesta que está transformando el mercado laboral",
      excerpt: "La necesidad de impulsar iniciativas de formación e inserción laboral para mujeres es evidente.",
      url: "https://www.revistaeconomia.com/mas-mujeres-en-tecnologia-la-apuesta-que-esta-transformando-el-mercado-laboral/",
      image: { src: "/assets/secciones/medios/revista-economia.webp", alt: "Mujeres construyendo presencia profesional en tecnología" },
    },
    {
      id: "fast-company-evolucion",
      outlet: "Fast Company",
      label: "Prensa - 2026",
      title: "La evolución de Laboratoria beneficia a quienes más lo necesitan",
      excerpt:
        "La evolución de Laboratoria mejora su programa estrella y rompe la brecha económica para que más mujeres accedan a él.",
      url: "https://fastcompany.mx/2026/07/30/laboratoria-evolucion-superar-barreras-economicas-mujeres/",
      image: { src: "/assets/secciones/medios/fast-company-evolucion.jpg", alt: "Ilustración de profesionales frente a un fondo azul con iconos de empleabilidad" },
    },
    {
      id: "fast-company-ventaja",
      outlet: "Fast Company",
      label: "Prensa - 2026",
      title: "No llegaste tarde a la era de la IA: llegaste con ventaja",
      excerpt:
        "La inteligencia contextual no viene preinstalada en un LLM, sino que se cultiva con los años y las vivencias.",
      url: "https://fastcompany.mx/2026/07/01/no-llegaste-tarde-era-ia-llegaste-con-ventaja/",
      image: { src: "/assets/secciones/medios/fast-company-ventaja.webp", alt: "Competencias profesionales para la era de la IA" },
    },
  ],
} as const;

/** FAQ entregado por el cliente, con duración (6 semanas) y horarios ajustados a la retroalimentación de Amanda (Laboratoria). */
export const faq = {
  id: "faq",
  headline: "Preguntas frecuentes",
  items: [
    {
      id: "faq-1",
      question: "¿Quiénes pueden postular?",
      answer:
        "Mujeres de 18 a 40 años que vivan en la región Huánuco - Perú y tengan interés en fortalecer sus capacidades personales, profesionales y digitales.",
    },
    {
      id: "faq-2",
      question: "¿Necesito conocimientos previos de tecnología o IA?",
      answer:
        "No. Mujeres Tech Huánuco está diseñado para acompañarte en tus primeros pasos con herramientas digitales e inteligencia artificial. Aprenderás desde conceptos básicos hasta aplicaciones prácticas en tu vida cotidiana y profesional.",
    },
    {
      id: "faq-3",
      question: "¿Cómo será el proceso de selección?",
      answer:
        "Primero deberás completar el formulario de postulación. Luego, el equipo del programa evaluará las inscripciones según los requisitos y criterios de priorización establecidos. Las postulantes recibirán una comunicación sobre el resultado del proceso y los siguientes pasos.",
    },
    {
      id: "faq-4",
      question: "¿Cuántas mujeres participarán?",
      answer:
        "El programa Mujeres Tech Huánuco está diseñado para acompañar a entre 50 y 80 mujeres de Huánuco durante su proceso de formación.",
    },
    {
      id: "faq-5",
      question: "¿Cuánto dura el programa?",
      answer:
        "Mujeres Tech Huánuco tiene una duración de 6 semanas, con 36 horas de sesiones virtuales en vivo y 4 horas adicionales de mentorías grupales (40 horas de formación en total), además de recursos y actividades prácticas de aprendizaje.",
    },
    {
      id: "faq-6",
      question: "¿El programa es presencial o virtual?",
      answer:
        "La formación se realizará de manera virtual, a través de sesiones en vivo por Zoom. Además, se contempla una ceremonia presencial de cierre en la ciudad de Huánuco.",
    },
    {
      id: "faq-7",
      question: "¿Cuáles serán los horarios de las sesiones?",
      answer:
        "El programa se desarrollará del 19 de enero al 25 de febrero de 2027, con una duración de 6 semanas.\nLas sesiones se realizarán 3 veces por semana, los martes, miércoles y jueves, de 6:00 p. m. a 8:00 p. m., con una duración de 2 horas por sesión, sumando 6 horas semanales.\nLa formación será virtual, a través de sesiones en vivo por Zoom por lo que debes contar con conexión a internet.",
    },
    {
      id: "faq-8",
      question: "¿Tiene algún costo?",
      answer:
        "La iniciativa contempla becas para las participantes seleccionadas, gracias al proyecto Mujeres Tech Huánuco, impulsado por la Cámara de Comercio e Industrias de Huánuco junto con Laboratoria, en el marco de DER 2.0.",
    },
    {
      id: "faq-9",
      question: "¿Qué aprenderé durante el programa?",
      answer:
        "Aprenderás a reconocer tus fortalezas, fortalecer tu autoconfianza, identificar oportunidades profesionales y utilizar herramientas de inteligencia artificial en tareas y proyectos prácticos. También desarrollarás un proyecto aplicando lo aprendido.",
    },
    {
      id: "faq-10",
      question: "¿Tendré acompañamiento durante el programa?",
      answer:
        "Sí. Contarás con facilitadoras, coaches y espacios de aprendizaje junto a otras participantes. También podrás acceder a sesiones con profesionales de la industria tecnológica, de acuerdo con la programación.",
    },
    {
      id: "faq-11",
      question: "¿Qué sucede cuando termine el programa?",
      answer:
        "Además de participar en una ceremonia de cierre en Huánuco, podrás seguir vinculada con la comunidad de egresadas que se busca construir, para mantener conexiones y compartir oportunidades de crecimiento.",
    },
  ],
} as const;
