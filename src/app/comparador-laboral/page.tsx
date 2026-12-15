import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@site";
import { asociacion, contact, observatorio } from "@/config/observatorio";
import data from "@/content/comparador.json";
import { paisesConContenido } from "@/lib/por-pais";
import { paises } from "@/lib/paises";
import { Migas } from "@/components/ui/Migas";

type Dato = { texto: string; norma: string; nota?: string; url: string; fuente: string; porConfirmar?: boolean };

const indicadores = [
  { id: "salarioMinimo", ancla: "salario-minimo", titulo: "Salario mínimo", detalle: "Valor mensual vigente, en moneda de cada país." },
  { id: "jornada", ancla: "jornada", titulo: "Jornada semanal máxima", detalle: "Tope ordinario del régimen general del sector privado." },
  { id: "vacaciones", ancla: "vacaciones", titulo: "Vacaciones", detalle: "Mínimo legal después del primer año de servicio." },
  { id: "maternidad", ancla: "maternidad", titulo: "Licencia de maternidad", detalle: "Duración legal del descanso remunerado." },
  { id: "aguinaldo", ancla: "aguinaldo", titulo: "Aguinaldo o equivalente", detalle: "Prestación anual adicional; el nombre cambia según el país." },
] as const;

const filas = (Object.entries(data.paises) as [string, Record<string, Dato>][]).sort(([a], [b]) => paises[a].nombre.localeCompare(paises[b].nombre, "es"));
const corte = new Intl.DateTimeFormat("es-CO", { dateStyle: "long", timeZone: "UTC" }).format(new Date(data.corte));
const descripcion = "Salario mínimo, jornada, vacaciones, licencia de maternidad y aguinaldo en diez países de Sudamérica, con la norma y la fuente de cada dato.";

export const metadata: Metadata = {
  title: "Comparador laboral de Sudamérica",
  description: descripcion,
  alternates: { canonical: "/comparador-laboral" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Dataset",
  name: "Comparador laboral de Sudamérica",
  description: descripcion,
  url: `${siteConfig.url}/comparador-laboral`,
  dateModified: data.corte,
  inLanguage: "es",
  isAccessibleForFree: true,
  spatialCoverage: filas.map(([c]) => paises[c].nombre),
  variableMeasured: indicadores.map((i) => i.titulo),
  creator: { "@type": "ResearchOrganization", "@id": `${siteConfig.url}/#observatorio`, name: observatorio.name },
};

export default function Comparador() {
  const slugs = new Map(paisesConContenido().map((p) => [p.codigo, p.slug]));
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Migas ruta={[["Comparador laboral", "/comparador-laboral"]]} />
      <section aria-labelledby="comparador-titulo" className="graticula border-b border-rule bg-card">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 pt-14 pb-12 sm:pt-20 lg:grid-cols-12 lg:items-end lg:gap-10 lg:px-8 lg:pt-24 lg:pb-16">
          <h1 id="comparador-titulo" className="font-display text-[clamp(2.75rem,7.4vw,5.5rem)] leading-[0.92] tracking-[-0.025em] text-balance text-navy lg:col-span-8">
            Comparador laboral de Sudamérica
          </h1>
          <div className="lg:col-span-4 lg:border-l lg:border-rule lg:pl-8">
            <p className="max-w-sm text-lg leading-relaxed text-muted">Cinco reglas básicas del trabajo en diez países, con su norma y su fuente.</p>
            <p className="mt-4 text-sm font-semibold text-navy">
              Datos consultados el <time dateTime={data.corte}>{corte}</time>
            </p>
          </div>
        </div>
        <nav aria-label="Indicadores" className="mx-auto max-w-7xl px-5 pb-8 lg:px-8">
          <ul className="flex flex-wrap gap-x-7 gap-y-3">
            {indicadores.map((i) => (
              <li key={i.id}>
                <a href={`#${i.ancla}`} className="enlace text-sm font-semibold text-blue">{i.titulo}</a>
              </li>
            ))}
          </ul>
        </nav>
      </section>

      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        {indicadores.map((i) => (
          <section key={i.id} id={i.ancla} aria-labelledby={`${i.ancla}-titulo`} className="grid scroll-mt-20 gap-8 border-b border-rule py-14 sm:py-20 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <h2 id={`${i.ancla}-titulo`} className="font-display text-[clamp(1.9rem,3.2vw,2.75rem)] leading-[1.05] text-balance text-navy">{i.titulo}</h2>
                <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">{i.detalle}</p>
              </div>
            </div>
            <table className="w-full border-t border-navy text-left lg:col-span-8">
              <caption className="sr-only">{i.titulo} por país, consultado el {corte}</caption>
              <thead className="sr-only">
                <tr>
                  <th scope="col">País</th>
                  <th scope="col">Regla vigente y norma</th>
                </tr>
              </thead>
              <tbody>
                {filas.map(([c, datos]) => {
                  const d = datos[i.id];
                  const slug = slugs.get(c);
                  return (
                    <tr key={c} className="border-b border-rule align-top">
                      <th scope="row" className="w-[6.5rem] py-5 pr-4 text-sm font-semibold text-navy sm:w-40 sm:text-base">
                        {slug ? <Link href={`/paises/${slug}`} className="hover:text-blue hover:underline hover:underline-offset-4">{paises[c].nombre}</Link> : paises[c].nombre}
                      </th>
                      <td className="py-5">
                        <p className="tnum font-serif text-xl leading-snug text-navy">{d.texto}</p>
                        {d.nota && <p className="mt-1.5 text-sm leading-relaxed text-navy">{d.nota}</p>}
                        <p className="mt-2 text-xs leading-relaxed text-muted">
                          {d.norma}.{" "}
                          <a href={d.url} target="_blank" rel="noopener" className="text-blue underline underline-offset-2 [overflow-wrap:anywhere]">
                            Fuente: {d.fuente}
                          </a>
                          {d.porConfirmar && <span className="font-semibold text-heritage"> · Por cotejar con el texto oficial vigente</span>}
                        </p>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </section>
        ))}

        <section aria-labelledby="metodo" className="grid gap-8 py-14 sm:py-20 lg:grid-cols-12 lg:gap-10">
          <h2 id="metodo" className="font-display text-[clamp(1.9rem,3.2vw,2.75rem)] leading-[1.05] text-navy lg:col-span-4">Cómo leer estos datos</h2>
          <div className="max-w-[42em] space-y-4 leading-relaxed text-muted lg:col-span-8">
            <p>
              Es la regla general del sector privado. Cada país tiene excepciones por actividad, antigüedad, tamaño de la empresa o convenio colectivo. Los salarios están en moneda local y no se deben comparar sin convertirlos.
            </p>
            <p>
              Cuando la fuente es una guía, una copia no oficial o una nota de prensa, el dato aparece marcado como «Por cotejar con el texto oficial vigente». El comparador es informativo y no constituye asesoría jurídica.
            </p>
            <p>
              ¿Encontró un cambio o un error? Escriba a <a href={`mailto:${contact.email}?subject=Comparador%20laboral`} className="text-blue underline underline-offset-2">la {asociacion.acronym}</a> con la norma y lo corregiremos.
            </p>
          </div>
        </section>
      </div>
    </>
  );
}
