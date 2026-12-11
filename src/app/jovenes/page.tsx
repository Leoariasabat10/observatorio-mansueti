import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Mail, MessageCircle } from "lucide-react";
import { contact } from "@/config/observatorio";
import { Migas } from "@/components/ui/Migas";

export const metadata: Metadata = {
  title: "Jóvenes",
  description:
    "Para estudiantes de Derecho, recién egresados y jóvenes profesionales: por dónde empezar en el Derecho del Trabajo y de la Seguridad Social en Sudamérica con el Observatorio ASDTSS.",
  alternates: { canonical: "/jovenes" },
};

// Only links to sections that already exist. A youth-specific program (semillero, convocatoria, concurso) goes here once the client confirms it.
const rutas = [
  { n: "01", titulo: "Asista a las sesiones", texto: "Conferencias y conversatorios en línea con especialistas de varios países de Sudamérica.", href: "/programa-academico", cta: "Ver el programa académico" },
  { n: "02", titulo: "Compare la ley de cada país", texto: "Normas, análisis y contenido organizado por país para entender cómo cambia el derecho laboral en la región.", href: "/paises", cta: "Explorar por país" },
  { n: "03", titulo: "Escuche a quienes ejercen", texto: "Exposiciones y entrevistas en video con juristas del Derecho del Trabajo en Sudamérica.", href: "/voces", cta: "Ir a Voces del Derecho" },
  { n: "04", titulo: "Lea y cite", texto: "Boletines, publicaciones y ediciones de Latitud Sudamericana para sus trabajos, monografías y tesis.", href: "/publicaciones", cta: "Ver publicaciones" },
  { n: "05", titulo: "Encuentre congresos", texto: "Seminarios y encuentros internacionales donde presentar ponencias y ampliar su red profesional.", href: "/agenda-laboral-internacional", cta: "Ver la agenda internacional" },
];

export default function Jovenes() {
  return (
    <>
      <Migas ruta={[["Jóvenes", "/jovenes"]]} />
      <section aria-labelledby="jovenes-titulo" className="graticula border-b border-rule bg-card">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 pt-14 pb-12 sm:pt-20 lg:grid-cols-12 lg:items-end lg:gap-10 lg:px-8 lg:pt-24 lg:pb-16">
          <div className="lg:col-span-8">
            <p className="text-sm font-semibold tracking-[0.14em] text-blue uppercase">Estudiantes y nuevos profesionales</p>
            <h1 id="jovenes-titulo" className="mt-4 font-display text-[clamp(2.6rem,6.4vw,6rem)] leading-[0.95] tracking-[-0.02em] text-balance text-navy">
              El trabajo del futuro se piensa hoy
            </h1>
          </div>
          <p className="max-w-sm text-lg leading-relaxed text-muted lg:col-span-4 lg:border-l lg:border-rule lg:pl-8">
            Si estudia Derecho, acaba de graduarse o empieza su carrera en el Derecho del Trabajo y de la Seguridad Social, este es su punto de partida en
            el Observatorio.
          </p>
        </div>
      </section>

      <section aria-labelledby="rutas-titulo" className="bg-paper">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:py-20 lg:px-8">
          <h2 id="rutas-titulo" className="font-display text-[clamp(1.9rem,3.4vw,2.75rem)] leading-[1.08] text-balance text-navy">
            Por dónde empezar
          </h2>
          <ol className="revelar-hijos mt-10 grid gap-px overflow-hidden rounded-sm border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-3">
            {rutas.map((r) => (
              <li key={r.href} className="flex flex-col bg-card p-7">
                <span className="font-display text-3xl text-blue" aria-hidden>
                  {r.n}
                </span>
                <h3 className="mt-4 text-lg font-semibold text-navy">{r.titulo}</h3>
                <p className="mt-2 flex-1 leading-relaxed text-muted">{r.texto}</p>
                <Link href={r.href} className="enlace mt-6 inline-flex items-center gap-2 self-start text-sm font-semibold text-navy">
                  {r.cta}
                  <ArrowRight className="size-4" aria-hidden />
                </Link>
              </li>
            ))}
            <li className="noche flex flex-col p-7 text-white">
              <h3 id="participe-titulo" className="font-display text-[1.9rem] leading-[1.08] font-medium">¿Quiere participar?</h3>
              <p className="mt-3 flex-1 leading-relaxed text-white/80">
                Cuéntenos qué estudia, desde qué país nos escribe y qué tema le interesa. El equipo del Observatorio le indicará cómo sumarse a las
                actividades.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
                <a href={contact.whatsapp} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-sm bg-white px-5 py-3 text-sm font-semibold text-navy transition-colors duration-200 hover:bg-sky">
                  <MessageCircle className="size-4" aria-hidden />
                  WhatsApp
                </a>
                <a href={`mailto:${contact.email}?subject=J%C3%B3venes%3A%20quiero%20participar`} className="inline-flex items-center gap-2 text-sm font-semibold text-white underline underline-offset-4 hover:text-sky">
                  <Mail className="size-4" aria-hidden />
                  Enviar un correo
                </a>
              </div>
            </li>
          </ol>
        </div>
      </section>

    </>
  );
}
