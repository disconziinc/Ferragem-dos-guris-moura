import { useEffect, useState } from "react";
import { Menu, MessageCircle, Phone, X } from "lucide-react";

import { cn } from "@/lib/utils";
import { business, navLinks, whatsappLink } from "@/data/site";
import { useScrollY } from "@/hooks/use-reveal";
import { Logo } from "@/components/site/logo";

export function Header() {
  const scrollY = useScrollY();
  const [open, setOpen] = useState(false);
  const solid = scrollY > 40;

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        solid
          ? "border-b border-navy/10 bg-white/90 py-2 shadow-soft backdrop-blur-xl"
          : "border-b border-transparent bg-transparent py-4",
      )}
    >
      <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 sm:px-6 lg:px-8">
        <a href="#inicio" className="min-w-0" aria-label={`${business.name} — início`}>
          <Logo inverted={!solid} />
        </a>

        <div className="flex items-center gap-2 lg:gap-6">
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Navegação principal">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-full px-3 py-2 text-sm font-semibold transition-colors",
                  solid
                    ? "text-navy/75 hover:bg-brand-yellow-soft hover:text-navy"
                    : "text-white/85 hover:bg-white/10 hover:text-white",
                )}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href={`tel:${business.phoneRaw}`}
            className={cn(
              "hidden items-center gap-2 rounded-full border px-4 py-2 text-sm font-bold transition-all xl:inline-flex",
              solid
                ? "border-navy/15 text-navy hover:border-navy/40"
                : "border-white/30 text-white hover:bg-white/10",
            )}
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            {business.phoneDisplay}
          </a>

          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full bg-brand-yellow px-5 py-2.5 text-sm font-bold text-navy shadow-soft transition-all hover:-translate-y-0.5 hover:bg-brand-yellow-deep sm:inline-flex"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Solicitar orçamento
          </a>

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Abrir menu"
            className={cn(
              "inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors lg:hidden",
              solid ? "border-navy/15 text-navy" : "border-white/30 text-white",
            )}
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Mobile menu + dark overlay */}
      <div
        className={cn(
          "fixed inset-0 z-50 lg:hidden",
          open ? "pointer-events-auto" : "pointer-events-none",
        )}
        aria-hidden={!open}
      >
        <div
          onClick={() => setOpen(false)}
          className={cn(
            "absolute inset-0 bg-navy-deep/70 backdrop-blur-sm transition-opacity duration-300",
            open ? "opacity-100" : "opacity-0",
          )}
        />
        <div
          className={cn(
            "absolute inset-y-0 right-0 flex w-[86%] max-w-sm flex-col gap-6 bg-white p-6 shadow-lift transition-transform duration-300",
            open ? "translate-x-0" : "translate-x-full",
          )}
        >
          <div className="flex items-center justify-between gap-4">
            <Logo showText={false} />
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Fechar menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-navy/15 text-navy"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <nav className="flex flex-col" aria-label="Navegação mobile">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="border-b border-navy/5 py-3.5 font-display text-lg text-navy"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="mt-auto flex flex-col gap-3">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-yellow px-5 py-3.5 font-bold text-navy shadow-soft"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              Solicitar orçamento
            </a>
            <a
              href={`tel:${business.phoneRaw}`}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-navy/15 px-5 py-3.5 font-bold text-navy"
            >
              <Phone className="h-5 w-5" aria-hidden="true" />
              {business.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
