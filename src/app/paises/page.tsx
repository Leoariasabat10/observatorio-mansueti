import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { asociacion } from "@/config/observatorio";
import { paisesConContenido } from "@/lib/por-pais";
import { Migas } from "@/components/ui/Migas";

export const metadata: Metadata = {
  title: "Por país",
  description: `Derecho del Trabajo en Sudamérica, país por país: delegados de la ${asociacion.acronym}, ponencias, análisis de Latitud Sudamericana, actualidad laboral y agenda de Argentina, Bolivia, Brasil, Colombia, Ecuador, Paraguay, Perú y más.`,
  alternates: { canonical: "/paises" },
};

const cuenta = (n: number, uno: string, varios: string) => (n ? `${n} ${n === 1 ? uno : varios}` : null);

export default function Paises() {
  const lista = paisesConContenido();
  return (
    <>
      <Migas ruta={[["Por país", "/paises"]]} />
      <section aria-labelledby="paises-titulo" className="graticula border-b border-rule bg-card">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 pt-14 pb-12 sm:pt-20 lg:grid-cols-12 lg:items-end lg:gap-10 lg:px-8 lg:pt-24 lg:pb-16">
          <h1 id="paises-titulo" className="font-display text-[clamp(3rem,8.6vw,6rem)] leading-[0.9] tracking-[-0.025em] text-balance text-navy lg:col-span-8">
            Por país
          </h1>
          <p className="max-w-sm text-lg leading-relaxed text-muted lg:col-span-4 lg:border-l lg:border-rule lg:pl-8">
            La {asociacion.acronym} reúne a juristas de toda Sudamérica. Explore, país por país, sus delegados, ponencias, análisis y actualidad laboral.
          </p>
        </div>
      </section>
      <div className="bg-paper">
        <ul className="mx-auto grid max-w-7xl gap-px border-x border-rule bg-rule px-0 sm:grid-cols-2 lg:grid-cols-3">
          {lista.map((p) => {
            const d = p.datos;
            const resumen = [
              cuenta(d.participantes.length + d.delegados.length, "participante", "participantes"),
              cuenta(d.ponencias.length, "ponencia", "ponencias"),
              cuenta(d.latitud.length, "análisis", "análisis"),
              cuenta(d.actualidad.length, "noticia", "noticias"),
              cuenta(d.voces.length, "video", "videos"),
              cuenta(d.agenda.length, "evento", "eventos"),
            ].filter(Boolean);
            return (
              <li key={p.codigo} className="bg-card">
                <Link href={`/paises/${p.slug}`} className="group flex h-full flex-col p-7 transition-colors hover:bg-paper lg:p-8">
                  <h2 className="font-display text-[clamp(1.8rem,2.6vw,2.4rem)] leading-none text-navy">{p.nombre}</h2>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-muted">{resumen.join(" · ")}</p>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-blue">
                    Ver {p.nombre}
                    <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" aria-hidden />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}
