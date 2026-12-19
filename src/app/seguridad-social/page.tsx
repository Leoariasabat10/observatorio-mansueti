import type { Metadata } from "next";
import { Migas } from "@/components/ui/Migas";
import { SeguridadSocial } from "@/components/seguridad-social/SeguridadSocial";

export const metadata: Metadata = {
  title: "Seguridad social",
  description: "Pensiones, salud, riesgos laborales y protección social en Sudamérica: novedades, publicaciones y conferencias del Observatorio ASDTSS sobre seguridad social.",
  alternates: { canonical: "/seguridad-social" },
};

export default function Page() {
  return (
    <>
      <Migas ruta={[["Seguridad social", "/seguridad-social"]]} />
      <SeguridadSocial />
    </>
  );
}
