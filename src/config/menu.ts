/**
 * Cardápio do site. Para atualizar, edite os itens abaixo:
 * nome, descrição, preço (ex.: 29.9) e foto. Deixe price como null enquanto
 * o preço não estiver definido, e demo como true para itens de exemplo.
 */
import hamburguer1 from "@/assets/hamburguer-1.jpg.asset.json";
import hamburguer2 from "@/assets/hamburguer-2.jpg.asset.json";
import churrasco1 from "@/assets/churrasco-1.jpg.asset.json";
import churrasco2 from "@/assets/churrasco-2.jpg.asset.json";
import porcao1 from "@/assets/porcao-1.jpg.asset.json";
import porcao2 from "@/assets/porcao-2.jpg.asset.json";
import bebida1 from "@/assets/bebida-1.jpg.asset.json";
import bebida2 from "@/assets/bebida-2.jpg.asset.json";
import combo1 from "@/assets/combo-1.jpg.asset.json";
import combo2 from "@/assets/combo-2.jpg.asset.json";

export type MenuItem = {
  name: string;
  description: string;
  /** Preço em reais; null mostra "Consulte o preço". */
  price: number | null;
  image: string;
  /** true = item de exemplo, ainda não é do cardápio oficial. */
  demo: boolean;
};

export type MenuCategory = {
  id: string;
  title: string;
  tagline: string;
  cover: string;
  items: MenuItem[];
};

const demoDescription =
  "Item de exemplo com foto ilustrativa. O nome, os ingredientes e o preço reais serão cadastrados em breve.";

export const menu: MenuCategory[] = [
  {
    id: "hamburgueres",
    title: "Hambúrgueres",
    tagline: "Feitos na chapa, servidos no capricho.",
    cover: hamburguer1.url,
    items: [
      { name: "Hambúrguer (exemplo 1)", description: demoDescription, price: null, image: hamburguer1.url, demo: true },
      { name: "Hambúrguer (exemplo 2)", description: demoDescription, price: null, image: hamburguer2.url, demo: true },
    ],
  },
  {
    id: "churrascos",
    title: "Churrascos",
    tagline: "Carne na brasa, do jeito que tem que ser.",
    cover: churrasco1.url,
    items: [
      { name: "Churrasco (exemplo 1)", description: demoDescription, price: null, image: churrasco1.url, demo: true },
      { name: "Churrasco (exemplo 2)", description: demoDescription, price: null, image: churrasco2.url, demo: true },
    ],
  },
  {
    id: "porcoes",
    title: "Porções",
    tagline: "Para dividir com a mesa toda.",
    cover: porcao1.url,
    items: [
      { name: "Porção (exemplo 1)", description: demoDescription, price: null, image: porcao1.url, demo: true },
      { name: "Porção (exemplo 2)", description: demoDescription, price: null, image: porcao2.url, demo: true },
    ],
  },
  {
    id: "bebidas",
    title: "Bebidas",
    tagline: "Sempre bem geladas.",
    cover: bebida1.url,
    items: [
      { name: "Bebida (exemplo 1)", description: demoDescription, price: null, image: bebida1.url, demo: true },
      { name: "Bebida (exemplo 2)", description: demoDescription, price: null, image: bebida2.url, demo: true },
    ],
  },
  {
    id: "combos",
    title: "Combos",
    tagline: "Tudo junto, para matar a fome de vez.",
    cover: combo1.url,
    items: [
      { name: "Combo (exemplo 1)", description: demoDescription, price: null, image: combo1.url, demo: true },
      { name: "Combo (exemplo 2)", description: demoDescription, price: null, image: combo2.url, demo: true },
    ],
  },
];

export const hasDemoItems = menu.some((category) => category.items.some((item) => item.demo));

export function formatPrice(price: number | null): string {
  if (price === null) return "Consulte o preço";
  return price.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}
