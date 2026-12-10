import type { Metadata } from "next";
import { asociacion } from "@/config/observatorio";

// Every page under /asociacion is titled as the ASDTSS, never as the Observatorio (the root template adds "| Observatorio ASDTSS").
// The Open Graph image of this segment is ./opengraph-image.jpg (the ASDTSS card), so shares of these pages never show the Observatorio card.
export const metadata: Metadata = {
  title: { template: `%s | ${asociacion.acronym}, ${asociacion.name}`, default: asociacion.name },
};

export default function AsociacionLayout({ children }: LayoutProps<"/asociacion">) {
  return children;
}
