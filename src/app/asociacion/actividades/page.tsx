import type { Metadata } from "next";
import { asociacion, ogAsociacion } from "@/config/observatorio";
import { getActividades } from "@/lib/asociacion";
import { TarjetaActividad } from "@/components/asociacion/Actividad";
import { Migas } from "@/components/ui/Migas";

const descripcion = `Conferencias, conversatorios, eventos, noticias y comunicados de la ${asociacion.name} (${asociacion.acronym}), en orden cronológico.`;

export const metadata: Metadata = {
  title: "Actividades, eventos y conferencias",
  description: descripcion,
  alternates: { canonical: "/asociacion/actividades" },
  openGraph: { ...ogAsociacion, title: `Actividades, eventos y conferencias | ${asociacion.acronym}`, description: descripcion, url: "/asociacion/actividades" },
};

export default function Actividades() {
  // ponytail: grouped by year only; add type filters (?tipo=) when the catalog passes ~15 entries.
  const porAnio = Map.groupBy(getActividades(), (a) => a.fecha.slice(0, 4));
  return (
    <>
      <Migas raiz={[asociacion.acronym, asociacion.url]} ruta={[["Actividades y eventos", "/asociacion/actividades"]]} />
      <section aria-labelledby="actividades-titulo" className="border-b border-rule bg-card">
        <div className="mx-auto max-w-7xl px-5 pt-14 pb-12 sm:pt-20 lg:px-8 lg:pb-16">
          <p className="eyebrow text-heritage">{asociacion.acronym} · Actividades</p>
          <h1 id="actividades-titulo" className="mt-5 max-w-4xl font-display text-[clamp(2.2rem,5vw,4rem)] leading-[1] text-balance text-navy">
            Actividades, eventos y conferencias de la Asociación
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
            Registro público de los encuentros académicos, conferencias, comunicados y participaciones institucionales de la {asociacion.acronym}.
          </p>
        </div>
      </section>
      <div className="bg-paper">
        <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-20">
          {porAnio.size === 0 && <p className="text-lg text-muted">Todavía no hay actividades publicadas.</p>}
          {[...porAnio].map(([anio, lista]) => (
            <section key={anio} aria-labelledby={`anio-${anio}`} className="mb-16 last:mb-0">
              <h2 id={`anio-${anio}`} className="tnum border-b border-rule pb-3 font-display text-4xl text-navy">{anio}</h2>
              <ul className="mt-8 grid gap-px border border-rule bg-rule md:grid-cols-2 lg:grid-cols-3">
                {lista.map((a) => (
                  <li key={a.slug}><TarjetaActividad a={a} /></li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
