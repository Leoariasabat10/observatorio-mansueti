import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { asociacion } from "@/config/observatorio";
import { TIPOS } from "@/lib/voces-tipos";
import { datosPais, paisesConContenido } from "@/lib/por-pais";
import { Migas } from "@/components/ui/Migas";
import { TarjetaPersona } from "@/components/ui/TarjetaPersona";

export const dynamicParams = false;
export const generateStaticParams = () => paisesConContenido().map((p) => ({ pais: p.slug }));

const buscar = (slug: string) => paisesConContenido().find((p) => p.slug === slug);

export async function generateMetadata({ params }: PageProps<"/paises/[pais]">): Promise<Metadata> {
  const p = buscar((await params).pais);
  if (!p) return {};
  return {
    title: `${p.nombre}: Derecho del Trabajo y Seguridad Social`,
    description: `Derecho del Trabajo y de la Seguridad Social en ${p.nombre}: lo que la ${asociacion.acronym} y su Observatorio han publicado sobre el país.`,
    alternates: { canonical: `/paises/${p.slug}` },
    // A country with a single item is a thin page: reachable, not indexed (programmatic SEO).
    ...(p.datos.total < 2 && { robots: { index: false, follow: true } }),
  };
}

const dia = (f: string) => new Intl.DateTimeFormat("es-CO", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${f}T12:00:00Z`));
const h2 = "font-display text-[clamp(1.7rem,3vw,2.6rem)] leading-[1.05] text-navy";

export default async function Pais({ params }: PageProps<"/paises/[pais]">) {
  const p = buscar((await params).pais);
  if (!p) notFound();
  const d = datosPais(p.codigo);
  const otros = paisesConContenido().filter((x) => x.codigo !== p.codigo);

  return (
    <>
      <Migas ruta={[["Por país", "/paises"], [p.nombre, `/paises/${p.slug}`]]} />
      <section aria-labelledby="pais-titulo" className="graticula border-b border-rule bg-card">
        <div className="mx-auto max-w-7xl px-5 pt-14 pb-12 sm:pt-20 lg:px-8 lg:pt-24 lg:pb-16">
          <Link href="/paises" className="enlace text-sm">Todos los países</Link>
          <h1 id="pais-titulo" className="mt-5 font-display text-[clamp(3rem,8.6vw,6rem)] leading-[0.9] tracking-[-0.025em] text-navy">
            {p.nombre}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
            Delegados, ponencias, análisis y actualidad del Derecho del Trabajo y de la Seguridad Social de {p.nombre} en la {asociacion.acronym}.
          </p>
        </div>
      </section>

      <div className="bg-paper">
        <div className="mx-auto max-w-7xl space-y-16 px-5 py-14 lg:space-y-20 lg:px-8 lg:py-20">
          {(d.participantes.length > 0 || d.delegados.length > 0) && (
            <section aria-labelledby="participantes">
              <h2 id="participantes" className={h2}>Participantes de {p.nombre}</h2>
              <p className="mt-3 text-muted">Cargos según el acta fundacional de la Asociación (Asunción, 20 de agosto de 2026) y el programa académico.</p>
              {d.participantes.length > 0 && (
                <ul className="mt-8 grid grid-cols-2 gap-px border border-rule bg-rule sm:grid-cols-3 lg:grid-cols-4">
                  {d.participantes.map((x) => (
                    <li key={x.id}>
                      <TarjetaPersona p={x} />
                    </li>
                  ))}
                </ul>
              )}
              {d.delegados.length > 0 && (
                <div className="mt-8">
                  <h3 className="eyebrow text-blue">{d.participantes.length ? "Otros miembros fundadores" : "Miembros fundadores"}</h3>
                  <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-2">
                    {d.delegados.map((m) => (
                      <li key={m.nombre} className="text-navy">
                        <span className="font-semibold">{m.nombre}</span>
                        {m.cargo && <span className="text-sm text-muted">, {m.cargo} de la Junta Ejecutiva</span>}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          )}

          {d.latitud.length > 0 && (
            <section aria-labelledby="latitud">
              <h2 id="latitud" className={h2}>Latitud Sudamericana: Pensamiento Jurídico</h2>
              <ul className="mt-8 grid gap-8 md:grid-cols-2">
                {d.latitud.map((a) => (
                  <li key={a.edicion.slug + a.titulo}>
                    <Link href={`/latitud-sudamericana/${a.edicion.slug}`} className="group block">
                      <Image src={a.imagen} alt={`Lámina de ${p.nombre}: ${a.titulo}.`} width={1599} height={899} sizes="(min-width: 768px) 560px, 92vw" className="h-auto w-full rounded-sm border border-rule" />
                      <p className="mt-4 text-sm text-muted">{a.edicion.etiqueta}</p>
                      <p className="mt-1 font-display text-xl text-navy group-hover:text-blue">{a.titulo}</p>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {d.ponencias.length > 0 && (
            <section aria-labelledby="ponencias">
              <h2 id="ponencias" className={h2}>Ponencias en el programa académico</h2>
              <ul className="mt-8 divide-y divide-rule border-y border-rule">
                {d.ponencias.map((x) => (
                  <li key={x.webinar.slug + x.nombre} className="py-5">
                    <p className="font-semibold text-navy">{x.nombre}</p>
                    <Link href={`/programa-academico/${x.webinar.slug}`} className="mt-1 block text-muted hover:text-blue">
                      {x.webinar.titulo} · <time dateTime={x.webinar.fecha}>{dia(x.webinar.fecha)}</time>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {d.actualidad.length > 0 && (
            <section aria-labelledby="actualidad">
              <h2 id="actualidad" className={h2}>Actualidad laboral</h2>
              <ul className="mt-8 divide-y divide-rule border-y border-rule">
                {d.actualidad.map((n) => (
                  <li key={n.slug} className="py-5">
                    <p className="text-sm text-muted"><time dateTime={n.fecha}>{dia(n.fecha)}</time></p>
                    <Link href={`/actualidad/${n.slug}`} className="mt-1 block font-display text-xl text-navy hover:text-blue">{n.titulo}</Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {d.voces.length > 0 && (
            <section aria-labelledby="voces">
              <h2 id="voces" className={h2}>Voces del Derecho del Trabajo</h2>
              <ul className="mt-8 divide-y divide-rule border-y border-rule">
                {d.voces.map((v) => (
                  <li key={v.titulo} className="py-5">
                    <p className="text-sm text-muted">{TIPOS[v.tipo]}{v.fecha && <> · <time dateTime={v.fecha}>{dia(v.fecha)}</time></>}</p>
                    <Link href="/voces" className="mt-1 block font-display text-xl text-navy hover:text-blue">{v.titulo}</Link>
                    <p className="text-sm text-muted">{v.persona}</p>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {d.agenda.length > 0 && (
            <section aria-labelledby="agenda">
              <h2 id="agenda" className={h2}>Agenda</h2>
              <ul className="mt-8 divide-y divide-rule border-y border-rule">
                {d.agenda.map((e) => (
                  <li key={e.nombre} className="py-5">
                    <p className="text-sm text-muted"><time dateTime={e.fecha}>{dia(e.fecha)}</time>{e.ciudad && ` · ${e.ciudad}`}</p>
                    <a href={e.enlace} target="_blank" rel="noopener" className="mt-1 inline-flex items-center gap-1.5 font-display text-xl text-navy hover:text-blue">
                      {e.nombre}
                      <ArrowUpRight className="size-4" aria-hidden />
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {otros.length > 0 && (
            <nav aria-label="Otros países" className="border-t border-rule pt-10">
              <p className="eyebrow text-blue">Otros países</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {otros.map((o) => (
                  <li key={o.codigo}>
                    <Link href={`/paises/${o.slug}`} className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-rule bg-card px-4 text-sm text-navy hover:border-blue hover:text-blue">
                      {o.nombre}
                      <ArrowRight className="size-3.5" aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>
      </div>
    </>
  );
}
