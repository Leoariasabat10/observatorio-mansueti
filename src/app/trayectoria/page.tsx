import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { asociacion, observatorio, ogAsociacion } from "@/config/observatorio";
import { fundadores } from "@/content/asdtss";
import { Migas } from "@/components/ui/Migas";

export const metadata: Metadata = {
  // ASDTSS history: titled as the Asociación, not with the Observatorio suffix of the root template.
  title: { absolute: "Creación de la Asociación y el Observatorio: acta fundacional y grupo fundador | ASDTSS, Asociación Sudamericana de Derecho del Trabajo y de la Seguridad Social" },
  description: "Cómo nacieron el Observatorio y la Asociación Sudamericana de Derecho del Trabajo y de la Seguridad Social «Hugo Roberto Mansueti» (ASDTSS): el acta fundacional, el grupo fundador y imágenes del camino recorrido.",
  alternates: { canonical: "/trayectoria" },
  openGraph: { ...ogAsociacion, title: "Creación de la ASDTSS y su Observatorio", url: "/trayectoria" },
};


const CRED = "Archivo institucional de la ASDTSS.";
// Los pies de foto solo repiten lo que se lee en las propias imágenes (pantallas y carteles).
type FotoT = { src: string; w: number; h: number; alt: string; pie: string };
// Galería por grupos, en el orden en que se muestran.
const grupos: { titulo: string; fotos: FotoT[] }[] = [
  {
    titulo: "Sesiones y trabajo",
    fotos: [
      { src: "sesion-de-trabajo", w: 1600, h: 900, alt: "Una veintena de personas sentadas alrededor de una gran mesa en U, en una sala con retratos enmarcados en la pared; sobre la mesa, computadoras portátiles y papeles.", pie: "Sesión de trabajo en torno a una mesa, con participantes de varios países." },
      { src: "sala-trabajo-digital", w: 1600, h: 1066, alt: "Una persona habla desde un atril ante un auditorio; al fondo, una pantalla y banderas de varios países.", pie: "Sesión «Trabajo Digital y Seguridad Social en la Era Algorítmica – Humanizar la Innovación»." },
      { src: "sala-plenaria", w: 1600, h: 1066, alt: "Auditorio lleno con una oradora en el atril a la izquierda y público sentado a la derecha.", pie: "Sala del congreso durante una intervención." },
      { src: "congreso-atril", w: 1200, h: 1600, alt: "Una oradora habla desde un atril frente a una pantalla del XXIII Congreso Iberoamericano en Asunción, Paraguay.", pie: "XXIII Congreso Iberoamericano del Derecho del Trabajo y de la Seguridad Social «Guillermo Cabanellas», Asunción, Paraguay." },
      { src: "intervencion-atril", w: 900, h: 900, alt: "Un hombre de traje habla ante un micrófono en un atril, con una escarapela en la solapa.", pie: "Intervención en el congreso." },
    ],
  },
  {
    titulo: "Paneles",
    fotos: [
      { src: "panel-iv", w: 1600, h: 1462, alt: "Cuatro personas de pie sostienen certificados de participación frente a una pantalla con el Panel IV del congreso.", pie: "Panel IV, «La atomización del empleo y la erosión del contrato de trabajo tradicional». En pantalla: moderador Fernando Heisecke (Paraguay); Augusto Valenzuela (Guatemala), Tatiana Concepción Fiore de Almeida (Brasil) y César Arese (Argentina)." },
      { src: "panel-despidos-algoritmicos", w: 1600, h: 1066, alt: "Cuatro personas posan con certificados de participación frente a una pantalla del panel sobre despidos algorítmicos.", pie: "Panel «Despidos algorítmicos, scoring laboral y tutela judicial efectiva». En pantalla: moderadora María del Pilar Callizo (Paraguay); Luis Fernando Rodríguez (México), Vanahi Bello (República Dominicana) y Carlos Toselli (Argentina)." },
      { src: "panel-certificados", w: 1600, h: 897, alt: "Cuatro mujeres sostienen certificados de participación frente a una pantalla con tres nombres numerados.", pie: "Participantes de un panel del congreso. En pantalla: Luciana Aboim Machado, Juana María Montenegro y Verónica López." },
    ],
  },
  {
    titulo: "Encuentros",
    fotos: [
      { src: "encuentro-banderas", w: 1200, h: 1600, alt: "Tres hombres de traje posan de pie frente a una fila de banderas de países americanos, entre ellas las de México, Argentina, Costa Rica, Bolivia y Paraguay.", pie: "Encuentro frente a las banderas de los países participantes." },
      { src: "encuentro-cinco", w: 1392, h: 1600, alt: "Cinco hombres de traje posan juntos en un vestíbulo de mármol; varios llevan una escarapela.", pie: "Encuentro entre participantes del congreso." },
      { src: "encuentro-vestibulo", w: 752, h: 1632, alt: "Tres personas posan juntas en un vestíbulo de mármol; dos llevan una escarapela.", pie: "Encuentro entre participantes del congreso." },
      { src: "asistentes-sala", w: 960, h: 960, alt: "Cuatro personas sentadas en una sala posan para una fotografía; una lleva una bolsa del congreso.", pie: "Asistentes antes de una sesión del congreso." },
      { src: "retrato", w: 441, h: 441, alt: "Retrato de un hombre sonriente de cabello canoso, con saco gris claro y camisa azul.", pie: "Retrato de un participante." },
    ],
  },
];

function Foto({ f, prioridad = false }: { f: FotoT; prioridad?: boolean }) {
  return (
    <figure>
      <div className="overflow-hidden rounded-sm border border-rule bg-card">
        <Image src={`/trayectoria/${f.src}.webp`} alt={f.alt} width={f.w} height={f.h} sizes="(min-width: 1024px) 380px, (min-width: 640px) 45vw, 92vw" priority={prioridad} className="h-auto w-full" />
      </div>
      <figcaption className="mt-3 text-sm leading-relaxed text-muted">{f.pie}</figcaption>
    </figure>
  );
}

export default function Creacion() {
  return (
    <>
      <Migas raiz={["ASDTSS", "/asociacion"]} ruta={[["Creación", "/trayectoria"]]} />
      <section aria-labelledby="trayectoria-titulo" className="graticula border-b border-rule bg-card">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 pt-14 pb-12 sm:pt-20 lg:grid-cols-12 lg:items-end lg:gap-10 lg:px-8 lg:pt-24 lg:pb-16">
          <h1 id="trayectoria-titulo" className="font-display text-[clamp(3rem,8.6vw,6rem)] leading-[0.9] tracking-[-0.025em] text-balance text-navy lg:col-span-8">
            Creación
          </h1>
          <div className="lg:col-span-4 lg:border-l lg:border-rule lg:pl-8">
            <p className="max-w-sm text-lg leading-relaxed text-muted">Cómo nacieron la Asociación y su Observatorio: el acta fundacional, quiénes la fundaron y las primeras imágenes del camino.</p>
          </div>
        </div>
      </section>

      <div className="bg-paper">
        {/* Origen */}
        <section aria-labelledby="origen" className="mx-auto grid max-w-7xl gap-12 px-5 py-16 lg:grid-cols-12 lg:gap-14 lg:px-8 lg:py-24">
          <div className="lg:col-span-7">
            <h2 id="origen" className="font-display text-[clamp(1.9rem,3.4vw,3rem)] leading-[1.05] text-balance text-navy">
              Una asociación sudamericana, constituida en Asunción
            </h2>
            <div className="prosa mt-8 max-w-[38em]">
              <p>
                El Observatorio forma parte de la <Link href={asociacion.url}>{asociacion.name} «{observatorio.honoree}» ({asociacion.acronym})</Link>, un esfuerzo de colaboración regional dedicado al estudio del derecho del trabajo y la seguridad social.
              </p>
              <p>
                Según el acta fundacional, el 20 de agosto de 2026, a las 14:00, en Asunción, Paraguay, se reunieron los delegados de los países sudamericanos de la Asociación Iberoamericana del Trabajo y de la Seguridad Social «Guillermo Cabanellas» para conformar la nueva asociación. La reunión fue presidida por Eduardo Pérez Avid, presidente de esa asociación iberoamericana.
              </p>
              <p>
                Los delegados manifestaron por unanimidad la decisión de constituirla y aprobaron que llevara el nombre de «Hugo Roberto Mansueti», a propuesta ratificada por Domingos Savios Zainaghi. También aprobaron la primera Junta Ejecutiva, con un mandato de dos años, 2026-2028.
              </p>
              <p>
                El acta recoge además propuestas de actividades académicas en Argentina, Brasil, Bolivia y Colombia, y encarga a la Junta Ejecutiva redactar los estatutos y realizar las gestiones para poner en marcha la institución.
              </p>
            </div>
          </div>
          <aside aria-label="Hito de constitución" className="lg:col-span-5">
            <div className="graticula rounded-sm border border-rule bg-card p-7">
              <p className="font-display text-[clamp(2rem,3.4vw,2.9rem)] leading-[1.05] text-navy">
                <time dateTime="2026-08-20">20 de agosto de 2026</time>
              </p>
              <p className="mt-2 text-lg text-navy">Asunción, Paraguay</p>
              <p className="mt-5 text-sm leading-relaxed text-muted">Constitución de la ASDTSS, con delegados de Argentina, Bolivia, Brasil, Colombia, Ecuador, Paraguay y Perú.</p>
            </div>
            <figure className="mt-8">
              <a href="/trayectoria/acta-fundacional.webp" target="_blank" rel="noopener" aria-label="Abrir el acta fundacional en tamaño completo (se abre en una pestaña nueva)" className="block overflow-hidden rounded-sm border border-rule bg-card">
                <Image src="/trayectoria/acta-fundacional.webp" alt="Acta fundacional de la ASDTSS «Hugo Roberto Mansueti», con el texto de la reunión del 20 de agosto de 2026 en Asunción y las firmas de los participantes." width={1144} height={1144} sizes="(min-width: 1024px) 460px, 92vw" className="h-auto w-full" />
              </a>
              <figcaption className="mt-3 text-sm leading-relaxed text-muted">Acta fundacional de la ASDTSS. Toque la imagen para verla completa.</figcaption>
            </figure>
          </aside>
        </section>

        {/* Observatorio */}
        <section aria-labelledby="observatorio" className="border-y border-rule bg-card">
          <div className="mx-auto grid max-w-7xl gap-6 px-5 py-14 lg:grid-cols-12 lg:gap-14 lg:px-8">
            <h2 id="observatorio" className="font-display text-[clamp(1.6rem,2.6vw,2.2rem)] leading-[1.1] text-navy lg:col-span-5">
              El nacimiento del Observatorio
            </h2>
            <p className="max-w-[38em] text-lg leading-relaxed text-muted lg:col-span-7">
              El Observatorio nace dentro de la Asociación como su iniciativa de análisis, investigación y formación. Sigue los eventos, debates y decisiones del mundo del trabajo en Sudamérica y los comparte en su programa académico, en la sección de actualidad y en Latitud Sudamericana: Pensamiento Jurídico.
            </p>
          </div>
        </section>

        {/* Grupo fundador */}
        <section aria-labelledby="fundadores" className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-24">
          <h2 id="fundadores" className="font-display text-[clamp(1.9rem,3.4vw,3rem)] leading-[1.05] text-navy">
            Grupo fundador
          </h2>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">Delegados presentes en la reunión de constitución, por país, y los cargos de la Junta Ejecutiva 2026-2028 que el acta asigna a cada uno.</p>
          <ul className="mt-10 grid gap-px border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-3">
            {fundadores.map((g) => (
              <li key={g.pais} className="bg-card p-6 lg:p-7">
                <h3 className="font-display text-2xl text-navy">{g.pais}</h3>
                <ul className="mt-5 space-y-3">
                  {g.miembros.map((m) => (
                    <li key={m.nombre}>
                      <span className="font-semibold text-navy">{m.nombre}</span>
                      {m.cargo && <span className="block text-sm text-muted">{m.cargo}</span>}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
            <li aria-hidden className="hidden bg-card sm:block lg:col-span-2" />
          </ul>
        </section>

        {/* Imágenes */}
        <section aria-labelledby="imagenes" className="border-t border-rule">
          <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-24">
            <h2 id="imagenes" className="font-display text-[clamp(1.9rem,3.4vw,3rem)] leading-[1.05] text-navy">
              Imágenes del camino
            </h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">Archivo fotográfico de la Asociación, ordenado en sesiones, paneles y encuentros. Buena parte corresponde al XXIII Congreso Iberoamericano del Derecho del Trabajo y de la Seguridad Social «Guillermo Cabanellas», en Asunción, Paraguay.</p>

            <figure className="mt-12">
              <div className="overflow-hidden rounded-sm border border-rule bg-card">
                <Image src="/trayectoria/grupo-congreso.webp" alt="Fotografía grupal de unas veinte personas de pie en una sala, con banderas de varios países al fondo; varias llevan credenciales." width={1280} height={866} sizes="(min-width: 1280px) 1216px, 92vw" priority className="h-auto w-full" />
              </div>
              <figcaption className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">Fotografía grupal de participantes. {CRED}</figcaption>
            </figure>

            {grupos.map((g) => (
              <section key={g.titulo} aria-labelledby={`grupo-${g.fotos[0].src}`} className="mt-16 border-t border-rule pt-8">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 id={`grupo-${g.fotos[0].src}`} className="font-display text-2xl text-navy sm:text-3xl">{g.titulo}</h3>
                  <p className="text-sm tabular-nums text-muted">{g.fotos.length} fotografías</p>
                </div>
                <ul className="mt-8 columns-1 gap-8 sm:columns-2 lg:columns-3">
                  {g.fotos.map((f) => (
                    <li key={f.src} className="mb-10 break-inside-avoid">
                      <Foto f={f} />
                    </li>
                  ))}
                </ul>
              </section>
            ))}
            <p className="mt-12 text-sm text-muted">{CRED}</p>
          </div>
        </section>
      </div>
    </>
  );
}
