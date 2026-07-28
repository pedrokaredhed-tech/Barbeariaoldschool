import Image from "next/image";
import { barbershop } from "@/lib/config";

export function Hero() {
  return (
    <section id="inicio" className="hero-glow section-texture overflow-hidden">
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:gap-12 sm:px-6 sm:py-20 md:grid-cols-2 md:py-28">
        <div>
          <span className="eyebrow">Old School Conceito · Desde {barbershop.since}</span>
          <h1 className="font-display mt-5 text-3xl leading-tight text-foreground sm:text-4xl md:text-5xl">
            {barbershop.heroTitle}
          </h1>
          <p className="mt-5 max-w-md text-base text-muted sm:text-lg">
            {barbershop.heroSubtitle}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
            <a
              href={barbershop.bookingUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-primary text-center"
            >
              Agendar Horário
            </a>
            <a href="#clube" className="btn-outline text-center">
              Conhecer o Clube
            </a>
          </div>
          <p className="mt-6 text-xs uppercase tracking-[0.2em] text-muted">
            {barbershop.street} · {barbershop.city}/{barbershop.state}
          </p>
        </div>

        <div className="relative mx-auto aspect-[4/5] w-full max-w-xs sm:max-w-md">
          <div className="card h-full w-full overflow-hidden">
            <Image
              src="/images/hero-barbershop-vintage.jpg"
              alt="Barbeiro finalizando um corte na Barbearia Old School"
              fill
              priority
              sizes="(min-width: 768px) 24rem, 90vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
          </div>
          <div className="icon-badge icon-badge-lg absolute -bottom-4 -left-3 border-2 border-background sm:-bottom-6 sm:-left-6">
            <span className="font-display text-xl text-gold-2">{barbershop.since}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
