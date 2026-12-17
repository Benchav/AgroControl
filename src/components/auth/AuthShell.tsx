import type { ReactNode } from "react";
import { Droplets, LineChart, Sprout } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";

const features = [
  {
    icon: Sprout,
    title: "Monitoreo de lotes",
    description: "Estado y avance de cada cultivo en un vistazo.",
  },
  {
    icon: Droplets,
    title: "Riego inteligente",
    description: "Materiales y caudal calculados para riego por goteo.",
  },
  {
    icon: LineChart,
    title: "Decisiones con datos",
    description: "Producción, alertas y recomendaciones de siembra.",
  },
];

const stats = [
  { value: "10", label: "lotes monitoreados" },
  { value: "245 L", label: "agua al día" },
  { value: "24/7", label: "monitoreo continuo" },
];

export function AuthShell({ children }: { children: ReactNode }) {
  return (
    <div className="grid min-h-svh bg-background lg:grid-cols-[1.05fr_1fr]">
      {/* Panel de marca (escritorio) */}
      <aside className="brand-mesh relative hidden overflow-hidden p-10 text-white lg:flex lg:flex-col lg:justify-between xl:p-14">
        <div className="field-lines pointer-events-none absolute inset-0" aria-hidden="true" />
        <svg
          aria-hidden="true"
          viewBox="0 0 600 600"
          className="pointer-events-none absolute -bottom-24 -right-24 h-[540px] w-[540px] text-lime-200/20"
          fill="none"
        >
          <circle cx="300" cy="300" r="260" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="300" cy="300" r="200" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="300" cy="300" r="140" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="300" cy="300" r="80" stroke="currentColor" strokeWidth="1.2" />
          <path d="M40 420C140 360 220 380 300 300s160-120 260-160" stroke="currentColor" strokeWidth="1.2" />
          <path d="M20 480C140 420 240 440 320 350s150-130 260-170" stroke="currentColor" strokeWidth="1.2" />
        </svg>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-lime-300/20 blur-3xl animate-drift"
        />

        <div className="relative">
          <BrandLogo tone="light" subtitle markClassName="h-11 w-11" />
        </div>

        <div className="relative max-w-xl py-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-lime-200 backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-lime-300 animate-pulse-soft" />
            Demo interactiva · AgroTech
          </span>
          <h2 className="mt-6 font-display text-4xl font-semibold leading-[1.08] tracking-tight text-balance xl:text-5xl">
            Cultiva con datos.
            <br />
            <span className="text-lime-300">Decide con precisión.</span>
          </h2>
          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-white/80">
            AgroControl reúne el estado de tus cultivos, el diseño de riego y recomendaciones
            prácticas para que cada decisión en la huerta cuente.
          </p>

          <ul className="mt-9 space-y-4">
            {features.map((feature) => (
              <li key={feature.title} className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/10 backdrop-blur">
                  <feature.icon className="h-[18px] w-[18px] text-lime-300" />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-white">{feature.title}</span>
                  <span className="mt-0.5 block text-[13px] text-white/75">{feature.description}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative">
          <div className="grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
            {stats.map((stat) => (
              <div key={stat.label}>
                <div className="font-display text-2xl font-semibold text-white">{stat.value}</div>
                <div className="mt-0.5 text-[11px] uppercase tracking-[0.14em] text-white/70">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
          <p className="mt-5 text-[11px] text-white/55">
            Datos de demostración · AgroControl © {new Date().getFullYear()}
          </p>
        </div>
      </aside>

      {/* Formulario */}
      <main className="relative flex min-h-svh flex-col justify-center px-5 pb-16 pt-10 sm:px-10 lg:px-12 xl:px-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_85%_0%,hsl(95_55%_70%_/_0.16),transparent_60%)]"
        />
        <div className="relative mx-auto w-full max-w-[430px] animate-fade-up">
          <div className="mb-8 flex items-center justify-between lg:hidden">
            <BrandLogo />
            <span className="rounded-full border border-primary/15 bg-primary/5 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-primary">
              Demo
            </span>
          </div>
          {children}
        </div>
      </main>
    </div>
  );
}
