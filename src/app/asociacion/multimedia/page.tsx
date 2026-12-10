import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { asociacion, ogAsociacion } from "@/config/observatorio";
import { getActividades, urlActividad } from "@/lib/asociacion";
import { fechaLarga, TarjetaActividad } from "@/components/asociacion/Actividad";
import { VideoMensaje } from "@/components/inicio/VideoMensaje";
import { Migas } from "@/components/ui/Migas";
import mensaje from "@/content/video-mensaje.json";

const descripcion = `Videos de conferencias y mensajes institucionales, y fotografías de las actividades de la ${asociacion.name} (${asociacion.acronym}).`;

export const metadata: Metadata = {
  title: "Multimedia: videos y fotografías",
  description: descripcion,
  alternates: { canonical: "/asociacion/multimedia" },
  openGraph: { ...ogAsociacion, title: `Multimedia | ${asociacion.acronym}`, description: descripcion, url: "/asociacion/multimedia" },
};

export default function Multimedia() {
  const actividades = getActividades();
  const conVideo = actividades.filter((a) => a.video);
  const fotos = actividades.flatMap((a) => a.galeria.map((g) => ({ ...g, slug: a.slug, titulo: a.titulo, fecha: a.fecha })));

  return (
    <>
      <Migas raiz={[asociacion.acronym, asociacion.url]} ruta={[["Multimedia", "/asociacion/multimedia"]]} />
      <section aria-labelledby="multimedia-titulo" className="border-b border-rule bg-card">
        <div className="mx-auto max-w-7xl px-5 pt-14 pb-12 sm:pt-20 lg:px-8 lg:pb-16">
          <p className="eyebrow text-heritage">{asociacion.acronym} · Multimedia</p>
          <h1 id="multimedia-titulo" className="mt-5 max-w-4xl font-display text-[clamp(2.2rem,5vw,4rem)] leading-[1] text-balance text-navy">
            Videos y fotografías de la Asociación
          </h1>
        </div>
      </section>

      <div className="bg-paper">
        <section aria-labelledby="videos" className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-20">
          <h2 id="videos" className="font-display text-[clamp(1.9rem,3.4vw,3rem)] leading-[1.05] text-navy">Videos</h2>
          <div className="mt-8 grid gap-10 lg:grid-cols-2">
            <figure>
              <VideoMensaje src={mensaje.video} poster={mensaje.poster} subtitulos={mensaje.subtitulos} titulo={mensaje.titulo} duracion={mensaje.duracion} />
              <figcaption className="mt-4">
                <span className="block font-display text-2xl text-navy">{mensaje.titulo}</span>
                <span className="mt-1 block text-sm text-muted">{fechaLarga(mensaje.fecha)} · {mensaje.duracion} min · el video completo y su transcripción están en <Link href={asociacion.url} className="enlace">la página de la Asociación</Link></span>
              </figcaption>
            </figure>
          </div>
          {conVideo.length > 0 && (
            <ul className="mt-12 grid gap-px border border-rule bg-rule md:grid-cols-2 lg:grid-cols-3">
              {conVideo.map((a) => (
                <li key={a.slug}><TarjetaActividad a={a} /></li>
              ))}
            </ul>
          )}
        </section>

        {fotos.length > 0 && (
          <section aria-labelledby="fotos" className="border-t border-rule bg-card">
            <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-20">
              <h2 id="fotos" className="font-display text-[clamp(1.9rem,3.4vw,3rem)] leading-[1.05] text-navy">Fotografías</h2>
              <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {fotos.map((f) => (
                  <li key={f.src}>
                    <Link href={urlActividad(f.slug)} className="group block">
                      <span className="relative block aspect-video overflow-hidden rounded-sm bg-navy-deep">
                        <Image src={f.src} alt={f.alt} fill sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" className="object-cover" />
                      </span>
                      <span className="mt-2 block text-sm font-semibold text-navy group-hover:underline">{f.titulo}</span>
                      <span className="block text-xs text-muted">{fechaLarga(f.fecha)}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}
      </div>
    </>
  );
}
