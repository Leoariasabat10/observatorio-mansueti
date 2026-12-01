// "Por país": everything the site already publishes about one South American country, gathered from
// the existing sources (no copy of its own). Server only.
import { paises } from "@/lib/paises";
import { fundadores } from "@/content/asdtss";
import { buscarParticipante, participantes as registro } from "@/content/participantes";
import { resumenes } from "@/lib/content";
import { resumenesActualidad } from "@/lib/actualidad";
import { getEdiciones } from "@/lib/latitud";
import { getVoces } from "@/lib/voces";
import { getAgenda } from "@/lib/agenda";

const slugDe = (nombre: string) => nombre.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/\s+/g, "-");

export const paisesSudamerica = Object.entries(paises)
  .filter(([, p]) => p.sudamerica)
  .map(([codigo, p]) => ({ codigo, nombre: p.nombre, slug: slugDe(p.nombre) }));

export function datosPais(codigo: string) {
  const nombre = paises[codigo].nombre;
  const participantes = registro.filter((p) => p.pais === codigo);
  // Founding members from the acta who have no portrait yet: listed by name, never as an empty card.
  const delegados = (fundadores.find((g) => g.pais === nombre)?.miembros ?? []).filter((m) => !buscarParticipante(m.nombre, codigo));
  const ponencias = resumenes()
    .filter((w) => !w.ejemplo)
    .flatMap((w) => w.ponentes.filter((p) => p.pais === codigo).map((p) => ({ ...p, webinar: w })));
  const actualidad = resumenesActualidad().filter((n) => !n.ejemplo && n.pais === codigo);
  const latitud = getEdiciones().flatMap((e) => e.articulos.filter((a) => a.pais === codigo).map((a) => ({ ...a, edicion: e })));
  const voces = getVoces().filter((v) => v.pais === codigo);
  const agenda = getAgenda().filter((e) => e.pais === codigo);
  const total = participantes.length + delegados.length + ponencias.length + actualidad.length + latitud.length + voces.length + agenda.length;
  return { codigo, nombre, participantes, delegados, ponencias, actualidad, latitud, voces, agenda, total };
}

// Countries with at least one published item, most content first.
export const paisesConContenido = () =>
  paisesSudamerica
    .map((p) => ({ ...p, datos: datosPais(p.codigo) }))
    .filter((p) => p.datos.total > 0)
    .sort((a, b) => b.datos.total - a.datos.total || a.nombre.localeCompare(b.nombre, "es"));
