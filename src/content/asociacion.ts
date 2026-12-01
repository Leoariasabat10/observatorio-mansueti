// Textos de la página /asociacion. Cada afirmación tiene fuente:
// - Acta fundacional (Asunción, 20 de agosto de 2026): constitución, países, nombre, Junta Ejecutiva, actividades propuestas.
// - Facebook de la ASDTSS, 18 de noviembre de 2026 (Dirección Académica, bienvenida del presidente): fines académicos.
// - Actividades publicadas en este sitio: programa académico, Latitud Sudamericana, agenda, Observatorio.
// La página de Facebook no tiene descripción institucional, correo ni teléfono propios (revisado el 2 de diciembre de 2026).

// Meta description de /asociacion: 140-160 caracteres, con el nombre completo y la sigla.
export const descripcion =
  "Sitio oficial de la Asociación Sudamericana de Derecho del Trabajo y de la Seguridad Social (ASDTSS): congresos, seminarios, investigación y formación laboral.";

export const quienesSomos = [
  "La Asociación Sudamericana de Derecho del Trabajo y de la Seguridad Social «Hugo Roberto Mansueti» (ASDTSS) es una entidad académica y jurídica internacional dedicada al estudio, la investigación, el debate y la difusión del derecho laboral y de los sistemas de protección social en América del Sur.",
  "Fue constituida por los delegados de los países sudamericanos de la Asociación Iberoamericana de Derecho del Trabajo y de la Seguridad Social «Guillermo Cabanellas», que decidieron por unanimidad crearla y darle el nombre del jurista Hugo Roberto Mansueti.",
];

export const mision =
  "Reunir en torno a la academia a quienes estudian, enseñan y aplican el Derecho del Trabajo y de la Seguridad Social en Sudamérica, para el intercambio de reflexiones jurídicas, la investigación y la construcción colectiva del conocimiento.";

export const objetivos = [
  "Analizar de forma comparada las legislaciones laborales y de seguridad social de los países sudamericanos.",
  "Organizar encuentros académicos, conversatorios y congresos con juristas de la región.",
  "Difundir la actualidad laboral sudamericana a través de su Observatorio y de la publicación Latitud Sudamericana: Pensamiento Jurídico.",
  "Impulsar actividades académicas en los países miembros, como las propuestas en el acta fundacional para Argentina, Brasil, Bolivia y Colombia.",
];

// Cada tarjeta enlaza a una sección real del sitio.
export const actividades: { titulo: string; texto: string; href?: string; enlace?: string }[] = [
  {
    titulo: "Encuentros académicos",
    texto: "Conversatorios virtuales con ponentes de varios países. El primero, el 4 de diciembre de 2026, compara la prestación de fin de año en nueve países de Sudamérica.",
    href: "/programa-academico",
    enlace: "Ver el programa académico",
  },
  {
    titulo: "Congresos",
    texto: "Participación de sus miembros en congresos internacionales de la especialidad, en Sudamérica, Centroamérica y el resto del mundo.",
    href: "/agenda-laboral-internacional",
    enlace: "Ver la agenda internacional",
  },
  {
    titulo: "Latitud Sudamericana",
    texto: "Publicación de la Asociación con la actualización de noticias laborales de cada país de Sudamérica.",
    href: "/latitud-sudamericana",
    enlace: "Leer Latitud Sudamericana",
  },
  {
    titulo: "Observatorio",
    texto: "Iniciativa de análisis, investigación y formación de la Asociación, que sigue los eventos, debates y decisiones del mundo del trabajo en la región.",
    href: "/",
    enlace: "Ir al Observatorio ASDTSS",
  },
];
