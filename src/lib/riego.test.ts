import { describe, expect, it } from "vitest";
import { calcularRiego } from "./riego";

describe("calcularRiego", () => {
  it("calcula área, líneas, goteros, conectores y caudal para 4 × 2 m con 30 cm", () => {
    const r = calcularRiego({ largo: 4, ancho: 2, distancia: 30 });
    expect(r.area).toBe(8);
    expect(r.numLineas).toBe(6);
    expect(r.goteros).toBe(80);
    expect(r.conectores).toBe(8);
    expect(r.caudalDiario).toBe(16);
    expect(r.materiales).toHaveLength(6);
    expect(r.materiales[2].detalle).toBe("80 goteros de 2 L/h");
  });

  it("usa 30 cm por defecto y devuelve ceros sin dimensiones", () => {
    const r = calcularRiego({ largo: 0, ancho: 0, distancia: 0 });
    expect(r.area).toBe(0);
    expect(r.numLineas).toBe(0);
    expect(r.goteros).toBe(0);
    expect(r.caudalDiario).toBe(0);
    expect(r.materiales[0].detalle).toBe("0 m de tubo de 16 mm");
  });

  it("ignora valores negativos o no finitos", () => {
    const r = calcularRiego({ largo: -3, ancho: Number.NaN, distancia: -5 });
    expect(r.area).toBe(0);
    expect(r.numLineas).toBe(0);
    expect(r.goteros).toBe(0);
  });
});
