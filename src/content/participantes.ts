// Participants of the Association with a portrait, grouped by country on /paises/[pais].
// Source of names, countries and photos: flyer orden/FOTOGRAFIAS_PROCESADAS/ (_personas.json + informacion.txt,
// brief of the 4 December flyer, 2026-11-25). Roles: acta fundacional (Junta Ejecutiva 2026-2028, src/content/asdtss.ts),
// the 4 December programme (src/content/webinars/) and the config (Observatorio vice presidencies).
// Photos: public/participantes/<id>.webp, 4:5, 480×600 max, cut-outs on a transparent background.
export type Participante = {
  id: string;
  nombre: string;
  pais: string; // ISO code
  cargos: string[]; // verifiable roles only, most institutional first
};

export const participantes: Participante[] = [
  { id: "mauricio-cesar-arese", nombre: "Mauricio César Arese", pais: "AR", cargos: ["Presidente de la ASDTSS, Junta Ejecutiva 2026-2028", "Ponente, Visión laboral multipaís (4 de diciembre de 2026)"] },
  { id: "manfredo-menacho", nombre: "Manfredo Menacho", pais: "BO", cargos: ["Secretario general de la ASDTSS, Junta Ejecutiva 2026-2028", "Ponente, Visión laboral multipaís (4 de diciembre de 2026)"] },
  { id: "domingos-savios-zainaghi", nombre: "Domingos Savios Zainaghi", pais: "BR", cargos: ["Vicepresidente de la ASDTSS, Junta Ejecutiva 2026-2028", "Vicepresidente del Observatorio por Brasil", "Ponente, Visión laboral multipaís (4 de diciembre de 2026)"] },
  { id: "nelson-lobos-camerati", nombre: "Nelson Lobos Camerati", pais: "CL", cargos: ["Abogado", "Ponente, Visión laboral multipaís (4 de diciembre de 2026)"] },
  { id: "juana-montenegro", nombre: "Juana María Montenegro Cantillo", pais: "CO", cargos: ["Vicepresidenta de la ASDTSS, Junta Ejecutiva 2026-2028", "Vicepresidenta del Observatorio", "Moderadora, Visión laboral multipaís (4 de diciembre de 2026)"] },
  { id: "carlos-andres-ballen", nombre: "Carlos Andrés Ballén", pais: "CO", cargos: ["Docente universitario", "Ponente, Visión laboral multipaís (4 de diciembre de 2026)"] },
  { id: "yaneth-vargas-sandoval", nombre: "Yaneth Vargas Sandoval", pais: "CO", cargos: ["Miembro fundador de la ASDTSS", "Moderadora, Visión laboral multipaís (4 de diciembre de 2026)"] },
  { id: "maria-camila-segura", nombre: "María Camila Segura", pais: "CO", cargos: ["Moderadora, Visión laboral multipaís (4 de diciembre de 2026)"] },
  { id: "pedro-cruz", nombre: "Pedro Cruz", pais: "EC", cargos: ["Vocal 1 de la ASDTSS, Junta Ejecutiva 2026-2028", "Ponente, Visión laboral multipaís (4 de diciembre de 2026)"] },
  { id: "cesar-bernal", nombre: "César Bernal", pais: "PY", cargos: ["Vocal 2 de la ASDTSS, Junta Ejecutiva 2026-2028", "Ponente, Visión laboral multipaís (4 de diciembre de 2026)"] },
  { id: "luis-serrano", nombre: "Luis Serrano", pais: "PE", cargos: ["Tesorero de la ASDTSS, Junta Ejecutiva 2026-2028", "Ponente, Visión laboral multipaís (4 de diciembre de 2026)"] },
  { id: "martin-p-ermida", nombre: "Martín P. Ermida", pais: "UY", cargos: ["Ponente, Visión laboral multipaís (4 de diciembre de 2026)"] },
];

export const fotoParticipante = (id: string) => `/participantes/${id}.webp`;

// Match a name as written elsewhere ("Dra. Juana Montenegro", "Juana María Montenegro Cantillo") to a participant:
// same country and the first and a surname token in common, ignoring titles and accents.
const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/\b(dr|dra|prof)\.?\s/g, "").split(/[\s.]+/).filter(Boolean);
export function buscarParticipante(nombre: string, pais?: string) {
  const t = norm(nombre);
  return participantes.find((p) => {
    if (pais && p.pais !== pais) return false;
    const q = norm(p.nombre);
    return q[0] === t[0] && t.slice(1).some((x) => x.length > 2 && q.slice(1).includes(x));
  });
}
