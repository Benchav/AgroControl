import type { ReactNode } from "react";
import { BrandLogo } from "@/components/BrandLogo";

const features = [
  {
    n: "01",
    title: "Monitoreo de lotes",
    description: "Estado y avance de cada cultivo en un vistazo.",
  },
  {
    n: "02",
    title: "Riego inteligente",
    description: "Materiales y caudal calculados para riego por goteo.",
  },
  {
    n: "03",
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
  const year = new Date().getFullYear();

  return (
    <div className="grid min-h-svh bg-background lg:grid-cols-[1.08fr_1fr]">
      {/* Panel de marca (escritorio) */}
      <aside className="brand-mesh relative hidden overflow-hidden p-10 text-white lg:flex lg:flex-col lg:justify-between xl:p-14">
        <div className="bg-topo-light pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="field-lines pointer-events-none absolute inset-0" aria-hidden="true" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-lime-300/15 blur-3xl animate-drift"
        />

        <div className="relative flex items-center justify-between">
          <BrandLogo tone="light" subtitle markClassName="h-11 w-11" />
          <span className="rounded-md border border-white/15 px-2 py-1 font-mono text-[8.5px] font-semibold uppercase tracking-[0.18em] text-white/55">
            Sistema de campo · v2
          </span>
        </div>

        <div className="relative max-w-xl py-12">
          <span className="inline-flex items-center gap-2 border-l-2 border-lime-300/70 pl-3 font-mono text-[9.5px] font-semibold uppercase tracking-[0.22em] text-lime-200/90">
            Demo interactiva · AgroTech
          </span>
          <h2 className="mt-7 font-display text-[2.75rem] font-semibold leading-[0.95] tracking-[-0.02em] text-balance xl:text-[3.4rem]">
            Cultiva con datos.
            <br />
            <span className="italic text-lime-300">Decide con precisión.</span>
          </h2>
          <p className="mt-6 max-w-md text-[15px] leading-relaxed text-white/75">
            AgroControl reúne el estado de tus cultivos, el diseño de riego y recomendaciones
            prácticas para que cada decisión en la huerta cuente.
          </p>

          <ul className="mt-10 max-w-md border-t border-white/10">
            {features.map((feature) => (
              <li key={feature.n} className="flex gap-5 border-b border-white/10 py-4">
                <span className="pt-0.5 font-mono text-[10px] font-semibold tracking-[0.12em] text-lime-300/80">
                  {feature.n}
                </span>
                <span>
                  <span className="block text-sm font-semibold text-white">{feature.title}</span>
                  <span className="mt-0.5 block text-[13px] text-white/70">{feature.description}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative">
          <div className="grid grid-cols-3 gap-6 border-t border-white/10 pt-6">
            {stats.map((stat) => (
              <div key={stat.label}>
                <div className="font-display text-3xl font-semibold leading-none text-white">{stat.value}</div>
                <div className="mt-2 font-mono text-[8.5px] font-semibold uppercase tracking-[0.18em] text-white/55">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
          <p className="mt-5 font-mono text-[8.5px] uppercase tracking-[0.16em] text-white/40">
            © {year} AgroControl · Datos de demostración
          </p>
        </div>
      </aside>

      {/* Formulario */}
      <main className="relative flex min-h-svh flex-col justify-center overflow-hidden px-5 pb-16 pt-10 sm:px-10 lg:px-12 xl:px-20">
        <div className="bg-topo-dark pointer-events-none absolute inset-0 opacity-80" aria-hidden="true" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_45%_at_88%_0%,hsl(88_62%_66%_/_0.14),transparent_60%)]"
        />
        <div className="relative mx-auto w-full max-w-[440px] animate-fade-up">
          <div className="mb-8 flex items-center justify-between lg:hidden">
            <BrandLogo />
            <span className="rounded-md border border-primary/20 bg-primary/[0.05] px-2.5 py-1 font-mono text-[8.5px] font-semibold uppercase tracking-[0.16em] text-primary">
              Demo
            </span>
          </div>
          <div className="mb-8 hidden items-center justify-between font-mono text-[9px] font-semibold uppercase tracking-[0.2em] text-muted-foreground lg:flex">
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              AgroControl / Portal
            </span>
            <span>ES · {year}</span>
          </div>
          {children}
        </div>
      </main>
    </div>
  );
}
