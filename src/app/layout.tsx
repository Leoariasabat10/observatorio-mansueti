import type { Metadata, Viewport } from "next";
import { ViewTransition } from "react";
import { Bodoni_Moda, Schibsted_Grotesk } from "next/font/google";
import { asociacion, observatorio } from "@/config/observatorio";
import { siteConfig } from "@site";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

// Bodoni Moda (high-contrast didone, optical-size axis) only at large sizes; Schibsted Grotesk for text and UI. Both OFL.
const bodoni = Bodoni_Moda({ variable: "--font-bodoni", subsets: ["latin"], axes: ["opsz"], style: ["normal"] });
// Italic only appears below the fold (footer, month headings): its own family, not preloaded, so it never competes with the first paint.
const bodoniItalica = Bodoni_Moda({ variable: "--font-bodoni-italica", subsets: ["latin"], axes: ["opsz"], style: ["italic"], preload: false });
const schibsted = Schibsted_Grotesk({ variable: "--font-schibsted", subsets: ["latin"], style: ["normal", "italic"] });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${observatorio.shortName} | ${observatorio.name}`,
    template: `%s | ${observatorio.shortName}`,
  },
  description: observatorio.mission,
  // og:site_name = the domain's site name (the ASDTSS), consistent with the WebSite JSON-LD on the home page.
  openGraph: { type: "website", locale: "es_CO", siteName: asociacion.acronym },
  twitter: { card: "summary_large_image" },
  // Google Search Console tag: the code goes in site.config.ts (googleVerification), not here.
  verification: siteConfig.googleVerification ? { google: siteConfig.googleVerification } : undefined,
};

export const viewport: Viewport = {
  themeColor: "#03174a",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-CO" data-scroll-behavior="smooth" className={`${bodoni.variable} ${bodoniItalica.variable} ${schibsted.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-navy focus:px-4 focus:py-2 focus:text-paper"
        >
          Saltar al contenido
        </a>
        <Header />
        <main id="main" className="flex-1">
          {/* Route changes crossfade (React ViewTransition); off under reduced motion via CSS. */}
          <ViewTransition>{children}</ViewTransition>
        </main>
        <Footer />
        {/* Vercel Web Analytics: no cookies, no personal data. Served by Vercel itself, only in production. */}
        <script defer src="/_vercel/insights/script.js" />
      </body>
    </html>
  );
}
