"use client";

import Image from "next/image";
import { preload } from "react-dom";
import type { WebinarResumen } from "@/lib/content";
import { ejePorSlug } from "@/lib/ejes";
import { fechaDia, fechaMes, horaBogota } from "@/lib/webinar-time";

type Props = {
  w: Pick<WebinarResumen, "titulo" | "start" | "ejes" | "afiche" | "aficheAlt" | "aficheAlto">;
  size?: "thumb" | "full";
  priority?: boolean;
  className?: string;
};

// The real poster when there is one. Until then, a poster typeset from the webinar's own data,
// with a visible "Afiche pendiente" mark, so the slot is designed rather than an empty gray box.
export function Afiche({ w, size = "full", priority = false, className = "" }: Props) {
  if (w.afiche) {
    // Native srcset: the static export serves images unoptimized, so next/image would always send the 800 px file.
    // The 480/640 px versions come from scripts/afiches.mjs (prebuild).
    const base = w.afiche.replace(/\.\w+$/, "");
    const sizes = size === "thumb" ? "112px" : "(min-width: 1024px) 420px, 90vw";
    const srcSet = `${base}-480.webp 480w, ${base}-640.webp 640w, ${w.afiche} 800w`;
    if (priority) preload(`${base}-640.webp`, { as: "image", imageSrcSet: srcSet, imageSizes: sizes, fetchPriority: "high" });
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={w.afiche}
        srcSet={srcSet}
        sizes={sizes}
        alt={w.aficheAlt ?? ""}
        width={800}
        height={w.aficheAlto ?? 1000}
        decoding="async"
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        // Thumbnails share one 4:5 frame; the full poster keeps its own proportion so the QR code is never cropped.
        style={{ aspectRatio: size === "thumb" ? "4 / 5" : `800 / ${w.aficheAlto ?? 1000}` }}
        className={`w-full rounded-sm object-cover object-top ${className}`}
      />
    );
  }

  const ejes = w.ejes.map(ejePorSlug).filter((e) => e != null);

  if (size === "thumb") {
    return (
      <div aria-hidden className={`graticula relative flex aspect-[4/5] w-full flex-col justify-between overflow-hidden rounded-sm border border-rule bg-card p-2.5 ${className}`}>
        <span className="flex gap-1">
          {ejes.map((e) => (
            <span key={e.slug} className="size-1.5 rounded-full" style={{ background: e.color }} />
          ))}
        </span>
        <span className="tnum font-display text-4xl leading-none text-navy">{fechaDia(w.start)}</span>
        <span className="text-[0.625rem] font-semibold text-muted">Afiche pendiente</span>
      </div>
    );
  }

  return (
    <figure className={`graticula relative flex aspect-[4/5] w-full flex-col overflow-hidden rounded-sm border border-rule bg-card p-[7%] [container-type:inline-size] ${className}`}>
      <figcaption className="sr-only">Afiche pendiente de {w.titulo}</figcaption>
      <div aria-hidden className="flex items-start justify-between gap-4">
        <Image src="/brand/emblema-320.webp" alt="" width={320} height={218} unoptimized className="h-[13cqi] w-auto" />
        <span className="rounded-sm border border-dashed border-heritage/50 px-[2cqi] py-[1cqi] text-[max(0.625rem,3cqi)] font-semibold whitespace-nowrap text-heritage">
          Afiche pendiente
        </span>
      </div>
      <div aria-hidden className="mt-auto">
        <p className="tnum flex items-baseline gap-[3cqi] font-display text-navy">
          <span className="text-[30cqi] leading-[0.8]">{fechaDia(w.start)}</span>
          <span className="text-[7cqi]">{fechaMes(w.start)}</span>
        </p>
        <p className="mt-[2cqi] text-[max(0.6875rem,3.6cqi)] font-semibold text-blue">{horaBogota(w.start)}, hora de Bogotá</p>
        <p className="mt-[5cqi] line-clamp-3 font-serif text-[6.2cqi] leading-snug text-balance text-navy">{w.titulo}</p>
        <div className="mt-[6cqi] h-[3px] w-full" style={{ background: `linear-gradient(to right, ${ejes.map((e, i) => `${e.color} ${(i / ejes.length) * 100}% ${((i + 1) / ejes.length) * 100}%`).join(", ")})` }} />
      </div>
    </figure>
  );
}
