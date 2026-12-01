import { describe, expect, it } from "vitest";
import {
  formatEpisode,
  formatGender,
  formatValue,
  getInitials,
  normalizeText,
} from "./format";

describe("format helpers", () => {
  it("traduce el género y maneja valores desconocidos", () => {
    expect(formatGender("male")).toBe("Masculino");
    expect(formatGender("n/a")).toBe("No aplica");
    expect(formatGender(null)).toBe("Desconocido");
  });

  it("formatea valores con unidad y oculta 'unknown'", () => {
    expect(formatValue(172, "cm")).toBe("172 cm");
    expect(formatValue("unknown", "kg")).toBe("Desconocido");
    expect(formatValue(undefined)).toBe("Desconocido");
  });

  it("calcula iniciales ignorando símbolos", () => {
    expect(getInitials("Luke Skywalker")).toBe("LS");
    expect(getInitials("C-3PO")).toBe("C3");
    expect(getInitials("Yoda")).toBe("YO");
  });

  it("normaliza texto para comparar sin tildes ni mayúsculas", () => {
    expect(normalizeText("  Padmé Amidala ")).toBe("padme amidala");
  });

  it("muestra el episodio en números romanos", () => {
    expect(formatEpisode(4)).toBe("Episodio IV");
    expect(formatEpisode(null)).toBeNull();
  });
});
