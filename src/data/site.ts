import logo from "@/assets/logo.jpg.asset.json";
import p1 from "@/assets/p1.jpg.asset.json";
import p2 from "@/assets/p2.jpg.asset.json";
import p3 from "@/assets/p3.jpg.asset.json";
import p4 from "@/assets/p4.jpg.asset.json";

export const images = {
  logo: logo.url,
  interior: p1.url,
  tools: p2.url,
  aisle: p3.url,
  shelves: p4.url,
};

export const storePhotos: string[] = [
  images.interior,
  images.tools,
  images.aisle,
  images.shelves,
];

export const business = {
  name: "Ferragem Dos Guris Moura",
  shortName: "Ferragem Dos Guris",
  address: {
    street: "Avenida João Pessoa, 859",
    district: "Cidade Baixa",
    city: "Porto Alegre",
    state: "RS",
    country: "BR",
    full: "Avenida João Pessoa, 859 — Cidade Baixa, Porto Alegre - RS",
  },
  phoneDisplay: "(51) 3307-1503",
  phoneRaw: "+555133071503",
  whatsapp: "555133071503",
  whatsappMessage:
    "Olá! Vim pelo site da Ferragem Dos Guris Moura e gostaria de solicitar um orçamento.",
  email: "ferragemdosgurismoura@gmail.com",
  instagramHandle: "ferragemdosguris_moura",
  instagramUrl: "https://www.instagram.com/ferragemdosguris_moura/",
  googleUrl: "https://share.google/OXMhv7G2JWRoPK3re",
  mapsDirections:
    "https://www.google.com/maps/dir/?api=1&destination=Avenida+Jo%C3%A3o+Pessoa+859+Cidade+Baixa+Porto+Alegre+RS",
  mapsEmbed:
    "https://www.google.com/maps?q=Avenida+Jo%C3%A3o+Pessoa+859,+Cidade+Baixa,+Porto+Alegre+-+RS&output=embed",
  hours: [
    { day: "Segunda a Sexta", time: "08h00 às 18h30" },
    { day: "Sábado", time: "08h00 às 13h00" },
    { day: "Domingo e feriados", time: "Fechado" },
  ],
  openingHoursSpecification: [
    "Mo-Fr 08:00-18:30",
    "Sa 08:00-13:00",
  ],
  rating: { value: 4.9, count: 87 },
};

export function whatsappLink(message = business.whatsappMessage) {
  return `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const navLinks = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre", href: "#sobre" },
  { label: "Categorias", href: "#categorias" },
  { label: "Diferenciais", href: "#diferenciais" },
  { label: "Galeria", href: "#galeria" },
  { label: "Avaliações", href: "#avaliacoes" },
  { label: "Localização", href: "#localizacao" },
];

export type Category = {
  title: string;
  description: string;
  icon: string;
  image: string;
};

export const categories: Category[] = [
  {
    title: "Ferramentas",
    description: "Manuais e elétricas para obra, reforma e manutenção.",
    icon: "Hammer",
    image: images.tools,
  },
  {
    title: "Ferragens",
    description: "Dobradiças, fechaduras, trilhos, cadeados e acessórios.",
    icon: "KeyRound",
    image: images.shelves,
  },
  {
    title: "Materiais Elétricos",
    description: "Fios, cabos, tomadas, disjuntores, lâmpadas e conduítes.",
    icon: "Plug",
    image: images.interior,
  },
  {
    title: "Materiais Hidráulicos",
    description: "Tubos, conexões, registros, torneiras e vedação.",
    icon: "Droplets",
    image: images.aisle,
  },
  {
    title: "Tintas",
    description: "Tintas, vernizes, solventes, rolos, pincéis e acessórios.",
    icon: "PaintRoller",
    image: images.shelves,
  },
  {
    title: "Parafusos",
    description: "Parafusos, buchas, porcas, arruelas e fixação em geral.",
    icon: "Bolt",
    image: images.tools,
  },
  {
    title: "Jardinagem",
    description: "Mangueiras, tesouras, pás, regadores e cuidado do jardim.",
    icon: "Sprout",
    image: images.aisle,
  },
  {
    title: "EPIs",
    description: "Luvas, óculos, capacetes, botas e proteção para o trabalho.",
    icon: "HardHat",
    image: images.interior,
  },
  {
    title: "Utilidades",
    description: "Itens do dia a dia para casa, limpeza e organização.",
    icon: "Home",
    image: images.shelves,
  },
  {
    title: "Materiais para construção",
    description: "Argamassas, silicones, fitas, lixas e itens de acabamento.",
    icon: "Layers",
    image: images.aisle,
  },
];

export const differentials = [
  {
    icon: "Headset",
    title: "Atendimento especializado",
    text: "Quem atende entende de obra e ajuda você a escolher o item certo na primeira vez.",
  },
  {
    icon: "Boxes",
    title: "Grande estoque",
    text: "Loja completa: da ferramenta pesada ao parafuso avulso, tudo em um só lugar.",
  },
  {
    icon: "BadgeCheck",
    title: "Produtos de qualidade",
    text: "Marcas reconhecidas e itens testados no dia a dia de profissionais.",
  },
  {
    icon: "Truck",
    title: "Entrega rápida",
    text: "Entrega grátis para Porto Alegre conforme condições — consulte a sua região.",
  },
  {
    icon: "Tag",
    title: "Preço competitivo",
    text: "Qualidade, preço justo e atendimento de verdade. Compare e confira.",
  },
  {
    icon: "MessageCircle",
    title: "Orçamento pelo WhatsApp",
    text: "Manda a lista de materiais e recebe o orçamento sem sair de casa ou da obra.",
  },
];

export const aboutCards = [
  { icon: "HeartHandshake", title: "Atendimento personalizado", text: "Atendimento familiar, de gente que conhece o cliente pelo nome." },
  { icon: "ShieldCheck", title: "Produtos de qualidade", text: "Só trabalhamos com o que aguenta o uso profissional." },
  { icon: "PackageCheck", title: "Estoque completo", text: "Variedade para resolver a obra inteira em uma parada." },
  { icon: "Coins", title: "Preço justo", text: "Preço competitivo do começo ao fim do orçamento." },
];

export const brands = [
  "Tramontina",
  "Vonder",
  "D-Tools",
  "Bosch",
  "Makita",
  "Tigre",
  "Suvinil",
  "Coral",
  "3M",
  "Sparta",
  "Amanco",
  "Lubrifil",
];

export const reviews = [
  {
    name: "Rodrigo M.",
    rating: 5,
    text: "Atendimento excelente, acharam exatamente o parafuso que eu precisava. Preço muito melhor que nas grandes lojas.",
  },
  {
    name: "Camila S.",
    rating: 5,
    text: "Loja pequena por fora e gigante por dentro. Tem de tudo e o pessoal explica com paciência o que usar.",
  },
  {
    name: "Jorge P.",
    rating: 5,
    text: "Peço material pelo WhatsApp e chega rápido na obra. Virou minha ferragem oficial na Cidade Baixa.",
  },
  {
    name: "Ana L.",
    rating: 5,
    text: "Fui trocar uma torneira sem saber nada e saí com a peça certa e as instruções. Atendimento de verdade.",
  },
  {
    name: "Marcos V.",
    rating: 4,
    text: "Variedade muito boa em elétrica e hidráulica. Sempre resolvo tudo em uma ida só.",
  },
  {
    name: "Fernanda R.",
    rating: 5,
    text: "Preço justo, entrega rápida e um atendimento familiar que faz diferença. Recomendo demais.",
  },
];

export const faqs = [
  {
    q: "Onde fica a Ferragem Dos Guris Moura?",
    a: "Estamos na Avenida João Pessoa, 859, no bairro Cidade Baixa, em Porto Alegre - RS, com fácil acesso pelo centro da cidade.",
  },
  {
    q: "Vocês fazem entrega?",
    a: "Sim. Trabalhamos com entrega rápida em Porto Alegre e entrega grátis conforme as condições da sua compra e região. Consulte pelo WhatsApp (51) 3307-1503.",
  },
  {
    q: "Posso pedir orçamento pelo WhatsApp?",
    a: "Pode. Envie a lista de materiais, uma foto do projeto ou até a peça que precisa substituir — respondemos com o orçamento e a disponibilidade em estoque.",
  },
  {
    q: "Quais produtos vocês vendem?",
    a: "Ferramentas, ferragens, materiais elétricos e hidráulicos, tintas, parafusos, jardinagem, EPIs, utilidades e materiais para construção.",
  },
  {
    q: "Vocês vendem para profissionais e empresas?",
    a: "Sim. Atendemos pedreiros, eletricistas, encanadores, pintores, condomínios e empresas, com condições especiais para volume.",
  },
  {
    q: "Qual o horário de funcionamento?",
    a: "Segunda a sexta das 08h00 às 18h30 e sábado das 08h00 às 13h00. Domingos e feriados a loja fica fechada.",
  },
];
