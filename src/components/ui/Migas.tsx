import { siteConfig } from "@site";

// BreadcrumbList JSON-LD only (no visible trail: the header already shows where you are).
// `ruta`: [name, path] pairs after Inicio, e.g. [["Actualidad", "/actualidad"], [titulo, `/actualidad/${slug}`]].
// `raiz`: first crumb. The Asociación's pages start at the Asociación (["ASDTSS", "/asociacion"]), not at the Observatorio home.
export function Migas({ ruta, raiz = ["Inicio", "/"] }: { ruta: [string, string][]; raiz?: [string, string] }) {
  const ld = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [raiz, ...ruta].map(([name, path], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: `${siteConfig.url}${path === "/" ? "/" : path}`,
    })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />;
}
