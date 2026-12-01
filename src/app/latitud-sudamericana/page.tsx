import type { Metadata } from "next";
import { getEdiciones } from "@/lib/latitud";
import { EdicionVista, Masthead, SinEdiciones } from "@/components/latitud/Edicion";
import { Migas } from "@/components/ui/Migas";

export const metadata: Metadata = {
  title: "Latitud Sudamericana: Pensamiento Jurídico",
  description: "Magazine digital del Observatorio ASDTSS con artículos, análisis y reflexiones sobre el pensamiento jurídico sudamericano en Derecho del Trabajo y Seguridad Social.",
  alternates: { canonical: "/latitud-sudamericana" },
};

export default function Latitud() {
  const [ultima, ...anteriores] = getEdiciones();
  return (
    <>
      <Migas ruta={[["Latitud Sudamericana", "/latitud-sudamericana"]]} />
      <Masthead />
      {ultima ? <EdicionVista e={ultima} otras={anteriores} /> : <SinEdiciones />}
    </>
  );
}
