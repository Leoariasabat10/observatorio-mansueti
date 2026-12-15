import type { Metadata } from "next";
import Link from "next/link";
import { ViewTransition } from "react";
import { notFound } from "next/navigation";
import { CalendarPlus, ChevronLeft } from "lucide-react";
import { siteConfig } from "@site";
import { asociacion, observatorio } from "@/config/observatorio";
import { BUILD_NOW, getWebinar, getWebinars, type Webinar } from "@/lib/content";
import { esModeracion } from "@/lib/webinar-time";
import { ejePorSlug } from "@/lib/ejes";
import { paises } from "@/lib/paises";
import { fechaDia, fechaLarga, fechaMes, horaBogota, ics, modalidadTexto } from "@/lib/webinar-time";
import { Afiche } from "@/components/webinar/Afiche";
import { CompartirSesion } from "@/components/webinar/CompartirSesion";
import { CopiarEnlace } from "@/components/webinar/CopiarEnlace";
import { EjemploTag, EjeTag } from "@/components/webinar/Etiquetas";
import { HoraLocal } from "@/components/webinar/HoraLocal";
import { PanelEstado } from "@/components/webinar/PanelEstado";
import { FormularioRegistro } from "@/components/ui/FormularioRegistro";
import { Migas } from "@/components/ui/Migas";
import Image from "next/image";
import { buscarParticipante, fotoParticipante } from "@/content/participantes";

export function generateStaticParams() {
  return getWebinars().map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: PageProps<"/programa-academico/[slug]">): Promise<Metadata> {
  const w = getWebinar((await params).slug);
  if (!w) return {};
  return {
    title: w.titulo,
    description: w.resumen,
    alternates: { canonical: `/programa-academico/${w.slug}` },
    openGraph: { type: "article", url: `/programa-academico/${w.slug}`, siteName: "ASDTSS", locale: "es_CO", title: w.titulo, description: w.resumen, ...(w.afiche && { images: [{ url: w.afiche, alt: w.aficheAlt }] }) },
    // Sample content must never be indexed as a real event.
    ...(w.ejemplo && { robots: { index: false, follow: true } }),
  };
}

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

function jsonLd(w: Webinar) {
  const url = `${siteConfig.url}/programa-academico/${w.slug}`;
  const virtual = { "@type": "VirtualLocation", url: w.reunion ?? w.inscripcion ?? w.grabacion ?? url };
  const fisico = {
    "@type": "Place",
    name: w.lugar ?? "Colombia",
    address: { "@type": "PostalAddress", addressCountry: "CO" },
  };
  const modo = { virtual: "OnlineEventAttendanceMode", presencial: "OfflineEventAttendanceMode", hibrida: "MixedEventAttendanceMode" }[w.modalidad];
  return {
    "@context": "https://schema.org",
    "@type": "Event",
    name: w.titulo,
    description: w.resumen,
    startDate: `${w.fecha}T${w.hora}:00-05:00`,
    ...(!w.duracionEstimada && { endDate: new Date(w.end).toISOString() }),
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: `https://schema.org/${modo}`,
    location: w.modalidad === "virtual" ? virtual : w.modalidad === "presencial" ? fisico : [virtual, fisico],
    image: [`${siteConfig.url}${w.afiche ?? "/opengraph-image.jpg"}`],
    url,
    inLanguage: "es",
    // The Observatorio organizes on behalf of the ASDTSS: same @ids as the home page and /asociacion.
    organizer: {
      "@type": "ResearchOrganization",
      "@id": `${siteConfig.url}/#observatorio`,
      name: observatorio.name,
      url: `${siteConfig.url}/`,
      parentOrganization: { "@type": "EducationalOrganization", "@id": `${siteConfig.url}${asociacion.url}#organizacion`, name: asociacion.name, url: `${siteConfig.url}${asociacion.url}` },
    },
    performer: w.ponentes.map((p) => ({ "@type": "Person", name: p.nombre, ...(p.institucion && { affiliation: p.institucion }) })),
  };
}

// Round portrait when the participant has a photo in the directory (src/content/participantes.ts).
function Retrato({ nombre, pais }: { nombre: string; pais: string }) {
  const x = buscarParticipante(nombre, pais);
  if (!x) return null;
  return (
    <span className="relative size-14 shrink-0 overflow-hidden rounded-full bg-[#dfe6f1]">
      <Image src={fotoParticipante(x.id)} alt={`Retrato de ${nombre}`} fill sizes="56px" className="object-cover object-top" />
    </span>
  );
}

export default async function WebinarPage({ params }: PageProps<"/programa-academico/[slug]">) {
  const w = getWebinar((await params).slug);
  if (!w) notFound();
  const { html, ...resumen } = w;
  const url = `${siteConfig.url}/programa-academico/${w.slug}`;
  const ponentes = w.ponentes.filter((p) => !esModeracion(p));
  const moderacion = w.ponentes.filter(esModeracion);
  const mismoPais = moderacion.length > 1 && moderacion.every((p) => p.pais === moderacion[0].pais);
  const calendario = `data:text/calendar;charset=utf-8,${encodeURIComponent(ics({ ...w, url, lugar: w.reunion ?? w.lugar ?? w.plataforma, descripcion: [w.resumen, w.reunion && `Unirse: ${w.reunion}`, `Detalles: ${url}`].filter(Boolean).join("\n\n") }))}`;
  const otros = getWebinars()
    .filter((o) => o.slug !== w.slug && o.ejes.some((e) => w.ejes.includes(e)))
    .slice(-3)
    .reverse();

  return (
    <article>
      <Migas ruta={[["Programa académico", "/programa-academico"], [w.titulo, `/programa-academico/${w.slug}`]]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(w)).replace(/</g, "\\u003c") }} />

      <header className="border-b border-rule bg-card">
        <div className="mx-auto max-w-7xl px-5 pt-8 lg:px-8">
          <Link href="/programa-academico" className="inline-flex items-center gap-1 text-sm font-medium text-blue hover:underline">
            <ChevronLeft className="size-4" aria-hidden />
            Programa académico
          </Link>
        </div>

        <div className="mx-auto grid max-w-7xl gap-12 px-5 pt-8 pb-14 lg:grid-cols-12 lg:gap-14 lg:px-8 lg:pb-20">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              {w.ejes.map((e) => (
                <EjeTag key={e} slug={e} />
              ))}
              {w.ejemplo && <EjemploTag />}
            </div>
            <h1 className="mt-5 font-display text-[clamp(2.25rem,5vw,4rem)] leading-[1.02] text-balance text-navy">{w.titulo}</h1>

            <div className="mt-8 flex items-start gap-6 border-t border-rule pt-6">
              <p aria-hidden className="tnum font-display text-6xl leading-[0.8] text-navy">
                {fechaDia(w.start)}
                <span className="mt-2 block text-center font-sans text-sm font-semibold">{fechaMes(w.start)}</span>
              </p>
              <div className="text-navy">
                <p className="text-lg">
                  <time dateTime={new Date(w.start).toISOString()}>
                    {cap(fechaLarga(w.start))}
                    <span className="block font-semibold">
                      {horaBogota(w.start)}, hora de Bogotá{!w.duracionEstimada && `, ${w.duracionMin} minutos`}
                    </span>
                  </time>
                </p>
                <HoraLocal start={w.start} className="mt-1 block text-sm text-blue" />
                <p className="mt-2 text-sm text-muted">{modalidadTexto(w)}</p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href={calendario} download={`${w.slug}.ics`} className="inline-flex items-center gap-2 rounded-sm border border-navy/30 px-4 py-2.5 text-sm font-semibold text-navy transition-colors hover:border-navy">
                <CalendarPlus className="size-4" aria-hidden />
                Agregar a mi calendario
              </a>
              <CompartirSesion
                titulo={w.titulo}
                texto={`${w.formato ? `${w.formato}: ` : ""}«${w.titulo}». ${fechaLarga(w.start)}, ${horaBogota(w.start)} (hora de Bogotá).`}
                url={url}
                className="inline-flex items-center gap-2 rounded-sm border border-navy/30 px-4 py-2.5 text-sm font-semibold text-navy transition-colors hover:border-navy"
              />
              <CopiarEnlace url={url} className="inline-flex items-center gap-2 rounded-sm border border-navy/30 px-4 py-2.5 text-sm font-semibold text-navy transition-colors hover:border-navy" />
            </div>
          </div>

          <div className="lg:col-span-5">
            <PanelEstado w={resumen} buildNow={BUILD_NOW} />
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-14 px-5 py-16 lg:grid-cols-12 lg:px-8">
        <section aria-labelledby="sobre" className="lg:col-span-7">
          <h2 id="sobre" className="text-sm font-semibold text-blue">
            Sobre la sesión
          </h2>
          <div className="prosa mt-6 max-w-[38em]" dangerouslySetInnerHTML={{ __html: html }} />
        </section>

        <section aria-labelledby="ponentes" className="lg:col-span-5">
          <ViewTransition name={`afiche-${w.slug}`} share="morph" default="none">
            <Afiche w={w} className="sombra-larga mb-14 max-w-sm" />
          </ViewTransition>
          <h2 id="ponentes" className="text-sm font-semibold text-blue">
            {ponentes.length === 1 ? "Ponente" : "Ponentes"}
          </h2>
          <ul className="mt-6 border-t border-rule">
            {ponentes.map((p) => (
              <li key={p.nombre} className="flex items-center gap-4 border-b border-rule py-4">
                <Retrato nombre={p.nombre} pais={p.pais} />
                <div>
                  <p className="font-serif text-xl text-navy">{p.nombre}</p>
                  {(p.cargo || p.institucion) && <p className="mt-1 text-sm text-muted">{[p.cargo, p.institucion].filter(Boolean).join(", ")}</p>}
                  <p className="mt-1 text-xs font-semibold text-navy">{paises[p.pais]?.nombre}</p>
                </div>
              </li>
            ))}
          </ul>
          {moderacion.length > 0 && (
            <>
              <h3 className="mt-12 text-sm font-semibold text-blue">
                Moderación{mismoPais && `, ${paises[moderacion[0].pais]?.nombre}`}
              </h3>
              <ul className="mt-4 border-t border-rule">
                {moderacion.map((p) => (
                  <li key={p.nombre} className="flex items-center justify-between gap-4 border-b border-rule py-3">
                    <span className="flex items-center gap-4">
                      <Retrato nombre={p.nombre} pais={p.pais} />
                      <span className="font-serif text-lg text-navy">{p.nombre}</span>
                    </span>
                    {!mismoPais && <span className="text-xs font-semibold text-navy">{paises[p.pais]?.nombre}</span>}
                  </li>
                ))}
              </ul>
            </>
          )}
        </section>
      </div>

      {/* Optional sign-up: the access link above stays open to everyone. Dropped from the build once the session has ended. */}
      {w.end > BUILD_NOW && !w.ejemplo && (
        <section id="registro" aria-labelledby="registro-titulo" className="scroll-mt-20 border-t border-rule bg-card">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:py-20 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-5">
              <h2 id="registro-titulo" className="font-display text-[clamp(1.9rem,3.4vw,2.75rem)] leading-[1.08] text-balance text-navy">Registre su participación</h2>
              <p className="mt-4 max-w-md leading-relaxed text-muted">
                El registro es gratuito y voluntario: nos ayuda a saber quién participa y desde qué país. Para entrar a la sesión basta el enlace de esta página.
              </p>
            </div>
            <div className="lg:col-span-7">
              <FormularioRegistro tipo="evento" evento={`${w.fecha} · ${w.titulo}`} />
            </div>
          </div>
        </section>
      )}

      {otros.length > 0 && (
        <section aria-labelledby="otros" className="border-t border-rule bg-card">
          <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
            <h2 id="otros" className="font-display text-3xl text-navy">
              Del mismo eje
            </h2>
            <ul className={`mt-8 grid gap-px border border-rule bg-rule ${["", "md:grid-cols-1", "md:grid-cols-2", "md:grid-cols-3"][otros.length]}`}>
              {otros.map((o) => (
                <li key={o.slug} className="bg-card">
                  <Link href={`/programa-academico/${o.slug}`} className="group flex h-full flex-col gap-4 p-6 transition-colors hover:bg-paper">
                    <span className="tnum text-sm font-semibold text-muted">
                      {fechaDia(o.start)} {fechaMes(o.start)}, {horaBogota(o.start)}
                    </span>
                    <span className="font-serif text-xl leading-snug text-navy group-hover:underline group-hover:decoration-blue/50 group-hover:underline-offset-4">
                      {o.titulo}
                    </span>
                    <span className="mt-auto text-xs text-muted">{o.ejes.map((e) => ejePorSlug(e)?.nombre).join(", ")}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </article>
  );
}
