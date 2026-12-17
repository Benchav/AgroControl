import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  useEffect(() => {
    document.title = "Página no encontrada · AgroControl";
  }, []);

  return (
    <div className="brand-mesh relative flex min-h-svh flex-col items-center justify-center overflow-hidden px-5 py-12 text-white">
      <div className="field-lines pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="bg-topo-light pointer-events-none absolute inset-0" aria-hidden="true" />
      <svg
        aria-hidden="true"
        viewBox="0 0 600 600"
        className="pointer-events-none absolute -bottom-32 -right-32 h-[520px] w-[520px] text-lime-200/15"
        fill="none"
      >
        <circle cx="300" cy="300" r="260" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="300" cy="300" r="200" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="300" cy="300" r="140" stroke="currentColor" strokeWidth="1.2" />
        <path d="M40 420C140 360 220 380 300 300s160-120 260-160" stroke="currentColor" strokeWidth="1.2" />
      </svg>

      <div className="relative animate-fade-up text-center">
        <div className="mb-8 inline-flex items-center gap-2 font-mono text-[9px] font-semibold uppercase tracking-[0.22em] text-white/55">
          <span className="text-lime-300">Error de ruta</span>
          <span className="h-px w-5 bg-white/20" aria-hidden="true" />
          AgroControl
        </div>
        <div>
          <BrandLogo tone="light" subtitle markClassName="h-11 w-11" className="justify-center" />
        </div>
        <p className="mt-10 font-display text-7xl font-semibold italic leading-none text-lime-300 sm:text-8xl">404</p>
        <h1 className="mt-5 font-display text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          Esta parcela no existe
        </h1>
        <p className="mx-auto mt-3 max-w-md text-[15px] leading-relaxed text-white/75">
          La página que buscas no está en tu huerta. Vuelve al panel para seguir gestionando tus
          cultivos.
        </p>
        <Button
          asChild
          className="mt-8 h-12 rounded-lg bg-white px-5 text-[14px] font-bold text-primary shadow-lg hover:bg-lime-50"
        >
          <Link to="/dashboard">
            <ArrowLeft className="h-4 w-4" />
            Volver al dashboard
          </Link>
        </Button>
        <p className="mt-6 font-mono text-[9px] uppercase tracking-[0.18em] text-white/45">
          AgroControl · Demo
        </p>
      </div>
    </div>
  );
};

export default NotFound;
