import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Eye, EyeOff, Loader2, Lock, Mail, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { AuthShell } from "@/components/auth/AuthShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { saveSession } from "@/lib/auth";

type Props = {
  onSuccess?: (token: string) => void;
};

type Errors = { email?: string; password?: string; global?: string };

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Loguin({ onSuccess }: Props) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const validate = () => {
    const next: Errors = {};
    const normalizedEmail = email.trim().toLowerCase();
    if (!normalizedEmail) next.email = "El correo es obligatorio.";
    else if (!emailRegex.test(normalizedEmail)) next.email = "Introduce un correo válido.";
    if (!password) next.password = "La contraseña es obligatoria.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (ev?: React.FormEvent) => {
    ev?.preventDefault();
    setErrors({});
    if (!validate()) return;

    setLoading(true);
    try {
      const normalizedEmail = email.trim().toLowerCase();
      await new Promise((resolve) => setTimeout(resolve, 700));
      const user = saveSession({ email: normalizedEmail, remember });
      const token = remember ? localStorage.getItem("auth_token") : sessionStorage.getItem("auth_token");
      onSuccess?.(token ?? "demo-token");
      toast.success(`Hola, ${user.name}`, {
        description: "Tu huerta te estaba esperando.",
      });
      navigate("/dashboard");
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Error al iniciar sesión. Intenta de nuevo.";
      setErrors({ global: message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell>
      <div className="mb-6 hidden items-center gap-3 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground lg:flex">
        <span className="text-primary">01</span>
        <span className="h-px w-7 bg-border" aria-hidden="true" />
        <span>Acceso a la huerta</span>
      </div>

      <h1 className="font-display text-[2.35rem] font-semibold leading-[0.95] tracking-[-0.02em] text-foreground sm:text-[2.85rem]">
        Bienvenido <span className="italic text-primary">de nuevo.</span>
      </h1>
      <p className="mt-3.5 text-[15px] leading-relaxed text-muted-foreground">
        Inicia sesión para ver el estado de tus cultivos, tu riego y tus recomendaciones.
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-4">
        <div>
          <label htmlFor="email" className="mb-1.5 block font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
            Correo electrónico
          </label>
          <div className="relative">
            <Mail
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-muted-foreground"
            />
            <Input
              id="email"
              type="email"
              autoComplete="email"
              inputMode="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="tu@correo.com"
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "email-error" : undefined}
              className={`h-12 rounded-lg border-border/80 bg-card pl-11 pr-4 text-[15px] shadow-none transition focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/25 focus-visible:ring-offset-0 ${
                errors.email
                  ? "border-destructive focus-visible:border-destructive focus-visible:ring-destructive/20"
                  : ""
              }`}
            />
          </div>
          {errors.email && (
            <p id="email-error" className="mt-1.5 text-[13px] font-medium text-destructive">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <label htmlFor="password" className="mb-1.5 block font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              Contraseña
            </label>
            <button
              type="button"
              onClick={() =>
                toast.info("Modo demo", {
                  description: "La recuperación de contraseña no está activa. Usa cualquier correo válido.",
                })
              }
              className="rounded font-mono text-[9.5px] font-semibold uppercase tracking-[0.08em] text-primary underline-offset-4 transition hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              ¿Olvidaste tu contraseña?
            </button>
          </div>
          <div className="relative">
            <Lock
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-muted-foreground"
            />
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Escribe tu contraseña"
              aria-invalid={!!errors.password}
              aria-describedby={errors.password ? "password-error" : undefined}
              className={`h-12 rounded-lg border-border/80 bg-card pl-11 pr-14 text-[15px] shadow-none transition focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/25 focus-visible:ring-offset-0 ${
                errors.password
                  ? "border-destructive focus-visible:border-destructive focus-visible:ring-destructive/20"
                  : ""
              }`}
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
              aria-pressed={showPassword}
              className="absolute right-0.5 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-lg text-muted-foreground transition hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {showPassword ? <EyeOff className="h-[18px] w-[18px]" /> : <Eye className="h-[18px] w-[18px]" />}
            </button>
          </div>
          {errors.password && (
            <p id="password-error" className="mt-1.5 text-[13px] font-medium text-destructive">
              {errors.password}
            </p>
          )}
        </div>

        <div className="flex items-center justify-between pt-0.5">
          <label htmlFor="remember" className="flex min-h-[44px] cursor-pointer items-center gap-2.5 text-sm text-muted-foreground">
            <input
              id="remember"
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
              className="h-[18px] w-[18px] cursor-pointer rounded border-input accent-primary"
            />
            Mantener mi sesión abierta
          </label>
        </div>

        {errors.global && (
          <p
            role="alert"
            className="rounded-xl border border-destructive/25 bg-destructive/5 px-3.5 py-2.5 text-[13px] font-medium text-destructive"
          >
            {errors.global}
          </p>
        )}

        <Button
          type="submit"
          disabled={loading}
          className="group mt-2 h-12 w-full rounded-xl text-[15px] font-semibold shadow-glow transition active:scale-[0.99]"
        >
          {loading ? (
            <>
              <Loader2 className="h-[18px] w-[18px] animate-spin" />
              Iniciando sesión…
            </>
          ) : (
            <>
              Iniciar sesión
              <ArrowRight className="h-[18px] w-[18px] transition-transform group-hover:translate-x-0.5" />
            </>
          )}
        </Button>
      </form>

      <div className="mt-6 rounded-xl border border-dashed border-primary/25 bg-primary/[0.035] px-4 py-3.5">
        <div className="flex items-center gap-2 font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-primary">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          Ficha demo
        </div>
        <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted-foreground">
          Entra con cualquier correo válido y cualquier contraseña. No se solicita información real.
        </p>
      </div>

      <p className="mt-7 text-center text-sm text-muted-foreground">
        ¿No tienes cuenta?{" "}
        <Link
          to="/registro"
          className="rounded font-semibold text-primary underline-offset-4 transition hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          Crea tu cuenta
        </Link>
      </p>
    </AuthShell>
  );
}
