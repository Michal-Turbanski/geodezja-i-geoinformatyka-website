"use client";

import { AnimatePresence, m } from "motion/react";
import { useEffect, useState } from "react";
import { company } from "@/data/company";
import { navItems } from "@/data/navigation";
import { CloseIcon, MenuIcon, PhoneIcon } from "./icons";
import { easeOut } from "./motion/easing";

export function MobileMenu() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Zamknij menu" : "Otwórz menu"}
        onClick={() => setOpen((value) => !value)}
        className="grid size-11 place-items-center rounded-full text-brand transition-colors hover:bg-brand-tint"
      >
        {open ? <CloseIcon className="size-6" /> : <MenuIcon className="size-6" />}
      </button>
      <AnimatePresence>
        {open && (
          <m.nav
            id="mobile-menu"
            aria-label="Główna"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: easeOut }}
            className="absolute inset-x-0 top-full border-b border-border bg-background shadow-lg shadow-brand/5"
          >
            <ul className="mx-auto flex max-w-6xl flex-col px-5 py-3">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setOpen(false)}
                    className="block rounded-md px-3 py-3 text-lg font-semibold text-foreground hover:bg-brand-tint hover:text-brand"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li className="mt-2 pb-2">
                <a
                  href={company.phone.href}
                  className="flex items-center justify-center gap-2 rounded-full bg-brand px-4 py-3 font-semibold text-white"
                >
                  <PhoneIcon className="size-5" />
                  Zadzwoń: {company.phone.display}
                </a>
              </li>
            </ul>
          </m.nav>
        )}
      </AnimatePresence>
    </div>
  );
}
