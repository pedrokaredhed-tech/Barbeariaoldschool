import { barbershop } from "@/lib/config";
import { StarIcon } from "./icons";

export function ClubSection() {
  const { club } = barbershop;

  return (
    <section id="clube" className="section-texture bg-surface py-14 sm:py-20">
      <div className="relative mx-auto max-w-4xl px-4 sm:px-6">
        <div className="card overflow-hidden border-gold/30 p-6 sm:p-8 md:p-12">
          <div className="flex flex-col gap-6 sm:flex-row sm:flex-wrap sm:items-start sm:justify-between">
            <div>
              <span className="eyebrow">
                <StarIcon className="h-3.5 w-3.5" /> Assinatura
              </span>
              <h2 className="font-display mt-4 text-2xl text-foreground sm:text-3xl md:text-4xl">
                {club.name}
              </h2>
              <p className="mt-2 text-muted">
                Corte e barba sempre em dia, sem se preocupar com o bolso.
              </p>
            </div>

            <div className="sm:text-right">
              <div className="flex items-baseline gap-1 sm:justify-end">
                <span className="text-sm text-muted">a partir de</span>
              </div>
              <div className="flex items-baseline gap-1 sm:justify-end">
                <span className="font-display text-xl text-gold-2 sm:text-2xl">R$</span>
                <span className="font-display text-4xl text-gold-2 sm:text-5xl">{club.priceFrom}</span>
                <span className="text-muted">{club.pricePeriod}</span>
              </div>
              {club.limitedSpots && (
                <span className="mt-2 inline-block rounded-full border border-gold/40 px-3 py-1 text-xs uppercase tracking-wide text-gold-2">
                  Vagas limitadas
                </span>
              )}
            </div>
          </div>

          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {club.benefits.map((benefit) => (
              <li key={benefit} className="flex items-start gap-3 text-sm text-foreground/90">
                <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-gold-2" />
                {benefit}
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <a href={barbershop.bookingUrl} target="_blank" rel="noreferrer" className="btn-primary">
              Quero fazer parte do clube
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
