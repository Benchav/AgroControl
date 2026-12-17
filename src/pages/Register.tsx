import React, { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Eye, EyeOff, Loader2, Lock, Mail, Sparkles, User } from "lucide-react";
import { toast } from "sonner";
import { AuthShell } from "@/components/auth/AuthShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { saveSession } from "@/lib/auth";

type FormState = {
  nombre: string;
  correo: string;
  password: string;
  confirmar: string;
  acepto: boolean;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function passwordStrength(password: string) {
  let score = 0;
  if (password.length >= 8) score += 1;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score += 1;
  if (/\d/.test(password) || /[^A-Za-z0-9]/.test(password)) score += 1;
  return score;
}

const strengthMeta = [
  { label: "Muy corta", color: "bg-destructive", text: "text-destructive" },
  { label: "Débil", color: "bg-destructive", text: "text-destructive" },
  { label: "Aceptable", color: "bg-warning", text: "text-warning" },
  { label: "Fuerte", color: "bg-success", text: "text-success" },
];

export default function RegistroUsuario({ onSuccess }: { onSuccess?: (data: FormState) => void }) {
  const [form, setForm] = useState<FormState>({
    nombre: "",
    correo: "",
    password: "",
    confirmar: "",
    acepto: false,
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const strength = useMemo(() => passwordStrength(form.password), [form.password]);
  const strengthInfo = strengthMeta[form.password ? strength : 0];

  const setField = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const validate = (): boolean => {
    const next: FormErrors = {};
    if (!form.nombre.trim()) next.nombre = "El nombre es obligatorio.";
    const correo = form.correo.trim().toLowerCase();
    if (!correo) next.correo = "El correo es obligatorio.";
    else if (!emailRegex.test(correo)) next.correo = "Introduce un correo válido.";
    if (!form.password) next.password = "La contraseña es obligatoria.";
    else if (form.password.length < 8) next.password = "Usa al menos 8 caracteres.";
    if (form.confirmar !== form.password) next.confirmar = "Las contraseñas no coinciden.";
    if (!form.acepto) next.acepto = "Debes aceptar los términos para continuar.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 800));
      const user = saveSession({
        email: form.correo,
        name: form.nombre,
        remember: true,
      });
      onSuccess?.(form);
      toast.success("Cuenta creada", {
        description: `Todo listo, ${user.name}. Explora tu nueva huerta.`,
      });
      navigate("/dashboard");
    } catch {
      toast.error("No se pudo crear la cuenta", {
        description: "Intenta de nuevo en unos segundos.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthShell>
      <div className="mb-6 hidden items-center gap-3 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground lg:flex">
        <span className="text-primary">02</span>
        <span className="h-px w-7 bg-border" aria-hidden="true" />
        <span>Nueva cuenta</span>
      </div>

      <h1 className="font-display text-[2.35rem] font-semibold leading-[0.95] tracking-[-0.02em] text-foreground sm:text-[2.85rem]">
        Crea tu <span className="italic text-primary">cuenta.</span>
      </h1>
      <p className="mt-3.5 text-[15px] leading-relaxed text-muted-foreground">
        Empieza a gestionar tus cultivos, tu riego y tus recomendaciones en un solo lugar.
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-4">
        <div>
          <label htmlFor="nombre" className="mb-1.5 block font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
            Nombre completo
          </label>
          <div className="relative">
            <User
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-muted-foreground"
            />
            <Input
              id="nombre"
              autoComplete="name"
              value={form.nombre}
              onChange={(e) => setField("nombre", e.target.value)}
              placeholder="Ej. María García"
              aria-invalid={!!errors.nombre}
              className={`h-12 rounded-lg border-border/80 bg-card pl-11 text-[15px] shadow-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/25 focus-visible:ring-offset-0 ${
                errors.nombre ? "border-destructive" : ""
              }`}
            />
          </div>
          {errors.nombre && <p className="mt-1.5 text-[13px] font-medium text-destructive">{errors.nombre}</p>}
        </div>

        <div>
          <label htmlFor="correo" className="mb-1.5 block font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
            Correo electrónico
          </label>
          <div className="relative">
            <Mail
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-muted-foreground"
            />
            <Input
              id="correo"
              type="email"
              inputMode="email"
              autoComplete="email"
              value={form.correo}
              onChange={(e) => setField("correo", e.target.value)}
              placeholder="tu@correo.com"
              aria-invalid={!!errors.correo}
              className={`h-12 rounded-lg border-border/80 bg-card pl-11 text-[15px] shadow-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/25 focus-visible:ring-offset-0 ${
                errors.correo ? "border-destructive" : ""
              }`}
            />
          </div>
          {errors.correo && <p className="mt-1.5 text-[13px] font-medium text-destructive">{errors.correo}</p>}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="password" className="mb-1.5 block font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              Contraseña
            </label>
            <div className="relative">
              <Lock
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-muted-foreground"
              />
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                value={form.password}
                onChange={(e) => setField("password", e.target.value)}
                placeholder="Mín. 8 caracteres"
                aria-invalid={!!errors.password}
                className={`h-12 rounded-lg border-border/80 bg-card pl-11 pr-11 text-[15px] shadow-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/25 focus-visible:ring-offset-0 ${
                  errors.password ? "border-destructive" : ""
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? "Ocultar contraseñas" : "Mostrar contraseñas"}
                aria-pressed={showPassword}
                className="absolute right-1 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-lg text-muted-foreground transition hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <div>
            <label htmlFor="confirmar" className="mb-1.5 block font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              Confirmar contraseña
            </label>
            <div className="relative">
              <Lock
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-muted-foreground"
              />
              <Input
                id="confirmar"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                value={form.confirmar}
                onChange={(e) => setField("confirmar", e.target.value)}
                placeholder="Repite la clave"
                aria-invalid={!!errors.confirmar}
                className={`h-12 rounded-lg border-border/80 bg-card pl-11 text-[15px] shadow-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/25 focus-visible:ring-offset-0 ${
                  errors.confirmar ? "border-destructive" : ""
                }`}
              />
            </div>
          </div>
        </div>

        {(errors.password || errors.confirmar) && (
          <p className="text-[13px] font-medium text-destructive">{errors.password || errors.confirmar}</p>
        )}

        {form.password.length > 0 && !errors.password && (
          <div className="flex items-center gap-3">
            <div className="flex flex-1 gap-1.5" aria-hidden="true">
              {[0, 1, 2].map((index) => (
                <span
                  key={index}
                  className={`h-1.5 flex-1 rounded-full transition-colors ${
                    strength > index ? strengthInfo.color : "bg-muted"
                  }`}
                />
              ))}
            </div>
            <span className={`font-mono text-[9px] font-semibold uppercase tracking-[0.1em] ${strengthInfo.text}`}>
              {strengthInfo.label}
            </span>
          </div>
        )}

        <div>
          <label htmlFor="acepto" className="flex cursor-pointer items-start gap-2.5 text-[12.5px] leading-relaxed text-muted-foreground">
            <input
              id="acepto"
              type="checkbox"
              checked={form.acepto}
              onChange={(e) => setField("acepto", e.target.checked)}
              aria-invalid={!!errors.acepto}
              className="mt-0.5 h-[18px] w-[18px] shrink-0 cursor-pointer rounded border-input accent-primary"
            />
            <span>
              Acepto los{" "}
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  toast.info("Documento de demostración", {
                    description: "Los términos son ilustrativos en esta demo.",
                  });
                }}
                className="font-semibold text-primary underline underline-offset-2"
              >
                términos y condiciones
              </button>{" "}
              y la política de privacidad de AgroControl.
            </span>
          </label>
          {errors.acepto && <p className="mt-1.5 text-[13px] font-medium text-destructive">{errors.acepto}</p>}
        </div>

        <Button
          type="submit"
          disabled={submitting}
          className="group mt-1 h-12 w-full rounded-xl text-[15px] font-semibold shadow-glow transition active:scale-[0.99]"
        >
          {submitting ? (
            <>
              <Loader2 className="h-[18px] w-[18px] animate-spin" />
              Creando tu cuenta…
            </>
          ) : (
            <>
              Crear mi cuenta
              <ArrowRight className="h-[18px] w-[18px] transition-transform group-hover:translate-x-0.5" />
            </>
          )}
        </Button>
      </form>

      <div className="mt-5 rounded-xl border border-dashed border-primary/25 bg-primary/[0.035] px-4 py-3.5">
        <div className="flex items-center gap-2 font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-primary">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          Ficha demo
        </div>
        <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted-foreground">
          No se envían datos reales; tu cuenta se guarda solo en este navegador.
        </p>
      </div>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        ¿Ya tienes una cuenta?{" "}
        <Link
          to="/"
          className="rounded font-semibold text-primary underline-offset-4 transition hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          Inicia sesión
        </Link>
      </p>
    </AuthShell>
  );
}
