import type { Metadata } from "next";
import { asociacion, contact } from "@/config/observatorio";
import { Migas } from "@/components/ui/Migas";

export const metadata: Metadata = {
  title: "Política de tratamiento de datos",
  description: `Qué datos personales recibe la ${asociacion.acronym} en este sitio, para qué los usa, dónde se guardan y cómo pedir que se corrijan o se eliminen.`,
  alternates: { canonical: "/tratamiento-de-datos" },
};

// PENDIENTE (cliente): identificación legal y domicilio del responsable, cuando la Asociación los confirme.
const secciones: [string, string[]][] = [
  ["Responsable", [`${asociacion.name} (${asociacion.acronym}). Correo: ${contact.email}. WhatsApp: ${contact.phoneDisplay} (Colombia).`]],
  ["Qué datos recibimos", [
    "Solo los que usted escribe en los formularios: nombre, correo electrónico, país, perfil profesional, WhatsApp (opcional) y mensaje (opcional).",
    "Además medimos cuántas visitas recibe cada página con una herramienta de analítica que no usa cookies ni identifica a las personas.",
  ]],
  ["Para qué los usamos", [
    "Para registrar su participación en las actividades, enviarle el boletín y los avisos que haya pedido, y responder a las solicitudes de participación en la Asociación. No vendemos ni cedemos sus datos con fines comerciales.",
  ]],
  ["Dónde se guardan", [
    "Los formularios se reciben por conexión cifrada y se guardan en Netlify, un proveedor de servicios web con servidores fuera de Colombia. Al autorizar el tratamiento, usted acepta esa transmisión. Conservamos los datos mientras sirvan al fin para el que los entregó o hasta que pida eliminarlos.",
  ]],
  ["Sus derechos", [
    `Puede conocer, actualizar, corregir y eliminar sus datos, pedir prueba de la autorización o retirarla en cualquier momento. Escriba a ${contact.email}.`,
    "Tratamos los datos conforme a la Ley 1581 de 2012 de Colombia. Si considera que no la cumplimos, puede presentar una queja ante la Superintendencia de Industria y Comercio. Si vive en otro país, conserva también los derechos que le reconozca su ley.",
  ]],
  ["Vigencia", ["Esta política rige desde el 15 de diciembre de 2026. Los cambios se publicarán en esta página."]],
];

export default function TratamientoDeDatos() {
  return (
    <>
      <Migas ruta={[["Tratamiento de datos", "/tratamiento-de-datos"]]} />
      <article className="mx-auto max-w-7xl px-5 py-16 sm:py-24 lg:px-8">
        <h1 className="max-w-3xl font-display text-[clamp(2.4rem,5.6vw,4.4rem)] leading-[0.98] tracking-[-0.02em] text-balance text-navy">Política de tratamiento de datos</h1>
        <div className="mt-12 max-w-[42em] space-y-10">
          {secciones.map(([titulo, parrafos]) => (
            <section key={titulo}>
              <h2 className="font-serif text-2xl text-navy">{titulo}</h2>
              {parrafos.map((p) => (
                <p key={p} className="mt-3 leading-relaxed text-muted [overflow-wrap:anywhere]">{p}</p>
              ))}
            </section>
          ))}
        </div>
      </article>
    </>
  );
}
