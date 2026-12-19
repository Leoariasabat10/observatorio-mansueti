import type { MetadataRoute } from "next";
import { siteConfig } from "@site";
import { getWebinars } from "@/lib/content";
import { getEdiciones } from "@/lib/latitud";
import { getActualidad } from "@/lib/actualidad";
import { getPublicaciones } from "@/lib/publicaciones";
import { paisesConContenido } from "@/lib/por-pais";
import { getActividades, urlActividad } from "@/lib/asociacion";
import mensaje from "@/content/video-mensaje.json";

// ISO 8601 duration (PT2H7M49S) → seconds, for <video:duration>.
const segundos = (iso: string) => {
  const [, h = 0, m = 0, s = 0] = iso.match(/^PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/)!.map((x) => Number(x ?? 0));
  return h * 3600 + m * 60 + s;
};
const abs = (src: string) => (src.startsWith("http") ? src : `${siteConfig.url}${src}`);

export const dynamic = "force-static";

// Sample content is left out: it is not real.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteConfig.url}/`, priority: 1 },
    // La Asociación (ASDTSS): its own section, its own video and image entries.
    {
      url: `${siteConfig.url}/asociacion`,
      priority: 0.9,
      videos: [{ title: mensaje.titulo, description: mensaje.descripcion, thumbnail_loc: abs(mensaje.poster), content_loc: abs(mensaje.video), duration: segundos(mensaje.duracionIso), publication_date: mensaje.fecha }],
    },
    { url: `${siteConfig.url}/asociacion/nosotros`, priority: 0.7 },
    { url: `${siteConfig.url}/asociacion/actividades`, priority: 0.8 },
    { url: `${siteConfig.url}/asociacion/multimedia`, priority: 0.6 },
    { url: `${siteConfig.url}/asociacion/seguridad-social`, priority: 0.7 },
    ...getActividades().map((a) => ({
      url: `${siteConfig.url}${urlActividad(a.slug)}`,
      lastModified: new Date(a.video?.subido ?? a.publicarDesde ?? a.fecha),
      priority: 0.7,
      images: [a.portada?.src, ...a.galeria.map((g) => g.src)].filter((x): x is string => !!x).map(abs),
      ...(a.video && {
        videos: [
          {
            title: a.titulo,
            description: a.resumen,
            thumbnail_loc: abs(a.video.poster),
            ...(a.video.youtube ? { player_loc: `https://www.youtube.com/embed/${a.video.youtube}` } : { content_loc: abs(a.video.archivo!) }),
            duration: segundos(a.video.duracion),
            publication_date: a.video.subido,
          },
        ],
      }),
    })),
    { url: `${siteConfig.url}/paises`, priority: 0.9 },
    ...paisesConContenido().filter((p) => p.datos.total >= 2).map((p) => ({ url: `${siteConfig.url}/paises/${p.slug}`, priority: 0.7 })),
    { url: `${siteConfig.url}/comparador-laboral`, priority: 0.9 },
    { url: `${siteConfig.url}/programa-academico`, priority: 0.9 },
    { url: `${siteConfig.url}/trayectoria`, priority: 0.8 },
    { url: `${siteConfig.url}/agenda-laboral-internacional`, priority: 0.8 },
    { url: `${siteConfig.url}/voces`, priority: 0.8 },
    { url: `${siteConfig.url}/latitud-sudamericana`, priority: 0.8 },
    ...getEdiciones().map((e) => ({ url: `${siteConfig.url}/latitud-sudamericana/${e.slug}`, priority: 0.6 })),
    { url: `${siteConfig.url}/actualidad`, priority: 0.8 },
    { url: `${siteConfig.url}/publicaciones`, priority: 0.8 },
    { url: `${siteConfig.url}/jovenes`, priority: 0.7 },
    { url: `${siteConfig.url}/seguridad-social`, priority: 0.8 },
    { url: `${siteConfig.url}/tratamiento-de-datos`, priority: 0.2 },
    ...getActualidad()
      .filter((n) => !n.ejemplo)
      .map((n) => ({ url: `${siteConfig.url}/actualidad/${n.slug}`, lastModified: new Date(n.fecha) })),
    ...getWebinars()
      .filter((w) => !w.ejemplo)
      .map((w) => ({ url: `${siteConfig.url}/programa-academico/${w.slug}`, lastModified: new Date(w.start) })),
    ...getPublicaciones()
      .filter((p) => !p.ejemplo)
      .map((p) => ({ url: `${siteConfig.url}/publicaciones/${p.slug}`, lastModified: new Date(p.fecha) })),
  ];
}
