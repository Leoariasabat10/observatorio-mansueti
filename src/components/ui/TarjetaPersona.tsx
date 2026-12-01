import Image from "next/image";
import { paises } from "@/lib/paises";
import { fotoParticipante, type Participante } from "@/content/participantes";

// Portrait card: 4:5 photo framed on the face (object-top), full name, country, verifiable roles.
export function TarjetaPersona({ p, mostrarPais = false }: { p: Participante; mostrarPais?: boolean }) {
  return (
    <article className="flex h-full flex-col bg-card">
      <div className="relative aspect-[4/5] overflow-hidden bg-[linear-gradient(180deg,#e8eef8,#d5dfee)]">
        <Image src={fotoParticipante(p.id)} alt={`Retrato de ${p.nombre}`} fill sizes="(min-width: 1024px) 280px, (min-width: 640px) 45vw, 50vw" className="object-cover object-top" />
      </div>
      <div className="flex-1 p-5">
        <h3 className="font-semibold leading-snug text-navy">{p.nombre}</h3>
        {mostrarPais && <p className="text-sm font-semibold text-blue">{paises[p.pais].nombre}</p>}
        <ul className="mt-2 space-y-1">
          {p.cargos.map((c) => (
            <li key={c} className="text-sm leading-snug text-muted">{c}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}
