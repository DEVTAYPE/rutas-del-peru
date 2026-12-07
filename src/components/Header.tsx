"use client";

import { useEffect, useRef, useState } from "react";
import Logo from "./Logo";
import { buttonClass } from "./ui/buttonClass";
import type { HeaderIcons } from "./serverIcons";
import { NAV, WHATSAPP_HELLO, whatsappLink } from "@/data/site";
import { cn } from "@/lib/cn";

type Props = {
  /** true en la portada: translúcido sobre el hero y sólido después. */
  overHero?: boolean;
  /** Prefijo de los enlaces (p. ej. "/" desde /preview). */
  base?: string;
  /** Iconos renderizados en el servidor (ver serverIcons.tsx). */
  icons: HeaderIcons;
};

/**
 * Patrón 13 · Header inteligente: píldora flotante (referencia 2), se oculta al bajar y aparece al subir.
 * Menú móvil con <dialog> nativo (foco atrapado y Esc para cerrar).
 */
export default function Header({ overHero = true, base = "", icons }: Props) {
  const [solid, setSolid] = useState(!overHero);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!overHero) return;
    const hero = document.getElementById("inicio");
    if (!hero) return;
    const io = new IntersectionObserver(([entry]) => setSolid(!entry.isIntersecting), {
      rootMargin: "-88px 0px 0px 0px",
    });
    io.observe(hero);
    return () => io.disconnect();
  }, [overHero]);

  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        const delta = y - lastY;
        if (Math.abs(delta) > 6) {
          setHidden(delta > 0 && y > 240);
          lastY = y;
        }
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const openMenu = () => {
    dialogRef.current?.showModal();
    setOpen(true);
  };
  const closeMenu = () => dialogRef.current?.close();

  return (
    <>
      <header
        className={cn("site-header", solid && "is-solid", hidden && !open && "is-hidden")}
        onFocusCapture={() => setHidden(false)}
      >
        <div className="wrap">
          <div className="header-pill">
            <a href={`${base}#inicio`} className="rounded-sm py-1" aria-label="Rutas del Perú, ir al inicio">
              <Logo />
            </a>
            <nav aria-label="Principal" className="hidden lg:block">
              <ul className="flex gap-8">
                {NAV.map((item) => (
                  <li key={item.href}>
                    <a href={`${base}${item.href}`} className="link-underline py-3 font-medium">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="flex items-center gap-2">
              <a href={`${base}#cotizar`} className={buttonClass("primary", "sm", "hidden md:inline-flex")}>
                <span>Cotizar</span>
              </a>
              <button
                type="button"
                onClick={openMenu}
                className="grid size-11 place-items-center rounded-full border border-current/25 lg:hidden"
                aria-label="Abrir menú"
                aria-haspopup="dialog"
                aria-expanded={open}
              >
                {icons.menu}
              </button>
            </div>
          </div>
        </div>
      </header>

      <dialog ref={dialogRef} className="menu-dialog on-dark" aria-label="Menú" onClose={() => setOpen(false)}>
        <div className="wrap flex min-h-full flex-col pt-3 pb-8">
          <div className="flex min-h-[var(--header-h)] items-center justify-between py-2 pr-2 pl-5">
            <Logo />
            <button
              type="button"
              onClick={closeMenu}
              className="grid size-11 place-items-center rounded-full border border-border-inverse"
              aria-label="Cerrar menú"
            >
              {icons.close}
            </button>
          </div>
          <nav aria-label="Menú móvil" className="mt-10 px-5">
            <ul className="grid gap-1">
              {NAV.map((item) => (
                <li key={item.href}>
                  <a href={`${base}${item.href}`} onClick={closeMenu} className="block py-3 font-display text-h2">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-auto grid gap-3 px-5 pt-10">
            <a href={`${base}#cotizar`} onClick={closeMenu} className={buttonClass("primary")}>
              <span>Cotizar mi viaje</span>
            </a>
            <a
              href={whatsappLink(WHATSAPP_HELLO)}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClass("secondary")}
            >
              {icons.whatsapp}
              <span>Escríbenos por WhatsApp</span>
            </a>
          </div>
        </div>
      </dialog>
    </>
  );
}
