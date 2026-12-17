import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  Calendar,
  CheckCircle2,
  Leaf,
  MapPin,
  Pencil,
  Plus,
  Search,
  Sprout,
  Trash2,
  TriangleAlert,
} from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/motion/Reveal";
import { AnimatedNumber } from "@/components/motion/AnimatedNumber";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { plantsData } from "@/data/plants_data";
import type { PlantLote, PlantState } from "@/models/plants_model";
import { cn } from "@/lib/utils";

type LoteForm = {
  nombre: string;
  planta: string;
  fechaSiembra: string;
  ubicacion: string;
  plantas: string;
};

type FormErrors = Partial<Record<keyof LoteForm, string>>;

const EMPTY_FORM: LoteForm = {
  nombre: "",
  planta: "",
  fechaSiembra: "",
  ubicacion: "",
  plantas: "",
};

const estadoStyles: Record<string, string> = {
  Saludable: "border-success/25 bg-success/10 text-success",
  Creciendo: "border-water/25 bg-water/10 text-water",
  Alerta: "border-warning/25 bg-warning/10 text-warning",
};

const filtrosEstado: { value: "todos" | PlantState; label: string }[] = [
  { value: "todos", label: "Todos los estados" },
  { value: "Saludable", label: "Saludables" },
  { value: "Creciendo", label: "En crecimiento" },
  { value: "Alerta", label: "En alerta" },
];

function emojiForPlanta(planta: string): string {
  const key = planta.toLowerCase();
  if (key.includes("tomate")) return "🍅";
  if (key.includes("lechuga") || key.includes("espinaca")) return "🥬";
  if (key.includes("pepino")) return "🥒";
  if (key.includes("zanahoria")) return "🥕";
  if (key.includes("rábano") || key.includes("rabano")) return "🔴";
  if (key.includes("remolacha")) return "🍠";
  if (key.includes("ceboll")) return "🧅";
  if (key.includes("pimiento")) return "🫑";
  if (key.includes("albahaca") || key.includes("cilantro") || key.includes("perejil")) return "🌿";
  return "🌱";
}

function formatUbicacion(ubicacion: string): string {
  if (ubicacion === "2x2") return "2 × 2 m";
  if (ubicacion === "4x4") return "4 × 4 m";
  if (ubicacion === "maceta") return "Maceta";
  return ubicacion;
}

function formatFecha(value: string): string {
  if (!value) return "Sin fecha";
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("es-ES", { day: "numeric", month: "short", year: "numeric" }).format(date);
}

function diasDesde(value: string): number {
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return 0;
  const diff = Math.floor((Date.now() - date.getTime()) / 86_400_000);
  return diff > 0 ? diff : 0;
}

export default function Cultivos() {
  const [lotes, setLotes] = useState<PlantLote[]>(plantsData);
  const [open, setOpen] = useState(false);
  const [selectedLote, setSelectedLote] = useState<PlantLote | null>(null);
  const [formData, setFormData] = useState<LoteForm>(EMPTY_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [search, setSearch] = useState("");
  const [estadoFilter, setEstadoFilter] = useState<"todos" | PlantState>("todos");
  const [searchParams, setSearchParams] = useSearchParams();

  const plantaOptions = useMemo(
    () =>
      Array.from(
        new Set([...plantsData.map((lote) => lote.planta), "Tomate Cherry", "Lechuga Romana", "Pimiento Rojo", "Zanahoria", "Albahaca", "Rábano"]),
      ),
    [],
  );

  const stats = useMemo(() => {
    const saludables = lotes.filter((l) => l.estado === "Saludable").length;
    const alertas = lotes.filter((l) => l.estado === "Alerta").length;
    const totalPlantas = lotes.reduce((sum, lote) => sum + lote.plantas, 0);
    return { total: lotes.length, saludables, alertas, totalPlantas };
  }, [lotes]);

  const filteredLotes = useMemo(() => {
    const term = search.trim().toLowerCase();
    return lotes.filter((lote) => {
      const matchesEstado = estadoFilter === "todos" || lote.estado === estadoFilter;
      const matchesSearch =
        !term ||
        [lote.nombre, lote.planta, lote.ubicacion, lote.id].some((value) =>
          value.toLowerCase().includes(term),
        );
      return matchesEstado && matchesSearch;
    });
  }, [lotes, search, estadoFilter]);

  const resetForm = () => {
    setSelectedLote(null);
    setFormData(EMPTY_FORM);
    setErrors({});
  };

  const handleOpenChange = (next: boolean) => {
    setOpen(next);
    if (!next) resetForm();
  };

  const openCreateDialog = () => {
    resetForm();
    setOpen(true);
  };

  useEffect(() => {
    if (searchParams.get("nuevo")) {
      resetForm();
      setOpen(true);
      const next = new URLSearchParams(searchParams);
      next.delete("nuevo");
      setSearchParams(next, { replace: true });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  const openEditDialog = (lote: PlantLote) => {
    setSelectedLote(lote);
    setErrors({});
    setFormData({
      nombre: lote.nombre,
      planta: lote.planta,
      fechaSiembra: lote.fechaSiembra,
      ubicacion: lote.ubicacion,
      plantas: String(lote.plantas),
    });
    setOpen(true);
  };

  const handleChange = (field: keyof LoteForm, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const validate = (): boolean => {
    const next: FormErrors = {};
    if (!formData.nombre.trim()) next.nombre = "Escribe un nombre para el lote.";
    if (!formData.planta) next.planta = "Selecciona un tipo de cultivo.";
    if (!formData.fechaSiembra) {
      next.fechaSiembra = "Indica la fecha de siembra.";
    } else {
      const fecha = new Date(`${formData.fechaSiembra}T00:00:00`);
      const hoy = new Date();
      hoy.setHours(23, 59, 59, 999);
      if (Number.isNaN(fecha.getTime())) next.fechaSiembra = "Introduce una fecha válida.";
      else if (fecha > hoy) next.fechaSiembra = "La fecha de siembra no puede ser futura.";
    }
    if (!formData.ubicacion) next.ubicacion = "Selecciona el área de siembra.";
    const plantas = Number(formData.plantas);
    if (!formData.plantas.trim()) next.plantas = "Indica cuántas plantas hay.";
    else if (!Number.isFinite(plantas) || plantas <= 0) next.plantas = "Debe ser un número mayor que 0.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSave = () => {
    if (!validate()) return;
    const plantas = Math.round(Number(formData.plantas));

    if (selectedLote) {
      setLotes((prev) =>
        prev.map((lote) =>
          lote.id === selectedLote.id
            ? {
                ...lote,
                nombre: formData.nombre.trim(),
                planta: formData.planta,
                fechaSiembra: formData.fechaSiembra,
                ubicacion: formData.ubicacion,
                plantas,
                imagen: emojiForPlanta(formData.planta),
              }
            : lote,
        ),
      );
      toast.success("Lote actualizado", {
        description: `${formData.nombre.trim()} se guardó correctamente.`,
      });
    } else {
      const maxId = lotes.reduce((max, lote) => {
        const num = Number(lote.id.replace(/\D/g, ""));
        return Number.isFinite(num) ? Math.max(max, num) : max;
      }, 0);
      const nuevoLote: PlantLote = {
        id: `L${String(maxId + 1).padStart(3, "0")}`,
        nombre: formData.nombre.trim(),
        planta: formData.planta,
        imagen: emojiForPlanta(formData.planta),
        fechaSiembra: formData.fechaSiembra,
        diasTranscurridos: diasDesde(formData.fechaSiembra),
        estado: "Creciendo",
        ubicacion: formData.ubicacion,
        plantas,
        notas: ["Lote creado desde la demo de AgroControl."],
      };
      setLotes((prev) => [...prev, nuevoLote]);
      toast.success("Lote creado", {
        description: `${nuevoLote.nombre} se agregó a tu huerta.`,
      });
    }
    setOpen(false);
    resetForm();
  };

  const handleDelete = () => {
    if (!selectedLote) return;
    const nombre = selectedLote.nombre;
    setLotes((prev) => prev.filter((lote) => lote.id !== selectedLote.id));
    toast("Lote eliminado", { description: `${nombre} se quitó de la lista (demo).` });
    setOpen(false);
    resetForm();
  };

  const statsCards = [
    {
      label: "Total de lotes",
      value: stats.total,
      hint: "registrados en la huerta",
      icon: Sprout,
      chip: "bg-primary/10 text-primary",
    },
    {
      label: "Plantas registradas",
      value: stats.totalPlantas,
      hint: "entre todos los lotes",
      icon: Leaf,
      chip: "bg-water/10 text-water",
    },
    {
      label: "Lotes saludables",
      value: stats.saludables,
      hint: "sin incidencias activas",
      icon: CheckCircle2,
      chip: "bg-success/10 text-success",
    },
    {
      label: "Lotes en alerta",
      value: stats.alertas,
      hint: "requieren tu revisión",
      icon: TriangleAlert,
      chip: "bg-warning/10 text-warning",
    },
  ];

  return (
    <div className="space-y-6 lg:space-y-7">
      <PageHeader
        index="02"
        eyebrow="Principal"
        title="Control de cultivos"
        description="Organiza tus lotes, revisa su avance y mantén al día cada siembra."
        actions={
          <Button
            onClick={openCreateDialog}
            className="h-11 rounded-xl px-4 text-[13.5px] font-semibold shadow-glow"
          >
            <Plus className="h-[18px] w-[18px]" />
            Nuevo lote
          </Button>
        }
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {statsCards.map((item, index) => (
          <Reveal key={item.label} delay={index * 60}>
            <Card
              className={cn(
                "h-full rounded-2xl border-border/80 shadow-card",
                item.label === "Lotes en alerta" && stats.alertas > 0 && "border-warning/25 bg-warning/[0.04]",
              )}
            >
              <CardContent className="flex items-center justify-between gap-3 p-5">
                <div className="min-w-0">
                  <p className="font-mono text-[8.5px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                    {item.label}
                  </p>
                  <p className="mt-2 font-display text-[2.05rem] font-semibold leading-none tracking-tight text-foreground">
                    <AnimatedNumber value={item.value} duration={900} />
                  </p>
                  <p className="mt-2 truncate font-mono text-[8px] uppercase tracking-[0.04em] text-muted-foreground/80">
                    {item.hint}
                  </p>
                </div>
                <span
                  className={cn(
                    "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border/70",
                    item.chip,
                  )}
                >
                  <item.icon className="h-[18px] w-[18px]" />
                </span>
              </CardContent>
            </Card>
          </Reveal>
        ))}
      </div>

      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <div className="relative flex-1">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-muted-foreground"
          />
          <label htmlFor="buscar-lotes" className="sr-only">
            Buscar lotes
          </label>
          <Input
            id="buscar-lotes"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar por nombre, cultivo o zona…"
            className="h-11 rounded-lg border-border/80 bg-card pl-10 text-sm shadow-none"
          />
        </div>
        <Select value={estadoFilter} onValueChange={(value) => setEstadoFilter(value as typeof estadoFilter)}>
          <SelectTrigger
            aria-label="Filtrar por estado"
            className="h-11 w-full rounded-lg border-border/80 bg-card text-sm lg:w-[210px]"
          >
            <SelectValue placeholder="Todos los estados" />
          </SelectTrigger>
          <SelectContent className="rounded-xl">
            {filtrosEstado.map((filtro) => (
              <SelectItem key={filtro.value} value={filtro.value} className="rounded-lg">
                {filtro.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <p className="shrink-0 text-xs text-muted-foreground lg:ml-2">
          Mostrando <span className="font-semibold text-foreground">{filteredLotes.length}</span> de{" "}
          {lotes.length} lotes
        </p>
      </div>

      {filteredLotes.length === 0 ? (
        <Card className="rounded-2xl border-dashed border-border bg-card/60">
          <CardContent className="flex flex-col items-center justify-center px-6 py-16 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-muted text-muted-foreground">
              <Search className="h-6 w-6" />
            </span>
            <h3 className="mt-4 font-display text-xl font-semibold text-foreground">Sin resultados</h3>
            <p className="mt-1.5 max-w-sm text-sm text-muted-foreground">
              No encontramos lotes que coincidan con tu búsqueda o filtro actual.
            </p>
            <Button
              variant="outline"
              className="mt-5 h-11 rounded-xl"
              onClick={() => {
                setSearch("");
                setEstadoFilter("todos");
              }}
            >
              Limpiar filtros
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filteredLotes.map((lote, index) => (
            <Reveal key={lote.id} delay={Math.min(index, 6) * 45}>
              <Card
                role="button"
                tabIndex={0}
                onClick={() => openEditDialog(lote)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    openEditDialog(lote);
                  }
                }}
                className="group h-full cursor-pointer rounded-2xl border-border/70 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-lift focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <CardContent className="flex h-full flex-col p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-muted text-2xl">
                        {lote.imagen}
                      </span>
                      <div className="min-w-0">
                        <h3 className="truncate text-[15px] font-semibold text-foreground">{lote.nombre}</h3>
                        <p className="mt-1 font-mono text-[8.5px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                          {lote.id}
                        </p>
                      </div>
                    </div>
                    <Badge
                      variant="outline"
                      className={cn(
                        "shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold",
                        estadoStyles[lote.estado] ?? "border-border bg-muted text-muted-foreground",
                      )}
                    >
                      <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-current" />
                      {lote.estado}
                    </Badge>
                  </div>

                  <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-4">
                    <div>
                      <dt className="flex items-center gap-1.5 font-mono text-[8.5px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                        <Leaf className="h-3.5 w-3.5" />
                        Cultivo
                      </dt>
                      <dd className="mt-1 truncate text-[13px] font-semibold text-foreground">{lote.planta}</dd>
                    </div>
                    <div>
                      <dt className="flex items-center gap-1.5 font-mono text-[8.5px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                        <Calendar className="h-3.5 w-3.5" />
                        Días
                      </dt>
                      <dd className="mt-1 text-[13px] font-semibold text-foreground">
                        {lote.diasTranscurridos} días
                      </dd>
                    </div>
                    <div>
                      <dt className="flex items-center gap-1.5 font-mono text-[8.5px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                        <MapPin className="h-3.5 w-3.5" />
                        Ubicación
                      </dt>
                      <dd className="mt-1 text-[13px] font-semibold text-foreground">
                        {formatUbicacion(lote.ubicacion)}
                      </dd>
                    </div>
                    <div>
                      <dt className="flex items-center gap-1.5 font-mono text-[8.5px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                        <Sprout className="h-3.5 w-3.5" />
                        Plantas
                      </dt>
                      <dd className="mt-1 text-[13px] font-semibold text-foreground">{lote.plantas}</dd>
                    </div>
                  </dl>

                  <div className="mt-5 flex items-center justify-between border-t border-border/70 pt-3.5 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5" />
                      Sembrado el {formatFecha(lote.fechaSiembra)}
                    </span>
                    <span className="flex items-center gap-1 font-mono text-[9px] font-semibold uppercase tracking-[0.1em] text-primary transition group-hover:gap-1.5">
                      <Pencil className="h-3.5 w-3.5" />
                      Editar
                    </span>
                  </div>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      )}

      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogContent className="max-h-[92svh] w-[calc(100vw-1.5rem)] gap-0 overflow-y-auto rounded-2xl border-border/80 p-0 scrollbar-slim sm:w-full sm:max-w-[560px]">
          <DialogHeader className="border-b border-border/70 p-6 pb-5 text-left">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                {selectedLote ? <Pencil className="h-5 w-5" /> : <Plus className="h-5 w-5" />}
              </span>
              <div>
                <DialogTitle className="font-display text-2xl font-semibold tracking-tight">
                  {selectedLote ? "Editar lote" : "Nuevo lote"}
                </DialogTitle>
                <DialogDescription className="mt-0.5">
                  {selectedLote
                    ? `Actualiza los datos de ${selectedLote.nombre}.`
                    : "Registra una nueva siembra para llevar su seguimiento."}
                </DialogDescription>
              </div>
            </div>
          </DialogHeader>

          <div className="space-y-4 p-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="nombre"                  className="mb-1.5 block font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                  Nombre del lote
                </Label>
                <Input
                  id="nombre"
                  value={formData.nombre}
                  onChange={(e) => handleChange("nombre", e.target.value)}
                  placeholder="Ej. Lote Tomates"
                  aria-invalid={!!errors.nombre}
                  className={cn("h-11 rounded-xl", errors.nombre && "border-destructive")}
                />
                {errors.nombre && <p className="mt-1.5 text-xs font-medium text-destructive">{errors.nombre}</p>}
              </div>

              <div>
                <Label htmlFor="planta"                  className="mb-1.5 block font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                  Tipo de cultivo
                </Label>
                <Select value={formData.planta} onValueChange={(value) => handleChange("planta", value)}>
                  <SelectTrigger
                    id="planta"
                    aria-invalid={!!errors.planta}
                    className={cn("h-11 rounded-xl", errors.planta && "border-destructive")}
                  >
                    <SelectValue placeholder="Seleccionar cultivo" />
                  </SelectTrigger>
                  <SelectContent className="max-h-[300px] rounded-xl">
                    {plantaOptions.map((planta) => (
                      <SelectItem key={planta} value={planta} className="rounded-lg">
                        {emojiForPlanta(planta)} {planta}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.planta && <p className="mt-1.5 text-xs font-medium text-destructive">{errors.planta}</p>}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="fecha"                  className="mb-1.5 block font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                  Fecha de siembra
                </Label>
                <Input
                  id="fecha"
                  type="date"
                  value={formData.fechaSiembra}
                  onChange={(e) => handleChange("fechaSiembra", e.target.value)}
                  aria-invalid={!!errors.fechaSiembra}
                  className={cn("h-11 rounded-xl", errors.fechaSiembra && "border-destructive")}
                />
                {errors.fechaSiembra && (
                  <p className="mt-1.5 text-xs font-medium text-destructive">{errors.fechaSiembra}</p>
                )}
              </div>

              <div>
                <Label htmlFor="ubicacion"                  className="mb-1.5 block font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                  Área de siembra
                </Label>
                <Select value={formData.ubicacion} onValueChange={(value) => handleChange("ubicacion", value)}>
                  <SelectTrigger
                    id="ubicacion"
                    aria-invalid={!!errors.ubicacion}
                    className={cn("h-11 rounded-xl", errors.ubicacion && "border-destructive")}
                  >
                    <SelectValue placeholder="Seleccionar área" />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl">
                    <SelectItem value="2x2" className="rounded-lg">
                      2 × 2 m
                    </SelectItem>
                    <SelectItem value="4x4" className="rounded-lg">
                      4 × 4 m
                    </SelectItem>
                    <SelectItem value="maceta" className="rounded-lg">
                      Maceta
                    </SelectItem>
                  </SelectContent>
                </Select>
                {errors.ubicacion && (
                  <p className="mt-1.5 text-xs font-medium text-destructive">{errors.ubicacion}</p>
                )}
              </div>
            </div>

            <div className="sm:max-w-[240px]">
              <Label htmlFor="plantas"                  className="mb-1.5 block font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                N.º de plantas
              </Label>
              <Input
                id="plantas"
                type="number"
                min={1}
                inputMode="numeric"
                value={formData.plantas}
                onChange={(e) => handleChange("plantas", e.target.value)}
                placeholder="Ej. 12"
                aria-invalid={!!errors.plantas}
                className={cn("h-11 rounded-xl", errors.plantas && "border-destructive")}
              />
              {errors.plantas && <p className="mt-1.5 text-xs font-medium text-destructive">{errors.plantas}</p>}
            </div>

            {!selectedLote && (
              <p className="rounded-xl border border-primary/10 bg-primary/[0.04] px-3.5 py-2.5 text-xs leading-relaxed text-muted-foreground">
                Los lotes nuevos se registran en estado <span className="font-semibold text-foreground">Creciendo</span>.
                Podrás editarlos cuando quieras.
              </p>
            )}
          </div>

          <div className="flex flex-col-reverse gap-2 border-t border-border/70 bg-muted/30 p-4 sm:flex-row sm:items-center sm:justify-between">
            {selectedLote ? (
              <Button
                type="button"
                variant="ghost"
                onClick={handleDelete}
                className="h-11 justify-center rounded-xl px-3 text-[13px] font-semibold text-destructive hover:bg-destructive/10 hover:text-destructive"
              >
                <Trash2 className="h-4 w-4" />
                Eliminar lote
              </Button>
            ) : (
              <span className="hidden sm:block" />
            )}
            <div className="flex flex-col-reverse gap-2 sm:flex-row">
              <Button
                type="button"
                variant="outline"
                onClick={() => handleOpenChange(false)}
                className="h-11 rounded-xl px-4 text-[13px] font-semibold"
              >
                Cancelar
              </Button>
              <Button onClick={handleSave} className="h-11 rounded-xl px-5 text-[13px] font-semibold">
                {selectedLote ? "Guardar cambios" : "Crear lote"}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
