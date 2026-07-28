import { barbershop } from "@/lib/config";
import { LogoMark, LogoWordmark } from "./Logo";
import { PinIcon, ClockIcon, InstagramIcon, WhatsappIcon } from "./icons";

export function Footer() {
  return (
    <footer id="contato" className="border-t border-border bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-3">
              <LogoMark className="h-10 w-10" />
              <LogoWordmark />
            </div>
            <p className="mt-4 text-sm text-muted">
              {barbershop.tagline} · Desde {barbershop.since}
            </p>
          </div>

          <div>
            <h3 className="font-display text-sm uppercase tracking-[0.14em] text-gold-2">
              Contato
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-muted">
              <li className="flex items-start gap-2">
                <PinIcon className="mt-0.5 h-4 w-4 flex-shrink-0 text-gold-2" />
                {barbershop.address}
              </li>
              <li>
                <a
                  href={`https://wa.me/${barbershop.whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-start gap-2 transition-colors hover:text-foreground"
                >
                  <WhatsappIcon className="mt-0.5 h-4 w-4 flex-shrink-0 text-gold-2" />
                  {barbershop.phoneDisplay}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm uppercase tracking-[0.14em] text-gold-2">
              Horário
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-muted">
              {barbershop.hours.map((h) => (
                <li key={h.day} className="flex items-start gap-2">
                  <ClockIcon className="mt-0.5 h-4 w-4 flex-shrink-0 text-gold-2" />
                  <span>
                    {h.day}: {h.time}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm uppercase tracking-[0.14em] text-gold-2">
              Redes Sociais
            </h3>
            <div className="mt-4 flex items-center gap-3">
              <a
                href={barbershop.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted transition-colors hover:border-gold hover:text-gold-2"
                aria-label="Instagram"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a
                href={`https://wa.me/${barbershop.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted transition-colors hover:border-gold hover:text-gold-2"
                aria-label="WhatsApp"
              >
                <WhatsappIcon className="h-4 w-4" />
              </a>
            </div>
            <a href={barbershop.bookingUrl} target="_blank" rel="noreferrer" className="btn-primary mt-6">
              Agendar Horário
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-border pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {new Date().getFullYear()} {barbershop.name}. Todos os direitos reservados.
          </span>
          <span>
            {barbershop.street} · {barbershop.city}/{barbershop.state}
          </span>
        </div>
      </div>
    </footer>
  );
}
