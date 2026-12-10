import Image from "next/image";
import Link from "next/link";
import { PlayCircle } from "lucide-react";
import { TIPOS, urlActividad, type Actividad, type Video } from "@/lib/asociacion";

export const fechaLarga = (iso: string) =>
  new Intl.DateTimeFormat("es-CO", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${iso}T00:00:00Z`));

/** Card for every Asociación listing (hub, catalog, multimedia, related). */
export function TarjetaActividad({ a, grande = false }: { a: Actividad; grande?: boolean }) {
  return (
    <article className={`group relative flex h-full flex-col bg-card ${grande ? "lg:flex-row" : ""}`}>
      {a.portada && (
        <div className={`relative aspect-video overflow-hidden bg-navy-deep ${grande ? "lg:aspect-auto lg:w-3/5" : ""}`}>
          <Image src={a.portada.src} alt={a.portada.alt} fill sizes={grande ? "(min-width:1024px) 60vw, 100vw" : "(min-width:1024px) 33vw, 100vw"} className="object-cover" />
          {a.video && (
            <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-sm bg-navy-deep/85 px-2.5 py-1 text-xs font-semibold text-white">
              <PlayCircle className="size-4" aria-hidden />
              Video
            </span>
          )}
        </div>
      )}
      <div className={`flex flex-1 flex-col p-6 ${grande ? "lg:p-10" : ""}`}>
        <p className="text-sm text-muted">
          <span className="font-semibold text-heritage">{TIPOS[a.tipo]}</span> · <time dateTime={a.fecha}>{fechaLarga(a.fecha)}</time>
        </p>
        <h3 className={`mt-2 font-display leading-[1.1] text-balance text-navy ${grande ? "text-[clamp(1.8rem,3vw,2.6rem)]" : "text-2xl"}`}>
          <Link href={urlActividad(a.slug)} className="after:absolute after:inset-0 group-hover:underline group-hover:decoration-heritage/50 group-hover:underline-offset-4">
            {a.titulo}
          </Link>
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-muted">{a.resumen}</p>
      </div>
    </article>
  );
}

/** Visible player, no click-to-load facade: the video stays discoverable for people and for Google. */
export function ReproductorVideo({ video, titulo }: { video: Video; titulo: string }) {
  return (
    <div className="relative aspect-video overflow-hidden rounded-sm bg-navy-deep sombra-larga ring-1 ring-navy/10">
      {video.youtube ? (
        <iframe
          className="absolute inset-0 size-full"
          src={`https://www.youtube-nocookie.com/embed/${video.youtube}?rel=0`}
          title={`Video: ${titulo}`}
          loading="lazy"
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <video className="absolute inset-0 size-full" src={video.archivo} poster={video.poster} controls preload="none" playsInline aria-label={titulo} />
      )}
    </div>
  );
}
