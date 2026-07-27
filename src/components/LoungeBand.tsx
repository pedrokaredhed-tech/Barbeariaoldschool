import Image from "next/image";

export function LoungeBand() {
  return (
    <section className="relative h-64 w-full overflow-hidden sm:h-80">
      <Image
        src="/images/lounge.jpg"
        alt="Ambiente da Barbearia Old School"
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-background/10" />
    </section>
  );
}
