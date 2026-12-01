// Single source for names, contacts and anything the client still has to confirm.
// Change values here; no component edits needed.

const PENDING = "[PENDIENTE CONFIRMACIÓN]";

// Final domain of the client. Change here only (metadata, sitemap, Open Graph read it).
// Domain lives in site.config.ts.

// Name and honoree as written in the official logo (assets-cliente/logo-observatorio-original.png).
// PENDIENTE: the logo reads "ASDTSS"; the brief says "ASUDETS". Logo spelling kept until confirmed.
export const observatorio = {
  name: "Observatorio de la Asociación Sudamericana de Derecho del Trabajo y la Seguridad Social",
  acronym: "ASDTSS",
  honoree: "Hugo Roberto Mansueti",
  shortName: "Observatorio ASDTSS",
  mission: "Análisis, investigación y formación en Derecho del Trabajo y de la Seguridad Social en Sudamérica.",
  copyrightYear: 2026,
};

export const contact = {
  email: "hugorobertomansueti@gmail.com",
  phoneDisplay: "314 407 5302",
  phoneHref: "tel:+573144075302",
  whatsapp: "https://wa.me/573144075302",
  address: ["Colombia"], // Client asked (2026-11-09) to show only the country, no street address
};

// Parent entity. The Observatorio belongs to the ASDTSS (confirmed 2026-11-03).
export const asociacion = {
  name: "Asociación Sudamericana de Derecho del Trabajo y de la Seguridad Social",
  acronym: "ASDTSS",
  // Page about the ASDTSS on this site (SEO brief 2026-12-01). Internal path, so links stay on this domain.
  url: "/asociacion",
  facebook: "https://www.facebook.com/ASDTSS",
  // Official ASDTSS profiles for the Organization JSON-LD (`sameAs`) and the /asociacion page.
  // TODO: paste each official URL; empty entries are left out of the page and the JSON-LD.
  sameAs: {
    facebook: "https://www.facebook.com/ASDTSS",
    instagram: "", // TODO: Instagram de la ASDTSS
    linkedin: "", // TODO: LinkedIn de la ASDTSS
    x: "", // TODO: X (Twitter) de la ASDTSS
    youtube: "", // TODO: YouTube de la ASDTSS
  },
  // TODO: confirm the ASDTSS uses the same contacts as the Observatorio (`contact` above). If not, add its own here.
};

// Only confirmed profiles. Add Instagram here when the client sends the link.
export const social = [
  { id: "facebook", label: "Facebook del Observatorio", href: "https://www.facebook.com/profile.php?id=61595918491051" },
] as const;

export const vicepresidenta = {
  name: "Juana María Montenegro Cantillo",
  title: "Dra.",
  role: "Vicepresidenta del Observatorio",
  photo: "/equipo/juana-montenegro.webp",
  photoSm: "/equipo/juana-montenegro-sm.webp",
};

// Vice president for Brazil, as indicated by the team (2026-11-21). Photo: PRIMER VICE.jfif.
// No title, institution or bio on purpose: none was provided. The acta lists him as Vicepresidente (Brasil) of the ASDTSS Junta Ejecutiva 2026-2028; that is a separate, documented role.
export const vicepresidente = {
  name: "Domingos Savios Zainaghi",
  role: "Vicepresidente del Observatorio por Brasil",
  photo: "/equipo/domingos-zainaghi.webp",
  photoSm: "/equipo/domingos-zainaghi-sm.webp",
};

// PENDIENTE — research team.
export const team = [
  { name: "Dra. Juana Montenegro", role: PENDING },
  { name: PENDING, role: PENDING },
];

export const nav = [
  { label: "Observatorio", href: "/" },
  { label: "Programa académico", href: "/programa-academico" },
  { label: "Trayectoria", href: "/trayectoria" },
  { label: "Actualidad", href: "/actualidad" },
  { label: "Publicaciones y Boletines", href: "/publicaciones" },
  { label: "Contacto", href: "#contacto" },
] as const;

// The two editorial sections. Names are exact (client brief 2026-11-21). They get their own row in the desktop header: they are too long for the main row.
// `corto`: label for the mobile quick-access row (pills under the header).
export const navSecciones = [
  { label: "Por país", corto: "Por país", href: "/paises" },
  { label: "Voces del Derecho del Trabajo Sudamérica", corto: "Voces del Derecho", href: "/voces" },
  { label: "Latitud Sudamericana: Pensamiento Jurídico", corto: "Latitud Sudamericana", href: "/latitud-sudamericana" },
  { label: "Agenda Laboral Internacional", corto: "Agenda Laboral", href: "/agenda-laboral-internacional" },
] as const;

// Mobile quick-access row: the editorial sections first (client request 2026-12-01), then the rest.
export const navRapida = [
  ...navSecciones.map(({ corto, href }) => ({ label: corto, href })),
  { label: "Actualidad", href: "/actualidad" },
  { label: "Programa académico", href: "/programa-academico" },
  { label: "Publicaciones", href: "/publicaciones" },
  { label: "Trayectoria", href: "/trayectoria" },
] as const;

export const legal = {
  disclaimer:
    "El Observatorio es una iniciativa académica. Sus análisis tienen fines de investigación y difusión y no constituyen asesoría jurídica.",
  // Ley 1581 de 2012 applies if domiciled in Colombia. PENDIENTE: confirm.
  habeasData:
    "Los datos personales suministrados se tratan conforme a la Ley 1581 de 2012 y solo para fines institucionales.",
};
