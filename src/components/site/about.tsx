import { CheckCircle2 } from "lucide-react";

import { aboutCards, business, images, whatsappLink } from "@/data/site";
import { BrandIcon } from "@/components/site/brand-icon";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";

export function About() {
  return (
    <section id="sobre" className="bg-background py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-8">
        <Reveal className="order-2 lg:order-1">
          <div className="relative">
            <img
              src={images.interior}
              alt="Balcão e prateleiras organizadas da Ferragem Dos Guris Moura"
              loading="lazy"
              className="aspect-4/3 w-full rounded-[2rem] object-cover shadow-lift"
            />
            <img
              src={images.shelves}
              alt="Prateleiras com discos, rolos e materiais de acabamento na loja"
              loading="lazy"
              className="absolute -right-2 -bottom-8 hidden w-40 rounded-3xl border-4 border-white object-cover shadow-lift sm:block sm:w-52"
            />
            <div className="absolute -top-5 -left-3 rounded-2xl bg-brand-yellow px-5 py-3 shadow-lift">
              <p className="font-display text-lg text-navy">Loja completa</p>
              <p className="text-xs font-semibold text-navy/70">Cidade Baixa · POA</p>
            </div>
          </div>
        </Reveal>

        <div className="order-1 lg:order-2">
          <Reveal>
            <SectionHeading
              align="left"
              eyebrow="Sobre a loja"
              title="Uma ferragem de bairro com estoque de loja grande"
              description="A Ferragem Dos Guris Moura nasceu na Cidade Baixa para resolver o que a obra pede na hora: da ferramenta profissional ao parafuso avulso. Aqui você é atendido por gente que conhece cada produto da prateleira e indica a solução certa — sem enrolação e sem empurrar o que você não precisa."
            />
          </Reveal>

          <Reveal delay={120}>
            <ul className="mt-6 space-y-2">
              {[
                "Qualidade, preço justo e atendimento de verdade",
                "Entrega grátis conforme as condições da sua compra",
                "10% de desconto levando o panfleto até a loja",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-navy/80">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-brand-yellow-deep"
                    aria-hidden="true"
                  />
                  <span className="font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {aboutCards.map((card, index) => (
              <Reveal key={card.title} delay={80 * index}>
                <article className="group h-full rounded-3xl glass-card p-5 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-navy text-brand-yellow transition-transform duration-300 group-hover:scale-105">
                    <BrandIcon name={card.icon} className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-base text-navy">{card.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {card.text}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={160}>
            <a
              href={whatsappLink(`Olá! Vim pelo site da ${business.name} e quero saber mais sobre a loja.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center justify-center rounded-full bg-navy px-7 py-3.5 font-bold text-white shadow-soft transition-all hover:-translate-y-0.5 hover:bg-navy-deep"
            >
              Falar com a loja no WhatsApp
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
