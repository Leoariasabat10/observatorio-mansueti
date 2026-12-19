"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, MessageCircle, X } from "lucide-react";
import { asociacion, contact, esAsociacion, nav, navAsociacion, navRapida, navSecciones, observatorio } from "@/config/observatorio";
import { Mark } from "@/components/brand/Mark";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const boton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    // Escape closes the menu and returns focus to its toggle (WCAG 2.4.3), instead of dropping it on <body>.
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      boton.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  // /asociacion/* is the ASDTSS: own wordmark, own navigation, no Observatorio sections (same domain, two identities).
  const enAsociacion = esAsociacion(pathname);
  const principal = enAsociacion ? navAsociacion : nav;
  const rapida = enAsociacion ? navAsociacion : navRapida;

  const current = (href: string) =>
    !href.includes("#") && (href === "/" || href === "/asociacion" ? pathname === href : pathname.startsWith(href)) ? "page" : undefined;

  return (
    <>
      {/* Entity switcher: the site holds two institutions on one domain. Visible at every size; the indicator slides and,
          where View Transitions exist, the header is swept in from the side of the entity being entered (globals.css, "cambio"). */}
      <div style={{ viewTransitionName: "selector-entidad" }} className="bg-navy-deep text-paper/80">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 lg:px-8">
          <p className="hidden truncate py-2.5 text-xs md:block">
            {enAsociacion
              ? `El ${observatorio.shortName} es la iniciativa de investigación de la Asociación.`
              : `Una iniciativa de la ${asociacion.name} (${asociacion.acronym}).`}
          </p>
          <nav aria-label="Cambiar de sitio" className="w-full py-1.5 md:w-auto">
            <ul data-entidad={enAsociacion ? "asociacion" : "observatorio"} className="selector-entidad relative grid grid-cols-2 rounded-full bg-white/10 p-1 text-xs font-semibold">
              {[
                { id: "observatorio", label: "Observatorio", href: "/", activo: !enAsociacion },
                { id: "asociacion", label: `Asociación ${asociacion.acronym}`, href: asociacion.url, activo: enAsociacion },
              ].map((e) => (
                <li key={e.id} className="relative z-10">
                  <Link
                    href={e.href}
                    aria-current={e.activo ? "true" : undefined}
                    transitionTypes={[`a-${e.id}`]}
                    className={`flex min-h-9 items-center justify-center rounded-full px-4 whitespace-nowrap transition-colors duration-300 ${e.activo ? (e.id === "asociacion" ? "text-heritage" : "text-navy") : "text-paper/80 hover:text-paper"}`}
                  >
                    {e.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
      <header style={{ viewTransitionName: "site-header" }} className={`sticky top-0 z-40 border-b border-rule bg-card/95 backdrop-blur ${enAsociacion ? "border-t-[3px] border-t-heritage" : ""}`} onClick={(e) => (e.target as HTMLElement).closest("a") && setOpen(false)}>
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-3 lg:px-8">
          {enAsociacion ? (
            <Link href={asociacion.url} className="flex min-w-0 items-center gap-3">
              <span className="font-display text-[1.7rem] leading-none font-medium tracking-[0.02em] text-heritage sm:text-[2rem]">{asociacion.acronym}</span>
              <span className="min-w-0 border-l border-rule pl-3 text-[0.78rem] leading-snug text-navy sm:text-[0.85rem]">
                <span className="block max-w-[15.5rem] font-semibold">{asociacion.name}</span>
                <span className="sr-only">, inicio de la Asociación</span>
              </span>
            </Link>
          ) : (
          <Link href="/" className="flex min-w-0 items-center gap-3">
            <Mark className="h-10 w-auto shrink-0 sm:h-12" priority />
            <span className="min-w-0 border-l border-rule pl-3 leading-tight">
              <span className="block text-[0.95rem] font-extrabold tracking-[0.04em] text-navy sm:text-base">
                OBSERVATORIO {observatorio.acronym}
              </span>
              <span className="block text-[0.85rem] text-heritage italic sm:text-[0.9rem]">{observatorio.honoree}</span>
              <span className="sr-only">, inicio</span>
            </span>
          </Link>
          )}

          <nav aria-label="Principal" className="hidden xl:block">
            <ul className="flex items-center gap-3.5 whitespace-nowrap 2xl:gap-8">
              {principal.map((item) => (
                <li key={item.href} className="shrink-0">
                  <Link href={item.href} aria-current={current(item.href)} className="nav-link">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <a
            href={contact.whatsapp}
            target="_blank"
            rel="noopener"
            className="hidden shrink-0 items-center gap-2 rounded-sm bg-navy px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-blue xl:inline-flex"
          >
            <MessageCircle className="size-4" aria-hidden />
            {/* Icon-only below 2xl: the Asociación's seven links need the room. */}
            <span className="sr-only 2xl:not-sr-only">WhatsApp</span>
          </a>

          <button
            ref={boton}
            type="button"
            className="grid size-11 shrink-0 place-items-center rounded-sm border border-rule text-navy xl:hidden"
            aria-expanded={open}
            aria-controls="menu-movil"
            onClick={() => setOpen((o) => !o)}
          >
            <span className="sr-only">{open ? "Cerrar menú" : "Abrir menú"}</span>
            {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
          </button>
        </div>

        <nav aria-label="Accesos rápidos" hidden={open} className="border-t border-rule bg-paper lg:hidden">
          <ul className="pills mx-auto flex max-w-7xl gap-2 overflow-x-auto px-5 py-2">
            {rapida.map((item) => (
              <li key={item.href} className="shrink-0">
                <Link href={item.href} aria-current={current(item.href)} className="inline-flex min-h-11 items-center rounded-full border border-rule bg-card px-4 text-sm font-semibold whitespace-nowrap text-navy aria-[current=page]:border-navy aria-[current=page]:bg-navy aria-[current=page]:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Secciones editoriales" hidden={enAsociacion} className="hidden border-t border-rule bg-paper lg:block">
          <ul className="mx-auto flex max-w-7xl items-center gap-7 px-8 whitespace-nowrap 2xl:gap-10">
            {navSecciones.map((item) => (
              <li key={item.href} className="shrink-0">
                {/* Six sections fit in one row only with the short labels below 2xl. */}
                <Link href={item.href} aria-current={current(item.href)} className="nav-link inline-block py-2.5 text-[0.9rem]">
                  <span className="2xl:hidden">{item.corto}</span>
                  <span className="hidden 2xl:inline">{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav id="menu-movil" aria-label="Menú móvil" hidden={!open} className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-rule bg-card xl:hidden">
          {(enAsociacion
            ? [{ titulo: asociacion.acronym, items: navAsociacion }, { titulo: "Observatorio", items: [{ label: `Ir al ${observatorio.shortName}`, href: "/" }] }]
            : [
            { titulo: "Secciones", items: navSecciones },
            { titulo: "Observatorio", items: [...nav.filter((i) => i.href !== "#contacto").map((i) => (i.href === "/" ? { ...i, label: "Inicio" } : i)), { label: `La ${asociacion.acronym}`, href: asociacion.url }, { label: "Contacto", href: "#contacto" }] },
          ]).map((g) => (
            <div key={g.titulo} className="mx-auto max-w-7xl px-5 pt-6">
              <p className="eyebrow text-blue">{g.titulo}</p>
              <ul className="mt-2">
                {g.items.map((item) => (
                  <li key={item.href} className="border-b border-rule last:border-b-0">
                    <Link href={item.href} aria-current={current(item.href)} className="flex min-h-12 items-center py-2 font-display text-[1.45rem] leading-tight text-navy aria-[current=page]:text-blue">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="mx-auto max-w-7xl space-y-4 px-5 py-5">
            <a href={contact.whatsapp} target="_blank" rel="noopener" className="flex w-full items-center justify-center gap-2 rounded-sm bg-navy px-5 py-3.5 text-sm font-semibold text-white">
              <MessageCircle className="size-4" aria-hidden />
              Escribir por WhatsApp
            </a>
          </div>
        </nav>
      </header>
    </>
  );
}
