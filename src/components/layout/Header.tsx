"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, MessageCircle, X } from "lucide-react";
import { asociacion, contact, nav, navRapida, navSecciones, observatorio } from "@/config/observatorio";
import { Mark } from "@/components/brand/Mark";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const current = (href: string) =>
    href !== "#contacto" && (href === "/" ? pathname === "/" : pathname.startsWith(href)) ? "page" : undefined;

  return (
    <>
      <div className="hidden bg-navy-deep text-paper/80 md:block">
        <div className="mx-auto flex h-9 max-w-7xl items-center px-8 text-xs">
          <Link href={asociacion.url} className="inline-flex items-center gap-1.5 transition-colors hover:text-paper">
            Una iniciativa de la {asociacion.name} ({asociacion.acronym})
          </Link>
        </div>
      </div>
      <header style={{ viewTransitionName: "site-header" }} className="sticky top-0 z-40 border-b border-rule bg-card/95 backdrop-blur" onClick={(e) => (e.target as HTMLElement).closest("a") && setOpen(false)}>
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-3 lg:px-8">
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

          <nav aria-label="Principal" className="hidden lg:block">
            <ul className="flex items-center gap-8 whitespace-nowrap">
              {nav.map((item) => (
                <li key={item.href}>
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
            className="hidden shrink-0 items-center gap-2 rounded-sm bg-navy px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-blue lg:inline-flex"
          >
            <MessageCircle className="size-4" aria-hidden />
            WhatsApp
          </a>

          <button
            type="button"
            className="grid size-11 shrink-0 place-items-center rounded-sm border border-rule text-navy lg:hidden"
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
            {navRapida.map((item) => (
              <li key={item.href} className="shrink-0">
                <Link href={item.href} aria-current={current(item.href)} className="inline-flex min-h-11 items-center rounded-full border border-rule bg-card px-4 text-sm font-semibold whitespace-nowrap text-navy aria-[current=page]:border-navy aria-[current=page]:bg-navy aria-[current=page]:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Secciones editoriales" className="hidden border-t border-rule bg-paper lg:block">
          <ul className="mx-auto flex max-w-7xl items-center gap-10 px-8 whitespace-nowrap">
            {navSecciones.map((item) => (
              <li key={item.href}>
                <Link href={item.href} aria-current={current(item.href)} className="nav-link inline-block py-2.5 text-[0.9rem]">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav id="menu-movil" aria-label="Menú móvil" hidden={!open} className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-rule bg-card lg:hidden">
          {[
            { titulo: "Secciones", items: navSecciones },
            { titulo: "Observatorio", items: [...nav.filter((i) => i.href !== "#contacto").map((i) => (i.href === "/" ? { ...i, label: "Inicio" } : i)), { label: `La ${asociacion.acronym}`, href: asociacion.url }, { label: "Contacto", href: "#contacto" }] },
          ].map((g) => (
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
