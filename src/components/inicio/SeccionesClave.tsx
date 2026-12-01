import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { paisesConContenido } from "@/lib/por-pais";
import { getVoces } from "@/lib/voces";
import { getEdiciones } from "@/lib/latitud";
import { getAgenda } from "@/lib/agenda";
import { resumenes } from "@/lib/content";
import { participantes } from "@/content/participantes";

const dia = (f: string) => new Intl.DateTimeFormat("es-CO", { day: "numeric", month: "long", timeZone: "UTC" }).format(new Date(`${f}T12:00:00Z`));

// Home: the four editorial sections the client asked to see at once, each with its latest real item.
// Server component: everything is read at build time.
export function SeccionesClave({ hoy }: { hoy: string }) {
  const paises = paisesConContenido();
  const voces = getVoces();
  const voz = voces.find((v) => v.destacado) ?? voces[0];
  const edicion = getEdiciones()[0];
  const agenda = getAgenda();
  const proximo = agenda.filter((e) => (e.fechaFin ?? e.fecha) >= hoy).sort((a, b) => a.fecha.localeCompare(b.fecha))[0];
  // Next institutional activity (upcoming at build time); the browser keeps the build snapshot, rebuilt on each publish.
  const sesion = resumenes().filter((w) => !w.ejemplo && w.fecha >= hoy).sort((a, b) => a.start - b.start)[0];

  const tarjetas = [
    {
      href: "/paises",
      seccion: "Por país",
      titulo: `${paises.length} países con actividad`,
      detalle: paises.map((p) => p.nombre).join(" · "),
    },
    voz && {
      href: "/voces",
      seccion: "Voces del Derecho del Trabajo Sudamérica",
      titulo: voz.titulo,
      detalle: `${voz.persona}${voces.length > 1 ? ` · ${voces.length} videos` : ""}`,
    },
    edicion && {
      href: `/latitud-sudamericana/${edicion.slug}`,
      seccion: "Latitud Sudamericana: Pensamiento Jurídico",
      titulo: edicion.etiqueta,
      detalle: `${edicion.titulo} · ${edicion.articulos.length} países`,
    },
    {
      href: "/agenda-laboral-internacional",
      seccion: "Agenda Laboral Internacional",
      titulo: proximo ? proximo.nombre : `${agenda.length} encuentros registrados`,
      detalle: proximo ? `${dia(proximo.fecha)}${proximo.fechaFin && proximo.fechaFin !== proximo.fecha ? ` al ${dia(proximo.fechaFin)}` : ""}${proximo.ciudad ? ` · ${proximo.ciudad}` : " · virtual"}` : "Congresos y seminarios de la región",
    },
  ].filter((t): t is { href: string; seccion: string; titulo: string; detalle: string } => Boolean(t));

  return (
    <section aria-labelledby="portal-hoy" className="border-b border-rule bg-card">
      <div className="mx-auto max-w-7xl px-5 py-10 lg:px-8 lg:py-14">
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
          <h2 id="portal-hoy" className="font-display text-[clamp(1.7rem,3vw,2.5rem)] leading-tight text-navy">El portal hoy</h2>
          <p className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-muted">
            {sesion && (
              <span>
                Próxima actividad:{" "}
                <Link href={`/programa-academico/${sesion.slug}`} className="enlace">
                  <time dateTime={sesion.fecha}>{dia(sesion.fecha)}</time>, {sesion.formato ?? sesion.titulo}
                </Link>
              </span>
            )}
            <span className="tnum">{paises.length} países representados · {participantes.length} participantes con ficha</span>
          </p>
        </div>
        <ul className="mt-7 grid gap-px border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-4">
          {tarjetas.map((t) => (
            <li key={t.href} className="bg-card">
              <Link href={t.href} className="group flex h-full flex-col p-6 transition-colors hover:bg-paper">
                <p className="eyebrow text-blue">{t.seccion}</p>
                <p className="mt-4 flex-1 font-display text-[1.35rem] leading-snug text-navy group-hover:text-blue">{t.titulo}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted">{t.detalle}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-navy">
                  Entrar
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" aria-hidden />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
