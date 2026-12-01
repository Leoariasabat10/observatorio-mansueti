import type { Metadata } from "next";
import Link from "next/link";
import { asociacion } from "@/config/observatorio";

export const metadata: Metadata = {
  title: "Página no encontrada",
  robots: { index: false },
};

const destinos = [
  { href: "/", label: "Inicio del Observatorio" },
  { href: asociacion.url, label: `La ${asociacion.acronym}` },
  { href: "/programa-academico", label: "Programa académico" },
  { href: "/actualidad", label: "Actualidad" },
  { href: "/publicaciones", label: "Publicaciones y boletines" },
];

export default function NoEncontrada() {
  return (
    <section aria-labelledby="no-encontrada" className="graticula border-b border-rule bg-card">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:py-28 lg:px-8">
        <p className="eyebrow text-blue">Error 404</p>
        <h1 id="no-encontrada" className="mt-5 font-display text-[clamp(2.6rem,7vw,5rem)] leading-[0.95] tracking-[-0.02em] text-balance text-navy">
          Esta página no existe
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">Puede que la dirección esté mal escrita o que la página haya cambiado de lugar. Estas secciones sí están disponibles:</p>
        <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
          {destinos.map((d) => (
            <li key={d.href}>
              <Link href={d.href} className="enlace">{d.label}</Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
