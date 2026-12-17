import { addressLine, company } from "@/data/company";
import { navItems } from "@/data/navigation";
import { Logo } from "./Logo";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-brand-deep text-white/80">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo variant="light" className="h-14 w-auto" />
        </div>
        <nav aria-label="Stopka">
          <ul className="space-y-2">
            {navItems.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className="transition-colors hover:text-white">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <address className="space-y-1 not-italic">
          <p className="font-semibold text-white">{company.fullName}</p>
          <p>{addressLine}</p>
          <p>NIP {company.nip}</p>
          <p>REGON {company.regon}</p>
        </address>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-5 py-6 text-sm text-white/60 sm:px-6">
          © {year} {company.fullName}
        </p>
      </div>
    </footer>
  );
}
