import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Clock, Flame, MapPin, Navigation, Star, Users, UtensilsCrossed } from "lucide-react";

import heroImage from "@/assets/hero.jpg.asset.json";
import heroVideo from "@/assets/hero-loop.mp4.asset.json";
import aboutImage from "@/assets/sobre.jpg.asset.json";
import { LocationMap } from "@/components/site/location-map";
import { OpeningHoursList, OpenStatus } from "@/components/site/opening-hours";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { WhatsAppButton } from "@/components/site/whatsapp-button";
import { Button } from "@/components/ui/button";
import { menu } from "@/config/menu";
import {
  directionsUrl,
  fullAddress,
  googleReviewsUrl,
  openingHours,
  reviews,
  site,
} from "@/config/site";

const title = "Varandão do Gordinho | Hambúrguer e churrasco em Igarapava – SP";
const description =
  "Restaurante em Igarapava desde 2012: hambúrgueres, churrascos e porções. Veja o cardápio, os horários e peça pelo WhatsApp.";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: site.name,
  description,
  servesCuisine: ["Hambúrguer", "Churrasco", "Porções"],
  foundingDate: String(site.since),
  telephone: `+${site.whatsappNumber}`,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${site.address.street}, ${site.address.district}`,
    addressLocality: site.address.city,
    addressRegion: site.address.state,
    postalCode: site.address.zip,
    addressCountry: "BR",
  },
  openingHoursSpecification: openingHours.flatMap((hours, index) =>
    hours.closed
      ? []
      : [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][
              index
            ],
            opens: hours.open,
            closes: hours.close,
          },
        ],
  ),
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      {
        name: "keywords",
        content:
          "Varandão do Gordinho, restaurante em Igarapava, hambúrguer em Igarapava, churrasco em Igarapava, porções em Igarapava",
      },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "restaurant" },
      { property: "og:locale", content: "pt_BR" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(structuredData) }],
  }),
  component: Index,
});

const ratingText = site.rating.value.toLocaleString("pt-BR", { minimumFractionDigits: 1 });

function Stars({ value, className }: { value: number; className?: string }) {
  return (
    <span className={`relative inline-flex ${className ?? ""}`} aria-hidden="true">
      <span className="flex text-muted">
        {Array.from({ length: 5 }, (_, i) => (
          <Star key={i} className="size-[1em] fill-current" />
        ))}
      </span>
      <span
        className="absolute inset-0 flex overflow-hidden text-accent"
        style={{ width: `${(value / 5) * 100}%` }}
      >
        {Array.from({ length: 5 }, (_, i) => (
          <Star key={i} className="size-[1em] shrink-0 fill-current" />
        ))}
      </span>
    </span>
  );
}

const embers = [
  { left: "8%", delay: "0s", dur: "8s", drift: "30px" },
  { left: "22%", delay: "2.5s", dur: "6.5s", drift: "-20px" },
  { left: "41%", delay: "1.2s", dur: "9s", drift: "45px" },
  { left: "63%", delay: "3.6s", dur: "7s", drift: "-35px" },
  { left: "78%", delay: "0.6s", dur: "8.5s", drift: "25px" },
  { left: "91%", delay: "4.4s", dur: "7.5s", drift: "-15px" },
];

function Hero() {
  return (
    <section className="relative isolate flex min-h-[calc(100svh-8rem)] items-center lg:min-h-[min(calc(100svh-4.5rem),52rem)] overflow-hidden">
      <img
        src={heroImage.url}
        alt="Hambúrguer artesanal com queijo derretido em frente à brasa"
        fetchPriority="high"
        width={1792}
        height={1008}
        className="absolute inset-0 -z-20 size-full object-cover object-[72%_center]"
      />
      {/* Vídeo em repetição sobre a foto; a foto fica como reserva enquanto ele carrega. */}
      <video
        src={heroVideo.url}
        poster={heroImage.url}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
        tabIndex={-1}
        className="absolute inset-0 -z-20 size-full object-cover object-[72%_center] motion-reduce:hidden"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-background via-background/85 to-background/10" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-linear-to-t from-background to-transparent" />
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        {embers.map((ember) => (
          <span
            key={ember.left}
            className="animate-ember absolute bottom-0 size-1.5 rounded-full bg-primary-glow opacity-0 blur-[1px]"
            style={
              {
                left: ember.left,
                "--delay": ember.delay,
                "--dur": ember.dur,
                "--drift": ember.drift,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-background/60 px-4 py-1.5 text-sm font-semibold tracking-wide text-accent backdrop-blur-sm">
            <Flame className="size-4" /> Igarapava – SP · desde {site.since}
          </p>
          <h1 className="mt-6 text-6xl sm:text-7xl lg:text-8xl">
            Varandão
            <span className="block text-accent">do Gordinho</span>
          </h1>
          <p className="mt-5 font-script text-3xl text-foreground sm:text-4xl">{site.slogan}</p>
          <p className="mt-4 max-w-lg text-lg leading-relaxed text-muted-foreground">
            Hambúrgueres, churrascos e porções para reunir os amigos e aproveitar bons momentos.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild variant="gold" size="xl">
              <Link to="/cardapio">
                <UtensilsCrossed /> Ver cardápio
              </Link>
            </Button>
            <WhatsAppButton variant="ember" size="xl">
              Fazer pedido
            </WhatsAppButton>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
            <a
              href={googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 font-semibold hover:text-accent"
            >
              <Stars value={site.rating.value} className="text-base" />
              {ratingText} · {site.rating.count} avaliações no Google
            </a>
            <OpenStatus />
          </div>
        </div>
      </div>
    </section>
  );
}

const highlights = [
  { Icon: Flame, title: `Desde ${site.since}`, text: "Mais de uma década de tradição em Igarapava." },
  { Icon: Users, title: "Para reunir a turma", text: "Um lugar para encontrar os amigos e a família." },
  { Icon: Clock, title: "Aberto de sábado a quarta", text: "Das 17h às 22h40. Quinta e sexta, fechado." },
];

function About() {
  return (
    <section id="sobre" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="absolute -top-4 -left-4 h-full w-full rounded-lg border-2 border-accent/50" />
          <img
            src={aboutImage.url}
            alt="Espetos de churrasco assando na brasa"
            loading="lazy"
            width={1000}
            height={1250}
            className="relative aspect-4/5 w-full rounded-lg object-cover shadow-card"
          />
          <div className="absolute -right-3 -bottom-5 rotate-3 rounded-md bg-ember px-5 py-3 text-primary-foreground shadow-ember sm:-right-6">
            <p className="font-display text-xs uppercase tracking-[0.3em]">Tradição desde</p>
            <p className="font-display text-5xl leading-none">{site.since}</p>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <SectionHeading eyebrow="Sobre nós" title="Parte da história de Igarapava" />
          <p className="mt-6 text-xl leading-relaxed text-foreground/90">{site.about}</p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-3">
            {highlights.map(({ Icon, title, text }) => (
              <li key={title} className="rounded-lg border bg-card p-4">
                <Icon className="size-6 text-accent" />
                <p className="mt-3 font-display text-lg uppercase tracking-wide">{title}</p>
                <p className="mt-1 text-sm text-muted-foreground">{text}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

function MenuPreview() {
  return (
    <section className="bg-wood py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Nosso cardápio"
            title="Escolha a sua fome"
            description="Espetinhos, porções, batatas, lanches, cervejas e bebidas. Escolha a categoria e peça direto pelo WhatsApp."
          />
          <Button asChild variant="outlineGold" size="lg">
            <Link to="/cardapio">
              Cardápio completo <ArrowRight />
            </Link>
          </Button>
        </div>

        <ul className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {menu.map((category, index) => (
            <li key={category.id}>
              <Reveal delay={index * 70} className="h-full">
                <Link
                  to="/cardapio"
                  hash={category.id}
                  className="group relative block aspect-3/4 overflow-hidden rounded-lg border shadow-card focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring"
                >
                  <img
                    src={category.cover}
                    alt=""
                    loading="lazy"
                    width={1000}
                    height={750}
                    className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-background via-background/30 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-4">
                    <p className="font-display text-xl uppercase tracking-wide sm:text-2xl lg:text-xl">{category.title}</p>
                    <p className="mt-1 flex items-center gap-1 text-sm font-semibold text-accent">
                      Ver opções{" "}
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                    </p>
                  </div>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Reviews() {
  return (
    <section id="avaliacoes" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Avaliações"
          title="Quem vem, aprova"
          description="A opinião de quem já sentou à nossa mesa é o nosso melhor cartão de visitas."
          align="center"
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <Reveal className="flex flex-col items-center justify-center rounded-lg border-2 border-accent/50 bg-card p-8 text-center shadow-card">
            <p className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
              Nota no Google
            </p>
            <p className="mt-2 font-display text-8xl leading-none text-accent">
              {ratingText}
              <span className="text-3xl text-muted-foreground">/5</span>
            </p>
            <Stars value={site.rating.value} className="mt-4 text-3xl" />
            <p className="mt-4 text-lg">
              com base em <strong>{site.rating.count} avaliações</strong>
            </p>
            <span className="sr-only">
              Nota {ratingText} de 5 em {site.rating.count} avaliações no Google
            </span>
            <Button asChild variant="outlineGold" className="mt-6">
              <a href={googleReviewsUrl} target="_blank" rel="noopener noreferrer">
                Ver avaliações no Google
              </a>
            </Button>
          </Reveal>

          <Reveal delay={120} className="h-full">
            {reviews.length > 0 ? (
              <ul className="grid h-full gap-4 sm:grid-cols-2">
                {reviews.slice(0, 4).map((review) => (
                  <li key={`${review.author}-${review.text}`} className="rounded-lg border bg-card p-6">
                    <Stars value={review.rating} className="text-lg" />
                    <blockquote className="mt-3 leading-relaxed text-foreground/90">
                      “{review.text}”
                    </blockquote>
                    <p className="mt-4 text-sm font-semibold text-accent">
                      {review.author}
                      {review.date ? (
                        <span className="font-normal text-muted-foreground"> · {review.date}</span>
                      ) : null}
                    </p>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="flex h-full flex-col justify-center rounded-lg border border-dashed bg-card/60 p-8">
                <p className="font-display text-3xl uppercase">Já veio ao Varandão?</p>
                <p className="mt-3 max-w-lg text-lg leading-relaxed text-muted-foreground">
                  Conte como foi a sua experiência. A sua avaliação no Google ajuda outras pessoas de
                  Igarapava e região a nos conhecerem, e os depoimentos dos clientes aparecerão aqui.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Button asChild variant="gold" size="lg">
                    <a href={googleReviewsUrl} target="_blank" rel="noopener noreferrer">
                      <Star /> Avaliar no Google
                    </a>
                  </Button>
                </div>
              </div>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function HoursAndLocation() {
  return (
    <section className="border-y bg-card/40 py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
        <Reveal>
          <div id="horarios" className="scroll-mt-24">
            <SectionHeading eyebrow="Horário de funcionamento" title="De sábado a quarta" />
            <OpenStatus className="mt-5" />
            <div className="mt-5 rounded-lg border bg-card p-5 sm:p-6">
              <OpeningHoursList />
            </div>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div id="localizacao" className="scroll-mt-24">
            <SectionHeading eyebrow="Localização" title="Venha nos visitar" />
            <div className="mt-6 overflow-hidden rounded-lg border bg-card shadow-card">
              <div className="h-80 sm:h-96">
                <LocationMap />
              </div>
              <div className="grid gap-4 p-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:p-6">
                <p className="flex min-w-0 gap-3 leading-relaxed">
                  <MapPin className="mt-1 size-5 shrink-0 text-accent" />
                  <span>{fullAddress}</span>
                </p>
                <Button asChild variant="ember" size="lg">
                  <a href={directionsUrl} target="_blank" rel="noopener noreferrer">
                    <Navigation /> Como chegar
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function OrderBand() {
  return (
    <section className="bg-ember py-14 text-primary-foreground">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-4 sm:px-6">
        <div>
          <h2 className="text-4xl sm:text-5xl">Bateu a fome?</h2>
          <p className="mt-2 text-lg opacity-90">
            Faça o seu pedido pelo WhatsApp: {site.phoneDisplay}
          </p>
        </div>
        <WhatsAppButton size="xl" className="font-display uppercase tracking-wider">
          Fazer pedido
        </WhatsAppButton>
      </div>
    </section>
  );
}

function Index() {
  return (
    <>
      <Hero />
      <About />
      <MenuPreview />
      <Reviews />
      <HoursAndLocation />
      <OrderBand />
    </>
  );
}
