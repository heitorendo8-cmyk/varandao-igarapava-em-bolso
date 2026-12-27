import { describe, expect, it } from "vitest";

import { formatHour, isOpenAt, whatsappLink } from "@/config/site";
import { formatPrice } from "@/config/menu";

describe("pedido pelo WhatsApp", () => {
  it("abre a conversa no número do restaurante com o nome do produto na mensagem", () => {
    const url = new URL(whatsappLink("X-Bacon"));
    expect(url.origin + url.pathname).toBe("https://wa.me/5516992763173");
    expect(url.searchParams.get("text")).toContain("X-Bacon");
  });
});

describe("horário de funcionamento", () => {
  it("abre às 16h todos os dias", () => {
    for (let day = 0; day < 7; day++) {
      expect(isOpenAt(day, 15 * 60 + 59)).toBe(false);
      expect(isOpenAt(day, 16 * 60)).toBe(true);
    }
  });

  it("fecha às 23h na segunda e às 23h30 nos outros dias", () => {
    expect(isOpenAt(1, 23 * 60 + 10)).toBe(false);
    for (const day of [0, 2, 3, 4, 5, 6]) {
      expect(isOpenAt(day, 23 * 60 + 10)).toBe(true);
      expect(isOpenAt(day, 23 * 60 + 30)).toBe(false);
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
