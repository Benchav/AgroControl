import { describe, expect, it } from "vitest";
import { calcularRiego } from "./riego";

describe("calcularRiego", () => {
  it("calcula área, líneas, goteros, conectores y caudal para 4 × 2 m con 30 cm", () => {
    const r = calcularRiego({ largo: 4, ancho: 2, distancia: 30 });
    expect(r.area).toBe(8);
    expect(r.numLineas).toBe(6);
    expect(r.goteros).toBe(80);
    expect(r.conectores).toBe(8);
    // 80 goteros × 2 L/h × 1 h/día (2 sesiones de 30 min) = 160 L/día
    expect(r.caudalDiario).toBe(160);
    expect(r.materiales).toHaveLength(6);
    expect(r.materiales[2].detalle).toBe("80 goteros de 2 L/h");
  });

  it("es coherente con la recomendación de 2 sesiones de 30 min", () => {
    const r = calcularRiego({ largo: 2, ancho: 2, distancia: 30 });
    // 6 líneas; goteros = floor((200/30) * 6) = 40
    expect(r.numLineas).toBe(6);
    expect(r.goteros).toBe(40);
    expect(r.caudalDiario).toBe(80);
    expect(r.caudalDiario).toBe(r.goteros * 2);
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
