import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Layers,
  Leaf,
  Lightbulb,
  Map,
  Sprout,
  Timer,
} from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/motion/Reveal";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

type Recomendacion = {
  id: number;
  nombre: string;
  plantas: { nombre: string; cantidad: number }[];
  razon: string;
  esquema: string;
};

const recomendaciones2x2: Recomendacion[] = [
  {
    id: 1,
    nombre: "Huerto de hoja y raíz",
    plantas: [
      { nombre: "Lechugas", cantidad: 8 },
      { nombre: "Rábanos", cantidad: 20 },
      { nombre: "Zanahorias", cantidad: 4 },
    ],
    razon: "Compatibles en agua y luz, con diferentes profundidades de raíz.",
    esquema: "2 filas de lechugas + rábanos intercalados + zanahorias en bordes.",
  },
  {
    id: 2,
    nombre: "Huerto aromático compacto",
    plantas: [
      { nombre: "Albahaca", cantidad: 4 },
      { nombre: "Perejil", cantidad: 6 },
      { nombre: "Cebollín", cantidad: 8 },
    ],
    razon: "Todas aromáticas, compatibles y con bajo requerimiento de espacio.",
    esquema: "Albahaca al centro, perejil en cuadrantes, cebollín en bordes.",
  },
  {
    id: 3,
    nombre: "Huerto mini mediterráneo",
    plantas: [
      { nombre: "Tomate Cherry", cantidad: 1 },
      { nombre: "Albahaca", cantidad: 2 },
      { nombre: "Rúcula", cantidad: 6 },
    ],
    razon: "Asociación clásica: tomate y albahaca se benefician mutuamente.",
    esquema: "Tomate al centro con tutor, albahaca alrededor, rúcula en espacios libres.",
  },
];

const recomendaciones4x4: Recomendacion[] = [
  {
    id: 1,
    nombre: "Huerto completo mediterráneo",
    plantas: [
      { nombre: "Tomates", cantidad: 4 },
      { nombre: "Pimientos", cantidad: 2 },
      { nombre: "Albahaca", cantidad: 4 },
      { nombre: "Lechugas", cantidad: 8 },
    ],
    razon: "Combinación productiva, de altura variada, que maximiza el espacio vertical.",
    esquema: "Tomates y pimientos con tutores al fondo, albahaca intermedia, lechugas al frente.",
  },
  {
    id: 2,
    nombre: "Huerto de raíces y tubérculos",
    plantas: [
      { nombre: "Zanahorias", cantidad: 32 },
      { nombre: "Rábanos", cantidad: 40 },
      { nombre: "Cebollas", cantidad: 20 },
      { nombre: "Lechugas", cantidad: 8 },
    ],
    razon: "Aprovecha diferentes profundidades de suelo y la rotación rápida de los rábanos.",
    esquema: "Filas intercaladas por tipo, lechugas en las esquinas.",
  },
  {
    id: 3,
    nombre: "Huerto vertical productivo",
    plantas: [
      { nombre: "Judías trepadoras", cantidad: 8 },
      { nombre: "Calabacín", cantidad: 2 },
      { nombre: "Rábanos", cantidad: 30 },
      { nombre: "Espinacas", cantidad: 16 },
    ],
    razon: "Usa el espacio vertical de las judías y cultivos rápidos que rellenan mientras crecen los demás.",
    esquema: "Judías con tutores en el perímetro, calabacín al centro, rábanos y espinacas intercalados.",
  },
];

const consejos = [
  {
    icon: Layers,
    titulo: "Aprovecha la verticalidad",
    texto: "Usa tutores, enrejados y plantas trepadoras para maximizar el espacio disponible.",
    chip: "bg-primary/10 text-primary",
  },
  {
    icon: Timer,
    titulo: "Rotación de cultivos rápidos",
    texto: "Rábanos y lechugas se pueden cosechar en 30–45 días, así liberas el espacio pronto.",
    chip: "bg-water/10 text-water",
  },
  {
    icon: Leaf,
    titulo: "Asociaciones beneficiosas",
    texto: "Tomates con albahaca o zanahorias con cebollas: se protegen mutuamente.",
    chip: "bg-success/10 text-success",
  },
];

export default function Recomendaciones() {
  const [selectedSize, setSelectedSize] = useState<"2x2" | "4x4">("2x2");
  const navigate = useNavigate();

  const currentRecomendaciones = selectedSize === "2x2" ? recomendaciones2x2 : recomendaciones4x4;
  const sizeLabel = selectedSize === "2x2" ? "2 × 2 m" : "4 × 4 m";

  const usarRecomendacion = (rec: Recomendacion) => {
    toast.success("Recomendación seleccionada", {
      description: `${rec.nombre} · crea tu lote para empezar.`,
    });
    navigate("/cultivos?nuevo=1");
  };

  return (
    <div className="space-y-6 lg:space-y-7">
      <PageHeader
        index="05"
        eyebrow="Conocimiento"
        title="Recomendaciones de siembra"
        description="Combinaciones pensadas para aprovechar mejor el espacio y asociar cultivos que se benefician entre sí."
      />

      <Reveal>
        <Card className="rounded-2xl border-border/80 shadow-card">
          <CardContent className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3.5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-warning/10 text-warning">
                <Lightbulb className="h-5 w-5" />
              </span>
              <div>
                <p className="font-mono text-[8px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                  Superficie de cultivo
                </p>
                <p className="mt-1.5 font-display text-lg font-semibold tracking-tight text-foreground">
                  Elige el tamaño de tu espacio
                </p>
                <p className="mt-0.5 text-[13px] text-muted-foreground">
                  Ajustamos las combinaciones al área disponible en tu huerta.
                </p>
              </div>
            </div>

            <div
              role="group"
              aria-label="Tamaño del espacio"
              className="inline-flex w-full shrink-0 rounded-xl border border-border/70 bg-muted p-1 sm:w-auto"
            >
              {(
                [
                  { value: "2x2", label: "2 × 2 m" },
                  { value: "4x4", label: "4 × 4 m" },
                ] as const
              ).map((option) => {
                const active = selectedSize === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedSize(option.value)}
                    className={`h-11 flex-1 rounded-lg px-5 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:flex-none ${
                      active
                        ? "bg-card text-primary shadow-sm"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </Reveal>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
          Mostrando <span className="text-foreground">{currentRecomendaciones.length}</span>{" "}
          combinaciones para <span className="text-foreground">{sizeLabel}</span>
        </p>
        <Badge
          variant="outline"
          className="rounded-full border-primary/15 bg-primary/[0.05] px-3 py-1 text-[11px] font-semibold text-primary"
        >
          <Sprout className="mr-1.5 h-3.5 w-3.5" />
          Asociación compatible
        </Badge>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {currentRecomendaciones.map((rec, index) => (
          <Reveal key={`${selectedSize}-${rec.id}`} delay={index * 60}>
            <Card className="flex h-full flex-col rounded-2xl border-border/80 shadow-card transition-shadow duration-200 hover:shadow-lift">
              <CardHeader className="flex flex-row items-start justify-between gap-3 space-y-0 pb-4">
                <div className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-primary/20 bg-primary/[0.05] font-mono text-[10px] font-semibold text-primary">
                    {rec.id}
                  </span>
                  <CardTitle className="pt-0.5 font-display text-lg font-semibold leading-snug tracking-tight">
                    {rec.nombre}
                  </CardTitle>
                </div>
                <Badge
                  variant="outline"
                  className="shrink-0 rounded-full border-border/80 bg-muted/50 px-2.5 py-1 text-[11px] font-semibold text-muted-foreground"
                >
                  {sizeLabel}
                </Badge>
              </CardHeader>

              <CardContent className="flex flex-1 flex-col gap-4">
                <div>
                  <p className="font-mono text-[8px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                    Plantas incluidas
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {rec.plantas.map((planta) => (
                      <span
                        key={planta.nombre}
                        className="inline-flex items-baseline gap-1 rounded-full border border-border/70 bg-muted/50 px-2.5 py-1 text-xs text-foreground"
                      >
                        <strong className="font-semibold tabular-nums">{planta.cantidad}</strong>
                        {planta.nombre}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl bg-muted/45 p-3.5">
                  <p className="font-mono text-[8px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                    ¿Por qué esta combinación?
                  </p>
                  <p className="mt-1 text-[13px] leading-relaxed text-foreground">{rec.razon}</p>
                </div>

                <div className="rounded-xl border border-primary/15 bg-primary/[0.045] p-3.5">
                  <p className="flex items-center gap-1.5 font-mono text-[8px] font-semibold uppercase tracking-[0.16em] text-primary/80">
                    <Map className="h-3.5 w-3.5" />
                    Distribución sugerida
                  </p>
                  <p className="mt-1 text-[13px] leading-relaxed text-foreground">{rec.esquema}</p>
                </div>

                <Button
                  onClick={() => usarRecomendacion(rec)}
                  className="mt-auto h-11 w-full rounded-lg text-[13px] font-semibold"
                >
                  Usar esta recomendación
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <Card className="rounded-2xl border-border/80 shadow-card">
          <CardHeader>
            <CardTitle className="font-display text-xl font-semibold tracking-tight">
              Consejos para espacios pequeños
            </CardTitle>
            <CardDescription>Tres ideas para producir más en menos superficie.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-3">
            {consejos.map((consejo) => (
              <div
                key={consejo.titulo}
                className="rounded-lg border border-border/80 bg-muted/30 p-4"
              >
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-xl ${consejo.chip}`}
                >
                  <consejo.icon className="h-[18px] w-[18px]" />
                </span>
                <p className="mt-3 text-sm font-semibold text-foreground">{consejo.titulo}</p>
                <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground">{consejo.texto}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </Reveal>
    </div>
  );
}
