import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { asociacion, ogAsociacion, observatorio } from "@/config/observatorio";
import { fundadores } from "@/content/asdtss";
import { buscarParticipante, fotoParticipante } from "@/content/participantes";
import { mision, objetivos, quienesSomos } from "@/content/asociacion";
import { Migas } from "@/components/ui/Migas";

const descripcion = `Historia, misión, objetivos y Junta Ejecutiva 2026-2028 de la ${asociacion.name} (${asociacion.acronym}), fundada en Asunción en agosto de 2026.`;

export const metadata: Metadata = {
  title: "Nosotros: historia, misión y Junta Ejecutiva",
  description: descripcion,
  alternates: { canonical: "/asociacion/nosotros" },
  openGraph: { ...ogAsociacion, title: `Nosotros | ${asociacion.acronym}`, description: descripcion, url: "/asociacion/nosotros" },
};

// Junta Ejecutiva 2026-2028, in the order the acta lists the posts.
const ordenCargos = ["Presidente", "Vicepresidenta", "Vicepresidente", "Secretario general", "Tesorero", "Vocal 1", "Vocal 2"];
const junta = fundadores
  .flatMap((g) => g.miembros.filter((m) => m.cargo).map((m) => ({ ...m, pais: g.pais })))
  .sort((a, b) => ordenCargos.indexOf(a.cargo!) - ordenCargos.indexOf(b.cargo!));

export default function Nosotros() {
  return (
    <>
      <Migas raiz={[asociacion.acronym, asociacion.url]} ruta={[["Nosotros", "/asociacion/nosotros"]]} />

      <section aria-labelledby="nosotros-titulo" className="border-b border-rule bg-card">
        <div className="mx-auto max-w-7xl px-5 pt-14 pb-12 sm:pt-20 lg:px-8 lg:pb-16">
          <p className="eyebrow text-heritage">{asociacion.acronym} · Nosotros</p>
          <h1 id="nosotros-titulo" className="mt-5 max-w-4xl font-display text-[clamp(2.2rem,5vw,4rem)] leading-[1] text-balance text-navy">
            Quiénes somos
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
            {asociacion.name} «{observatorio.honoree}».
          </p>
        </div>
      </section>

      <div className="bg-paper">
        <section aria-labelledby="historia" className="mx-auto grid max-w-7xl gap-12 px-5 py-16 lg:grid-cols-12 lg:gap-14 lg:px-8 lg:py-24">
          <div className="lg:col-span-7">
            <h2 id="historia" className="font-display text-[clamp(1.9rem,3.4vw,3rem)] leading-[1.05] text-navy">Historia</h2>
            <div className="prosa mt-8 max-w-[38em]">
              {quienesSomos.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
              <p>
                La {asociacion.acronym} fue constituida en Asunción, Paraguay, el 20 de agosto de 2026, por delegados de Argentina, Bolivia, Brasil, Colombia, Ecuador, Paraguay y Perú. La historia completa y el acta fundacional están en <Link href="/trayectoria">la creación de la Asociación y el Observatorio</Link>.
              </p>
            </div>
          </div>
          <aside aria-labelledby="mision" className="lg:col-span-5">
            <div className="rounded-sm border border-rule border-t-[3px] border-t-heritage bg-card p-7">
              <h2 id="mision" className="font-display text-[clamp(1.6rem,2.6vw,2.2rem)] leading-[1.1] text-navy">Misión y objetivos</h2>
              <p className="mt-4 leading-relaxed text-navy">{mision}</p>
              <ul className="mt-6 space-y-3">
                {objetivos.map((o) => (
                  <li key={o} className="flex gap-3 text-sm leading-relaxed text-muted">
                    <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-heritage" />
                    {o}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </section>

        <section aria-labelledby="junta" className="border-t border-rule bg-card">
          <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-24">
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
            <p className="mt-10 text-sm">
              <Link href="/" className="enlace">
                Conocer el {observatorio.shortName}, la iniciativa de investigación de la Asociación
              </Link>
            </p>
          </div>
        </section>
      </div>
    </>
  );
}
