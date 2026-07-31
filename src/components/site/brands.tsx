import { brands } from "@/data/site";

export function Brands() {
  const loop = [...brands, ...brands];

  return (
    <section aria-label="Marcas disponíveis na loja" className="border-y border-navy/10 bg-white py-10">
      <p className="text-center text-xs font-bold tracking-[0.28em] text-muted-foreground uppercase">
        Marcas que você encontra na loja
      </p>
      <div className="group relative mt-6 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
        <div className="flex w-max animate-marquee items-center gap-4 group-hover:[animation-play-state:paused] motion-reduce:animate-none">
          {loop.map((brand, index) => (
            <span
              key={`${brand}-${index}`}
              className="shrink-0 rounded-2xl border border-navy/10 bg-muted/60 px-6 py-3 font-display text-sm text-navy/70 transition-colors hover:border-brand-yellow-deep hover:text-navy"
            >
              {brand}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
