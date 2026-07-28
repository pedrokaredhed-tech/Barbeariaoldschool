import Image from "next/image";
import { barbershop } from "@/lib/config";
import { ScissorsIcon, StarIcon, GraduationIcon, NeedleIcon } from "./icons";

const iconMap = {
  scissors: ScissorsIcon,
  star: StarIcon,
  graduation: GraduationIcon,
  needle: NeedleIcon,
};

export function Features() {
  return (
    <section id="servicos" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-2xl text-center">
        <span className="eyebrow">O que fazemos</span>
        <h2 className="font-display mt-4 text-3xl text-foreground sm:text-4xl">
          Muito Mais Que Um Corte
        </h2>
        <p className="mt-4 text-muted">
          Barbearia, clube de assinatura, escola de formação e estúdio de tattoo — tudo em um só
          lugar, na régua da Old School.
        </p>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {barbershop.features.map((feature) => {
          const Icon = iconMap[feature.icon as keyof typeof iconMap];
          return (
            <div key={feature.title} className="card card-hover overflow-hidden">
              <div className="relative h-40 w-full">
                <Image
                  src={feature.image}
                  alt={feature.title}
                  fill
                  sizes="(min-width: 1024px) 22rem, (min-width: 640px) 45vw, 90vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/10 to-transparent" />
                <span className="icon-badge absolute -bottom-5 left-5 border-2 border-surface">
                  <Icon className="h-5 w-5" />
                </span>
              </div>
              <div className="p-6 pt-8">
                <h3 className="font-display text-lg text-foreground">{feature.title}</h3>
                <p className="mt-2 text-sm text-muted">{feature.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
