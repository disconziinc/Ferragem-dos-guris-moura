import { ArrowUp, MessageCircle } from "lucide-react";

import { whatsappLink } from "@/data/site";
import { useScrollY } from "@/hooks/use-reveal";

export function FloatingActions() {
  const scrollY = useScrollY();
  const showTop = scrollY > 600;

  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-3 sm:right-6 sm:bottom-6">
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Voltar ao topo"
        className={`grid h-11 w-11 place-items-center rounded-full border border-navy/15 bg-white text-navy shadow-lift transition-all duration-300 ${
          showTop ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        <ArrowUp className="h-5 w-5" aria-hidden="true" />
      </button>

      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar no WhatsApp"
        className="group inline-flex items-center gap-3 rounded-full bg-[oklch(0.72_0.19_145)] px-4 py-4 text-white shadow-lift whatsapp-pulse transition-transform hover:scale-105 sm:px-5"
      >
        <MessageCircle className="h-6 w-6" aria-hidden="true" />
        <span className="hidden max-w-0 overflow-hidden text-sm font-bold whitespace-nowrap transition-all duration-500 group-hover:max-w-[11rem] sm:block">
          Fale no WhatsApp
        </span>
      </a>
    </div>
  );
}
