import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Leaf,
  MapPin,
  Search,
  Sprout,
} from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/motion/Reveal";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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

/** Divide una nota "Clave: valor" en etiqueta y detalle. */
function splitNota(nota: string): { label: string | null; value: string } {
  const index = nota.indexOf(":");
  if (index <= 0 || index > 24) return { label: null, value: nota };
  return { label: nota.slice(0, index).trim(), value: nota.slice(index + 1).trim() };
}

export default function Catalogo() {
  const [search, setSearch] = useState("");
  const [estadoFilter, setEstadoFilter] = useState<"todos" | PlantState>("todos");
  const [selectedPlanta, setSelectedPlanta] = useState<PlantLote | null>(null);

  const filteredPlantas = useMemo(() => {
    const term = search.trim().toLowerCase();
    return plantsData.filter((planta) => {
      const matchesEstado = estadoFilter === "todos" || planta.estado === estadoFilter;
      const matchesSearch =
        !term ||
        [planta.nombre, planta.planta, ...(planta.notas ?? [])].some((value) =>
          value.toLowerCase().includes(term),
        );
      return matchesEstado && matchesSearch;
    });
  }, [search, estadoFilter]);

  const notas = selectedPlanta?.notas ?? [];

  return (
    <div className="space-y-6 lg:space-y-7">
      <PageHeader
        index="04"
        eyebrow="Conocimiento"
        title="Catálogo de cultivos"
        description="Explora los cultivos de tu huerta, su estado y las notas de manejo de cada uno."
      />

      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <div className="relative flex-1">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-muted-foreground"
          />
          <label htmlFor="buscar-catalogo" className="sr-only">
            Buscar cultivos
          </label>
          <Input
            id="buscar-catalogo"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar por cultivo, beneficio o uso…"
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
          <SelectContent className="rounded-lg">
            {filtrosEstado.map((filtro) => (
              <SelectItem key={filtro.value} value={filtro.value} className="rounded-lg">
                {filtro.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <p className="shrink-0 text-xs text-muted-foreground lg:ml-2">
          <span className="font-semibold text-foreground">{filteredPlantas.length}</span> de {plantsData.length}{" "}
          cultivos
        </p>
      </div>

      {filteredPlantas.length === 0 ? (
        <Card className="rounded-2xl border-dashed border-border bg-card/60">
          <CardContent className="flex flex-col items-center justify-center px-6 py-16 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-muted text-muted-foreground">
              <Search className="h-6 w-6" />
            </span>
            <h3 className="mt-4 font-display text-xl font-semibold text-foreground">Sin resultados</h3>
            <p className="mt-1.5 max-w-sm text-sm text-muted-foreground">
              Prueba con otro cultivo o cambia el filtro de estado.
            </p>
            <Button
              variant="outline"
              className="mt-5 h-11 rounded-lg"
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
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filteredPlantas.map((planta, index) => (
            <Reveal key={planta.id} delay={Math.min(index, 6) * 45}>
              <Card
                role="button"
                tabIndex={0}
                onClick={() => setSelectedPlanta(planta)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setSelectedPlanta(planta);
                  }
                }}
                className="group flex h-full cursor-pointer flex-col rounded-2xl border-border/80 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-lift focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <CardContent className="flex h-full flex-col p-5">
                  <div className="flex items-start justify-between gap-3">
                    <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-muted text-3xl">
                      {planta.imagen}
                    </span>
                    <Badge
                      variant="outline"
                      className={cn(
                        "rounded-full px-2.5 py-1 text-[11px] font-semibold",
                        estadoStyles[planta.estado] ?? "border-border bg-muted text-muted-foreground",
                      )}
                    >
                      <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-current" />
                      {planta.estado}
                    </Badge>
                  </div>

                  <div className="mt-4">
                    <div className="flex items-center gap-2 font-mono text-[8px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                      <span className="text-primary">{planta.id}</span>
                      <span className="h-px w-4 bg-border" aria-hidden="true" />
                      Ficha
                    </div>
                    <h3 className="mt-1.5 font-display text-xl font-semibold tracking-tight text-foreground">
                      {planta.nombre}
                    </h3>
                    <p className="mt-0.5 text-[13px] font-medium text-muted-foreground">{planta.planta}</p>
                  </div>

                  {notas.length > 0 && (
                    <p className="mt-3 line-clamp-2 text-[13px] leading-relaxed text-muted-foreground">
                      {planta.notas?.[0]}
                    </p>
                  )}

                  <dl className="mt-5 grid grid-cols-3 gap-2 border-t border-border/70 pt-4">
                    <div>
                      <dt className="font-mono text-[8px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                        Días
                      </dt>
                      <dd className="mt-0.5 text-[13px] font-semibold text-foreground">{planta.diasTranscurridos}</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[8px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                        Área
                      </dt>
                      <dd className="mt-0.5 text-[13px] font-semibold text-foreground">
                        {formatUbicacion(planta.ubicacion)}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[8px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                        Plantas
                      </dt>
                      <dd className="mt-0.5 text-[13px] font-semibold text-foreground">{planta.plantas}</dd>
                    </div>
                  </dl>

                  <div className="mt-5 flex items-center justify-between border-t border-border/70 pt-3.5 font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-primary">
                    Ver ficha completa
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      )}

      <Dialog open={!!selectedPlanta} onOpenChange={(open) => !open && setSelectedPlanta(null)}>
        <DialogContent className="max-h-[92svh] w-[calc(100vw-1.5rem)] gap-0 overflow-y-auto rounded-2xl border-border/80 p-0 scrollbar-slim sm:max-w-[580px] sm:w-full">
          {selectedPlanta && (
            <>
              <DialogHeader className="border-b border-border/70 p-6 pb-5 text-left">
                <div className="flex items-start gap-4">
                  <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-muted text-3xl">
                    {selectedPlanta.imagen}
                  </span>
                  <div className="min-w-0">
                    <DialogTitle className="font-display text-2xl font-semibold tracking-tight">
                      {selectedPlanta.nombre}
                    </DialogTitle>
                    <DialogDescription className="mt-0.5 text-[13px] font-medium">
                      Variedad: {selectedPlanta.planta}
                    </DialogDescription>
                    <Badge
                      variant="outline"
                      className={cn(
                        "mt-2 rounded-full px-2.5 py-1 text-[11px] font-semibold",
                        estadoStyles[selectedPlanta.estado] ?? "border-border bg-muted text-muted-foreground",
                      )}
                    >
                      <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-current" />
                      {selectedPlanta.estado}
                    </Badge>
                  </div>
                </div>
              </DialogHeader>

              <div className="space-y-5 p-6">
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <div className="rounded-xl border border-border/70 bg-muted/35 p-3.5">
                    <Calendar className="h-4 w-4 text-primary" />
                    <p className="mt-2 font-mono text-[8px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                      Días en huerta
                    </p>
                    <p className="mt-0.5 font-display text-xl font-semibold text-foreground">
                      {selectedPlanta.diasTranscurridos}
                    </p>
                  </div>
                  <div className="rounded-xl border border-border/70 bg-muted/35 p-3.5">
                    <MapPin className="h-4 w-4 text-primary" />
                    <p className="mt-2 font-mono text-[8px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                      Área
                    </p>
                    <p className="mt-0.5 font-display text-lg font-semibold text-foreground">
                      {formatUbicacion(selectedPlanta.ubicacion)}
                    </p>
                  </div>
                  <div className="rounded-xl border border-border/70 bg-muted/35 p-3.5">
                    <Sprout className="h-4 w-4 text-primary" />
                    <p className="mt-2 font-mono text-[8px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                      Plantas
                    </p>
                    <p className="mt-0.5 font-display text-xl font-semibold text-foreground">
                      {selectedPlanta.plantas}
                    </p>
                  </div>
                  <div className="rounded-xl border border-border/70 bg-muted/35 p-3.5">
                    <Leaf className="h-4 w-4 text-primary" />
                    <p className="mt-2 font-mono text-[8px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                      Siembra
                    </p>
                    <p className="mt-1 text-[13px] font-semibold text-foreground">
                      {formatFecha(selectedPlanta.fechaSiembra)}
                    </p>
                  </div>
                </div>

                <div>
                  <h4 className="flex items-center gap-2 font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                    <Leaf className="h-4 w-4 text-primary" />
                    Notas de cultivo
                  </h4>
                  {notas.length > 0 ? (
                    <ul className="mt-3 space-y-2">
                      {notas.map((nota, index) => {
                        const { label, value } = splitNota(nota);
                        return (
                          <li
                            key={`${selectedPlanta.id}-${index}`}
                            className="flex items-start gap-2.5 rounded-xl border border-border/70 bg-card px-3.5 py-2.5"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                            <p className="text-[13px] leading-relaxed text-foreground">
                              {label && <span className="font-semibold">{label}: </span>}
                              {value}
                            </p>
                          </li>
                        );
                      })}
                    </ul>
                  ) : (
                    <p className="mt-2 text-[13px] text-muted-foreground">
                      Este cultivo todavía no tiene notas registradas.
                    </p>
                  )}
                </div>

                <div className="flex flex-col-reverse gap-2 border-t border-border/70 pt-4 sm:flex-row sm:justify-end">
                  <Button
                    variant="outline"
                    className="h-11 rounded-lg px-4 text-[13px] font-semibold"
                    onClick={() => setSelectedPlanta(null)}
                  >
                    Cerrar
                  </Button>
                  <Button asChild className="h-11 rounded-lg px-5 text-[13px] font-semibold">
                    <Link to="/cultivos" onClick={() => setSelectedPlanta(null)}>
                      <Sprout className="h-4 w-4" />
                      Ir a control de cultivos
                    </Link>
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
