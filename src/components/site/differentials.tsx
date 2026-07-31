import { differentials } from "@/data/site";
import { BrandIcon } from "@/components/site/brand-icon";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";

export function Differentials() {
  return (
    <section id="diferenciais" className="relative overflow-hidden bg-navy py-20 sm:py-28">
      <div
        className="absolute -top-24 -left-20 h-80 w-80 rounded-full bg-brand-yellow/15 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-navy-soft/50 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            inverted
            eyebrow="Diferenciais"
            title="Por que a obra da região compra aqui"
            description="Estrutura de loja grande com o cuidado de um negócio de família."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {differentials.map((item, index) => (
            <Reveal key={item.title} delay={60 * index}>
              <article className="group relative h-full overflow-hidden rounded-3xl glass-panel p-6 transition-all duration-500 hover:-translate-y-1.5 hover:border-brand-yellow/50">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-yellow text-navy shadow-soft transition-transform duration-300 group-hover:scale-110">
                  <BrandIcon name={item.icon} className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-lg text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{item.text}</p>
                <span
                  className="absolute inset-x-6 bottom-0 h-0.5 origin-left scale-x-0 hairline-yellow transition-transform duration-500 group-hover:scale-x-100"
                  aria-hidden="true"
                />
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
