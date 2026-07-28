import Image from "next/image";
import { barbershop } from "@/lib/config";
import { GraduationIcon } from "./icons";

export function SchoolSection() {
  return (
    <section id="escola" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
      <div className="card grid overflow-hidden md:grid-cols-2 md:items-stretch">
        <div className="relative h-48 sm:h-56 md:h-full">
          <Image
            src="/images/ambiente.jpg"
            alt="Ambiente de formação da Escola de Barbeiros Old School"
            fill
            sizes="(min-width: 768px) 40rem, 100vw"
            className="object-cover"
          />
        </div>
        <div className="flex flex-col justify-center p-6 sm:p-8 md:p-12">
          <span className="icon-badge">
            <GraduationIcon className="h-5 w-5" />
          </span>
          <span className="eyebrow mt-5 w-fit">Escola de Barbeiros</span>
          <h2 className="font-display mt-4 text-3xl text-foreground sm:text-4xl">
            Aprenda o Ofício com Quem Vive na Régua
          </h2>
          <p className="mt-4 max-w-2xl text-muted">
            Desde {barbershop.since}, a {barbershop.name} forma novos profissionais com técnica,
            atenção aos detalhes e o padrão de atendimento que virou marca registrada da casa.
          </p>
          <div className="mt-6 flex items-baseline gap-2">
            <span className="font-display text-4xl text-gold-2">71</span>
            <span className="text-sm uppercase tracking-[0.14em] text-muted">
              alunos formados
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
