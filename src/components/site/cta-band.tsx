import { MessageCircle, Phone } from "lucide-react";

import { business, whatsappLink } from "@/data/site";
import { Reveal } from "@/components/site/reveal";

export function CtaBand() {
  return (
    <section className="relative overflow-hidden bg-brand-yellow py-16 sm:py-20">
      <div
        className="absolute inset-0 opacity-[0.14] [background-image:radial-gradient(var(--navy)_1.5px,transparent_1.5px)] [background-size:18px_18px]"
        aria-hidden="true"
      />
      <Reveal className="relative mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-[1.2fr_auto] lg:items-center lg:px-8">
        <div>
          <h2 className="text-3xl leading-tight text-navy sm:text-4xl">
            Precisa de materiais para sua obra?
          </h2>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-navy/75 sm:text-lg">
            Envie sua lista pelo WhatsApp e receba o orçamento com preço, disponibilidade e
            prazo de entrega.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 rounded-full bg-navy px-8 py-5 text-lg font-bold text-white shadow-lift transition-all hover:-translate-y-0.5 hover:bg-navy-deep"
          >
            <MessageCircle className="h-6 w-6" aria-hidden="true" />
            Orçamento no WhatsApp
          </a>
          <a
            href={`tel:${business.phoneRaw}`}
            className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-navy/25 px-8 py-4 font-bold text-navy transition-colors hover:border-navy"
          >
            <Phone className="h-5 w-5" aria-hidden="true" />
            {business.phoneDisplay}
          </a>
        </div>
      </Reveal>
    </section>
  );
}
