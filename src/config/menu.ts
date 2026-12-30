/**
 * Cardápio do site, copiado do cardápio digital oficial do restaurante
 * (bar.wnde.com.br). Para atualizar, edite os itens abaixo: nome, descrição,
 * preço (ex.: 29.9), tamanhos (options) e foto. Deixe price como null enquanto
 * o preço não estiver definido.
 */
import churrasco1 from "@/assets/churrasco-1.jpg.asset.json";
import aguaTonicaLata from "@/assets/menu/agua-tonica-lata.webp.asset.json";
import aneisDeCebola from "@/assets/menu/aneis-de-cebola.webp.asset.json";
import antarcticaBoaLata from "@/assets/menu/antarctica-boa-lata.webp.asset.json";
import batataComQueijoEBacon from "@/assets/menu/batata-com-queijo-e-bacon.webp.asset.json";
import batataSimples from "@/assets/menu/batata-simples.webp.asset.json";
import brahmaLata from "@/assets/menu/brahma-lata.webp.asset.json";
import coca1Litro from "@/assets/menu/coca-1-litro.webp.asset.json";
import coca1LitroZero from "@/assets/menu/coca-1-litro-zero.webp.asset.json";
import cocaLata from "@/assets/menu/coca-lata.webp.asset.json";
import cocaZero from "@/assets/menu/coca-zero.webp.asset.json";
import fantaLaranja from "@/assets/menu/fanta-laranja.webp.asset.json";
import fileDeTilapia from "@/assets/menu/file-de-tilapia.webp.asset.json";
import salaminho from "@/assets/menu/salaminho.webp.asset.json";
import spriteLata from "@/assets/menu/sprite-lata.webp.asset.json";
import xBacon from "@/assets/menu/x-bacon.webp.asset.json";
import xBurguer from "@/assets/menu/x-burguer.webp.asset.json";
import xSalada from "@/assets/menu/x-salada.webp.asset.json";

export type MenuOption = { name: string; price: number };

export type MenuItem = {
  name: string;
  description?: string;
  /** Preço em reais; null mostra "Consulte o preço". */
  price: number | null;
  /** Tamanhos com preços diferentes (ex.: meia e inteira). */
  options?: MenuOption[];
  /** Foto do item; sem foto, o item aparece só com o texto. */
  image?: string;
  /** Marcado como "Mais pedido" no cardápio oficial. */
  popular?: boolean;
  /** true = item de exemplo, que não é do cardápio oficial. */
  demo?: boolean;
};

export type MenuCategory = {
  id: string;
  title: string;
  tagline: string;
  cover: string;
  /** Observação da categoria (ex.: adicionais). */
  note?: string;
  items: MenuItem[];
};

export const menu: MenuCategory[] = [
  {
    id: "espetinhos",
    title: "Espetinhos & Picanha",
    tagline: "Na brasa, do jeito que tem que ser.",
    cover: churrasco1.url,
    items: [
      {
        name: "CARNE",
        description: "Espetinho de carne bovina temperada e assada na brasa, suculenta e no ponto certo.",
        price: 14.5,
        popular: true,
      },
      {
        name: "CORAÇÃO",
        description: "Espetinho de coração de frango temperado e assado na brasa, macio e saboroso.",
        price: 12,
      },
      {
        name: "CREME DE ALHO",
        description: "Creme de alho caseiro, cremoso e saboroso. O par perfeito pro espetinho e pro pão de alho.",
        price: 2,
      },
      {
        name: "FAROFA",
        description: "Farofa temperada e crocante, o acompanhamento que não pode faltar no churrasco.",
        price: 2,
      },
      {
        name: "FAROFA MEIO KILO",
        description: "Meio quilo de farofa temperada e crocante. Ideal pra acompanhar o churrasco da família.",
        price: 20,
      },
      {
        name: "GELEIA ABACAXI",
        description: "Geleia de abacaxi, docinha e levemente azedinha. Combina demais com a picanha e as carnes do churrasco.",
        price: 8,
      },
      {
        name: "LINGUIÇA TOSCANA",
        description: "Espetinho de linguiça toscana assada na brasa, suculenta e bem temperada.",
        price: 12,
      },
      {
        name: "MANDIOCA",
        description: "Porção de mandioca cozida, macia e saborosa. Acompanhamento clássico do espetinho.",
        price: 7.5,
      },
      {
        name: "MEDALHAO DE FRANGO",
        description: "Espeto de medalhão de frango envolto em bacon, grelhado na brasa, suculento e cheio de sabor.",
        price: 13.9,
      },
      {
        name: "PANCETA",
        description: "Espetinho de panceta assada na brasa, com a pele pururuca e crocante e a carne macia por dentro.",
        price: 10,
      },
      {
        name: "PAO DE ALHO",
        description: "Pão de alho assado na brasa, crocante por fora e recheado com creme de alho bem cremoso.",
        price: 10,
      },
      {
        name: "QUEIJO COALHO",
        description: "Espetinho de queijo coalho assado na brasa, douradinho por fora e derretendo por dentro.",
        price: 10,
        popular: true,
      },
      {
        name: "TABUA DE MANDIOCA COM TOMATE",
        description: "Tábua de mandioca cozida com tomate temperado. O acompanhamento perfeito pros seus espetinhos.",
        price: 15,
      },
      {
        name: "TOMATE",
        description: "Porção de tomate fatiado e temperado, fresquinho. Acompanha muito bem o churrasco.",
        price: 7.5,
      },
    ],
  },
  {
    id: "porcoes",
    title: "Porções",
    tagline: "Para dividir com a mesa toda.",
    cover: aneisDeCebola.url,
    items: [
      {
        name: "ANÉIS DE CEBOLA",
        description: "Porção de anéis de cebola empanados e fritos na hora, supercrocantes e dourados",
        price: 20,
        image: aneisDeCebola.url,
      },
      {
        name: "FILÉ DE TILÁPIA",
        description: "Porção inteira de filé de tilápia empanado e frito na hora, sequinho e crocante por fora e macio por dentro. Ideal pra dividir com a galera.",
        price: 73,
        options: [{ name: "Meia", price: 56 }, { name: "Inteira", price: 73 }],
        image: fileDeTilapia.url,
      },
      {
        name: "SALADÃO",
        description: "ALFACE, TOMATE, PEPINO E CEBOLA",
        price: 20,
      },
      {
        name: "SALAMINHO",
        description: "Porção de salaminho fatiado, saboroso e temperado. Petisco ideal pra acompanhar a cerveja.",
        price: 20,
        image: salaminho.url,
      },
    ],
  },
  {
    id: "batatas",
    title: "Batatas",
    tagline: "Fritas na hora, bem crocantes.",
    cover: batataSimples.url,
    items: [
      {
        name: "BATATA COM QUEIJO E BACON",
        description: "Porção generosa de batatas fritas crocantes, cobertas com queijo derretido e pedaços crocantes de bacon.",
        price: 40,
        options: [{ name: "Meia", price: 30 }, { name: "Inteira", price: 40 }],
        image: batataComQueijoEBacon.url,
      },
      {
        name: "BATATA COMPLETA",
        description: "MUSSARELA, CHEDAR, CATUPIRY E BACON",
        price: 48,
        options: [{ name: "Meia", price: 38 }, { name: "Inteira", price: 48 }],
      },
      {
        name: "BATATA SIMPLES",
        description: "Porção generosa de batata frita tradicional, frita na hora para ficar bem sequinha e crocante por fora, e macia por dentro.",
        price: 30,
        options: [{ name: "Meia", price: 22 }, { name: "Inteira", price: 30 }],
        image: batataSimples.url,
      },
    ],
  },
  {
    id: "lanches",
    title: "Lanches",
    tagline: "Feitos na chapa, servidos no capricho.",
    cover: xBurguer.url,
    note: "Adicionais: bacon, mussarela, cheddar ou catupiry por R$ 4,00 cada, ovo por R$ 3,00 e hambúrguer por R$ 15,00.",
    items: [
      {
        name: "Adicional de Ovo unidade",
        price: 3,
      },
      {
        name: "X- SALADA",
        description: "PÃO, HAMBÚRGUER, ALFACE, TOMATE E QUEIJO CHEDDAR",
        price: 26.5,
        image: xSalada.url,
      },
      {
        name: "X-BACON",
        description: "Pão, Hamburguer, Queijo e Bacon.",
        price: 28.5,
        // Foto ilustrativa de domínio público (Wikimedia Commons, CC0): a do cardápio oficial está quebrada.
        image: xBacon.url,
        popular: true,
      },
      {
        name: "X-BACON DUPLO",
        description: "Pão, 2 Hamburguer, 2 Bacon, Queijo.",
        price: 48,
      },
      {
        name: "X-BURGUER",
        description: "Pão, Hamburguer, Queijo",
        price: 24.5,
        image: xBurguer.url,
      },
      {
        name: "X-BURGUER DUPLO",
        description: "Pão, 2 Hamburguer, Queijo",
        price: 39.5,
      },
      {
        name: "X-EGG",
        description: "PÃO, HAMBURGUER, OVO, QUEIJO E SALADA",
        price: 28.5,
      },
    ],
  },
  {
    id: "cervejas",
    title: "Cervejas",
    tagline: "Sempre bem geladas.",
    cover: brahmaLata.url,
    items: [
      {
        name: "ANTARCTICA BOA LATA",
        description: "Cerveja Antarctica 'Boa' Lata 350ml. Refrescante, leve e servida estupidamente gelada.",
        price: 6,
        image: antarcticaBoaLata.url,
      },
      {
        name: "BRAHMA LATA",
        description: "Cerveja Brahma Chopp Lata 350ml. O sabor tradicional de um chopp geladinho e com colarinho, agora em lata.",
        price: 6,
        image: brahmaLata.url,
      },
      {
        name: "SKOL LATA",
        description: "Cerveja Skol lata 350ml, leve e refrescante, servida bem gelada.",
        price: 6,
      },
    ],
  },
  {
    id: "bebidas",
    title: "Bebidas",
    tagline: "Para acompanhar o pedido.",
    cover: cocaLata.url,
    items: [
      {
        name: "AGUA COM GAS",
        description: "Água mineral com gás, geladinha e refrescante. Ótima pra acompanhar o churrasco.",
        price: 4,
      },
      {
        name: "AGUA SEM GAS",
        description: "Água mineral sem gás, geladinha. Pra matar a sede e acompanhar qualquer pedido.",
        price: 3,
      },
      {
        name: "AGUA TONICA LATA",
        description: "Água tônica em lata 350ml, bem gelada. Perfeita pura ou pra acompanhar sua dose.",
        price: 6.5,
        image: aguaTonicaLata.url,
      },
      {
        name: "COCA 1 LITRO",
        description: "Coca-Cola 1 litro bem gelada, ideal pra dividir.",
        price: 12,
        image: coca1Litro.url,
      },
      {
        name: "COCA 1 LITRO ZERO",
        description: "Coca-Cola Zero 1 litro, sem açúcar e bem gelada. Ideal pra dividir.",
        price: 12,
        image: coca1LitroZero.url,
      },
      {
        name: "COCA LATA",
        description: "Coca-Cola lata 350ml, bem gelada.",
        price: 6.5,
        image: cocaLata.url,
      },
      {
        name: "COCA ZERO",
        description: "Coca-Cola Zero lata 350ml, sem açúcar e bem gelada.",
        price: 6.5,
        image: cocaZero.url,
      },
      {
        name: "FANTA LARANJA",
        description: "Fanta Laranja lata 350ml, bem gelada.",
        price: 6.5,
        image: fantaLaranja.url,
      },
      {
        name: "FANTA UVA LATA",
        description: "Fanta Uva lata 350ml, bem gelada.",
        price: 6.5,
      },
      {
        name: "GUARANA 1 LT",
        description: "Guaraná Antarctica 1 litro bem gelado, ideal pra dividir.",
        price: 12,
      },
      {
        name: "GUARANA LATA",
        description: "Guaraná Antarctica lata 350ml, bem gelado.",
        price: 6.5,
      },
      {
        name: "GUARANA ZERO",
        description: "Guaraná Antarctica Zero lata 350ml, sem açúcar e bem gelado.",
        price: 6.5,
      },
      {
        name: "HEINEKEN 330",
        description: "Cerveja Heineken long neck 330ml, puro malte, trincando de gelada.",
        price: 9.5,
      },
      {
        name: "HEINEKEN 600",
        description: "Cerveja Heineken 600ml (garrafa), puro malte, trincando de gelada. Ideal pra dividir com a galera.",
        price: 17,
      },
      {
        name: "HEINEKEN ZERO",
        description: "Cerveja Heineken 0.0, zero álcool com o sabor puro malte da Heineken. Bem gelada.",
        price: 9.5,
      },
      {
        name: "SPRITE LATA",
        description: "Sprite lata 350ml, sabor limão, bem gelada.",
        price: 6.5,
        image: spriteLata.url,
      },
      {
        name: "SUCO MARACUJA",
        description: "Suco de maracujá, geladinho e refrescante.",
        price: 8,
      },
      {
        name: "SUCO PESSEGO",
        description: "Suco de pêssego, geladinho e refrescante.",
        price: 8,
      },
      {
        name: "SUCO UVA",
        description: "Suco de uva, geladinho e refrescante.",
        price: 8,
      },
      {
        name: "TNT 269 ML",
        description: "Energético TNT lata 269 ml bem gelado. Pra dar aquele gás na noite.",
        price: 12,
      },
    ],
  },
];

export const hasDemoItems = menu.some((category) => category.items.some((item) => item.demo));

export function formatPrice(price: number | null): string {
  if (price === null) return "Consulte o preço";
  return price.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

/** Menor preço do item: o do menor tamanho, quando houver tamanhos. */
export function startingPrice(item: MenuItem): number | null {
  if (!item.options || item.options.length === 0) return item.price;
  return Math.min(...item.options.map((option) => option.price));
}
