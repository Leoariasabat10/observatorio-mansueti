import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { asociacion, observatorio } from "@/config/observatorio";
import { Mark } from "@/components/brand/Mark";

// Bridge between the two institutions that share this domain. Each side shows the other one with its own identity and
// sends the visitor straight to its main sections; every link carries the transition type that sweeps the header in.
type Enlace = { label: string; nota: string; href: string };

function Puente({ id, oscuro, marca, titulo, texto, cta, href, tipo, enlaces }: {
  id: string; oscuro: boolean; marca: React.ReactNode; titulo: string; texto: string; cta: string; href: string; tipo: string; enlaces: Enlace[];
}) {
  const linea = oscuro ? "border-paper/15" : "border-rule";
  return (
    <section aria-labelledby={id} className={oscuro ? "noche grano relative overflow-hidden text-paper" : "graticula border-y border-rule bg-card"}>
      <div className="relative mx-auto grid max-w-7xl gap-10 px-5 py-16 lg:grid-cols-12 lg:gap-14 lg:px-8 lg:py-24">
        <div className="lg:col-span-5">
          {marca}
          <h2 id={id} className={`mt-6 font-display text-[clamp(1.9rem,3.4vw,3rem)] leading-[1.05] font-medium text-balance ${oscuro ? "" : "text-navy"}`}>{titulo}</h2>
          <p className={`mt-4 max-w-md text-lg leading-relaxed text-pretty ${oscuro ? "text-paper/80" : "text-muted"}`}>{texto}</p>
          <Link
            href={href}
            transitionTypes={[tipo]}
            className={`mt-8 inline-flex items-center gap-2 rounded-sm px-6 py-3.5 text-sm font-semibold transition-colors duration-200 ${oscuro ? "bg-paper text-navy hover:bg-white" : "bg-navy text-white hover:bg-blue"}`}
          >
            {cta}
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
        <ul className={`self-end border-t lg:col-span-7 ${linea}`}>
          {enlaces.map((e) => (
            <li key={e.href} className={`border-b ${linea}`}>
              <Link href={e.href} transitionTypes={[tipo]} className="group flex items-center justify-between gap-6 py-5">
                <span className="min-w-0">
                  <span className={`block font-display text-[1.45rem] leading-tight ${oscuro ? "" : "text-navy"}`}>{e.label}</span>
                  <span className={`mt-1 block text-sm ${oscuro ? "text-paper/70" : "text-muted"}`}>{e.nota}</span>
                </span>
                <ArrowRight className={`size-5 shrink-0 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none ${oscuro ? "text-gold" : "text-blue"}`} aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** On ASDTSS pages: the way into the Observatorio. */
export function PuenteObservatorio() {
  return (
    <Puente
      id="puente-observatorio"
      oscuro={false}
      tipo="a-observatorio"
      marca={
        <div className="flex items-center gap-4">
          <Mark className="h-14 w-auto" />
          <span className="border-l border-rule pl-4 text-sm leading-snug text-muted">
            Iniciativa de investigación
            <br />
            de la {asociacion.acronym}
          </span>
        </div>
      }
      titulo={observatorio.shortName}
      texto="Investigación, análisis y formación: sigue la legislación, el empleo y el derecho colectivo del trabajo en cada país de Sudamérica."
      cta="Ir al Observatorio"
      href="/"
      enlaces={[
        { label: "Programa académico", nota: "Sesiones en línea con especialistas de la región", href: "/programa-academico" },
        { label: "Actualidad", nota: "Novedades laborales por país, con su fuente", href: "/actualidad" },
        { label: "Publicaciones y boletines", nota: "Documentos y ediciones de Latitud Sudamericana", href: "/publicaciones" },
        { label: "Jóvenes", nota: "Para estudiantes y nuevos profesionales", href: "/jovenes" },
      ]}
    />
  );
}

/** On Observatorio pages: the way into the Asociación. */
export function PuenteAsociacion() {
  return (
    <Puente
      id="puente-asociacion"
      oscuro
      tipo="a-asociacion"
      marca={
        <div className="flex items-center gap-4">
          <span className="font-display text-[2.6rem] leading-none font-medium tracking-[0.02em] text-gold" translate="no">{asociacion.acronym}</span>
          <span className="border-l border-paper/20 pl-4 text-sm leading-snug text-paper/75">
            Entidad que impulsa
            <br />
            el Observatorio
          </span>
        </div>
      }
      titulo={asociacion.name}
      texto="La Asociación reúne a juristas de los países sudamericanos: organiza conferencias, conversatorios y congresos, y comparte la memoria de sus encuentros."
      cta="Entrar a la Asociación"
      href={asociacion.url}
      enlaces={[
        { label: "Actividades y eventos", nota: "Conferencias, conversatorios y comunicados", href: "/asociacion/actividades" },
        { label: "Nosotros", nota: "Historia, misión y Junta Ejecutiva", href: "/asociacion/nosotros" },
        { label: "Multimedia", nota: "Videos y fotografías de los encuentros", href: "/asociacion/multimedia" },
        { label: "Creación", nota: "Cómo nacieron la Asociación y el Observatorio", href: "/trayectoria" },
      ]}
    />
  );
}
