"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { paises } from "@/lib/paises";

// Receiver: a minimal Netlify site (see formularios/LEEME.md). This site is static and has no server.
const DESTINO = "https://asdtss-formularios.netlify.app/";

const textos = {
  evento: { boton: "Registrarme", ok: "Quedó registrado. El enlace de acceso está en esta misma página: guárdela o agréguela a su calendario." },
  boletin: { boton: "Suscribirme", ok: "Gracias. Le escribiremos cuando haya un nuevo número o actividad." },
  afiliacion: { boton: "Enviar solicitud", ok: "Recibimos su solicitud. La Asociación le responderá al correo que nos dejó." },
} as const;

const perfiles = ["Abogacía", "Judicatura o función pública", "Docencia o investigación", "Estudiante", "Sindicato u organización", "Empresa", "Otro"];

// Works without JavaScript too: the browser posts the form and the receiver shows its own thank-you page.
export function FormularioRegistro({ tipo, evento, inverso = false }: { tipo: keyof typeof textos; evento?: string; inverso?: boolean }) {
  const id = useId();
  const [estado, setEstado] = useState<"listo" | "enviando" | "ok" | "error">("listo");
  const t = textos[tipo];

  async function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setEstado("enviando");
    try {
      const r = await fetch(DESTINO, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(new FormData(form) as unknown as Record<string, string>).toString(),
      });
      if (!r.ok) throw new Error(String(r.status));
      form.reset();
      setEstado("ok");
    } catch {
      setEstado("error");
    }
  }

  const campo = "mt-1.5 block w-full rounded-sm border border-navy/40 bg-white px-3.5 py-3 text-base text-navy";
  const etiqueta = `block text-sm font-semibold ${inverso ? "text-paper" : "text-navy"}`;
  const enlace = "underline underline-offset-2";

  return (
    <form name={tipo} method="POST" action={`${DESTINO}gracias/`} onSubmit={enviar} className="grid gap-5 sm:grid-cols-2">
      <input type="hidden" name="form-name" value={tipo} />
      {evento && <input type="hidden" name="evento" value={evento} />}
      <p className="hidden">
        <label>
          No llene este campo <input name="sitio-web" tabIndex={-1} autoComplete="off" />
        </label>
      </p>
      <label className={etiqueta}>
        Nombre completo
        <input name="nombre" required autoComplete="name" className={campo} />
      </label>
      <label className={etiqueta}>
        Correo electrónico
        <input name="correo" type="email" required autoComplete="email" className={campo} />
      </label>
      <label className={etiqueta}>
        País
        <select name="pais" required defaultValue="" autoComplete="country-name" className={campo}>
          <option value="" disabled>Elija un país</option>
          {Object.values(paises).map((p) => p.nombre).sort((a, b) => a.localeCompare(b, "es")).map((n) => <option key={n}>{n}</option>)}
          <option>Otro</option>
        </select>
      </label>
      {tipo !== "boletin" && (
        <label className={etiqueta}>
          Perfil
          <select name="perfil" required defaultValue="" className={campo}>
            <option value="" disabled>Elija una opción</option>
            {perfiles.map((p) => <option key={p}>{p}</option>)}
          </select>
        </label>
      )}
      {tipo === "afiliacion" && (
        <>
          <label className={etiqueta}>
            WhatsApp <span className="font-normal">(opcional)</span>
            <input name="whatsapp" type="tel" autoComplete="tel" className={campo} />
          </label>
          <label className={`${etiqueta} sm:col-span-2`}>
            ¿Cómo le gustaría participar? <span className="font-normal">(opcional)</span>
            <textarea name="mensaje" rows={3} maxLength={1500} className={campo} />
          </label>
        </>
      )}
      <div className={`grid gap-3 text-sm leading-relaxed sm:col-span-2 ${inverso ? "text-paper/85" : "text-muted"}`}>
        {tipo === "evento" && (
          <label className="flex gap-3">
            <input type="checkbox" name="boletin" value="si" className="mt-1 size-4 shrink-0 accent-blue" />
            Quiero recibir también el boletín y los avisos de próximas actividades.
          </label>
        )}
        <div className="flex gap-3">
          <input type="checkbox" id={`${id}-aut`} name="autorizacion" value="si" required className="mt-1 size-4 shrink-0 accent-blue" />
          <label htmlFor={`${id}-aut`}>
            Autorizo el tratamiento de mis datos para este fin, según la{" "}
            <Link href="/tratamiento-de-datos" className={enlace}>política de tratamiento de datos</Link>.
          </label>
        </div>
      </div>
      <div className="sm:col-span-2">
        <button type="submit" disabled={estado === "enviando"} className={`inline-flex items-center justify-center rounded-sm px-6 py-3.5 text-sm font-semibold transition-colors duration-200 disabled:opacity-70 ${inverso ? "bg-paper text-navy hover:bg-white" : "bg-navy text-white hover:bg-blue"}`}>
          {estado === "enviando" ? "Enviando…" : t.boton}
        </button>
        <p role="status" className={`mt-4 text-sm font-medium ${inverso ? "text-paper" : "text-navy"} empty:hidden`}>
          {estado === "ok" && t.ok}
          {estado === "error" && "No pudimos enviar el registro. Revise su conexión e inténtelo de nuevo."}
        </p>
      </div>
    </form>
  );
}
