import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  CalendarDays,
  ChevronRight,
  Droplets,
  ShieldAlert,
  Sprout,
  TrendingUp,
  TriangleAlert,
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/motion/Reveal";
import { AnimatedNumber } from "@/components/motion/AnimatedNumber";
import { ProgressRing } from "@/components/motion/ProgressRing";
import { plantsData } from "@/data/plants_data";
import { cropDistribution, growthData, productionData, recentAlerts } from "@/data/dashboard_data";
import { useSession } from "@/hooks/use-session";
import { cn } from "@/lib/utils";

const mono = "JetBrains Mono, ui-monospace, monospace";

type TooltipItem = { value?: number | string; name?: string; payload?: { name?: string } };

function ChartTooltip({
  active,
  payload,
  label,
  suffix,
}: {
  active?: boolean;
  payload?: TooltipItem[];
  label?: string;
  suffix?: string;
}) {
  if (!active || !payload?.length) return null;
  const item = payload[0];
  const title = label ?? item?.payload?.name ?? item?.name ?? "";
  return (
    <div className="rounded-xl border border-border/80 bg-card px-3.5 py-2.5 shadow-lg">
      <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
        {title}
      </p>
      <p className="mt-1.5 flex items-baseline gap-1.5 font-display text-2xl font-semibold leading-none text-foreground">
        {item?.value}
        {suffix && (
          <span className="font-mono text-[9px] font-medium uppercase tracking-[0.12em] text-muted-foreground">
            {suffix}
          </span>
        )}
      </p>
    </div>
  );
}

function greeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Buenos días";
  if (hour < 19) return "Buenas tardes";
  return "Buenas noches";
}

function todayLabel() {
  const raw = new Intl.DateTimeFormat("es-ES", {
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(new Date());
  return raw.charAt(0).toUpperCase() + raw.slice(1);
}

const axisTick = {
  fill: "hsl(var(--muted-foreground))",
  fontSize: 10,
  fontFamily: mono,
};

export default function Dashboard() {
  const user = useSession();
  const firstName = user.name.split(" ")[0];

  const totalLotes = plantsData.length;
  const totalPlantas = plantsData.reduce((sum, lote) => sum + lote.plantas, 0);
  const saludables = plantsData.filter((l) => l.estado === "Saludable").length;
  const enAlerta = plantsData.filter((l) => l.estado === "Alerta").length;
  const enCrecimiento = totalLotes - saludables - enAlerta;
  const healthScore = Math.round(((saludables + enCrecimiento * 0.85) / totalLotes) * 100);

  const totalKg = productionData.reduce((sum, item) => sum + item.kg, 0);
  const bestMonth = productionData.reduce((best, item) => (item.kg > best.kg ? item : best));
  const firstGrowth = growthData[0];
  const midGrowth = growthData[2];
  const lastGrowth = growthData[growthData.length - 1];
  const growthRate = ((lastGrowth.altura - firstGrowth.altura) / 27).toFixed(1).replace(".", ",");

  const statusRows = [
    { label: "Saludables", value: saludables, dot: "bg-lime-300" },
    { label: "Crecimiento", value: enCrecimiento, dot: "bg-water" },
    { label: "En alerta", value: enAlerta, dot: "bg-amber-300" },
  ];

  const metrics = [
    {
      label: "Lotes activos",
      value: totalLotes,
      suffix: "",
      hint: `${saludables} saludables · ${totalPlantas} plantas`,
      icon: Sprout,
      valueClass: "text-white",
    },
    {
      label: "Próxima cosecha",
      value: 5,
      suffix: " días",
      hint: "Lote L008 · Zanahoria Baby",
      icon: CalendarDays,
      valueClass: "text-white",
    },
    {
      label: "Agua consumida",
      value: 245,
      suffix: " L",
      hint: "Últimas 24 horas",
      icon: Droplets,
      valueClass: "text-white",
    },
    {
      label: "Alertas activas",
      value: recentAlerts.length,
      suffix: "",
      hint: `${enAlerta} lote requiere revisión`,
      icon: TriangleAlert,
      valueClass: "text-amber-300",
    },
  ];

  return (
    <div className="space-y-5 lg:space-y-6">
      {/* Panel de campo: saludo editorial + métricas + salud */}
      <Reveal>
        <section className="corner-ticks brand-mesh relative overflow-hidden rounded-3xl border border-white/10 text-white shadow-glow">
          <div className="bg-topo-light pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="field-lines pointer-events-none absolute inset-0" aria-hidden="true" />

          <div className="relative grid gap-8 p-6 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-10 lg:p-10">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[9px] font-semibold uppercase tracking-[0.2em] text-white/70">
                <span className="flex items-center gap-2 text-lime-200/90">
                  <span className="h-px w-6 bg-lime-300/60" aria-hidden="true" />
                  Panorama de campo
                </span>
                <span className="hidden h-3 w-px bg-white/15 sm:block" aria-hidden="true" />
                <span>{todayLabel()}</span>
              </div>

              <h1 className="mt-5 max-w-2xl font-display text-[2.5rem] font-semibold leading-[0.92] tracking-[-0.025em] text-balance sm:text-[3.1rem] xl:text-[3.5rem]">
                {greeting()}, <span className="italic text-lime-300">{firstName}.</span>
              </h1>
              <p className="mt-4 max-w-xl text-[14.5px] leading-relaxed text-white/80">
                Tu huerta hoy: {totalLotes} lotes activos, {totalPlantas} plantas y{" "}
                {recentAlerts.length} avisos por revisar. Todo lo importante, en un solo panel.
              </p>

              <div className="mt-9 grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-4 lg:gap-x-8">
                {metrics.map((metric) => (
                  <div key={metric.label} className="border-t border-white/10 pt-4">
                    <div className="flex items-center gap-2 font-mono text-[8.5px] font-semibold uppercase tracking-[0.16em] text-white/70">
                      <metric.icon className="h-3.5 w-3.5 shrink-0 text-lime-300/80" />
                      {metric.label}
                    </div>
                    <div
                      data-metric={metric.label}
                      className={cn(
                        "mt-2.5 font-display text-[2rem] font-semibold leading-none tracking-tight sm:text-[2.2rem]",
                        metric.valueClass,
                      )}
                    >
                      <AnimatedNumber value={metric.value} suffix={metric.suffix} />
                    </div>
                    <p className="mt-2 font-mono text-[8.5px] uppercase leading-relaxed tracking-[0.04em] text-white/70">
                      {metric.hint}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between gap-6 border-t border-white/10 pt-6 sm:flex-row sm:items-center lg:flex-col lg:border-l lg:border-t-0 lg:pl-9 lg:pt-0">
              <ProgressRing
                value={healthScore}
                label="salud"
                size={150}
                strokeWidth={9}
                trackClassName="stroke-white/10"
                barClassName="stroke-lime-300"
                valueClassName="text-white text-3xl"
                labelClassName="text-white/70"
              />
              <div className="w-full min-w-0 flex-1 space-y-2.5 lg:w-[196px] lg:flex-none">
                {statusRows.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between gap-4 border-b border-white/10 pb-2 font-mono text-[8.5px] font-semibold uppercase tracking-[0.12em] text-white/60 last:border-0 last:pb-0"
                  >
                    <span className="flex items-center gap-2">
                      <span className={cn("h-1.5 w-1.5 rounded-full", row.dot)} />
                      {row.label}
                    </span>
                    <span className="font-display text-base font-semibold leading-none text-white">
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="relative flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/10 px-6 py-3.5 font-mono text-[8.5px] font-semibold uppercase tracking-[0.16em] text-white/65 sm:px-8 lg:px-10">
            <span className="flex items-center gap-2 text-white/70">
              <span className="h-1.5 w-1.5 rounded-full bg-lime-300 animate-pulse-soft" />
              Sistema en línea
            </span>
            <span>Temporada 2025</span>
            <span className="hidden sm:inline">Índice de salud {healthScore}%</span>
            <span className="ml-auto hidden md:inline">Actualizado hoy</span>
          </div>
        </section>
      </Reveal>

      {/* Producción + distribución */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <Reveal className="min-w-0 lg:col-span-8">
          <Card className="h-full rounded-2xl border-border/80 shadow-card">
            <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <div className="flex items-center gap-2 font-mono text-[9px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                  <span className="text-primary">01</span>
                  <span className="h-px w-5 bg-border" aria-hidden="true" />
                  Producción
                </div>
                <CardTitle className="mt-2.5 font-display text-[1.7rem] font-semibold leading-none tracking-tight">
                  Cosecha mensual
                </CardTitle>
                <CardDescription className="mt-2">
                  Kilogramos cosechados por mes · temporada 2025
                </CardDescription>
              </div>
              <Badge
                variant="outline"
                className="w-fit rounded-md border-border/80 bg-muted/40 px-2.5 py-1 text-[9px] text-muted-foreground"
              >
                kg / mes
              </Badge>
            </CardHeader>
            <CardContent>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={productionData} margin={{ top: 28, right: 6, left: 0, bottom: 0 }}>
                    <defs>
                      <linearGradient id="productionBar" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="hsl(158 55% 28%)" />
                        <stop offset="100%" stopColor="hsl(158 42% 44%)" />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="2 6" vertical={false} stroke="hsl(var(--border))" />
                    <XAxis
                      dataKey="month"
                      tickLine={false}
                      axisLine={{ stroke: "hsl(var(--border))" }}
                      tick={axisTick}
                      dy={8}
                    />
                    <YAxis
                      width={42}
                      tickLine={false}
                      axisLine={false}
                      tick={axisTick}
                      domain={[0, 100]}
                      ticks={[0, 25, 50, 75, 100]}
                    />
                    <Tooltip
                      content={<ChartTooltip suffix="kg" />}
                      cursor={{ fill: "hsl(var(--muted))", opacity: 0.55 }}
                    />
                    <Bar dataKey="kg" fill="url(#productionBar)" radius={[6, 6, 0, 0]} maxBarSize={40}>
                      <LabelList
                        dataKey="kg"
                        position="top"
                        offset={9}
                        fill="hsl(var(--foreground))"
                        fontSize={10}
                        fontFamily={mono}
                        fontWeight={600}
                      />
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-2 flex flex-col gap-2 border-t border-border/70 pt-4 font-mono text-[9px] font-semibold uppercase tracking-[0.1em] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
                <span className="flex items-center gap-2">
                  <TrendingUp className="h-3.5 w-3.5 text-success" />
                  Total cosechado:{" "}
                  <strong className="text-foreground">
                    <AnimatedNumber value={totalKg} duration={900} /> kg
                  </strong>
                </span>
                <span>
                  Mejor mes:{" "}
                  <strong className="text-foreground">
                    {bestMonth.month} · {bestMonth.kg} kg
                  </strong>
                </span>
              </div>
            </CardContent>
          </Card>
        </Reveal>

        <Reveal delay={80} className="min-w-0 lg:col-span-4">
          <Card className="h-full rounded-2xl border-border/80 shadow-card">
            <CardHeader>
              <div className="flex items-center gap-2 font-mono text-[9px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                <span className="text-primary">02</span>
                <span className="h-px w-5 bg-border" aria-hidden="true" />
                Mezcla
              </div>
              <CardTitle className="mt-2.5 font-display text-[1.7rem] font-semibold leading-none tracking-tight">
                Distribución
              </CardTitle>
              <CardDescription className="mt-2">Participación por tipo de cultivo</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="relative mx-auto h-[176px] w-full max-w-[240px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Tooltip content={<ChartTooltip suffix="%" />} />
                    <Pie
                      data={cropDistribution}
                      dataKey="value"
                      nameKey="name"
                      innerRadius={58}
                      outerRadius={86}
                      paddingAngle={2}
                      cornerRadius={4}
                      stroke="none"
                    >
                      {cropDistribution.map((entry) => (
                        <Cell key={entry.name} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                  <span className="font-display text-[1.9rem] font-semibold leading-none text-foreground">
                    {cropDistribution.length}
                  </span>
                  <span className="mt-1 font-mono text-[8px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                    cultivos
                  </span>
                </div>
              </div>

              <ul className="mt-5 space-y-3">
                {cropDistribution.map((item, index) => (
                  <li key={item.name}>
                    <div className="flex items-center justify-between gap-3">
                      <span className="flex min-w-0 items-center gap-2 text-[12.5px] font-medium text-foreground">
                        <span className="font-mono text-[8px] font-semibold text-muted-foreground">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span
                          className="h-2 w-2 shrink-0 rounded-[3px]"
                          style={{ backgroundColor: item.color }}
                        />
                        <span className="truncate">{item.name}</span>
                      </span>
                      <span className="font-mono text-[10px] font-semibold tabular-nums text-foreground">
                        {item.value}%
                      </span>
                    </div>
                    <div className="mt-1.5 ml-[22px] h-1 overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${item.value}%`, backgroundColor: item.color }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </Reveal>
      </div>

      {/* Crecimiento + alertas */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <Reveal className="min-w-0 lg:col-span-7">
          <Card className="h-full rounded-2xl border-border/80 shadow-card">
            <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <div className="flex items-center gap-2 font-mono text-[9px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                  <span className="text-primary">03</span>
                  <span className="h-px w-5 bg-border" aria-hidden="true" />
                  Crecimiento
                </div>
                <CardTitle className="mt-2.5 font-display text-[1.7rem] font-semibold leading-none tracking-tight">
                  Curva de crecimiento
                </CardTitle>
                <CardDescription className="mt-2">
                  Altura promedio del cultivo · primeras 4 semanas
                </CardDescription>
              </div>
              <Badge
                variant="outline"
                className="w-fit rounded-md border-success/25 bg-success/[0.06] px-2.5 py-1 text-[9px] text-success"
              >
                <ArrowUpRight className="mr-1 h-3 w-3" />
                48 cm · día 28
              </Badge>
            </CardHeader>
            <CardContent>
              <div className="h-[240px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={growthData} margin={{ top: 10, right: 8, left: 0, bottom: 0 }}>
                    <defs>
                      <linearGradient id="growthArea" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="hsl(158 55% 30%)" stopOpacity={0.28} />
                        <stop offset="100%" stopColor="hsl(158 55% 30%)" stopOpacity={0.01} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="2 6" vertical={false} stroke="hsl(var(--border))" />
                    <XAxis
                      dataKey="day"
                      tickLine={false}
                      axisLine={{ stroke: "hsl(var(--border))" }}
                      tick={axisTick}
                      dy={8}
                    />
                    <YAxis width={44} tickLine={false} axisLine={false} tick={axisTick} />
                    <Tooltip
                      content={<ChartTooltip suffix="cm" />}
                      cursor={{ stroke: "hsl(var(--border))", strokeDasharray: "3 4" }}
                    />
                    <Area
                      type="monotone"
                      dataKey="altura"
                      stroke="hsl(var(--primary))"
                      strokeWidth={2.5}
                      fill="url(#growthArea)"
                      dot={{ fill: "hsl(var(--card))", strokeWidth: 2, stroke: "hsl(var(--primary))", r: 3.5 }}
                      activeDot={{ r: 5.5, strokeWidth: 2, stroke: "hsl(var(--card))", fill: "hsl(var(--primary))" }}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-2 grid grid-cols-3 gap-4 border-t border-border/70 pt-4">
                {[
                  { label: "Día 1", value: `${firstGrowth.altura} cm` },
                  { label: "Día 14", value: `${midGrowth.altura} cm` },
                  { label: "Ritmo medio", value: `≈ ${growthRate} cm/día` },
                ].map((item) => (
                  <div key={item.label}>
                    <p className="font-mono text-[8.5px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                      {item.label}
                    </p>
                    <p className="mt-1 font-display text-lg font-semibold leading-none text-foreground">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </Reveal>

        <Reveal delay={80} className="min-w-0 lg:col-span-5">
          <Card className="h-full rounded-2xl border-border/80 shadow-card">
            <CardHeader className="flex flex-row items-start justify-between gap-3 space-y-0">
              <div>
                <div className="flex items-center gap-2 font-mono text-[9px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                  <span className="text-primary">04</span>
                  <span className="h-px w-5 bg-border" aria-hidden="true" />
                  Registro de campo
                </div>
                <CardTitle className="mt-2.5 font-display text-[1.7rem] font-semibold leading-none tracking-tight">
                  Avisos recientes
                </CardTitle>
              </div>
              <Link
                to="/cultivos"
                className="inline-flex h-9 shrink-0 items-center gap-1 rounded-lg px-2.5 font-mono text-[9px] font-semibold uppercase tracking-[0.1em] text-primary transition hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Cultivos
                <ChevronRight className="h-3.5 w-3.5" />
              </Link>
            </CardHeader>
            <CardContent className="space-y-3">
              {recentAlerts.map((alert, index) => {
                const critical = alert.severity === "critico";
                const Icon = critical ? ShieldAlert : TriangleAlert;
                return (
                  <div
                    key={alert.id}
                    className={cn(
                      "relative overflow-hidden rounded-xl border border-border/80 bg-card p-4 pl-5",
                      critical
                        ? "before:absolute before:bottom-3 before:left-0 before:top-3 before:w-[3px] before:rounded-r-full before:bg-destructive before:content-['']"
                        : "before:absolute before:bottom-3 before:left-0 before:top-3 before:w-[3px] before:rounded-r-full before:bg-warning before:content-['']",
                    )}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-[8.5px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                        A-0{index + 1} · {alert.time}
                      </span>
                      <Badge
                        variant="outline"
                        className={cn(
                          "rounded-md px-2 py-0.5 text-[8.5px]",
                          critical
                            ? "border-destructive/25 bg-destructive/[0.06] text-destructive"
                            : "border-warning/25 bg-warning/[0.06] text-warning",
                        )}
                      >
                        {critical ? "Crítico" : "Alerta"}
                      </Badge>
                    </div>
                    <div className="mt-2.5 flex items-start gap-2.5">
                      <Icon
                        className={cn(
                          "mt-0.5 h-4 w-4 shrink-0",
                          critical ? "text-destructive" : "text-warning",
                        )}
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-semibold leading-snug text-foreground">{alert.title}</p>
                        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                          {alert.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
              <p className="pt-1 font-mono text-[8.5px] uppercase tracking-[0.14em] text-muted-foreground/75">
                Revisa el detalle en Control de cultivos
              </p>
            </CardContent>
          </Card>
        </Reveal>
      </div>
    </div>
  );
}
