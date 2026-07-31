import { ArrowUpRight } from "lucide-react";

import { categories, whatsappLink } from "@/data/site";
import { BrandIcon } from "@/components/site/brand-icon";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";

export function Categories() {
  return (
    <section id="categorias" className="relative bg-muted/60 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Categorias"
            title="Tudo que a sua obra precisa, organizado por categoria"
            description="Não achou o que procura na lista? Manda mensagem: o estoque da loja é maior do que cabe nesta página."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {categories.map((category, index) => (
            <Reveal key={category.title} delay={40 * index}>
              <a
                href={whatsappLink(`Olá! Gostaria de um orçamento na categoria ${category.title}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex h-full flex-col overflow-hidden rounded-3xl bg-card shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift"
              >
                <div className="relative h-36 overflow-hidden">
                  <img
                    src={category.image}
                    alt={`${category.title} na Ferragem Dos Guris Moura`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/85 via-navy-deep/25 to-transparent" />
                  <span className="absolute bottom-3 left-3 grid h-11 w-11 place-items-center rounded-2xl bg-brand-yellow text-navy shadow-soft transition-transform duration-300 group-hover:-translate-y-1">
                    <BrandIcon name={category.icon} className="h-5 w-5" />
                  </span>
                  <ArrowUpRight
                    className="absolute top-3 right-3 h-5 w-5 text-white/70 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand-yellow"
                    aria-hidden="true"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-base leading-snug text-navy">{category.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {category.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold tracking-wide text-brand-yellow-deep uppercase">
                    Pedir orçamento
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
