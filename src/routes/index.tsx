import { createFileRoute } from "@tanstack/react-router";

import { business, faqs, images } from "@/data/site";
import { Header } from "@/components/site/header";
import { Hero } from "@/components/site/hero";
import { Brands } from "@/components/site/brands";
import { About } from "@/components/site/about";
import { Categories } from "@/components/site/categories";
import { Differentials } from "@/components/site/differentials";
import { Gallery } from "@/components/site/gallery";
import { Reviews } from "@/components/site/reviews";
import { CtaBand } from "@/components/site/cta-band";
import { Faq } from "@/components/site/faq";
import { Location } from "@/components/site/location";
import { Footer } from "@/components/site/footer";
import { FloatingActions } from "@/components/site/floating-actions";

const title = "Ferragem Dos Guris Moura | Ferragem na Cidade Baixa, Porto Alegre";
const description =
  "Ferramentas, ferragens, materiais elétricos e hidráulicos, tintas, parafusos e EPIs em Porto Alegre. Entrega rápida, preço justo e orçamento pelo WhatsApp.";

const localBusiness = {
  "@context": "https://schema.org",
  "@type": "HardwareStore",
  name: business.name,
  description,
  image: images.aisle,
  telephone: business.phoneDisplay,
  email: business.email,
  url: "/",
  priceRange: "$$",
  currenciesAccepted: "BRL",
  address: {
    "@type": "PostalAddress",
    streetAddress: business.address.street,
    addressLocality: business.address.city,
    addressRegion: business.address.state,
    addressCountry: business.address.country,
  },
  sameAs: [business.instagramUrl, business.googleUrl],
  openingHours: business.openingHoursSpecification,
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: business.rating.value,
    reviewCount: business.rating.count,
  },
  makesOffer: [
    "Ferramentas",
    "Ferragens",
    "Materiais elétricos",
    "Materiais hidráulicos",
    "Tintas",
    "Parafusos",
    "Jardinagem",
    "EPIs",
    "Utilidades",
    "Materiais para construção",
  ].map((item) => ({ "@type": "Offer", itemOffered: { "@type": "Product", name: item } })),
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: { "@type": "Answer", text: faq.a },
  })),
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      {
        name: "keywords",
        content:
          "ferragem porto alegre, ferragem cidade baixa, materiais de construção porto alegre, ferramentas, parafusos, tintas, material elétrico, material hidráulico, EPI",
      },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { name: "theme-color", content: "#1f2a63" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "pt_BR" },
      { property: "og:site_name", content: business.name },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [
      { rel: "canonical", href: "/" },
      { rel: "manifest", href: "/manifest.webmanifest" },
    ],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(localBusiness) },
      { type: "application/ld+json", children: JSON.stringify(faqSchema) },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <Brands />
        <About />
        <Categories />
        <Differentials />
        <Gallery />
        <Reviews />
        <CtaBand />
        <Faq />
        <Location />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}
