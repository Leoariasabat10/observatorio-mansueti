import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import { asociacion, contact, observatorio } from "@/config/observatorio";
import { resumenesActualidad } from "@/lib/actualidad";
import { ListaActualidad } from "@/components/actualidad/ListaActualidad";

const EJE = "seguridad-social";

// One "Seguridad social" tab for both identities: same real content (entries tagged with the eje), voice and accent per entity.
// Only links to sections that exist; no figures or claims of its own.
export function SeguridadSocial({ enAsociacion = false }: { enAsociacion?: boolean }) {
  const novedades = resumenesActualidad().filter((n) => n.eje === EJE);
  const acento = enAsociacion ? "text-heritage" : "text-blue";
  const rutas = [
    { titulo: "Publicaciones y boletines", texto: "Boletines y documentos del eje de seguridad social.", href: `/publicaciones?eje=${EJE}` },
    { titulo: "Programa académico", texto: "Conferencias y conversatorios sobre pensiones, salud y protección social.", href: `/programa-academico?eje=${EJE}` },
    { titulo: "Comparador laboral", texto: "Normas laborales de cada país de Sudamérica, lado a lado y con su fuente.", href: "/comparador-laboral" },
  ];

  return (
    <>
      <section aria-labelledby="ss-titulo" className={`border-b border-rule bg-card ${enAsociacion ? "" : "graticula"}`}>
        <div className="mx-auto grid max-w-7xl gap-8 px-5 pt-14 pb-12 sm:pt-20 lg:grid-cols-12 lg:items-end lg:gap-10 lg:px-8 lg:pt-24 lg:pb-16">
          <div className="lg:col-span-8">
            <p className={`eyebrow ${acento}`}>{enAsociacion ? `${asociacion.acronym} · Seguridad social` : "Eje temático"}</p>
            <h1 id="ss-titulo" className="mt-4 font-display text-[clamp(2.6rem,6.4vw,6rem)] leading-[0.95] tracking-[-0.02em] text-balance text-navy">
              Seguridad social
            </h1>
          </div>
          <p className="max-w-sm text-lg leading-relaxed text-muted lg:col-span-4 lg:border-l lg:border-rule lg:pl-8">
            {enAsociacion
              ? `Pensiones, salud, riesgos laborales y protección social en Sudamérica: el seguimiento que la ${asociacion.acronym} y su ${observatorio.shortName} hacen de las reformas de la región.`
              : "Pensiones, salud, riesgos laborales y protección social: reformas, fallos y debates de la región, cada uno con su fuente."}
          </p>
        </div>
      </section>

      <div className="bg-paper">
        <section aria-labelledby="ss-novedades">
          <h2 id="ss-novedades" className="sr-only">Novedades de seguridad social</h2>
          <ListaActualidad novedades={novedades} />
        </section>

        <section aria-labelledby="ss-rutas" className="border-t border-rule bg-card">
          <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-20">
            <h2 id="ss-rutas" className="font-display text-[clamp(1.9rem,3.4vw,2.75rem)] leading-[1.08] text-balance text-navy">Siga el tema en el sitio</h2>
            <ul className="mt-10 grid gap-px overflow-hidden rounded-sm border border-rule bg-rule md:grid-cols-2 lg:grid-cols-4">
              {rutas.map((r) => (
                <li key={r.href} className="flex flex-col bg-card p-7">
                  <h3 className="text-lg font-semibold text-navy">{r.titulo}</h3>
                  <p className="mt-2 flex-1 leading-relaxed text-muted">{r.texto}</p>
                  <Link href={r.href} className="enlace mt-6 inline-flex items-center gap-2 self-start text-sm font-semibold text-navy">
                    Ver
                    <ArrowRight className="size-4" aria-hidden />
                  </Link>
                </li>
              ))}
              <li className="noche flex flex-col p-7 text-white">
                <h3 className="font-display text-[1.7rem] leading-[1.08] font-medium">¿Tiene un aporte?</h3>
                <p className="mt-3 flex-1 leading-relaxed text-white/80">Envíe su artículo, fallo o propuesta de conferencia sobre seguridad social.</p>
                <a href={`mailto:${contact.email}?subject=Seguridad%20social%3A%20aporte`} className="mt-6 inline-flex items-center gap-2 self-start text-sm font-semibold text-white underline underline-offset-4 hover:text-sky">
                  <Mail className="size-4" aria-hidden />
                  Escribir un correo
                </a>
              </li>
            </ul>
            <p className="mt-6 flex items-center gap-1.5 text-sm text-muted">
              <ArrowUpRight className="size-4" aria-hidden />
              Cada nota enlaza a la publicación original en Facebook.
            </p>
          </div>
        </section>
      </div>
    </>
  );
}
