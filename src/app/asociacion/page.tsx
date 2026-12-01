import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mail, MessageCircle } from "lucide-react";
import { siteConfig } from "@site";
import { asociacion, contact, observatorio } from "@/config/observatorio";
import { fundadores } from "@/content/asdtss";
import { buscarParticipante, fotoParticipante } from "@/content/participantes";
import { actividades, descripcion, mision, objetivos, quienesSomos } from "@/content/asociacion";
import { resumenes } from "@/lib/content";
import { Migas } from "@/components/ui/Migas";

const titulo = `${asociacion.name} (${asociacion.acronym})`;

export const metadata: Metadata = {
  // absolute: the brand name goes first, without the "| Observatorio ASDTSS" suffix.
  title: { absolute: `${titulo} | Sitio oficial` },
  description: descripcion,
  alternates: { canonical: asociacion.url },
  openGraph: { title: `${titulo} | Sitio oficial`, description: descripcion, url: asociacion.url },
};

const redes = Object.entries(asociacion.sameAs)
  .filter(([, href]) => href)
  .map(([red, href]) => ({ red, href }));
const nombreRed: Record<string, string> = { facebook: "Facebook", instagram: "Instagram", linkedin: "LinkedIn", x: "X", youtube: "YouTube" };

// Junta Ejecutiva 2026-2028, in the order the acta lists the posts.
const ordenCargos = ["Presidente", "Vicepresidenta", "Vicepresidente", "Secretario general", "Tesorero", "Vocal 1", "Vocal 2"];
const junta = fundadores
  .flatMap((g) => g.miembros.filter((m) => m.cargo).map((m) => ({ ...m, pais: g.pais })))
  .sort((a, b) => ordenCargos.indexOf(a.cargo!) - ordenCargos.indexOf(b.cargo!));

const fechaEvento = (iso: string) =>
  new Intl.DateTimeFormat("es-CO", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${iso}T00:00:00Z`));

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
  contactPoint: { "@type": "ContactPoint", contactType: "información institucional", email: contact.email, telephone: "+57 314 407 5302", availableLanguage: ["es"] },
  subOrganization: { "@type": "ResearchOrganization", name: observatorio.name, url: siteConfig.url },
  sameAs: redes.map((r) => r.href),
};

export default function Asociacion() {
  const eventos = resumenes()
    .filter((w) => !w.ejemplo)
    .sort((a, b) => b.start - a.start)
    .slice(0, 3);

  return (
    <>
      <Migas ruta={[[asociacion.name, asociacion.url]]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizacionLd).replace(/</g, "\\u003c") }} />

      <section aria-labelledby="asociacion-titulo" className="graticula border-b border-rule bg-card">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 pt-14 pb-12 sm:pt-20 lg:grid-cols-12 lg:items-end lg:gap-10 lg:px-8 lg:pt-24 lg:pb-16">
          <div className="lg:col-span-8">
            <p className="eyebrow text-blue">{asociacion.acronym} · Sitio oficial</p>
            <h1 id="asociacion-titulo" className="mt-5 font-display text-[clamp(2.3rem,5.6vw,4.4rem)] leading-[0.98] tracking-[-0.02em] text-balance text-navy">
              {asociacion.name}
            </h1>
            <p className="mt-4 text-lg text-heritage">«{observatorio.honoree}»</p>
          </div>
          <div className="lg:col-span-4 lg:border-l lg:border-rule lg:pl-8">
            <p className="max-w-sm text-lg leading-relaxed text-muted">
              Estudio, investigación, debate y difusión del Derecho del Trabajo y de la Seguridad Social en América del Sur.
            </p>
          </div>
        </div>
      </section>

      <div className="bg-paper">
        <section aria-labelledby="quienes-somos" className="mx-auto grid max-w-7xl gap-12 px-5 py-16 lg:grid-cols-12 lg:gap-14 lg:px-8 lg:py-24">
          <div className="lg:col-span-7">
            <h2 id="quienes-somos" className="font-display text-[clamp(1.9rem,3.4vw,3rem)] leading-[1.05] text-balance text-navy">
              Quiénes somos
            </h2>
            <div className="prosa mt-8 max-w-[38em]">
              {quienesSomos.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
              <p>
                La {asociacion.acronym} fue constituida en Asunción, Paraguay, el 20 de agosto de 2026, por delegados de Argentina, Bolivia, Brasil, Colombia, Ecuador, Paraguay y Perú. La historia completa y el acta fundacional están en <Link href="/trayectoria">la trayectoria de la Asociación</Link>.
              </p>
            </div>
          </div>
          <aside aria-labelledby="mision" className="lg:col-span-5">
            <div className="graticula rounded-sm border border-rule bg-card p-7">
              <h2 id="mision" className="font-display text-[clamp(1.6rem,2.6vw,2.2rem)] leading-[1.1] text-navy">Misión y objetivos</h2>
              <p className="mt-4 leading-relaxed text-navy">{mision}</p>
              <ul className="mt-6 space-y-3">
                {objetivos.map((o) => (
                  <li key={o} className="flex gap-3 text-sm leading-relaxed text-muted">
                    <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-gold" />
                    {o}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </section>

        <section aria-labelledby="actividades" className="border-y border-rule bg-card">
          <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-20">
            <h2 id="actividades" className="font-display text-[clamp(1.9rem,3.4vw,3rem)] leading-[1.05] text-navy">Actividades y congresos</h2>
            <ul className="mt-10 grid gap-px border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-4">
              {actividades.map((a) => (
                <li key={a.titulo} className="flex flex-col bg-card p-6 lg:p-7">
                  <h3 className="font-display text-2xl text-navy">{a.titulo}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{a.texto}</p>
                  {a.href && (
                    <Link href={a.href} className="enlace mt-5 inline-flex items-center gap-1.5 text-sm">
                      {a.enlace}
                      <ArrowRight className="size-3.5" aria-hidden />
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="junta" className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-24">
          <h2 id="junta" className="font-display text-[clamp(1.9rem,3.4vw,3rem)] leading-[1.05] text-navy">Junta Ejecutiva 2026-2028</h2>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">Cargos aprobados en el acta fundacional, con un mandato de dos años.</p>
          <ul className="mt-10 grid gap-px border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-4">
            {junta.map((m) => {
              const foto = buscarParticipante(m.nombre);
              return (
                <li key={m.nombre} className="flex items-center gap-4 bg-card p-5">
                  {foto && (
                    <span className="relative size-16 shrink-0 overflow-hidden rounded-full bg-[#dfe6f1]">
                      <Image src={fotoParticipante(foto.id)} alt={`Retrato de ${m.nombre}`} fill sizes="64px" className="object-cover object-top" />
                    </span>
                  )}
                  <span>
                    <span className="block text-sm text-muted">{m.cargo}</span>
                    <span className="mt-0.5 block font-semibold text-navy">{m.nombre}</span>
                    <span className="block text-sm text-muted">{m.pais}</span>
                  </span>
                </li>
              );
            })}
          </ul>
        </section>

        <section aria-labelledby="noticias" className="border-y border-rule bg-card">
          <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-20">
            <h2 id="noticias" className="font-display text-[clamp(1.9rem,3.4vw,3rem)] leading-[1.05] text-navy">Noticias y eventos</h2>
            {eventos.length > 0 && (
              <ul className="mt-8 divide-y divide-rule border-y border-rule">
                {eventos.map((w) => (
                  <li key={w.slug} className="py-5">
                    <p className="text-sm text-muted">
                      <time dateTime={w.fecha}>{fechaEvento(w.fecha)}</time>
                      {w.formato && ` · ${w.formato}`}
                    </p>
                    <Link href={`/programa-academico/${w.slug}`} className="mt-1 block font-display text-xl text-navy hover:text-blue">
                      {w.titulo}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
            <p className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm">
              <Link href="/programa-academico" className="enlace">Todo el programa académico</Link>
              <Link href="/actualidad" className="enlace">Actualidad laboral de la región</Link>
              <Link href="/publicaciones" className="enlace">Publicaciones y boletines</Link>
            </p>
          </div>
        </section>

        <section aria-labelledby="contacto-asociacion" className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-24">
          <h2 id="contacto-asociacion" className="font-display text-[clamp(1.9rem,3.4vw,3rem)] leading-[1.05] text-navy">Contacto</h2>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">Para información institucional, actividades académicas o membresía de la {asociacion.acronym}.</p>
          <ul className="mt-8 flex flex-col gap-4 text-navy sm:flex-row sm:gap-10">
            <li>
              <a href={`mailto:${contact.email}`} className="inline-flex items-center gap-2 break-all hover:text-blue">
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
