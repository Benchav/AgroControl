import { useState } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  Droplets,
  ExternalLink,
  Filter,
  Gauge,
  Layers,
  ListChecks,
  PiggyBank,
  Ruler,
  Sparkles,
  Sprout,
  Timer,
  Wrench,
} from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CULTIVOS_RIEGO, calcularRiego, type RiegoResultado } from "@/lib/riego";
import { cn } from "@/lib/utils";

type RiegoForm = {
  largo: string;
  ancho: string;
  cultivo: string;
  distancia: string;
};

type RiegoErrors = Partial<Record<keyof RiegoForm, string>>;

type Calculo = {
  resultado: RiegoResultado;
  cultivoLabel: string;
  largo: number;
  ancho: number;
};

const EMPTY_FORM: RiegoForm = { largo: "", ancho: "", cultivo: "", distancia: "" };

const modelos3D = [
  {
    id: "agrocontrol-1",
    titulo: "AgroControl 1",
    descripcion: "Recorrido interactivo de la huerta y sus módulos de cultivo.",
    url: "https://realitymax.co/b1OPJu",
  },
  {
    id: "agrocontrol-2",
    titulo: "AgroControl 2",
    descripcion: "Vista ampliada del sistema de riego y distribución de líneas.",
    url: "https://realitymax.co/4YaU4X",
  },
];

const beneficios = [
  {
    icon: PiggyBank,
    titulo: "Ahorro de agua",
    descripcion: "Hasta 50 % menos consumo frente al riego tradicional.",
    chip: "bg-water/10 text-water",
  },
  {
    icon: Gauge,
    titulo: "Mayor eficiencia",
    descripcion: "El agua llega directa a las raíces y se reduce la evaporación.",
    chip: "bg-primary/10 text-primary",
  },
  {
    icon: Sprout,
    titulo: "Menos maleza",
    descripcion: "Solo se riega donde hay plantas, no en toda la superficie.",
    chip: "bg-success/10 text-success",
  },
];

const consejos = [
  {
    icon: Wrench,
    texto: "Revisa los goteros cada semana para detectar obstrucciones a tiempo.",
  },
  {
    icon: Filter,
    texto: "Limpia el filtro de malla cada 15 días o cuando notes baja presión.",
  },
  {
    icon: Timer,
    texto: "Ajusta los tiempos de riego según el clima y la estación del año.",
  },
];

function formatoArea(valor: number) {
  return valor.toLocaleString("es-ES", { maximumFractionDigits: 2 });
}

function EsquemaRiego() {
  const laterales = [210, 330, 450];
  const goteros = [86, 118, 150, 182];
  return (
    <svg
      viewBox="0 0 600 220"
      role="img"
      aria-label="Esquema de instalación de riego por goteo: filtro y válvula, tubería principal y tres líneas secundarias con goteros"
      className="h-auto w-full"
    >
      <rect x="10" y="10" width="580" height="200" rx="18" fill="hsl(var(--muted))" fillOpacity="0.45" />
      {/* Filtro + válvula */}
      <rect x="30" y="32" width="132" height="50" rx="12" fill="hsl(var(--primary))" />
      <circle cx="52" cy="57" r="9" fill="none" stroke="white" strokeWidth="2" />
      <path d="M47 57h10M52 52v10" stroke="white" strokeWidth="1.6" strokeLinecap="round" />
      <text x="68" y="55" fill="white" fontSize="11.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
        Filtro + válvula
      </text>
      <text x="68" y="69" fill="hsl(80 33% 92%)" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif">
        Entrada de agua
      </text>

      {/* Tubería principal */}
      <line x1="162" y1="57" x2="555" y2="57" stroke="hsl(var(--primary))" strokeWidth="6" strokeLinecap="round" />
      <circle cx="162" cy="57" r="7" fill="hsl(var(--primary))" />
      <text x="520" y="44" textAnchor="end" fill="hsl(var(--muted-foreground))" fontSize="10" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
        Tubo principal
      </text>

      {/* Líneas secundarias + goteros */}
      {laterales.map((x) => (
        <g key={x}>
          <line x1={x} y1="57" x2={x} y2="194" stroke="hsl(var(--water))" strokeWidth="2.6" strokeLinecap="round" />
          <circle cx={x} cy="57" r="5" fill="hsl(var(--water))" />
          {goteros.map((y) => (
            <g key={y}>
              <circle cx={x} cy={y} r="5" fill="hsl(var(--water))" fillOpacity="0.16" />
              <circle cx={x} cy={y} r="2.6" fill="hsl(var(--water))" />
            </g>
          ))}
        </g>
      ))}
    </svg>
  );
}

export default function Riego() {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState<RiegoForm>(EMPTY_FORM);
  const [errors, setErrors] = useState<RiegoErrors>({});
  const [calculo, setCalculo] = useState<Calculo | null>(null);

  const resetForm = () => {
    setFormData(EMPTY_FORM);
    setErrors({});
    setCalculo(null);
  };

  const handleOpenChange = (next: boolean) => {
    setOpen(next);
    if (!next) resetForm();
  };

  const handleChange = (field: keyof RiegoForm, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const next: RiegoErrors = {};
    const largo = Number(formData.largo);
    const ancho = Number(formData.ancho);
    const distancia = formData.distancia.trim() ? Number(formData.distancia) : 30;

    if (!formData.largo.trim() || !Number.isFinite(largo) || largo <= 0) {
      next.largo = "Indica un largo mayor que 0.";
    }
    if (!formData.ancho.trim() || !Number.isFinite(ancho) || ancho <= 0) {
      next.ancho = "Indica un ancho mayor que 0.";
    }
    if (!formData.cultivo) next.cultivo = "Selecciona un tipo de cultivo.";
    if (formData.distancia.trim() && (!Number.isFinite(distancia) || distancia <= 0)) {
      next.distancia = "Usa una distancia mayor que 0 o déjala vacía.";
    }

    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const resultado = calcularRiego({ largo, ancho, distancia });
    const cultivoLabel = CULTIVOS_RIEGO.find((item) => item.value === formData.cultivo)?.label ?? "tu cultivo";
    setCalculo({ resultado, cultivoLabel, largo, ancho });
  };

  const abrirConfigurador = () => {
    resetForm();
    setOpen(true);
  };

  const resumen = calculo
    ? [
        { label: "Área total", value: `${formatoArea(calculo.resultado.area)} m²`, icon: Ruler },
        { label: "Líneas de goteo", value: String(calculo.resultado.numLineas), icon: Layers },
        { label: "Goteros", value: String(calculo.resultado.goteros), icon: Gauge },
        { label: "Caudal diario", value: `${formatoArea(calculo.resultado.caudalDiario)} L`, icon: Timer },
      ]
    : [];

  return (
    <div className="space-y-6 lg:space-y-8">
      <PageHeader
        index="03"
        eyebrow="Principal"
        title="Gestión de riego"
        description="Diseña tu riego por goteo y explora la huerta en 3D."
      />

      {/* Hero configurador */}
      <Reveal>
        <Card className="corner-ticks brand-mesh relative overflow-hidden rounded-3xl border border-white/10 text-white shadow-glow">
          <div className="field-lines pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="bg-topo-light pointer-events-none absolute inset-0" aria-hidden="true" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-20 h-72 w-72 rounded-full bg-lime-300/15 blur-3xl animate-drift"
          />
          <svg
            aria-hidden="true"
            viewBox="0 0 400 400"
            className="pointer-events-none absolute -bottom-28 right-10 hidden h-[360px] w-[360px] text-white/10 lg:block"
            fill="none"
          >
            <circle cx="200" cy="200" r="170" stroke="currentColor" strokeWidth="1.2" />
            <circle cx="200" cy="200" r="120" stroke="currentColor" strokeWidth="1.2" />
            <circle cx="200" cy="200" r="70" stroke="currentColor" strokeWidth="1.2" />
          </svg>

          <CardContent className="relative grid gap-8 p-6 sm:p-8 lg:grid-cols-[1.35fr_1fr] lg:items-center lg:p-10">
            <div>
              <span className="inline-flex items-center gap-2 border-l-2 border-lime-300/70 pl-3 font-mono text-[9px] font-semibold uppercase tracking-[0.22em] text-lime-200/90">
                <Sparkles className="h-3.5 w-3.5" />
                Herramienta de diseño
              </span>
              <h2 className="mt-6 max-w-xl font-display text-3xl font-semibold leading-[0.98] tracking-[-0.02em] text-balance sm:text-[2.6rem]">
                Diseña el riego <span className="italic text-lime-300">perfecto</span> para tu huerta en
                menos de un minuto.
              </h2>
              <p className="mt-3.5 max-w-lg text-[15px] leading-relaxed text-white/80">
                Ingresa las medidas de tu área y la distancia entre plantas. AgroControl calcula la
                lista de materiales, la cantidad de goteros y el caudal diario recomendado.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Button
                  onClick={abrirConfigurador}
                  className="h-12 rounded-lg bg-lime-300 px-5 text-[14px] font-bold text-emerald-950 shadow-signal transition hover:bg-lime-200 active:scale-[0.99]"
                >
                  <Droplets className="h-[18px] w-[18px]" />
                  Iniciar configuración
                  <ArrowUpRight className="h-4 w-4" />
                </Button>
                <span className="text-xs font-medium text-white/70">
                  Cálculo inmediato · sin registro
                </span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 rounded-2xl border border-white/10 bg-white/[0.05] p-4 backdrop-blur-sm sm:p-6">
              {[
                { valor: "50%", label: "ahorro de agua" },
                { valor: "2 L/h", label: "por gotero" },
                { valor: "2×", label: "riegos al día" },
              ].map((item) => (
                <div key={item.label} className="text-center">
                  <div className="font-display text-[1.8rem] font-semibold leading-none text-lime-200 sm:text-[2rem]">
                    {item.valor}
                  </div>
                  <div className="mt-2 font-mono text-[8px] font-semibold uppercase tracking-[0.14em] text-white/55">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </Reveal>

      {/* Modelos 3D */}
      <section className="space-y-4">
        <div className="flex items-end justify-between gap-4">
          <div>
            <div className="mb-2 flex items-center gap-2 font-mono text-[9px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              <span className="text-primary">01</span>
              <span className="h-px w-5 bg-border" aria-hidden="true" />
              Escena interactiva
            </div>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground">
              Visualización 3D
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Explora la huerta y el sistema de riego desde cualquier ángulo.
            </p>
          </div>
          <Badge
            variant="outline"
            className="hidden rounded-full border-border/80 bg-card px-3 py-1 text-[11px] font-semibold text-muted-foreground sm:inline-flex"
          >
            Interactivo
          </Badge>
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          {modelos3D.map((modelo, index) => (
            <Reveal key={modelo.id} delay={index * 80}>
              <Card className="h-full overflow-hidden rounded-2xl border-border/70 shadow-card">
                <div className="relative w-full overflow-hidden bg-muted pt-[56.25%]">
                  <div className="brand-mesh absolute inset-0 flex flex-col items-center justify-center gap-1.5 text-white">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/15 bg-white/10">
                      <Layers className="h-5 w-5 text-lime-300" />
                    </span>
                    <p className="text-[13px] font-semibold">Cargando modelo 3D…</p>
                    <p className="text-[11px] text-white/65">Vista interactiva · RealityMax</p>
                  </div>
                  <iframe
                    src={modelo.url}
                    title={modelo.titulo}
                    className="absolute inset-0 h-full w-full border-0"
                    allowFullScreen
                    loading="lazy"
                  />
                </div>
                <CardContent className="flex flex-col gap-4 p-5">
                  <div>
                    <div className="font-mono text-[8.5px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                      Modelo 3D · 0{index + 1}
                    </div>
                    <h3 className="mt-1.5 font-display text-lg font-semibold tracking-tight text-foreground">
                      {modelo.titulo}
                    </h3>
                    <p className="mt-1 text-[13px] text-muted-foreground">{modelo.descripcion}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Button asChild className="h-10 rounded-lg px-4 text-[13px] font-semibold">
                      <a href={modelo.url} target="_blank" rel="noreferrer">
                        <ExternalLink className="h-4 w-4" />
                        Abrir en pestaña nueva
                      </a>
                    </Button>
                    <Button
                      variant="outline"
                      className="h-10 rounded-lg px-4 text-[13px] font-semibold"
                      onClick={() => {
                        const ventana = window.open(
                          modelo.url,
                          "_blank",
                          "noopener,width=1100,height=720",
                        );
                        ventana?.focus();
                      }}
                    >
                      Abrir en ventana
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Beneficios + consejos */}
      <div className="grid gap-5 lg:grid-cols-2">
        <Reveal>
          <Card className="h-full rounded-2xl border-border/70 shadow-card">
            <CardHeader>
              <CardTitle className="font-display text-xl font-semibold tracking-tight">
                Beneficios del riego por goteo
              </CardTitle>
              <CardDescription>Por qué conviene regar poco a poco y directo a la raíz.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {beneficios.map((beneficio) => (
                <div key={beneficio.titulo} className="flex items-start gap-3.5">
                  <span className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-xl", beneficio.chip)}>
                    <beneficio.icon className="h-[18px] w-[18px]" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{beneficio.titulo}</p>
                    <p className="mt-0.5 text-[13px] leading-relaxed text-muted-foreground">
                      {beneficio.descripcion}
                    </p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </Reveal>

        <Reveal delay={80}>
          <Card className="h-full rounded-2xl border-border/70 shadow-card">
            <CardHeader>
              <CardTitle className="font-display text-xl font-semibold tracking-tight">
                Consejos de mantenimiento
              </CardTitle>
              <CardDescription>Tres hábitos para mantener tu sistema eficiente.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {consejos.map((consejo, index) => (
                <div
                  key={consejo.texto}
                  className="flex items-start gap-3.5 rounded-xl border border-border/70 bg-muted/35 p-3.5"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 font-display text-sm font-semibold text-primary">
                    {index + 1}
                  </span>
                  <p className="pt-0.5 text-[13px] leading-relaxed text-foreground">{consejo.texto}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </Reveal>
      </div>

      {/* Configurador */}
      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogContent className="max-h-[92svh] w-[calc(100vw-1.5rem)] gap-0 overflow-y-auto rounded-2xl border-border/70 p-0 scrollbar-slim sm:max-w-[660px] sm:w-full">
          <DialogHeader className="border-b border-border/70 p-6 pb-5 text-left">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-water/10 text-water">
                <Droplets className="h-5 w-5" />
              </span>
              <div>
                <DialogTitle className="font-display text-2xl font-semibold tracking-tight">
                  {calculo ? "Recomendación de riego" : "Configurar sistema de riego"}
                </DialogTitle>
                <DialogDescription className="mt-0.5">
                  {calculo
                    ? "Revisa los materiales y el esquema calculado para tu huerta."
                    : "Completa las medidas de tu área y te diremos qué necesitas."}
                </DialogDescription>
              </div>
            </div>
          </DialogHeader>

          {!calculo ? (
            <form onSubmit={handleSubmit} noValidate>
              <div className="grid gap-4 p-6 sm:grid-cols-2">
                <div>
                  <Label htmlFor="largo"                    className="mb-1.5 block font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    Largo del área (m)
                  </Label>
                  <Input
                    id="largo"
                    type="number"
                    min={0}
                    step="0.1"
                    inputMode="decimal"
                    placeholder="Ej. 4"
                    value={formData.largo}
                    onChange={(e) => handleChange("largo", e.target.value)}
                    aria-invalid={!!errors.largo}
                    className={cn("h-11 rounded-xl", errors.largo && "border-destructive")}
                  />
                  {errors.largo && <p className="mt-1.5 text-xs font-medium text-destructive">{errors.largo}</p>}
                </div>

                <div>
                  <Label htmlFor="ancho"                    className="mb-1.5 block font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    Ancho del área (m)
                  </Label>
                  <Input
                    id="ancho"
                    type="number"
                    min={0}
                    step="0.1"
                    inputMode="decimal"
                    placeholder="Ej. 2"
                    value={formData.ancho}
                    onChange={(e) => handleChange("ancho", e.target.value)}
                    aria-invalid={!!errors.ancho}
                    className={cn("h-11 rounded-xl", errors.ancho && "border-destructive")}
                  />
                  {errors.ancho && <p className="mt-1.5 text-xs font-medium text-destructive">{errors.ancho}</p>}
                </div>

                <div>
                  <Label htmlFor="cultivo"                    className="mb-1.5 block font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    Tipo de cultivo
                  </Label>
                  <Select value={formData.cultivo} onValueChange={(value) => handleChange("cultivo", value)}>
                    <SelectTrigger
                      id="cultivo"
                      aria-invalid={!!errors.cultivo}
                      className={cn("h-11 rounded-xl", errors.cultivo && "border-destructive")}
                    >
                      <SelectValue placeholder="Seleccionar cultivo" />
                    </SelectTrigger>
                    <SelectContent className="rounded-xl">
                      {CULTIVOS_RIEGO.map((cultivo) => (
                        <SelectItem key={cultivo.value} value={cultivo.value} className="rounded-lg">
                          {cultivo.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.cultivo && <p className="mt-1.5 text-xs font-medium text-destructive">{errors.cultivo}</p>}
                </div>

                <div>
                  <Label htmlFor="distancia"                    className="mb-1.5 block font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    Distancia entre plantas (cm)
                  </Label>
                  <Input
                    id="distancia"
                    type="number"
                    min={0}
                    step="1"
                    inputMode="numeric"
                    placeholder="30"
                    value={formData.distancia}
                    onChange={(e) => handleChange("distancia", e.target.value)}
                    aria-invalid={!!errors.distancia}
                    className={cn("h-11 rounded-xl", errors.distancia && "border-destructive")}
                  />
                  {errors.distancia ? (
                    <p className="mt-1.5 text-xs font-medium text-destructive">{errors.distancia}</p>
                  ) : (
                    <p className="mt-1.5 text-xs text-muted-foreground">Si lo dejas vacío usamos 30 cm.</p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <p className="rounded-xl border border-primary/10 bg-primary/[0.04] px-3.5 py-2.5 text-xs leading-relaxed text-muted-foreground">
                    El cálculo usa goteros de 2 L/h con dos sesiones de 30 minutos al día.
                    Es una referencia para planificar tu instalación.
                  </p>
                </div>
              </div>

              <div className="flex flex-col-reverse gap-2 border-t border-border/70 bg-muted/30 p-4 sm:flex-row sm:justify-end">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => handleOpenChange(false)}
                  className="h-11 rounded-xl px-4 text-[13px] font-semibold"
                >
                  Cancelar
                </Button>
                <Button type="submit" className="h-11 rounded-xl px-5 text-[13px] font-semibold">
                  <Sparkles className="h-4 w-4" />
                  Generar recomendación
                </Button>
              </div>
            </form>
          ) : (
            <div className="space-y-5 p-6">
              <div className="flex items-start gap-3 rounded-2xl border border-success/25 bg-success/[0.06] p-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-success/10 text-success">
                  <CheckCircle2 className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-foreground">Recomendación lista</p>
                  <p className="mt-0.5 text-[13px] text-muted-foreground">
                    Sistema dimensionado para un área de {calculo.largo} × {calculo.ancho} m con{" "}
                    {calculo.cultivoLabel.toLowerCase()}.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {resumen.map((item) => (
                  <div key={item.label} className="rounded-xl border border-border/70 bg-muted/35 p-3.5">
                    <item.icon className="h-4 w-4 text-primary" />
                    <p className="mt-2 font-mono text-[8.5px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                      {item.label}
                    </p>
                    <p className="mt-0.5 font-display text-xl font-semibold text-foreground">{item.value}</p>
                  </div>
                ))}
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <h4 className="flex items-center gap-2 text-sm font-semibold text-foreground">
                    <ListChecks className="h-4 w-4 text-primary" />
                    Lista de materiales
                  </h4>
                  <ul className="mt-3 space-y-2">
                    {calculo.resultado.materiales.map((material) => (
                      <li
                        key={material.clave}
                        className="flex items-start gap-2.5 rounded-xl border border-border/70 bg-card px-3.5 py-2.5"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <span>
                          <span className="block text-[10.5px] font-bold uppercase tracking-wide text-muted-foreground">
                            {material.etiqueta}
                          </span>
                          <span className="text-[13px] font-medium text-foreground">{material.detalle}</span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="flex items-center gap-2 text-sm font-semibold text-foreground">
                    <Timer className="h-4 w-4 text-primary" />
                    Recomendación de riego
                  </h4>
                  <div className="mt-3 space-y-2.5">
                    <div className="rounded-xl border border-primary/15 bg-primary/[0.05] p-3.5">
                      <p className="text-[10.5px] font-bold uppercase tracking-wide text-primary/80">Frecuencia</p>
                      <p className="mt-1 text-[13px] font-semibold text-foreground">
                        2 veces al día
                      </p>
                      <p className="text-xs text-muted-foreground">Mañana y tarde</p>
                    </div>
                    <div className="rounded-xl border border-border/70 bg-muted/35 p-3.5">
                      <p className="text-[10.5px] font-bold uppercase tracking-wide text-muted-foreground">Duración</p>
                      <p className="mt-1 text-[13px] font-semibold text-foreground">
                        30 min por sesión
                      </p>
                      <p className="text-xs text-muted-foreground">Goteros de 2 L/h</p>
                    </div>
                    <div className="rounded-xl border border-border/70 bg-muted/35 p-3.5">
                      <p className="text-[10.5px] font-bold uppercase tracking-wide text-muted-foreground">Caudal total</p>
                      <p className="mt-1 text-[13px] font-semibold text-foreground">
                        ≈ {formatoArea(calculo.resultado.caudalDiario)} L por día
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-foreground">Esquema de instalación</h4>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  Distribución de referencia con líneas paralelas y goteros de 2 L/h.
                </p>
                <div className="mt-3 rounded-2xl border border-border/70 bg-card p-3">
                  <EsquemaRiego />
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-4 text-[11px] font-medium text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-primary" />
                    Tubo principal 16 mm
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-water" />
                    Líneas secundarias 13 mm
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-water" />
                    Goteros 2 L/h
                  </span>
                </div>
              </div>

              <div className="flex flex-col-reverse gap-2 border-t border-border/70 pt-4 sm:flex-row sm:justify-end">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setFormData(EMPTY_FORM);
                    setErrors({});
                    setCalculo(null);
                  }}
                  className="h-11 rounded-xl px-4 text-[13px] font-semibold"
                >
                  Nueva configuración
                </Button>
                <Button
                  type="button"
                  onClick={() => {
                    toast.success("Configuración guardada", {
                      description: "La hemos guardado solo en esta demo.",
                    });
                    handleOpenChange(false);
                  }}
                  className="h-11 rounded-xl px-5 text-[13px] font-semibold"
                >
                  Guardar configuración
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
