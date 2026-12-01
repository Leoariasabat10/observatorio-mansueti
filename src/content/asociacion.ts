// Textos de la página /asociacion (brief SEO del 2026-12-01).
//
// TODO(REVISAR): BORRADORES. Los redactó la agencia a partir de la descripción del brief
// ("entidad académica y jurídica internacional dedicada al estudio, la investigación, el debate y la
// difusión del derecho laboral y los sistemas de protección social en América del Sur; organiza
// congresos, seminarios y cursos de formación"). La ASDTSS debe revisarlos y corregirlos.
// Los datos de fundación salen del acta (src/content/asdtss.ts), no son borrador.
// Nada aquí inventa cifras, sedes, teléfonos ni personas.

// Meta description de /asociacion: 140-160 caracteres, con el nombre completo y la sigla.
export const descripcion =
  "Sitio oficial de la Asociación Sudamericana de Derecho del Trabajo y de la Seguridad Social (ASDTSS): congresos, seminarios, investigación y formación laboral.";

// TODO(REVISAR) — Quiénes somos
export const quienesSomos = [
  "La Asociación Sudamericana de Derecho del Trabajo y de la Seguridad Social «Hugo Roberto Mansueti» (ASDTSS) es una entidad académica y jurídica internacional dedicada al estudio, la investigación, el debate y la difusión del derecho laboral y de los sistemas de protección social en América del Sur.",
  "Reúne a juristas, docentes e investigadores de los países sudamericanos que trabajan en el Derecho del Trabajo y de la Seguridad Social, y ofrece un espacio común para comparar las legislaciones de la región y discutir los cambios del mundo del trabajo.",
];

// TODO(REVISAR) — Misión y objetivos
export const mision =
  "Promover el estudio, la investigación y la difusión del Derecho del Trabajo y de la Seguridad Social en América del Sur, y servir de punto de encuentro entre quienes lo enseñan, lo investigan y lo aplican.";

export const objetivos = [
  "Impulsar la investigación comparada del derecho laboral y de la seguridad social de los países sudamericanos.",
  "Organizar congresos, seminarios y cursos de formación para profesionales, docentes y estudiantes.",
  "Abrir el debate académico sobre los cambios del trabajo: empleo, nuevas formas de contratación, tecnología y protección social.",
  "Difundir estudios, publicaciones y actividades de sus miembros, entre otros medios a través de su Observatorio.",
];

// TODO(REVISAR) — Actividades y congresos. Cada tarjeta enlaza a una sección real del sitio cuando existe.
export const actividades: { titulo: string; texto: string; href?: string; enlace?: string }[] = [
  {
    titulo: "Congresos",
    texto: "Encuentros regionales en los que juristas de América del Sur presentan y discuten investigaciones sobre derecho del trabajo y seguridad social.",
  },
  {
    titulo: "Seminarios y conversatorios",
    texto: "Sesiones académicas, presenciales o virtuales, con ponentes de varios países sobre temas laborales de actualidad.",
    href: "/programa-academico",
    enlace: "Ver el programa académico",
  },
  {
    titulo: "Cursos de formación",
    texto: "Programas de formación para profesionales, docentes y estudiantes interesados en el derecho laboral y la protección social.",
  },
  {
    titulo: "Observatorio",
    texto: "Iniciativa de análisis, investigación y formación de la Asociación, que sigue los eventos, debates y decisiones del mundo del trabajo en la región.",
    href: "/",
    enlace: "Ir al Observatorio ASDTSS",
  },
];
