import { Instagram, Mail, MapPin, Phone } from "lucide-react";

import { business, categories, navLinks } from "@/data/site";
import { Logo } from "@/components/site/logo";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy-deep pt-16 pb-8 text-white/70">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-4">
          <div>
            <Logo inverted />
            <p className="mt-5 max-w-xs text-sm leading-relaxed">
              Ferragem completa na Cidade Baixa, em Porto Alegre. Ferramentas, ferragens,
              elétrica, hidráulica, tintas e materiais para construção com atendimento de
              verdade.
            </p>
            <a
              href={business.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full glass-panel px-4 py-2 text-sm font-bold text-white transition-colors hover:text-brand-yellow"
            >
              <Instagram className="h-4 w-4" aria-hidden="true" />@{business.instagramHandle}
            </a>
          </div>

          <nav aria-label="Links do site">
            <h2 className="font-display text-sm tracking-[0.18em] text-brand-yellow uppercase">
              Navegação
            </h2>
            <ul className="mt-5 space-y-2.5 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition-colors hover:text-brand-yellow">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-display text-sm tracking-[0.18em] text-brand-yellow uppercase">
              Categorias
            </h2>
            <ul className="mt-5 space-y-2.5 text-sm">
              {categories.slice(0, 6).map((category) => (
                <li key={category.title}>
                  <a href="#categorias" className="transition-colors hover:text-brand-yellow">
                    {category.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-display text-sm tracking-[0.18em] text-brand-yellow uppercase">
              Contato
            </h2>
            <ul className="mt-5 space-y-3 text-sm">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-yellow" aria-hidden="true" />
                <span>{business.address.full}</span>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-yellow" aria-hidden="true" />
                <a href={`tel:${business.phoneRaw}`} className="hover:text-brand-yellow">
                  {business.phoneDisplay}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-yellow" aria-hidden="true" />
                <a
                  href={`mailto:${business.email}`}
                  className="break-all hover:text-brand-yellow"
                >
                  {business.email}
                </a>
              </li>
            </ul>
            <div className="mt-5 overflow-hidden rounded-2xl border border-white/10">
              <iframe
                title="Mapa resumido da loja"
                src={business.mapsEmbed}
                loading="lazy"
                className="h-36 w-full border-0"
              />
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {business.name}. Todos os direitos reservados.
          </p>
          <p>
            {business.address.city} - {business.address.state} · Seg a Sex 08h–18h30 · Sáb 08h–13h
          </p>
        </div>
      </div>
    </footer>
  );
}
