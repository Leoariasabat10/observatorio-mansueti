// Deployment settings. The only file to edit when the site moves to the client's domain or changes hands.
export const siteConfig = {
  // Final domain of the client, without trailing slash.
  url: "https://asociacionsudamericanaderechodeltrabajoydelaseguridadsocial.com",
  // Every date and time in the content is read as Bogotá time.
  timeZone: "America/Bogota",
  locale: "es-CO",
  // Google Search Console → Agregar propiedad → Prefijo de URL → método "Etiqueta HTML".
  // TODO: paste here ONLY the content value of the tag Google gives you (e.g. "AbC123..."), then rebuild and deploy.
  // Empty = no tag is printed. (If you verify by DNS record in Spaceship instead, leave it empty.)
  googleVerification: "" as string,
  // Credit in the footer. Leave name empty to hide it.
  agency: { name: "AGENCIA_NOMBRE", url: "AGENCIA_URL" },
} as const;
