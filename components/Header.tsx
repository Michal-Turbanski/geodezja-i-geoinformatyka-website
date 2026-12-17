import { company } from "@/data/company";
import { navItems } from "@/data/navigation";
import { PhoneIcon } from "./icons";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";
import { ScrollRuler } from "./motion/ScrollRuler";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-md">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded-md focus:bg-background focus:px-3 focus:py-2"
      >
        Przejdź do treści
      </a>
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-6 px-5 sm:px-6">
        <a href="#top" aria-label="Geodezja i Geoinformatyka, strona główna" className="shrink-0">
          <Logo priority className="h-12 w-auto sm:h-14" />
        </a>
        <nav aria-label="Główna" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="rounded-md px-3 py-2 text-[0.95rem] font-semibold text-muted transition-colors hover:bg-brand-tint hover:text-brand"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <a
            href={company.phone.href}
            className="hidden items-center gap-2 rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-deep sm:inline-flex"
          >
            <PhoneIcon className="size-4" />
            {company.phone.display}
          </a>
          <MobileMenu />
        </div>
      </div>
      <ScrollRuler />
    </header>
  );
}
