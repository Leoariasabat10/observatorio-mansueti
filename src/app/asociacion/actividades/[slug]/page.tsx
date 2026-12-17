import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { siteConfig } from "@site";
import { asociacion, observatorio } from "@/config/observatorio";
import { getActividad, getActividades, TIPOS, urlActividad, type Actividad } from "@/lib/asociacion";
import { getWebinar } from "@/lib/content";
import { paises } from "@/lib/paises";
import { fechaLarga, ReproductorVideo, TarjetaActividad } from "@/components/asociacion/Actividad";
import { CompartirSesion } from "@/components/webinar/CompartirSesion";
import { CopiarEnlace } from "@/components/webinar/CopiarEnlace";
import { Migas } from "@/components/ui/Migas";

export function generateStaticParams() {
  return getActividades().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/asociacion/actividades/[slug]">): Promise<Metadata> {
  const a = getActividad((await params).slug);
  if (!a) return {};
  const imagen = a.portada ?? (a.video && { src: a.video.poster, alt: a.titulo });
  return {
    title: a.titulo,
    description: a.resumen,
    alternates: { canonical: urlActividad(a.slug) },
    openGraph: {
      type: a.video ? "video.other" : "article",
      title: a.titulo,
      description: a.resumen,
      url: urlActividad(a.slug),
      siteName: asociacion.acronym,
      ...(imagen && { images: [{ url: imagen.src, alt: imagen.alt }] }),
    },
    twitter: { card: "summary_large_image", title: a.titulo, description: a.resumen },
  };
}

const EVENTOS = ["conferencia", "conversatorio", "seminario", "evento"];
const abs = (src: string) => (src.startsWith("http") ? src : `${siteConfig.url}${src}`);
const esModeracion = (rol?: string) => !!rol && /moderaci|presentaci|conducci/i.test(rol);

function jsonLd(a: Actividad) {
  const url = `${siteConfig.url}${urlActividad(a.slug)}`;
  const asdtss = { "@type": "EducationalOrganization", "@id": `${siteConfig.url}${asociacion.url}#organizacion`, name: asociacion.name, url: `${siteConfig.url}${asociacion.url}` };
  const imagen = a.portada ? [abs(a.portada.src)] : a.video ? [abs(a.video.poster)] : undefined;
  const ld: Record<string, unknown>[] = [];
  if (EVENTOS.includes(a.tipo)) {
    ld.push({
      "@context": "https://schema.org",
      "@type": "Event",
      name: a.titulo,
      description: a.resumen,
      startDate: a.hora ? `${a.fecha}T${a.hora}:00-05:00` : a.fecha,
      eventStatus: "https://schema.org/EventScheduled",
      eventAttendanceMode: `https://schema.org/${{ virtual: "OnlineEventAttendanceMode", presencial: "OfflineEventAttendanceMode", hibrida: "MixedEventAttendanceMode" }[a.modalidad ?? "virtual"]}`,
      location: a.modalidad === "presencial" ? { "@type": "Place", name: a.lugar ?? "", address: a.lugar ?? "" } : { "@type": "VirtualLocation", url },
      image: imagen,
      url,
      inLanguage: "es",
      organizer: a.eventoObservatorio ? [asdtss, { "@type": "ResearchOrganization", "@id": `${siteConfig.url}/#observatorio`, name: observatorio.name, url: `${siteConfig.url}/` }] : asdtss,
      performer: a.participantes.filter((p) => !esModeracion(p.rol)).map((p) => ({ "@type": "Person", name: p.nombre })),
    });
  } else {
    ld.push({
      "@context": "https://schema.org",
      "@type": a.tipo === "noticia" || a.tipo === "comunicado" ? "NewsArticle" : "Article",
      headline: a.titulo,
      description: a.resumen,
      datePublished: a.publicarDesde ?? a.fecha,
      image: imagen,
      url,
      inLanguage: "es",
      author: asdtss,
      publisher: asdtss,
    });
  }
  if (a.video) {
    ld.push({
      "@context": "https://schema.org",
      "@type": "VideoObject",
      name: a.titulo,
      description: a.resumen,
      thumbnailUrl: abs(a.video.poster),
      uploadDate: a.video.subido,
      duration: a.video.duracion,
      inLanguage: "es",
      ...(a.video.youtube ? { embedUrl: `https://www.youtube.com/embed/${a.video.youtube}` } : { contentUrl: abs(a.video.archivo!) }),
      publisher: asdtss,
    });
  }
  return ld;
}

const boton = "inline-flex items-center gap-2 rounded-sm border border-navy/30 px-4 py-2.5 text-sm font-semibold text-navy transition-colors hover:border-navy";

export default async function ActividadPage({ params }: PageProps<"/asociacion/actividades/[slug]">) {
  const a = getActividad((await params).slug);
  if (!a) notFound();
  const url = `${siteConfig.url}${urlActividad(a.slug)}`;
  const ponentes = a.participantes.filter((p) => !esModeracion(p.rol));
  const moderacion = a.participantes.filter((p) => esModeracion(p.rol));
  const anuncio = a.eventoObservatorio ? getWebinar(a.eventoObservatorio) : undefined;
  const relacionadas = [...a.relacionados.map(getActividad), ...getActividades().filter((o) => o.slug !== a.slug && !a.relacionados.includes(o.slug))]
    .filter((o): o is Actividad => !!o && o.slug !== a.slug)
    .slice(0, 3);

  return (
    <article>
      <Migas raiz={[asociacion.acronym, asociacion.url]} ruta={[["Actividades y eventos", "/asociacion/actividades"], [a.titulo, urlActividad(a.slug)]]} />
      {jsonLd(a).map((ld, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      ))}

      <header className="border-b border-rule bg-card">
        <div className="mx-auto max-w-7xl px-5 pt-8 lg:px-8">
          <Link href="/asociacion/actividades" className="inline-flex items-center gap-1 text-sm font-medium text-heritage hover:underline">
            <ChevronLeft className="size-4" aria-hidden />
            Actividades de la Asociación
          </Link>
        </div>
        <div className="mx-auto max-w-5xl px-5 pt-8 pb-12 lg:px-8 lg:pb-16">
          <p className="text-sm text-muted">
            <span className="font-semibold text-heritage">{TIPOS[a.tipo]}</span> · <time dateTime={a.fecha}>{fechaLarga(a.fecha)}</time>
            {a.modalidad === "virtual" && " · Virtual"}
            {a.lugar && ` · ${a.lugar}`}
          </p>
          <h1 className="mt-4 font-display text-[clamp(2.1rem,4.6vw,3.8rem)] leading-[1.03] text-balance text-navy">{a.titulo}</h1>
          <p className="mt-6 max-w-3xl text-xl leading-relaxed text-muted">{a.resumen}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <CompartirSesion titulo={a.titulo} texto={`${TIPOS[a.tipo]} de la ${asociacion.acronym}: «${a.titulo}».`} url={url} className={boton} />
            <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`} target="_blank" rel="noopener" className={boton}>
              Compartir en Facebook
            </a>
            <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`} target="_blank" rel="noopener" className={boton}>
              Compartir en LinkedIn
            </a>
            <CopiarEnlace url={url} className={boton} />
          </div>
        </div>
      </header>

      <div className="bg-paper">
        <div className="mx-auto max-w-5xl px-5 pt-12 lg:px-8">
          {a.video ? (
            <section aria-label="Video">
              <ReproductorVideo video={a.video} titulo={a.titulo} />
            </section>
          ) : (
            a.portada && (
              <figure className="relative aspect-video overflow-hidden rounded-sm bg-navy-deep sombra-larga">
                <Image src={a.portada.src} alt={a.portada.alt} fill priority sizes="(min-width:1024px) 960px, 100vw" className="object-contain" />
              </figure>
            )
          )}
        </div>

        <div className="mx-auto grid max-w-7xl gap-14 px-5 py-16 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7 lg:col-start-2">
            <div className="prosa max-w-[38em]" dangerouslySetInnerHTML={{ __html: a.html }} />
            {a.temas.length > 0 && (
              <section aria-labelledby="temas" className="mt-12">
                <h2 id="temas" className="font-display text-3xl text-navy">Temas tratados</h2>
                <ol className="mt-6 space-y-4">
                  {a.temas.map((t, i) => (
                    <li key={t} className="flex gap-4 border-b border-rule pb-4 leading-relaxed text-navy">
                      <span className="tnum font-display text-xl text-heritage">{String(i + 1).padStart(2, "0")}</span>
                      {t}
                    </li>
                  ))}
                </ol>
              </section>
            )}
          </div>

          <aside className="space-y-12 lg:col-span-3">
            {ponentes.length > 0 && (
              <section aria-labelledby="ponentes">
                <h2 id="ponentes" className="text-sm font-semibold text-heritage">{ponentes.length === 1 ? "Ponente" : "Ponentes"}</h2>
                <ul className="mt-4 border-t border-rule">
                  {ponentes.map((p) => (
                    <li key={p.nombre} className="border-b border-rule py-3">
                      <p className="font-semibold text-navy">{p.nombre}</p>
                      {(p.institucion || p.pais) && <p className="text-sm text-muted">{[p.institucion, p.pais && paises[p.pais]?.nombre].filter(Boolean).join(", ")}</p>}
                    </li>
                  ))}
                </ul>
              </section>
            )}
            {moderacion.length > 0 && (
              <section aria-labelledby="moderacion">
                <h2 id="moderacion" className="text-sm font-semibold text-heritage">Moderación</h2>
                <ul className="mt-4 border-t border-rule">
                  {moderacion.map((p) => (
                    <li key={p.nombre} className="border-b border-rule py-3 text-navy">{p.nombre}</li>
                  ))}
                </ul>
              </section>
            )}
            {anuncio && (
              <p className="text-sm leading-relaxed text-muted">
                Convocatoria, horarios y afiche: <Link href={`/programa-academico/${anuncio.slug}`} className="enlace">anuncio del evento en el {observatorio.shortName}</Link>.
              </p>
            )}
          </aside>
        </div>

        {a.galeria.length > 0 && (
          <section aria-labelledby="galeria" className="border-t border-rule bg-card">
            <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
              <h2 id="galeria" className="font-display text-3xl text-navy">Galería</h2>
              <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {a.galeria.map((g) => (
                  <li key={g.src}>
                    <figure>
                      <a href={g.src} className="relative block aspect-video overflow-hidden rounded-sm bg-navy-deep">
                        <Image src={g.src} alt={g.alt} fill sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" className="object-cover" />
                      </a>
                      <figcaption className="mt-2 text-xs leading-relaxed text-muted">{g.alt}</figcaption>
                    </figure>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {relacionadas.length > 0 && (
          <section aria-labelledby="relacionadas" className="border-t border-rule">
            <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
              <h2 id="relacionadas" className="font-display text-3xl text-navy">Más actividades de la Asociación</h2>
              {/* Width follows the count, so a short list never leaves an empty grey cell. */}
              <ul className={`mt-8 grid gap-px border border-rule bg-rule md:grid-cols-2 ${relacionadas.length > 2 ? "lg:grid-cols-3" : ""} ${relacionadas.length === 1 ? "md:grid-cols-1 md:max-w-md" : ""}`}>
                {relacionadas.map((o) => (
                  <li key={o.slug}><TarjetaActividad a={o} /></li>
                ))}
              </ul>
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
