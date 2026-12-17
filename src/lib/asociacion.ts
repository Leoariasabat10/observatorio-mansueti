// Publicaciones de la ASDTSS (conferencias, eventos, noticias, comunicados…): un archivo Markdown por publicación
// en src/content/asociacion-actividades/. Solo servidor. Un campo mal escrito detiene el build con el nombre del archivo.
// Guía para editar: docs/asociacion/GUIA-PUBLICAR.md. Separado del Observatorio a propósito: sus listados no se mezclan.
import fs from "node:fs";
import path from "node:path";
import { getWebinar, leerMarkdown } from "@/lib/content";
import { paises } from "@/lib/paises";

export const TIPOS = {
  conferencia: "Conferencia",
  conversatorio: "Conversatorio",
  seminario: "Seminario",
  evento: "Evento",
  noticia: "Noticia",
  comunicado: "Comunicado",
  convocatoria: "Convocatoria",
  publicacion: "Publicación",
  proyecto: "Proyecto",
  participacion: "Participación institucional",
} as const;
export type Tipo = keyof typeof TIPOS;

export type Imagen = { src: string; alt: string };
export type Participante = { nombre: string; rol?: string; institucion?: string; pais?: string };
export type Video = {
  youtube?: string; // id de 11 caracteres del video en YouTube
  archivo?: string; // o un MP4 propio (ruta en public/ o URL completa)
  poster: string;
  duracion: string; // ISO 8601, p. ej. PT2H7M49S
  subido: string; // AAAA-MM-DD
};

export type Actividad = {
  slug: string;
  titulo: string;
  tipo: Tipo;
  fecha: string; // día del hecho, AAAA-MM-DD (hora de Bogotá)
  hora?: string;
  publicarDesde?: string; // programación: no aparece hasta ese día (requiere un build ese día)
  destacado: boolean;
  resumen: string;
  lugar?: string;
  modalidad?: "virtual" | "presencial" | "hibrida";
  portada?: Imagen;
  etiquetas: string[];
  video?: Video;
  participantes: Participante[];
  temas: string[];
  galeria: Imagen[];
  relacionados: string[];
  eventoObservatorio?: string; // slug en /programa-academico, si el Observatorio anunció el evento
  html: string;
};

const DIR = "src/content/asociacion-actividades";
const existe = (src: string) => /^https?:\/\//.test(src) || fs.existsSync(path.join(process.cwd(), "public", src));
const dia = (v: unknown) => (v instanceof Date ? v.toISOString().slice(0, 10) : v == null ? undefined : String(v));

function parse(file: string): Actividad & { estado: string } {
  const { slug, d, fail, str, fecha, html } = leerMarkdown(DIR, file);
  const tipo = str("tipo", true) as Tipo;
  if (!(tipo in TIPOS)) fail(`"tipo" debe ser uno de: ${Object.keys(TIPOS).join(", ")}`);
  const estado = str("estado") ?? "publicado";
  if (!["borrador", "publicado"].includes(estado)) fail(`"estado" debe ser borrador o publicado`);
  const publicarDesde = dia(d.publicar_desde);
  if (publicarDesde && !/^\d{4}-\d{2}-\d{2}$/.test(publicarDesde)) fail(`"publicar_desde" debe ser AAAA-MM-DD`);

  const imagen = (src: unknown, alt: unknown, campo: string): Imagen | undefined => {
    if (!src) return undefined;
    if (!alt) fail(`"${campo}" necesita texto alternativo`);
    if (!existe(String(src))) fail(`no se encuentra "${src}" en public/`);
    return { src: String(src), alt: String(alt) };
  };

  let video: Video | undefined;
  if (d.video) {
    const v = d.video;
    if (v.youtube && !/^[\w-]{11}$/.test(v.youtube)) fail(`"video.youtube" debe ser el id de 11 caracteres (lo que va después de v= en el enlace)`);
    if (v.archivo && !existe(v.archivo)) fail(`no se encuentra el video "${v.archivo}"`);
    if (!/^PT(\d+H)?(\d+M)?(\d+S)?$/.test(v.duracion ?? "")) fail(`"video.duracion" debe ir en formato ISO, p. ej. PT2H7M49S`);
    if (!v.poster || !existe(v.poster)) fail(`"video.poster" falta o no existe en public/`);
    // Sin youtube ni archivo el video está pendiente de publicación: la página se ve sin reproductor ni VideoObject.
    if (v.youtube || v.archivo) video = { youtube: v.youtube, archivo: v.archivo, poster: v.poster, duracion: v.duracion, subido: dia(v.subido) ?? fail(`falta "video.subido"`) };
  }

  const participantes: Participante[] = Array.isArray(d.participantes)
    ? d.participantes
    : (getWebinar(str("evento_observatorio") ?? "")?.ponentes ?? []); // sin lista propia: los ponentes del evento enlazado
  for (const p of participantes) {
    if (!p.nombre) fail(`cada participante necesita "nombre"`);
    if (p.pais && !paises[p.pais]) fail(`país "${p.pais}" de ${p.nombre} no está en src/lib/paises.ts`);
  }

  return {
    slug,
    estado,
    titulo: str("titulo", true)!,
    tipo,
    fecha: fecha(),
    hora: str("hora"),
    publicarDesde,
    destacado: d.destacado === true,
    resumen: str("resumen", true)!,
    lugar: str("lugar"),
    modalidad: str("modalidad") as Actividad["modalidad"],
    portada: imagen(d.portada, d.portada_alt, "portada"),
    etiquetas: Array.isArray(d.etiquetas) ? d.etiquetas.map(String) : [],
    video,
    participantes,
    temas: Array.isArray(d.temas) ? d.temas.map(String) : [],
    galeria: (Array.isArray(d.galeria) ? d.galeria : []).map((g: { src: string; alt: string }, i: number) => imagen(g.src, g.alt, `galeria[${i}]`)!),
    relacionados: Array.isArray(d.relacionados) ? d.relacionados.map(String) : [],
    eventoObservatorio: str("evento_observatorio"),
    html: html(),
  };
}

const hoy = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Bogota" }).format(new Date());
let cache: Actividad[] | undefined;

/** Lo publicado y ya programado, del más reciente al más antiguo. Valida todos los archivos, también los borradores. */
export function getActividades(): Actividad[] {
  cache ??= fs
    .readdirSync(path.join(process.cwd(), DIR))
    .filter((f) => f.endsWith(".md"))
    .map(parse)
    .filter((a) => a.estado === "publicado" && (!a.publicarDesde || a.publicarDesde <= hoy))
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    .map(({ estado, ...a }) => a)
    .sort((a, b) => b.fecha.localeCompare(a.fecha));
  return cache;
}

export const getActividad = (slug: string) => getActividades().find((a) => a.slug === slug);
export const proximas = () => getActividades().filter((a) => a.fecha >= hoy).reverse();
export const realizadas = () => getActividades().filter((a) => a.fecha < hoy);
export const urlActividad = (slug: string) => `/asociacion/actividades/${slug}`;
