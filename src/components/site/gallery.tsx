import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Instagram, X, ZoomIn } from "lucide-react";

import { business, storePhotos } from "@/data/site";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";

const gallery = [
  { src: storePhotos[0]!, alt: "Balcão da loja com prateleiras de ferramentas e acessórios" },
  { src: storePhotos[1]!, alt: "Painel de ferramentas manuais e chaves na parede da loja" },
  { src: storePhotos[2]!, alt: "Corredor interno da loja com materiais de construção" },
  { src: storePhotos[3]!, alt: "Prateleiras com discos, rolos, tintas e acabamentos" },
  { src: storePhotos[1]!, alt: "Variedade de ferramentas profissionais expostas" },
  { src: storePhotos[2]!, alt: "Estoque completo de materiais elétricos e hidráulicos" },
];

export function Gallery() {
  const [index, setIndex] = useState<number | null>(null);
  const close = useCallback(() => setIndex(null), []);

  const move = useCallback((direction: number) => {
    setIndex((current) =>
      current === null ? null : (current + direction + gallery.length) % gallery.length,
    );
  }, []);

  useEffect(() => {
    if (index === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") move(1);
      if (event.key === "ArrowLeft") move(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [index, close, move]);

  const active = index === null ? null : gallery[index];

  return (
    <section id="galeria" className="bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Galeria"
            title="Conheça a loja por dentro"
            description="Fotos reais das prateleiras, do balcão e do estoque que atende a Cidade Baixa todos os dias."
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {gallery.map((photo, i) => (
            <Reveal
              key={`${photo.src}-${i}`}
              delay={50 * i}
              className={i === 0 ? "md:col-span-2 md:row-span-2" : ""}
            >
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Ampliar foto: ${photo.alt}`}
                className="group relative block h-full w-full overflow-hidden rounded-3xl shadow-soft transition-all duration-500 hover:shadow-lift"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  decoding="async"
                  className={`w-full object-cover transition-transform duration-700 group-hover:scale-110 ${
                    i === 0 ? "h-64 md:h-full md:min-h-[22rem]" : "h-40 sm:h-48"
                  }`}
                />
                <span className="absolute inset-0 bg-navy-deep/0 transition-colors duration-500 group-hover:bg-navy-deep/45" />
                <span className="absolute inset-0 grid place-items-center opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-brand-yellow text-navy shadow-lift">
                    <ZoomIn className="h-5 w-5" aria-hidden="true" />
                  </span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <div className="mt-10 text-center">
            <a
              href={business.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-navy/15 px-6 py-3 font-bold text-navy transition-all hover:-translate-y-0.5 hover:border-brand-yellow-deep hover:bg-brand-yellow-soft"
            >
              <Instagram className="h-5 w-5" aria-hidden="true" />@{business.instagramHandle}
            </a>
          </div>
        </Reveal>
      </div>

      {active && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Visualização ampliada da foto"
          className="fixed inset-0 z-[60] flex items-center justify-center bg-navy-deep/92 p-4 backdrop-blur-sm"
          onClick={close}
        >
          <button
            type="button"
            onClick={close}
            aria-label="Fechar visualização"
            className="absolute top-5 right-5 grid h-11 w-11 place-items-center rounded-full glass-panel text-white"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              move(-1);
            }}
            aria-label="Foto anterior"
            className="absolute left-3 grid h-12 w-12 place-items-center rounded-full glass-panel text-white sm:left-8"
          >
            <ChevronLeft className="h-6 w-6" aria-hidden="true" />
          </button>
          <figure onClick={(event) => event.stopPropagation()} className="max-w-3xl">
            <img
              src={active.src}
              alt={active.alt}
              className="max-h-[75vh] w-full rounded-3xl object-contain shadow-lift"
            />
            <figcaption className="mt-4 text-center text-sm text-white/70">
              {active.alt}
            </figcaption>
          </figure>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              move(1);
            }}
            aria-label="Próxima foto"
            className="absolute right-3 grid h-12 w-12 place-items-center rounded-full glass-panel text-white sm:right-8"
          >
            <ChevronRight className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>
      )}
    </section>
  );
}
