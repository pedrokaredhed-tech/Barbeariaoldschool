import { ScissorsIcon, StarIcon, GraduationIcon, NeedleIcon } from "./icons";

const items = [
  { icon: ScissorsIcon, label: "Cortes na régua" },
  { icon: StarIcon, label: "Clube de assinatura" },
  { icon: GraduationIcon, label: "Escola de barbeiros" },
  { icon: NeedleIcon, label: "Estúdio de tattoo" },
];

export function AmbienceStrip() {
  return (
    <section className="border-y border-border bg-surface">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 py-8 sm:px-6 sm:py-10 sm:grid-cols-4">
        {items.map(({ icon: Icon, label }) => (
          <div key={label} className="flex flex-col items-center gap-3 text-center">
            <span className="icon-badge">
              <Icon className="h-5 w-5" />
            </span>
            <span className="text-xs uppercase tracking-[0.14em] text-muted">{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
