"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Field, { describedBy } from "./ui/Field";
import Stepper from "./ui/Stepper";
import { buttonClass } from "./ui/buttonClass";
import { QUOTE_EVENT } from "./QuoteButton";
import type { ContactIcons } from "./serverIcons";
import { DESTINO_OPTIONS } from "@/data/content";
import { whatsappLink } from "@/data/site";
import { cn } from "@/lib/cn";

type Errors = Partial<Record<"destino" | "ida" | "regreso", string>>;

const toDisplayDate = (iso: string) => iso.split("-").reverse().join("/");
const todayIso = () => {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
};

export function buildMessage(v: { destino: string; ida: string; regreso: string; viajeros: number; nombre: string }) {
  const destino =
    v.destino === "Aún no lo decido"
      ? "Quiero cotizar un viaje y aún no decido el destino."
      : `Quiero cotizar un viaje a ${v.destino}.`;
  const fechas = v.regreso
    ? `Fechas: del ${toDisplayDate(v.ida)} al ${toDisplayDate(v.regreso)}.`
    : `Fecha de ida: ${toDisplayDate(v.ida)}.`;
  const nombre = v.nombre.trim() ? ` Mi nombre es ${v.nombre.trim()}.` : "";
  return `Hola, Rutas del Perú. ${destino} ${fechas} Viajeros: ${v.viajeros}.${nombre}`;
}

/**
 * Formulario de cotización (CTA principal). No hay backend (sitio estático):
 * al enviarlo se abre WhatsApp con el mensaje armado.
 */
export default function ContactForm({ icons }: { icons: ContactIcons }) {
  const [destino, setDestino] = useState("");
  const [ida, setIda] = useState("");
  const [regreso, setRegreso] = useState("");
  const [viajeros, setViajeros] = useState(2);
  const [nombre, setNombre] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState("");
  const [minDate, setMinDate] = useState<string | undefined>(undefined);
  const destinoRef = useRef<HTMLSelectElement>(null);
  const idaRef = useRef<HTMLInputElement>(null);
  const regresoRef = useRef<HTMLInputElement>(null);

  // `min` = hoy, calculado en el navegador (en el build no se sabe la fecha de visita)
  useEffect(() => {
    const id = requestAnimationFrame(() => setMinDate(todayIso()));
    return () => cancelAnimationFrame(id);
  }, []);

  // "Cotizar este viaje" (tarjetas) deja elegido el destino
  useEffect(() => {
    const onQuote = (e: Event) => {
      const value = (e as CustomEvent<string>).detail;
      setDestino(value);
      setErrors((prev) => ({ ...prev, destino: undefined }));
      setStatus("");
      window.setTimeout(() => idaRef.current?.focus({ preventScroll: true }), 900);
    };
    window.addEventListener(QUOTE_EVENT, onQuote);
    return () => window.removeEventListener(QUOTE_EVENT, onQuote);
  }, []);

  const validate = (): Errors => {
    const next: Errors = {};
    if (!destino) next.destino = "Elige un destino o marca «Aún no lo decido».";
    if (!ida) next.ida = "Indica la fecha de ida.";
    else if (minDate && ida < minDate) next.ida = "La fecha de ida no puede ser anterior a hoy.";
    if (regreso && ida && regreso <= ida) next.regreso = "La fecha de regreso debe ser posterior a la de ida.";
    return next;
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    if (next.destino) return destinoRef.current?.focus();
    if (next.ida) return idaRef.current?.focus();
    if (next.regreso) return regresoRef.current?.focus();

    const url = whatsappLink(buildMessage({ destino, ida, regreso, viajeros, nombre }));
    window.open(url, "_blank", "noopener,noreferrer");
    setStatus("Listo. Abrimos WhatsApp con tu mensaje; si no se abrió, revisa que tu navegador permita ventanas emergentes.");
  };

  return (
    <form noValidate onSubmit={onSubmit} className="grid gap-5 rounded-lg bg-surface-elevated p-5 text-text md:p-8">
      <Field id="destino" label="Destino" icon={icons.mapPin} errorIcon={icons.warning} error={errors.destino}>
        <select
          ref={destinoRef}
          id="destino"
          name="destino"
          required
          value={destino}
          onChange={(e) => {
            setDestino(e.target.value);
            setErrors((p) => ({ ...p, destino: undefined }));
          }}
          aria-invalid={errors.destino ? true : undefined}
          aria-describedby={describedBy("destino", { error: errors.destino })}
          className="input input--icon"
        >
          <option value="" disabled>
            Elige un destino
          </option>
          {DESTINO_OPTIONS.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
        <span className="pointer-events-none absolute top-1/2 right-3.5 flex -translate-y-1/2 text-text-muted">
          {icons.caret}
        </span>
      </Field>

      <div className="grid gap-5 md:grid-cols-2">
        <Field id="ida" label="Fecha de ida" icon={icons.calendar} errorIcon={icons.warning} error={errors.ida}>
          <input
            ref={idaRef}
            id="ida"
            name="ida"
            type="date"
            required
            min={minDate}
            value={ida}
            onChange={(e) => {
              setIda(e.target.value);
              setErrors((p) => ({ ...p, ida: undefined }));
            }}
            aria-invalid={errors.ida ? true : undefined}
            aria-describedby={describedBy("ida", { error: errors.ida })}
            className="input input--icon"
          />
        </Field>
        <Field
          id="regreso"
          label="Fecha de regreso"
          hint="opcional"
          icon={icons.calendar}
          errorIcon={icons.warning}
          error={errors.regreso}
        >
          <input
            ref={regresoRef}
            id="regreso"
            name="regreso"
            type="date"
            min={ida || minDate}
            value={regreso}
            onChange={(e) => {
              setRegreso(e.target.value);
              setErrors((p) => ({ ...p, regreso: undefined }));
            }}
            aria-invalid={errors.regreso ? true : undefined}
            aria-describedby={describedBy("regreso", { error: errors.regreso })}
            className="input input--icon"
          />
        </Field>
      </div>

      <div className="grid items-end gap-5 md:grid-cols-[auto_1fr]">
        <Stepper
          id="viajeros"
          label="Viajeros"
          value={viajeros}
          onChange={setViajeros}
          name="viajeros"
          minusIcon={icons.minus}
          plusIcon={icons.plus}
        />
        <Field id="nombre" label="Tu nombre" hint="opcional" icon={icons.user}>
          <input
            id="nombre"
            name="nombre"
            type="text"
            autoComplete="given-name"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            className="input input--icon"
          />
        </Field>
      </div>

      <div className="grid gap-3 pt-1">
        <button type="submit" className={buttonClass("primary", "md", "w-full md:w-fit")}>
          {icons.whatsapp}
          <span>Enviar por WhatsApp</span>
        </button>
        <p className="text-sm text-text-muted">
          Se abrirá WhatsApp en una pestaña nueva con tu mensaje listo. Esta web no guarda tus datos.
        </p>
        <p
          role="status"
          aria-live="polite"
          className={cn(
            "flex items-start gap-2 rounded-md border border-success p-3 text-sm",
            status ? "flex" : "hidden",
          )}
        >
          {icons.check}
          {status}
        </p>
      </div>
    </form>
  );
}
