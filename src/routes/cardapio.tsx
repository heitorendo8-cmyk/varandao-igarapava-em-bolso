import { createFileRoute } from "@tanstack/react-router";
import { Info } from "lucide-react";

import { MenuItemCard } from "@/components/site/menu-item-card";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { WhatsAppButton } from "@/components/site/whatsapp-button";
import { hasDemoItems, menu } from "@/config/menu";

const title = "Cardápio | Varandão do Gordinho – Igarapava SP";
const description =
  "Cardápio do Varandão do Gordinho em Igarapava: espetinhos, porções, batatas, lanches, cervejas e bebidas, com preços. Peça pelo WhatsApp.";

export const Route = createFileRoute("/cardapio")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "pt_BR" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Cardapio,
});

function Cardapio() {
  return (
    <>
      <section className="bg-wood border-b py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading
            as="h1"
            eyebrow="Varandão do Gordinho"
            title="Cardápio"
            description="Escolha o que deseja e toque em “Pedir pelo WhatsApp”: a conversa abre com o nome do item já escrito."
          />
          {hasDemoItems ? (
            <p
              role="note"
              className="mt-8 flex max-w-3xl gap-3 rounded-lg border border-accent/50 bg-background/70 p-4 text-sm leading-relaxed"
            >
              <Info className="mt-0.5 size-5 shrink-0 text-accent" />
              <span>
                <strong className="text-accent">Cardápio demonstrativo.</strong> Os itens e as fotos
                abaixo são ilustrativos e ainda não representam os pratos e preços oficiais. Para
                conhecer as opções e os valores de hoje, fale com a gente pelo WhatsApp.
              </span>
            </p>
          ) : null}
        </div>
      </section>

      <nav
        aria-label="Categorias do cardápio"
        className="sticky top-16 lg:top-18 z-20 border-b bg-background/90 backdrop-blur-md"
      >
        <ul className="mx-auto flex max-w-6xl gap-2 overflow-x-auto px-4 py-3 sm:px-6">
          {menu.map((category) => (
            <li key={category.id} className="shrink-0">
              <a
                href={`#${category.id}`}
                className="block rounded-full border px-4 py-1.5 font-display text-sm uppercase tracking-widest transition-colors hover:border-accent hover:bg-accent hover:text-accent-foreground"
              >
                {category.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mx-auto max-w-6xl space-y-20 px-4 py-16 sm:px-6">
        {menu.map((category) => (
          <section key={category.id} id={category.id} className="scroll-mt-36">
            <div className="flex flex-wrap items-end justify-between gap-3 border-b-2 border-primary pb-4">
              <h2 className="text-4xl sm:text-5xl">{category.title}</h2>
              <p className="font-script text-2xl text-accent">{category.tagline}</p>
            </div>
            {category.note ? (
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{category.note}</p>
            ) : null}
            <ul className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {category.items.map((item, index) => (
                <li key={item.name}>
                  <Reveal delay={Math.min(index, 5) * 60} className="h-full">
                    <MenuItemCard item={item} />
                  </Reveal>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <section className="bg-ember py-14 text-primary-foreground">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-4 sm:px-6">
          <div>
            <h2 className="text-4xl sm:text-5xl">Não achou o que queria?</h2>
            <p className="mt-2 text-lg opacity-90">Chame no WhatsApp que a gente te ajuda.</p>
          </div>
          <WhatsAppButton size="xl" className="font-display uppercase tracking-wider">
            Falar no WhatsApp
          </WhatsAppButton>
        </div>
      </section>
    </>
  );
}
