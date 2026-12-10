"use client";

import { usePathname } from "next/navigation";
import { asociacion, esAsociacion, observatorio } from "@/config/observatorio";

// Editorial wordmark of the footer: the Observatorio on its pages, the ASDTSS on /asociacion/*.
export function MarcaPie() {
  const enAsociacion = esAsociacion(usePathname());
  return (
    <div className="mx-auto max-w-7xl px-5 pt-20 pb-14 lg:px-8 lg:pt-28">
      <p className="font-display text-[clamp(3.25rem,11.5vw,10.5rem)] leading-[0.82] font-medium tracking-[-0.035em]" aria-hidden>
        {enAsociacion ? <span className="text-gold">{asociacion.acronym}</span> : <>Observatorio <span className="text-sky">{observatorio.acronym}</span></>}
      </p>
      <div className="mt-8 flex flex-col gap-3 border-t border-paper/15 pt-6 sm:flex-row sm:items-baseline sm:justify-between">
        <p className="font-display text-2xl text-gold italic sm:text-3xl">{observatorio.honoree}</p>
        <p className="max-w-md text-sm text-paper/70">{enAsociacion ? asociacion.name : observatorio.name}</p>
      </div>
    </div>
  );
}
