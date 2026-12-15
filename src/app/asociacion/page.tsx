import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CalendarClock, Mail, MessageCircle } from "lucide-react";
import { siteConfig } from "@site";
import { asociacion, contact, observatorio } from "@/config/observatorio";
import { descripcion, objetivos, quienesSomos } from "@/content/asociacion";
import { getActividades, proximas, realizadas } from "@/lib/asociacion";
import { TarjetaActividad } from "@/components/asociacion/Actividad";
import { VideoMensaje } from "@/components/inicio/VideoMensaje";
import { FormularioRegistro } from "@/components/ui/FormularioRegistro";
import { PuenteObservatorio } from "@/components/layout/Puente";
import mensaje from "@/content/video-mensaje.json";

const titulo = `${asociacion.name} (${asociacion.acronym})`;

export const metadata: Metadata = {
  // absolute: the brand name goes first, without any suffix.
  title: { absolute: `${titulo} | Actividades, eventos y conferencias` },
  description: descripcion,
  alternates: { canonical: asociacion.url },
  openGraph: { type: "website", title: titulo, description: descripcion, url: asociacion.url, siteName: asociacion.acronym },
};

const redes = Object.entries(asociacion.sameAs)
  .filter(([, href]) => href)
  .map(([red, href]) => ({ red, href }));
const nombreRed: Record<string, string> = { facebook: "Facebook", instagram: "Instagram", linkedin: "LinkedIn", x: "X", youtube: "YouTube" };

const organizacionLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  "@id": `${siteConfig.url}${asociacion.url}#organizacion`,
  name: asociacion.name,
  alternateName: [asociacion.acronym, `${asociacion.name} «${observatorio.honoree}»`],
  url: `${siteConfig.url}${asociacion.url}`,
  logo: `${siteConfig.url}/icon.png`,
  description: quienesSomos[0],
  foundingDate: "2026-08-20",
  foundingLocation: { "@type": "Place", name: "Asunción, Paraguay" },
  areaServed: { "@type": "Place", name: "América del Sur" },
  knowsAbout: ["Derecho del Trabajo", "Seguridad Social", "Derecho laboral comparado", "Protección social"],
  email: contact.email,
  contactPoint: { "@type": "ContactPoint", contactType: "información institucional", email: contact.email, telephone: contact.phoneHref.slice(4), availableLanguage: ["es"] },
  // Same @id as the ResearchOrganization on the home page: one entity graph, two clearly separated organizations.
  subOrganization: { "@type": "ResearchOrganization", "@id": `${siteConfig.url}/#observatorio`, name: observatorio.name, url: `${siteConfig.url}/` },
  sameAs: redes.map((r) => r.href),
};

// The president's message is an ASDTSS video: its structured data lives on the ASDTSS page (the home page keeps the player only).
const videoMensajeLd = {
  "@context": "https://schema.org",
  "@type": "VideoObject",
  name: mensaje.titulo,
  description: mensaje.descripcion,
  thumbnailUrl: `${siteConfig.url}${mensaje.poster}`,
  contentUrl: `${siteConfig.url}${mensaje.video}`,
  uploadDate: mensaje.fecha,
  duration: mensaje.duracionIso,
  inLanguage: "es",
  transcript: mensaje.transcripcion.join(" "),
  publisher: { "@id": `${siteConfig.url}${asociacion.url}#organizacion` },
};

// Columns follow the number of cards, so a short list never leaves empty grey cells.
const columnas = (n: number) => (n === 1 ? "" : n === 2 || n === 4 ? "md:grid-cols-2" : "md:grid-cols-2 lg:grid-cols-3");
const h2 = "font-display text-[clamp(1.9rem,3.4vw,3rem)] leading-[1.05] text-navy";

export default function Asociacion() {
  const destacada = getActividades().find((a) => a.destacado);
  const siguientes = proximas();
  const recientes = realizadas()
    .filter((a) => a.slug !== destacada?.slug)
    .slice(0, 3);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizacionLd).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(videoMensajeLd).replace(/</g, "\\u003c") }} />

      <section aria-labelledby="asociacion-titulo" className="noche grano relative overflow-hidden text-paper">
        <div className="relative mx-auto grid max-w-7xl gap-10 px-5 pt-16 pb-14 sm:pt-24 lg:grid-cols-12 lg:items-end lg:px-8 lg:pt-28 lg:pb-20">
          <div className="lg:col-span-8">
            <p className="eyebrow text-gold">{asociacion.acronym} · Sitio oficial de la Asociación</p>
            <h1 id="asociacion-titulo" className="mt-6 font-display text-[clamp(2.3rem,5.6vw,4.6rem)] leading-[0.98] font-medium tracking-[-0.02em] text-balance">
              {asociacion.name}
            </h1>
            <p className="mt-4 font-display text-2xl text-gold italic">«{observatorio.honoree}»</p>
          </div>
          <div className="lg:col-span-4 lg:border-l lg:border-paper/20 lg:pl-8">
            <p className="max-w-sm text-lg leading-relaxed text-paper/85">
              Entidad académica internacional para el estudio, la investigación, el debate y la difusión del Derecho del Trabajo y de la Seguridad Social en América del Sur.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link href="/asociacion/actividades" className="inline-flex items-center gap-2 rounded-sm bg-paper px-5 py-3 text-sm font-semibold text-navy hover:bg-white">
                Actividades y eventos
                <ArrowRight className="size-4" aria-hidden />
              </Link>
              <Link href="/asociacion/nosotros" className="enlace text-sm font-semibold text-paper">
                Quiénes somos
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="bg-paper">
        {destacada && (
          <section aria-labelledby="destacado" className="mx-auto max-w-7xl px-5 pt-16 lg:px-8 lg:pt-20">
            <h2 id="destacado" className="eyebrow text-heritage">Destacado</h2>
            <div className="mt-6 overflow-hidden rounded-sm border border-rule sombra-larga">
              <TarjetaActividad a={destacada} grande />
            </div>
          </section>
        )}

        <section aria-labelledby="proximos" className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-20">
          <h2 id="proximos" className={h2}>Próximos eventos de la Asociación</h2>
          {siguientes.length ? (
            <ul className={`mt-8 grid gap-px border border-rule bg-rule ${columnas(siguientes.length)}`}>
              {siguientes.map((a) => (
                <li key={a.slug}><TarjetaActividad a={a} /></li>
              ))}
            </ul>
          ) : (
            <div className="graticula mt-8 grid gap-8 rounded-sm border border-rule bg-card p-7 sm:p-10 lg:grid-cols-12 lg:items-center">
              <div className="flex items-start gap-5 lg:col-span-7">
                <CalendarClock className="mt-1 size-8 shrink-0 text-heritage" strokeWidth={1.5} aria-hidden />
                <div>
                  <p className="font-display text-[1.6rem] leading-tight text-navy">La próxima convocatoria está en preparación</p>
                  <p className="mt-2 max-w-lg leading-relaxed text-muted text-pretty">
                    Se anunciará aquí y en el Facebook de la {asociacion.acronym}. Si quiere recibir el aviso, escríbanos por WhatsApp.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 lg:col-span-5 lg:justify-end">
                <a href={`${contact.whatsapp}?text=${encodeURIComponent(`Hola, quiero recibir el aviso de la próxima actividad de la ${asociacion.acronym}.`)}`} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-sm bg-navy px-5 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-blue">
                  <MessageCircle className="size-4" aria-hidden />
                  Avisarme por WhatsApp
                </a>
                <a href={asociacion.facebook} target="_blank" rel="noopener" className="enlace text-sm font-semibold text-navy">Seguir en Facebook</a>
              </div>
            </div>
          )}
        </section>

        {recientes.length > 0 && (
          <section aria-labelledby="recientes" className="mx-auto max-w-7xl px-5 pb-16 lg:px-8 lg:pb-20">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 id="recientes" className={h2}>Actividades recientes</h2>
              <Link href="/asociacion/actividades" className="enlace text-sm">Todas las actividades</Link>
            </div>
            <ul className={`mt-8 grid gap-px border border-rule bg-rule ${columnas(recientes.length)}`}>
              {recientes.map((a) => (
                <li key={a.slug}><TarjetaActividad a={a} /></li>
              ))}
            </ul>
          </section>
        )}

        <section aria-labelledby="mensaje" className="border-y border-rule bg-card">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 lg:grid-cols-12 lg:items-center lg:gap-14 lg:px-8 lg:py-20">
            <div className="lg:col-span-5">
              <p className="eyebrow text-heritage">Video</p>
              <h2 id="mensaje" className={`mt-4 ${h2}`}>{mensaje.titulo}</h2>
              <p className="mt-5 leading-relaxed text-muted">{mensaje.descripcion}</p>
              <p className="mt-5 text-sm">
                <Link href="/asociacion/multimedia" className="enlace">Videos y fotografías de la Asociación</Link>
              </p>
            </div>
            <div className="lg:col-span-7">
              <VideoMensaje src={mensaje.video} poster={mensaje.poster} subtitulos={mensaje.subtitulos} titulo={mensaje.titulo} duracion={mensaje.duracion} />
            </div>
          </div>
        </section>

        <section aria-labelledby="objetivos" className="mx-auto grid max-w-7xl gap-12 px-5 py-16 lg:grid-cols-12 lg:gap-14 lg:px-8 lg:py-24">
          <div className="lg:col-span-6">
            <h2 id="objetivos" className={h2}>Qué hace la Asociación</h2>
            <p className="mt-6 max-w-[36em] text-lg leading-relaxed text-muted">{quienesSomos[1]}</p>
            <p className="mt-6 text-sm">
              <Link href="/asociacion/nosotros" className="enlace">Historia, misión y Junta Ejecutiva</Link>
            </p>
          </div>
          <ul className="space-y-4 lg:col-span-6">
            {objetivos.map((o) => (
              <li key={o} className="flex gap-3 border-b border-rule pb-4 leading-relaxed text-navy">
                <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-heritage" />
                {o}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="participar" className="noche grano relative overflow-hidden text-paper">
          <div className="relative mx-auto grid max-w-7xl gap-10 px-5 py-16 lg:grid-cols-12 lg:px-8 lg:py-20">
            <div className="lg:col-span-5">
              <h2 id="participar" className="font-display text-[clamp(1.9rem,3.4vw,3rem)] leading-[1.05] font-medium">Participe en la Asociación</h2>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-paper/85">
                La {asociacion.acronym} convoca a funcionarios, magistrados, abogados laboralistas y estudiosos del derecho del trabajo de los países sudamericanos a sumarse a sus actividades académicas, estudios y publicaciones.
              </p>
              <a href={contact.whatsapp} target="_blank" rel="noopener" className="enlace mt-7 inline-flex items-center gap-2 text-sm font-semibold text-paper">
                <MessageCircle className="size-4" aria-hidden />
                O escriba por WhatsApp
              </a>
            </div>
            <div className="lg:col-span-7">
              <FormularioRegistro tipo="afiliacion" inverso />
            </div>
          </div>
        </section>

        <PuenteObservatorio />

        <section aria-labelledby="contacto-asociacion" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-16 lg:px-8 lg:py-24">
          <h2 id="contacto-asociacion" className={h2}>Contacto de la Asociación</h2>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">Para información institucional, actividades académicas o membresía de la {asociacion.acronym}.</p>
          <ul className="mt-8 flex flex-col gap-4 text-navy sm:flex-row sm:gap-10">
            <li>
              <a href={`mailto:${contact.email}`} className="inline-flex items-center gap-2 [overflow-wrap:anywhere] hover:text-blue">
                <Mail className="size-4 shrink-0" aria-hidden />
                {contact.email}
              </a>
            </li>
            <li>
              <a href={contact.whatsapp} target="_blank" rel="noopener" className="inline-flex items-center gap-2 hover:text-blue">
                <MessageCircle className="size-4 shrink-0" aria-hidden />
                WhatsApp {contact.phoneDisplay}
              </a>
            </li>
            {redes.map((r) => (
              <li key={r.red}>
                <a href={r.href} target="_blank" rel="noopener" className="hover:text-blue">
                  {nombreRed[r.red]} de la {asociacion.acronym}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
