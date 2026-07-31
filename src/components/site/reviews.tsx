import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";

import { business, reviews } from "@/data/site";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";

const PER_VIEW_DESKTOP = 3;

export function Reviews() {
  const [page, setPage] = useState(0);
  const [perView, setPerView] = useState(1);

  useEffect(() => {
    const update = () => {
      const width = window.innerWidth;
      setPerView(width >= 1024 ? PER_VIEW_DESKTOP : width >= 640 ? 2 : 1);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const pages = Math.max(1, Math.ceil(reviews.length / perView));
  const current = Math.min(page, pages - 1);

  return (
    <section id="avaliacoes" className="bg-muted/60 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Avaliações"
            title="Quem compra aqui, volta"
            description="Depoimentos de clientes da região sobre atendimento, preço e variedade."
          />
        </Reveal>

        <Reveal delay={80}>
          <div className="mt-8 flex flex-col items-center gap-3">
            <div className="flex items-center gap-3 rounded-full bg-card px-6 py-3 shadow-soft">
              <span className="font-display text-3xl text-navy">
                {business.rating.value.toFixed(1)}
              </span>
              <span className="flex gap-0.5" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-brand-yellow text-brand-yellow" />
                ))}
              </span>
              <span className="text-sm font-semibold text-muted-foreground">
                {business.rating.count} avaliações
              </span>
            </div>
            <a
              href={business.googleUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-bold text-brand-yellow-deep underline-offset-4 hover:underline"
            >
              Ver perfil no Google
            </a>
          </div>
        </Reveal>

        <div className="mt-12 overflow-hidden">
          <div
            className="flex transition-transform duration-700 ease-out"
            style={{ transform: `translateX(-${current * 100}%)` }}
          >
            {Array.from({ length: pages }).map((_, pageIndex) => (
              <div
                key={pageIndex}
                className="grid w-full shrink-0 gap-5 sm:grid-cols-2 lg:grid-cols-3"
              >
                {reviews
                  .slice(pageIndex * perView, pageIndex * perView + perView)
                  .map((review) => (
                    <article
                      key={review.name}
                      className="flex h-full flex-col rounded-3xl bg-card p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
                    >
                      <Quote className="h-8 w-8 text-brand-yellow" aria-hidden="true" />
                      <p className="mt-4 flex-1 leading-relaxed text-navy/80">{review.text}</p>
                      <div className="mt-5 flex items-center justify-between gap-3 border-t border-navy/5 pt-4">
                        <span className="font-display text-sm text-navy">{review.name}</span>
                        <span
                          className="flex gap-0.5"
                          aria-label={`${review.rating} de 5 estrelas`}
                        >
                          {Array.from({ length: review.rating }).map((_, i) => (
                            <Star
                              key={i}
                              className="h-3.5 w-3.5 fill-brand-yellow text-brand-yellow"
                              aria-hidden="true"
                            />
                          ))}
                        </span>
                      </div>
                    </article>
                  ))}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => setPage((p) => (p - 1 + pages) % pages)}
            aria-label="Avaliações anteriores"
            className="grid h-11 w-11 place-items-center rounded-full border border-navy/15 bg-card text-navy transition-colors hover:border-brand-yellow-deep"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <div className="flex items-center gap-2">
            {Array.from({ length: pages }).map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setPage(i)}
                aria-label={`Ir para o grupo de avaliações ${i + 1}`}
                className={`h-2 rounded-full transition-all ${
                  i === current ? "w-7 bg-brand-yellow-deep" : "w-2 bg-navy/20"
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => setPage((p) => (p + 1) % pages)}
            aria-label="Próximas avaliações"
            className="grid h-11 w-11 place-items-center rounded-full border border-navy/15 bg-card text-navy transition-colors hover:border-brand-yellow-deep"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
