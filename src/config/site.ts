/**
 * Dados do restaurante. Edite aqui para atualizar o site inteiro:
 * WhatsApp, endereço, horários, avaliações e redes sociais.
 */

export const site = {
  name: "Varandão do Gordinho",
  city: "Igarapava – SP",
  since: 2012,
  slogan: "Sabor de verdade, tradição desde 2012!",
  about:
    "Desde 2012, o Varandão do Gordinho faz parte da gastronomia de Igarapava. Um lugar para reunir amigos, aproveitar bons momentos e saborear deliciosas opções de comida.",

  /** Número do WhatsApp só com dígitos: país (55) + DDD + número. */
  whatsappNumber: "5516992763173",
  /** Como o telefone aparece escrito no site. */
  phoneDisplay: "(16) 99276-3173",

  address: {
    street: "Rua Generaldo Ferreira de Mendonça, 464",
    district: "Jardim Nova Igarapava",
    city: "Igarapava",
    state: "SP",
    zip: "14540-000",
  },

  /** Nota e quantidade de avaliações no Google. */
  rating: { value: 4.7, count: 433 },

  /** Redes sociais: preencha o endereço completo para o ícone aparecer. */
  social: {
    instagram: "https://www.instagram.com/gordinhovarandao/",
    facebook: "",
  },
} as const;

export type Review = { author: string; text: string; rating: number; date?: string };

/**
 * Avaliações reais de clientes. Adicione aqui somente depoimentos verdadeiros;
 * enquanto a lista estiver vazia, o site mostra apenas a nota do Google.
 */
export const reviews: Review[] = [];

export type DayHours = {
  day: string;
  short: string;
  open: string;
  close: string;
  /** true = o restaurante não abre nesse dia. */
  closed?: boolean;
};

/** Horário de funcionamento, começando no domingo (0) até sábado (6). */
export const openingHours: DayHours[] = [
  { day: "Domingo", short: "Dom", open: "17:00", close: "22:40" },
  { day: "Segunda-feira", short: "Seg", open: "17:00", close: "22:40" },
  { day: "Terça-feira", short: "Ter", open: "17:00", close: "22:40" },
  { day: "Quarta-feira", short: "Qua", open: "17:00", close: "22:40" },
  { day: "Quinta-feira", short: "Qui", open: "17:00", close: "22:40", closed: true },
  { day: "Sexta-feira", short: "Sex", open: "17:00", close: "22:40", closed: true },
  { day: "Sábado", short: "Sáb", open: "17:00", close: "22:40" },
];

export const fullAddress = `${site.address.street}, ${site.address.district}, ${site.address.city} – ${site.address.state}, CEP ${site.address.zip}`;

const mapsQuery = encodeURIComponent(`${site.name}, ${fullAddress}`);

export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}`;
export const googleReviewsUrl = `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`;
export const mapsEmbedQuery = mapsQuery;

/** Link do WhatsApp com mensagem automática; informe o produto para citá-lo no pedido. */
export function whatsappLink(product?: string): string {
  const message = product
    ? `Olá! Vim pelo site do ${site.name} e gostaria de pedir: ${product}.`
    : `Olá! Vim pelo site do ${site.name} e gostaria de fazer um pedido.`;
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/** "16:00" -> "16h", "23:30" -> "23h30" */
export function formatHour(time: string): string {
  const [h = "0", m = "00"] = time.split(":");
  return m === "00" ? `${Number(h)}h` : `${Number(h)}h${m}`;
}

function toMinutes(time: string): number {
  const [h = "0", m = "0"] = time.split(":");
  return Number(h) * 60 + Number(m);
}

/** Diz se o restaurante está aberto em um dia da semana (0 = domingo) e minuto do dia. */
export function isOpenAt(weekday: number, minutesOfDay: number): boolean {
  const hours = openingHours[weekday];
  if (!hours || hours.closed) return false;
  return minutesOfDay >= toMinutes(hours.open) && minutesOfDay < toMinutes(hours.close);
}

/** Dia da semana e minuto atuais no horário de Brasília. */
export function nowInSaoPaulo(date: Date = new Date()): { weekday: number; minutes: number } {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Sao_Paulo",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  const weekday = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  return { weekday, minutes: Number(get("hour")) * 60 + Number(get("minute")) };
}
