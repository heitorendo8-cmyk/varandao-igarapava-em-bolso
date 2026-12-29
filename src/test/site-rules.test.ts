import { describe, expect, it } from "vitest";

import { formatHour, isOpenAt, whatsappLink } from "@/config/site";
import { formatPrice, hasDemoItems, menu, startingPrice } from "@/config/menu";

describe("pedido pelo WhatsApp", () => {
  it("abre a conversa no número do restaurante com o nome do produto na mensagem", () => {
    const url = new URL(whatsappLink("X-Bacon"));
    expect(url.origin + url.pathname).toBe("https://wa.me/5516992763173");
    expect(url.searchParams.get("text")).toContain("X-Bacon");
  });
});

describe("horário de funcionamento", () => {
  it("abre das 17h às 22h40 de sábado a quarta", () => {
    for (const day of [6, 0, 1, 2, 3]) {
      expect(isOpenAt(day, 16 * 60 + 59)).toBe(false);
      expect(isOpenAt(day, 17 * 60)).toBe(true);
      expect(isOpenAt(day, 22 * 60 + 39)).toBe(true);
      expect(isOpenAt(day, 22 * 60 + 40)).toBe(false);
    }
  });

  it("fica fechado na quinta e na sexta", () => {
    for (const day of [4, 5]) {
      expect(isOpenAt(day, 19 * 60)).toBe(false);
    }
  });

  it("escreve os horários como 16h e 23h30", () => {
    expect(formatHour("16:00")).toBe("16h");
    expect(formatHour("23:30")).toBe("23h30");
  });
});

describe("preço do cardápio", () => {
  it("não mostra valor inventado quando o preço não foi cadastrado", () => {
    expect(formatPrice(null)).toBe("Consulte o preço");
  });
});

describe("cardápio oficial", () => {
  const find = (name: string) =>
    menu.flatMap((category) => category.items).find((item) => item.name === name);

  it("não tem mais itens demonstrativos e todo item tem preço", () => {
    expect(hasDemoItems).toBe(false);
    for (const item of menu.flatMap((category) => category.items)) {
      expect(item.price).not.toBeNull();
    }
  });

  it("traz as categorias e os preços do cardápio do restaurante", () => {
    expect(menu.map((category) => category.title)).toEqual([
      "Espetinhos & Picanha",
      "Porções",
      "Batatas",
      "Lanches",
      "Cervejas",
      "Bebidas",
    ]);
    expect(find("X-BACON")?.price).toBe(28.5);
    expect(find("CARNE")?.price).toBe(14.5);
    expect(find("COCA LATA")?.price).toBe(6.5);
  });

  it("mostra a meia e a inteira com o preço de cada uma", () => {
    const tilapia = find("FILÉ DE TILÁPIA");
    expect(tilapia?.options).toEqual([
      { name: "Meia", price: 56 },
      { name: "Inteira", price: 73 },
    ]);
    expect(tilapia ? startingPrice(tilapia) : null).toBe(56);
  });
});
