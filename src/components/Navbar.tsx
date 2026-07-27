import Link from "next/link";
import { barbershop } from "@/lib/config";
import { LogoMark, LogoWordmark } from "./Logo";
import { InstagramIcon } from "./icons";

const links = [
  { href: "#inicio", label: "Início" },
  { href: "#servicos", label: "Serviços" },
  { href: "#clube", label: "Clube" },
  { href: "#escola", label: "Escola" },
  { href: "#contato", label: "Contato" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
        <Link href="#inicio" className="flex items-center gap-3">
          <LogoMark className="h-10 w-10" />
          <LogoWordmark />
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-muted transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={barbershop.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="hidden h-9 w-9 items-center justify-center rounded-full border border-border text-muted transition-colors hover:border-gold hover:text-gold-2 sm:inline-flex"
            aria-label="Instagram da Barbearia Old School"
          >
            <InstagramIcon className="h-4 w-4" />
          </a>
          <a href={barbershop.bookingUrl} target="_blank" rel="noreferrer" className="btn-primary">
            Agendar
          </a>
        </div>
      </div>
    </header>
  );
}
