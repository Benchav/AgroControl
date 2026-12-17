export type RiegoInput = {
  largo: number;
  ancho: number;
  distancia: number;
};

export type RiegoMaterial = {
  clave: string;
  etiqueta: string;
  detalle: string;
};

export type RiegoResultado = {
  area: number;
  numLineas: number;
  goteros: number;
  conectores: number;
  caudalDiario: number;
  materiales: RiegoMaterial[];
};

/**
 * Cálculo puro del sistema de riego por goteo.
 * - numLineas: líneas paralelas que caben a lo ancho según la distancia entre plantas.
 * - goteros: emisores por línea (a lo largo) multiplicados por el número de líneas.
 * - caudalDiario: cada gotero de 2 L/h opera 1 h al día (2 sesiones de 30 min) → 2 L/día
 *   por gotero. Así el caudal es coherente con la recomendación de riego.
 */
export const RIEGO_GOTERO_LITROS_HORA = 2;
export const RIEGO_SESIONES_POR_DIA = 2;
export const RIEGO_MINUTOS_POR_SESION = 30;

export function calcularRiego({ largo, ancho, distancia }: RiegoInput): RiegoResultado {
  const largoM = Number.isFinite(largo) && largo > 0 ? largo : 0;
  const anchoM = Number.isFinite(ancho) && ancho > 0 ? ancho : 0;
  const dist = Number.isFinite(distancia) && distancia > 0 ? distancia : 30;

  const area = largoM * anchoM;
  const numLineas = Math.floor((anchoM * 100) / dist) || 0;
  const goteros = Math.floor(((largoM * 100) / dist) * numLineas) || 0;
  const conectores = numLineas + 2;
  const horasOperacion = (RIEGO_SESIONES_POR_DIA * RIEGO_MINUTOS_POR_SESION) / 60;
  const caudalDiario = goteros * RIEGO_GOTERO_LITROS_HORA * horasOperacion;

  const materiales: RiegoMaterial[] = [
    { clave: "principal", etiqueta: "Tubo principal", detalle: `${largoM} m de tubo de 16 mm` },
    {
      clave: "secundaria",
      etiqueta: "Tubería secundaria",
      detalle: `${largoM * numLineas} m de tubería de 13 mm`,
    },
    { clave: "goteros", etiqueta: "Goteros", detalle: `${goteros} goteros de 2 L/h` },
    { clave: "conectores", etiqueta: "Conectores", detalle: `${conectores} conectores en T` },
    { clave: "codos", etiqueta: "Codos", detalle: "4 codos de 90°" },
    { clave: "filtro", etiqueta: "Filtro", detalle: "1 filtro de malla" },
  ];

  return { area, numLineas, goteros, conectores, caudalDiario, materiales };
}

export const CULTIVOS_RIEGO = [
  { value: "tomate", label: "Tomates" },
  { value: "lechuga", label: "Lechugas" },
  { value: "pimiento", label: "Pimientos" },
  { value: "zanahoria", label: "Zanahorias" },
  { value: "mixto", label: "Cultivo mixto" },
] as const;
