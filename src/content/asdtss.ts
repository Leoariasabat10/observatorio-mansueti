// Datos de la ASDTSS tomados del acta fundacional. Los usan /trayectoria y /asociacion.
// Fuente: acta fundacional de la ASDTSS (public/trayectoria/acta-fundacional.webp), Asunción, 20 de agosto de 2026.
// Los nombres respetan la escritura de cada apartado del acta. Grafías por revisar (REVISIÓN EDITORIAL):
//  - Bolivia: «Alfredo Menacho» (delegados) vs. «Manfredo Menacho» (Junta Ejecutiva).
//  - Perú: en el acta «José» aparece tachado ante «Luis Serrano»; se muestra «Luis Serrano».
export type Miembro = { nombre: string; cargo?: string };
export const fundadores: { pais: string; miembros: Miembro[] }[] = [
  { pais: "Argentina", miembros: [{ nombre: "Mauricio César Arese", cargo: "Presidente" }, { nombre: "Adriana Micale" }, { nombre: "Carlos Toselli" }] },
  { pais: "Bolivia", miembros: [{ nombre: "Alfredo Menacho" }, { nombre: "Manfredo Menacho", cargo: "Secretario general" }, { nombre: "Sonia Bellot" }] },
  { pais: "Brasil", miembros: [{ nombre: "Luciana Aboim" }, { nombre: "Tatiana Fiore" }, { nombre: "Domingos Savios Zainaghi", cargo: "Vicepresidente" }] },
  { pais: "Colombia", miembros: [{ nombre: "Juana María Montenegro Cantillo", cargo: "Vicepresidenta" }, { nombre: "Yaneth Vargas Sandoval" }] },
  { pais: "Ecuador", miembros: [{ nombre: "Pedro Cruz", cargo: "Vocal 1" }, { nombre: "Ivonne Núñez" }] },
  { pais: "Paraguay", miembros: [{ nombre: "Rocío Penayo" }, { nombre: "César Bernal", cargo: "Vocal 2" }, { nombre: "Eduardo Pérez Avid" }] },
  { pais: "Perú", miembros: [{ nombre: "Luis Serrano", cargo: "Tesorero" }, { nombre: "Ángel Delgado de la Matta" }] },
];
