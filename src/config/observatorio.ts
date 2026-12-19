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
  // Official ASDTSS profiles (Organization JSON-LD `sameAs` and /asociacion). Checked on Facebook > Información
  // on 2026-12-02: the page lists no other network, email or phone, so only Facebook is published and the
  // ASDTSS shares the Observatorio's contacts (`contact` above). Add a network here when it exists.
  sameAs: {
    facebook: "https://www.facebook.com/ASDTSS",
  } as Record<string, string>,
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
  { label: "Creación", href: "/trayectoria" },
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
  { label: "Jóvenes", corto: "Jóvenes", href: "/jovenes" },
  { label: "Seguridad Social", corto: "Seguridad Social", href: "/seguridad-social" },
] as const;

// Navegación propia de la Asociación: el encabezado la usa en /asociacion/* (identidad separada del Observatorio).
export const navAsociacion = [
  { label: "La Asociación", href: "/asociacion" },
  { label: "Nosotros", href: "/asociacion/nosotros" },
  { label: "Actividades y eventos", href: "/asociacion/actividades" },
  { label: "Multimedia", href: "/asociacion/multimedia" },
  { label: "Seguridad Social", href: "/asociacion/seguridad-social" },
  { label: "Creación", href: "/trayectoria" },
  { label: "Contacto", href: "/asociacion#contacto-asociacion" },
] as const;

// Pages that belong to the ASDTSS (not to the Observatorio): header and footer switch identity here.
// /trayectoria is the ASDTSS's own history (acta fundacional), so it lives with the Asociación.
export const esAsociacion = (pathname: string) => pathname.startsWith("/asociacion") || pathname === "/trayectoria";

// Open Graph shared by every ASDTSS page that sets its own openGraph (a page-level openGraph replaces the segment's image).
export const ogAsociacion = {
  siteName: "ASDTSS",
  images: [{ url: "/asociacion/opengraph-image.jpg", width: 1200, height: 630, alt: "Asociación Sudamericana de Derecho del Trabajo y de la Seguridad Social (ASDTSS)" }],
};

// Mobile quick-access row: the editorial sections first (client request 2026-12-01), then the rest.
export const navRapida = [
  ...navSecciones.map(({ corto, href }) => ({ label: corto, href })),
  { label: "Comparador laboral", href: "/comparador-laboral" },
  { label: "Actualidad", href: "/actualidad" },
  { label: "Programa académico", href: "/programa-academico" },
  { label: "Publicaciones", href: "/publicaciones" },
  { label: "Creación", href: "/trayectoria" },
] as const;

export const legal = {
  disclaimer:
    "El Observatorio es una iniciativa académica. Sus análisis tienen fines de investigación y difusión y no constituyen asesoría jurídica.",
  // Ley 1581 de 2012 applies if domiciled in Colombia. PENDIENTE: confirm.
  habeasData:
    "Los datos personales suministrados se tratan conforme a la Ley 1581 de 2012 y solo para fines institucionales.",
};
