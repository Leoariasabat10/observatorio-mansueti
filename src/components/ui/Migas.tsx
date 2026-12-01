import { siteConfig } from "@site";

// BreadcrumbList JSON-LD only (no visible trail: the header already shows where you are).
// `ruta`: [name, path] pairs after Inicio, e.g. [["Actualidad", "/actualidad"], [titulo, `/actualidad/${slug}`]].
export function Migas({ ruta }: { ruta: [string, string][] }) {
  const ld = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [["Inicio", "/"] as [string, string], ...ruta].map(([name, path], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: `${siteConfig.url}${path === "/" ? "/" : path}`,
    })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />;
}
