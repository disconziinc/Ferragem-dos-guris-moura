import { ArrowRight, MessageCircle, Star, Truck, Boxes, Headset } from "lucide-react";

import { business, images, whatsappLink } from "@/data/site";
import { Reveal } from "@/components/site/reveal";

const highlights = [
  {
    icon: Truck,
    title: "Entrega rápida",
    text: "Entrega em Porto Alegre e grátis conforme condições.",
  },
  {
    icon: Boxes,
    title: "Grande variedade",
    text: "Mais de 10 categorias com estoque pronto para retirada.",
  },
  {
    icon: Headset,
    title: "Atendimento especializado",
    text: "Orientação técnica de quem vive obra todos os dias.",
  },
];

export function Hero() {
  return (
    <section id="inicio" className="relative isolate overflow-hidden bg-navy-deep">
      <img
        src={images.aisle}
        alt="Interior da loja Ferragem Dos Guris Moura com corredores de materiais de construção"
        className="absolute inset-0 h-full w-full scale-105 object-cover object-center opacity-45"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-navy-deep/95 via-navy-deep/85 to-navy/70" />
      <div
        className="absolute -top-32 -right-24 h-96 w-96 rounded-full bg-brand-yellow/25 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 pt-32 pb-20 sm:px-6 sm:pt-40 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-16 lg:px-8 lg:pb-28">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full glass-panel px-4 py-1.5 text-xs font-bold tracking-[0.2em] text-brand-yellow uppercase">
            <Star className="h-3.5 w-3.5 fill-brand-yellow" aria-hidden="true" />
            Cidade Baixa · Porto Alegre
          </span>

          <h1 className="mt-6 text-4xl leading-[1.05] text-white sm:text-5xl lg:text-6xl">
            Tudo para sua obra, reforma e manutenção em{" "}
            <span className="text-brand-yellow">um só lugar</span>.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
            Ferramentas, ferragens, materiais hidráulicos, elétricos, tintas, parafusos e
            muito mais — com atendimento familiar, preço justo e entrega rápida.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-brand-yellow px-7 py-4 font-bold text-navy shadow-lift transition-all hover:-translate-y-0.5 hover:bg-brand-yellow-deep"
            >
              Solicitar orçamento
              <ArrowRight
                className="h-5 w-5 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
            <a
              href={whatsappLink("Olá! Gostaria de falar com um atendente da Ferragem Dos Guris Moura.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 glass-panel px-7 py-4 font-bold text-white transition-all hover:-translate-y-0.5 hover:border-white/50"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              WhatsApp {business.phoneDisplay}
            </a>
          </div>

          <dl className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-white/10 pt-6">
            {[
              { k: "10+", v: "categorias" },
              { k: `${business.rating.value}`, v: "nota dos clientes" },
              { k: "Grátis", v: "entrega*" },
            ].map((item) => (
              <div key={item.v}>
                <dt className="font-display text-2xl text-brand-yellow">{item.k}</dt>
                <dd className="mt-1 text-xs font-semibold tracking-wide text-white/60 uppercase">
                  {item.v}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <div className="flex flex-col gap-4">
          {highlights.map((item, index) => (
            <Reveal key={item.title} delay={120 * (index + 1)}>
              <article className="group grid grid-cols-[auto_minmax(0,1fr)] items-start gap-4 rounded-3xl glass-panel p-5 transition-all duration-300 hover:-translate-y-1 hover:border-brand-yellow/50 sm:p-6">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-brand-yellow text-navy shadow-soft transition-transform duration-300 group-hover:scale-105">
                  <item.icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <h2 className="text-lg text-white">{item.title}</h2>
                  <p className="mt-1 text-sm leading-relaxed text-white/70">{item.text}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
