import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  CalendarDays,
  ChevronRight,
  Droplets,
  Leaf,
  ShieldAlert,
  Sprout,
  TriangleAlert,
  TrendingUp,
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/motion/Reveal";
import { AnimatedNumber } from "@/components/motion/AnimatedNumber";
import { ProgressRing } from "@/components/motion/ProgressRing";
import { plantsData } from "@/data/plants_data";
import {
  cropDistribution,
  growthData,
  productionData,
  recentAlerts,
  tooltipItemStyle,
  tooltipLabelStyle,
  tooltipStyle,
} from "@/data/dashboard_data";
import { useSession } from "@/hooks/use-session";
import { cn } from "@/lib/utils";

const axisTick = { fill: "hsl(var(--muted-foreground))", fontSize: 12 };
const chartGrid = "hsl(var(--border))";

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

  const nextHarvest = {
    days: 5,
    lote: "Lote L008 · Zanahoria Baby",
  };

  const statusRows = [
    { label: "Saludables", value: saludables, dot: "bg-success", text: "text-success" },
    { label: "En crecimiento", value: enCrecimiento, dot: "bg-water", text: "text-water" },
    { label: "En alerta", value: enAlerta, dot: "bg-warning", text: "text-warning" },
  ];

  return (
    <div className="space-y-6 lg:space-y-8">
      <PageHeader
        eyebrow={todayLabel()}
        title={`${greeting()}, ${firstName}`}
        description="Este es el estado de tu huerta hoy. Todo lo importante, en un vistazo."
        actions={
          <span className="inline-flex h-11 items-center gap-2 rounded-xl border border-border/70 bg-card px-4 text-xs font-semibold text-foreground shadow-sm">
            <span className="h-2 w-2 rounded-full bg-success animate-pulse-soft" />
            Sistema en línea
          </span>
        }
      />

      {/* KPIs */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Reveal>
          <Card className="brand-gradient relative h-full overflow-hidden rounded-2xl border-0 text-primary-foreground shadow-glow">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -top-12 h-40 w-40 rounded-full bg-white/10 blur-2xl"
            />
            <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
              <CardTitle className="text-[12.5px] font-medium text-white/80">Lotes activos</CardTitle>
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-lime-300">
                <Sprout className="h-[18px] w-[18px]" />
              </span>
            </CardHeader>
            <CardContent>
              <div className="font-display text-[2.1rem] font-semibold leading-none tracking-tight">
                <AnimatedNumber value={totalLotes} />
              </div>
              <p className="mt-2 flex items-center gap-1.5 text-xs text-white/80">
                <Leaf className="h-3.5 w-3.5 text-lime-300" />
                {saludables} saludables · {totalPlantas} plantas
              </p>
            </CardContent>
          </Card>
        </Reveal>

        <Reveal delay={60}>
          <Card className="h-full rounded-2xl border-border/70 shadow-card">
            <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
              <CardTitle className="text-[12.5px] font-medium text-muted-foreground">
                Próxima cosecha
              </CardTitle>
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <CalendarDays className="h-[18px] w-[18px]" />
              </span>
            </CardHeader>
            <CardContent>
              <div className="font-display text-[2.1rem] font-semibold leading-none tracking-tight text-foreground">
                <AnimatedNumber value={nextHarvest.days} suffix=" días" />
              </div>
              <p className="mt-2 text-xs text-muted-foreground">{nextHarvest.lote}</p>
            </CardContent>
          </Card>
        </Reveal>

        <Reveal delay={120}>
          <Card className="h-full rounded-2xl border-border/70 shadow-card">
            <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
              <CardTitle className="text-[12.5px] font-medium text-muted-foreground">
                Agua consumida
              </CardTitle>
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-water/10 text-water">
                <Droplets className="h-[18px] w-[18px]" />
              </span>
            </CardHeader>
            <CardContent>
              <div className="font-display text-[2.1rem] font-semibold leading-none tracking-tight text-foreground">
                <AnimatedNumber value={245} suffix=" L" />
              </div>
              <p className="mt-2 text-xs text-muted-foreground">Últimas 24 horas</p>
            </CardContent>
          </Card>
        </Reveal>

        <Reveal delay={180}>
          <Card className="h-full rounded-2xl border-warning/25 bg-warning/[0.045] shadow-card">
            <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
              <CardTitle className="text-[12.5px] font-medium text-muted-foreground">
                Alertas activas
              </CardTitle>
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-warning/10 text-warning">
                <TriangleAlert className="h-[18px] w-[18px]" />
              </span>
            </CardHeader>
            <CardContent>
              <div className="font-display text-[2.1rem] font-semibold leading-none tracking-tight text-foreground">
                <AnimatedNumber value={recentAlerts.length} />
              </div>
              <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-warning">
                <span className="h-1.5 w-1.5 rounded-full bg-warning" />
                {enAlerta} lote requiere revisión
              </p>
            </CardContent>
          </Card>
        </Reveal>
      </div>

      {/* Producción + distribución */}
      <div className="grid gap-5 lg:grid-cols-3">
        <Reveal className="lg:col-span-2">
          <Card className="h-full rounded-2xl border-border/70 shadow-card">
            <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <CardTitle className="font-display text-xl font-semibold tracking-tight">
                  Producción histórica
                </CardTitle>
                <CardDescription className="mt-1">
                  Kilogramos cosechados por mes · temporada 2025
                </CardDescription>
              </div>
              <Badge
                variant="outline"
                className="w-fit rounded-full border-border/80 bg-muted/50 px-3 py-1 text-[11px] font-semibold text-muted-foreground"
              >
                kg / mes
              </Badge>
            </CardHeader>
            <CardContent>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={productionData} margin={{ top: 8, right: 4, left: 0, bottom: 0 }}>
                    <defs>
                      <linearGradient id="productionBar" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="hsl(150 55% 38%)" />
                        <stop offset="100%" stopColor="hsl(152 58% 24%)" />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 6" vertical={false} stroke={chartGrid} />
                    <XAxis dataKey="month" tickLine={false} axisLine={false} tick={axisTick} dy={8} />
                    <YAxis
                      width={48}
                      tickLine={false}
                      axisLine={false}
                      tick={axisTick}
                      tickFormatter={(value: number) => `${value}`}
                    />
                    <Tooltip
                      cursor={{ fill: "hsl(var(--muted))", radius: 8 }}
                      contentStyle={tooltipStyle}
                      labelStyle={tooltipLabelStyle}
                      itemStyle={tooltipItemStyle}
                      formatter={(value: number) => [`${value} kg`, "Producción"]}
                    />
                    <Bar dataKey="kg" fill="url(#productionBar)" radius={[8, 8, 0, 0]} maxBarSize={44} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-4 flex flex-col gap-2 border-t border-border/70 pt-4 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
                <span className="flex items-center gap-1.5">
                  <TrendingUp className="h-4 w-4 text-success" />
                  Total cosechado:{" "}
                  <strong className="font-semibold text-foreground">
                    <AnimatedNumber value={totalKg} duration={900} /> kg
                  </strong>
                </span>
                <span>
                  Mejor mes:{" "}
                  <strong className="font-semibold text-foreground">
                    {bestMonth.month} · {bestMonth.kg} kg
                  </strong>
                </span>
              </div>
            </CardContent>
          </Card>
        </Reveal>

        <Reveal delay={80}>
          <Card className="h-full rounded-2xl border-border/70 shadow-card">
            <CardHeader>
              <CardTitle className="font-display text-xl font-semibold tracking-tight">
                Distribución de cultivos
              </CardTitle>
              <CardDescription>Participación por tipo de cultivo</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="relative mx-auto h-[190px] w-full max-w-[260px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Tooltip
                      contentStyle={tooltipStyle}
                      labelStyle={tooltipLabelStyle}
                      itemStyle={tooltipItemStyle}
                      formatter={(value: number, name: string) => [`${value} %`, name]}
                    />
                    <Pie
                      data={cropDistribution}
                      dataKey="value"
                      nameKey="name"
                      innerRadius={58}
                      outerRadius={88}
                      paddingAngle={3}
                      cornerRadius={6}
                      stroke="none"
                    >
                      {cropDistribution.map((entry) => (
                        <Cell key={entry.name} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                  <span className="font-display text-2xl font-semibold leading-none text-foreground">100%</span>
                  <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                    cultivos
                  </span>
                </div>
              </div>

              <ul className="mt-4 space-y-2.5">
                {cropDistribution.map((item) => (
                  <li key={item.name} className="flex items-center justify-between gap-3 text-[13px]">
                    <span className="flex items-center gap-2 text-foreground">
                      <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                      {item.name}
                    </span>
                    <span className="font-semibold tabular-nums text-muted-foreground">{item.value} %</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </Reveal>
      </div>

      {/* Crecimiento + estado */}
      <div className="grid gap-5 lg:grid-cols-3">
        <Reveal className="lg:col-span-2">
          <Card className="h-full rounded-2xl border-border/70 shadow-card">
            <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <CardTitle className="font-display text-xl font-semibold tracking-tight">
                  Progreso de crecimiento
                </CardTitle>
                <CardDescription className="mt-1">
                  Altura promedio del cultivo los primeros 28 días
                </CardDescription>
              </div>
              <Badge
                variant="outline"
                className="w-fit rounded-full border-success/25 bg-success/[0.07] px-3 py-1 text-[11px] font-semibold text-success"
              >
                <ArrowUpRight className="mr-1 h-3.5 w-3.5" />
                48 cm al día 28
              </Badge>
            </CardHeader>
            <CardContent>
              <div className="h-[260px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={growthData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                    <defs>
                      <linearGradient id="growthArea" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="hsl(152 55% 32%)" stopOpacity={0.32} />
                        <stop offset="100%" stopColor="hsl(152 55% 32%)" stopOpacity={0.02} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 6" vertical={false} stroke={chartGrid} />
                    <XAxis dataKey="day" tickLine={false} axisLine={false} tick={axisTick} dy={8} />
                    <YAxis width={54} tickLine={false} axisLine={false} tick={axisTick} unit=" cm" />
                    <Tooltip
                      contentStyle={tooltipStyle}
                      labelStyle={tooltipLabelStyle}
                      itemStyle={tooltipItemStyle}
                      formatter={(value: number) => [`${value} cm`, "Altura"]}
                    />
                    <Area
                      type="monotone"
                      dataKey="altura"
                      stroke="hsl(var(--primary))"
                      strokeWidth={2.5}
                      fill="url(#growthArea)"
                      dot={{ fill: "hsl(var(--primary))", strokeWidth: 2, stroke: "hsl(var(--card))", r: 4 }}
                      activeDot={{ r: 6, strokeWidth: 2, stroke: "hsl(var(--card))" }}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </Reveal>

        <Reveal delay={80}>
          <Card className="h-full rounded-2xl border-border/70 shadow-card">
            <CardHeader>
              <CardTitle className="font-display text-xl font-semibold tracking-tight">
                Estado de la huerta
              </CardTitle>
              <CardDescription>Resumen de salud de tus lotes</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center gap-6">
              <ProgressRing value={healthScore} label="salud" size={132} strokeWidth={10} />
              <ul className="w-full space-y-3">
                {statusRows.map((row) => (
                  <li
                    key={row.label}
                    className="flex items-center justify-between rounded-xl border border-border/70 bg-muted/40 px-3.5 py-2.5"
                  >
                    <span className="flex items-center gap-2.5 text-[13px] font-medium text-foreground">
                      <span className={cn("h-2.5 w-2.5 rounded-full", row.dot)} />
                      {row.label}
                    </span>
                    <span className={cn("font-display text-lg font-semibold", row.text)}>{row.value}</span>
                  </li>
                ))}
              </ul>
              <p className="text-center text-xs leading-relaxed text-muted-foreground">
                Calculado a partir del estado de tus {totalLotes} lotes registrados.
              </p>
            </CardContent>
          </Card>
        </Reveal>
      </div>

      {/* Alertas recientes */}
      <Reveal>
        <Card className="rounded-2xl border-warning/25 shadow-card">
          <CardHeader className="flex flex-row items-center justify-between gap-3 space-y-0 pb-4">
            <div>
              <CardTitle className="flex items-center gap-2 font-display text-xl font-semibold tracking-tight">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-warning/10 text-warning">
                  <TriangleAlert className="h-[18px] w-[18px]" />
                </span>
                Alertas recientes
              </CardTitle>
              <CardDescription className="mt-1.5">Situaciones que conviene revisar en campo</CardDescription>
            </div>
            <Link
              to="/cultivos"
              className="inline-flex h-10 shrink-0 items-center gap-1 rounded-xl px-3 text-[13px] font-semibold text-primary transition hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Revisar cultivos
              <ChevronRight className="h-4 w-4" />
            </Link>
          </CardHeader>
          <CardContent>
            <div className="grid gap-3 md:grid-cols-2">
              {recentAlerts.map((alert) => {
                const critical = alert.severity === "critico";
                const Icon = critical ? ShieldAlert : TriangleAlert;
                return (
                  <div
                    key={alert.id}
                    className={cn(
                      "flex gap-3 rounded-xl border p-4",
                      critical
                        ? "border-destructive/20 bg-destructive/[0.04]"
                        : "border-warning/25 bg-warning/[0.05]",
                    )}
                  >
                    <span
                      className={cn(
                        "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl",
                        critical ? "bg-destructive/10 text-destructive" : "bg-warning/10 text-warning",
                      )}
                    >
                      <Icon className="h-[18px] w-[18px]" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold leading-snug text-foreground">{alert.title}</p>
                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{alert.description}</p>
                      <p className="mt-2 text-[11px] font-medium uppercase tracking-wide text-muted-foreground/80">
                        {alert.time}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </Reveal>
    </div>
  );
}
