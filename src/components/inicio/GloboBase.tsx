"use client";

import { useEffect, useRef } from "react";

// Injects /globo-base.svg (sphere + dot grid, generated at build) inline once the page has loaded.
// Inline SVG never becomes the LCP element, and fetching it keeps the dots out of the page payload.
// It fades in under the routes; without JavaScript the routes and labels still show.
export function GloboBase() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let vivo = true;
    // Wait for load + an idle moment so parsing the dots never competes with the first render.
    const cargar = () => fetch("/globo-base.svg")
      .then((r) => (r.ok ? r.text() : ""))
      .then((svg) => {
        if (!vivo || !svg) return;
        el.innerHTML = svg;
        el.dataset.listo = "";
      })
      .catch(() => {});
    const ocioso = () => ("requestIdleCallback" in window ? requestIdleCallback(cargar, { timeout: 1500 }) : setTimeout(cargar, 300));
    // Only when the globe gets near the viewport (on phones it starts below the fold): ~2,000 dots
    // are a long layout task, so they never land during the first paint.
    const io = new IntersectionObserver(
      (entradas) => {
        if (!entradas.some((e) => e.isIntersecting)) return;
        io.disconnect();
        if (document.readyState === "complete") ocioso();
        else window.addEventListener("load", ocioso, { once: true });
      },
      { rootMargin: "200px" },
    );
    io.observe(el);
    return () => {
      vivo = false;
      io.disconnect();
      window.removeEventListener("load", ocioso);
    };
  }, []);
  return <div ref={ref} aria-hidden className="globo-base absolute inset-0" />;
}
