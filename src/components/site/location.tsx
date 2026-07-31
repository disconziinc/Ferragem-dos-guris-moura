import { Clock, Instagram, Mail, MapPin, Navigation, Phone } from "lucide-react";

import { business } from "@/data/site";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";

export function Location() {
  return (
    <section id="localizacao" className="bg-muted/60 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Localização"
            title="Venha até a loja na Cidade Baixa"
            description="Fácil acesso pela Avenida João Pessoa, a poucos minutos do centro de Porto Alegre."
          />
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <div className="h-full rounded-3xl bg-card p-6 shadow-soft sm:p-8">
              <ul className="space-y-6">
                <li className="grid grid-cols-[auto_minmax(0,1fr)] gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-navy text-brand-yellow">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold tracking-[0.18em] text-muted-foreground uppercase">
                      Endereço
                    </p>
                    <p className="mt-1 font-semibold text-navy">{business.address.street}</p>
                    <p className="text-navy/70">
                      {business.address.city} — {business.address.district}
                    </p>
                  </div>
                </li>
                <li className="grid grid-cols-[auto_minmax(0,1fr)] gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-navy text-brand-yellow">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold tracking-[0.18em] text-muted-foreground uppercase">
                      Telefone
                    </p>
                    <a
                      href={`tel:${business.phoneRaw}`}
                      className="mt-1 block font-semibold text-navy hover:text-brand-yellow-deep"
                    >
                      {business.phoneDisplay}
                    </a>
                  </div>
                </li>
                <li className="grid grid-cols-[auto_minmax(0,1fr)] gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-navy text-brand-yellow">
                    <Instagram className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold tracking-[0.18em] text-muted-foreground uppercase">
                      Instagram
                    </p>
                    <a
                      href={business.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 block truncate font-semibold text-navy hover:text-brand-yellow-deep"
                    >
                      @{business.instagramHandle}
                    </a>
                  </div>
                </li>
                <li className="grid grid-cols-[auto_minmax(0,1fr)] gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-navy text-brand-yellow">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold tracking-[0.18em] text-muted-foreground uppercase">
                      E-mail
                    </p>
                    <a
                      href={`mailto:${business.email}`}
                      className="mt-1 block truncate font-semibold text-navy hover:text-brand-yellow-deep"
                    >
                      {business.email}
                    </a>
                  </div>
                </li>
                <li className="grid grid-cols-[auto_minmax(0,1fr)] gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-navy text-brand-yellow">
                    <Clock className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold tracking-[0.18em] text-muted-foreground uppercase">
                      Horário
                    </p>
                    <ul className="mt-1 space-y-1">
                      {business.hours.map((hour) => (
                        <li key={hour.day} className="flex flex-wrap gap-x-2 text-navy/80">
                          <span className="font-semibold text-navy">{hour.day}:</span>
                          <span>{hour.time}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              </ul>

              <a
                href={business.mapsDirections}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-yellow px-6 py-4 font-bold text-navy shadow-soft transition-all hover:-translate-y-0.5 hover:bg-brand-yellow-deep"
              >
                <Navigation className="h-5 w-5" aria-hidden="true" />
                Como chegar
              </a>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="h-full min-h-[22rem] overflow-hidden rounded-3xl shadow-lift">
              <iframe
                title={`Mapa da ${business.name}`}
                src={business.mapsEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[22rem] w-full border-0"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
