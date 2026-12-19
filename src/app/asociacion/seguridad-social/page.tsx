import type { Metadata } from "next";
import { asociacion, ogAsociacion } from "@/config/observatorio";
import { Migas } from "@/components/ui/Migas";
import { SeguridadSocial } from "@/components/seguridad-social/SeguridadSocial";

const descripcion = `Pensiones, salud, riesgos laborales y protección social en Sudamérica: el seguimiento de la ${asociacion.name} (${asociacion.acronym}).`;

export const metadata: Metadata = {
  title: "Seguridad social",
  description: descripcion,
  alternates: { canonical: "/asociacion/seguridad-social" },
  openGraph: { ...ogAsociacion, title: `Seguridad social | ${asociacion.acronym}`, description: descripcion, url: "/asociacion/seguridad-social" },
};

export default function Page() {
  return (
    <>
      <Migas raiz={[asociacion.acronym, asociacion.url]} ruta={[["Seguridad social", "/asociacion/seguridad-social"]]} />
      <SeguridadSocial enAsociacion />
    </>
  );
}
