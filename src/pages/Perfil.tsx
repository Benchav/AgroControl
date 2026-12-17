import { useState } from "react";
import {
  Bell,
  CalendarDays,
  Camera,
  Droplets,
  Loader2,
  Lock,
  Mail,
  MapPin,
  MessageSquare,
  ShieldAlert,
  Sparkles,
  User,
} from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/motion/Reveal";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Switch } from "@/components/ui/switch";
import { plantsData } from "@/data/plants_data";
import { initialsFromName, updateSession } from "@/lib/auth";
import { useSession } from "@/hooks/use-session";
import { cn } from "@/lib/utils";

type ProfileErrors = { nombre?: string; correo?: string; ubicacion?: string };
type PassErrors = { actual?: string; nueva?: string; confirmar?: string };
type NotifKey = "riego" | "cosecha" | "plagas" | "comunidad";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const notificaciones: {
  key: NotifKey;
  icon: typeof Droplets;
  titulo: string;
  descripcion: string;
  chip: string;
}[] = [
  {
    key: "riego",
    icon: Droplets,
    titulo: "Alertas de riego",
    descripcion: "Recibe avisos cuando sea momento de regar.",
    chip: "bg-water/10 text-water",
  },
  {
    key: "cosecha",
    icon: CalendarDays,
    titulo: "Alertas de cosecha",
    descripcion: "Te avisamos cuando se acerque el momento de cosechar.",
    chip: "bg-primary/10 text-primary",
  },
  {
    key: "plagas",
    icon: ShieldAlert,
    titulo: "Plagas y enfermedades",
    descripcion: "Notificaciones sobre problemas detectados en tus lotes.",
    chip: "bg-warning/10 text-warning",
  },
  {
    key: "comunidad",
    icon: MessageSquare,
    titulo: "Mensajes de la comunidad",
    descripcion: "Nuevas respuestas o menciones en el chat.",
    chip: "bg-success/10 text-success",
  },
];

export default function Perfil() {
  const user = useSession();

  const [form, setForm] = useState({
    nombre: user.name,
    correo: user.email,
    ubicacion: user.location,
  });
  const [formErrors, setFormErrors] = useState<ProfileErrors>({});
  const [savingProfile, setSavingProfile] = useState(false);

  const [notifs, setNotifs] = useState<Record<NotifKey, boolean>>({
    riego: true,
    cosecha: true,
    plagas: true,
    comunidad: false,
  });

  const [pass, setPass] = useState({ actual: "", nueva: "", confirmar: "" });
  const [passErrors, setPassErrors] = useState<PassErrors>({});
  const [savingPass, setSavingPass] = useState(false);

  const stats = [
    { label: "Lotes activos", value: String(plantsData.length) },
    { label: "Kg cosechados", value: "156" },
    { label: "Litros ahorrados", value: (4230).toLocaleString("es-ES") },
    { label: "Días de uso", value: "89" },
  ];

  const setProfileField = (field: keyof typeof form, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setFormErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSaveProfile = async (event: React.FormEvent) => {
    event.preventDefault();
    const next: ProfileErrors = {};
    if (!form.nombre.trim()) next.nombre = "El nombre es obligatorio.";
    const correo = form.correo.trim().toLowerCase();
    if (!correo) next.correo = "El correo es obligatorio.";
    else if (!emailRegex.test(correo)) next.correo = "Introduce un correo válido.";
    if (!form.ubicacion.trim()) next.ubicacion = "La ubicación es obligatoria.";
    setFormErrors(next);
    if (Object.keys(next).length > 0) return;

    setSavingProfile(true);
    await new Promise((resolve) => setTimeout(resolve, 500));
    updateSession({
      name: form.nombre.trim(),
      email: correo,
      location: form.ubicacion.trim(),
    });
    setForm({ nombre: form.nombre.trim(), correo, ubicacion: form.ubicacion.trim() });
    setSavingProfile(false);
    toast.success("Perfil actualizado", {
      description: "Tus datos se guardaron en este navegador.",
    });
  };

  const setPassField = (field: keyof typeof pass, value: string) => {
    setPass((prev) => ({ ...prev, [field]: value }));
    setPassErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleChangePassword = async (event: React.FormEvent) => {
    event.preventDefault();
    const next: PassErrors = {};
    if (!pass.actual) next.actual = "Escribe tu contraseña actual.";
    if (!pass.nueva) next.nueva = "Escribe una nueva contraseña.";
    else if (pass.nueva.length < 8) next.nueva = "Usa al menos 8 caracteres.";
    if (pass.confirmar !== pass.nueva) next.confirmar = "Las contraseñas no coinciden.";
    setPassErrors(next);
    if (Object.keys(next).length > 0) return;

    setSavingPass(true);
    await new Promise((resolve) => setTimeout(resolve, 600));
    setSavingPass(false);
    setPass({ actual: "", nueva: "", confirmar: "" });
    toast.success("Contraseña actualizada", {
      description: "En esta demo no se almacena una contraseña real.",
    });
  };

  return (
    <div className="space-y-6 lg:space-y-7">
      <PageHeader
        index="07"
        eyebrow="Cuenta"
        title="Mi perfil"
        description="Gestiona tu información personal, tus notificaciones y la seguridad de tu cuenta."
      />

      {/* Cabecera de perfil */}
      <Reveal>
        <Card className="overflow-hidden rounded-3xl border-border/80 shadow-card">
          <div className="brand-mesh relative h-28 sm:h-32">
            <div className="field-lines pointer-events-none absolute inset-0" aria-hidden="true" />
            <div className="bg-topo-light pointer-events-none absolute inset-0" aria-hidden="true" />
            <svg
              aria-hidden="true"
              viewBox="0 0 300 300"
              className="pointer-events-none absolute -right-8 -top-16 h-56 w-56 text-white/15"
              fill="none"
            >
              <circle cx="150" cy="150" r="120" stroke="currentColor" strokeWidth="1.2" />
              <circle cx="150" cy="150" r="85" stroke="currentColor" strokeWidth="1.2" />
              <circle cx="150" cy="150" r="50" stroke="currentColor" strokeWidth="1.2" />
            </svg>
          </div>
          <CardContent className="relative px-5 pb-6 pt-0 sm:px-7">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
                <div className="relative -mt-10 w-fit">
                  <Avatar className="h-24 w-24 border-4 border-card shadow-lg">
                    <AvatarFallback className="bg-lime-300 font-display text-2xl font-semibold text-emerald-950">
                      {initialsFromName(user.name)}
                    </AvatarFallback>
                  </Avatar>
                  <button
                    type="button"
                    onClick={() =>
                      toast.info("Modo demo", {
                        description: "La carga de fotos no está disponible en esta demo.",
                      })
                    }
                    aria-label="Cambiar foto de perfil"
                    className="absolute -bottom-1 -right-1 flex h-10 w-10 items-center justify-center rounded-full border-2 border-card bg-primary text-primary-foreground shadow-md transition hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <Camera className="h-4 w-4" />
                  </button>
                </div>
                <div className="min-w-0 pb-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground">
                      {user.name}
                    </h2>
                    <Badge
                      variant="outline"
                      className="rounded-full border-primary/15 bg-primary/[0.05] px-2.5 py-1 text-[10.5px] font-semibold text-primary"
                    >
                      <Sparkles className="mr-1 h-3 w-3" />
                      Cuenta demo
                    </Badge>
                  </div>
                  <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[9.5px] font-medium uppercase tracking-[0.06em] text-muted-foreground">
                    <span className="flex items-center gap-1.5">
                      <Mail className="h-3.5 w-3.5" />
                      {user.email}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5" />
                      {user.location}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex w-full gap-2 pb-1 sm:w-auto">
                <div className="flex-1 rounded-lg border border-border/70 bg-muted/35 px-3.5 py-2 text-center sm:flex-none">
                  <p className="font-display text-lg font-semibold leading-none text-foreground">
                    {plantsData.length}
                  </p>
                  <p className="mt-1.5 font-mono text-[8px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                    Lotes
                  </p>
                </div>
                <div className="flex-1 rounded-lg border border-border/70 bg-muted/35 px-3.5 py-2 text-center sm:flex-none">
                  <p className="font-display text-lg font-semibold leading-none text-foreground">89</p>
                  <p className="mt-1.5 font-mono text-[8px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                    Días
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </Reveal>

      <div className="grid gap-5 lg:grid-cols-3">
        {/* Información personal */}
        <Reveal>
          <Card className="h-full rounded-2xl border-border/80 shadow-card">
            <CardHeader>
              <CardTitle className="font-display text-xl font-semibold tracking-tight">
                Información personal
              </CardTitle>
              <CardDescription>Estos datos se muestran en tu cuenta.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSaveProfile} noValidate className="space-y-4">
                <div>
                  <Label htmlFor="perfil-nombre" className="mb-1.5 flex items-center gap-1.5 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    <User className="h-3.5 w-3.5 text-muted-foreground" />
                    Nombre completo
                  </Label>
                  <Input
                    id="perfil-nombre"
                    autoComplete="name"
                    value={form.nombre}
                    onChange={(e) => setProfileField("nombre", e.target.value)}
                    aria-invalid={!!formErrors.nombre}
                    className={cn("h-11 rounded-lg", formErrors.nombre && "border-destructive")}
                  />
                  {formErrors.nombre && (
                    <p className="mt-1.5 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-destructive">
                      {formErrors.nombre}
                    </p>
                  )}
                </div>

                <div>
                  <Label htmlFor="perfil-correo" className="mb-1.5 flex items-center gap-1.5 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    <Mail className="h-3.5 w-3.5 text-muted-foreground" />
                    Correo electrónico
                  </Label>
                  <Input
                    id="perfil-correo"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    value={form.correo}
                    onChange={(e) => setProfileField("correo", e.target.value)}
                    aria-invalid={!!formErrors.correo}
                    className={cn("h-11 rounded-lg", formErrors.correo && "border-destructive")}
                  />
                  {formErrors.correo && (
                    <p className="mt-1.5 text-xs font-medium text-destructive">{formErrors.correo}</p>
                  )}
                </div>

                <div>
                  <Label htmlFor="perfil-ubicacion" className="mb-1.5 flex items-center gap-1.5 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    <MapPin className="h-3.5 w-3.5 text-muted-foreground" />
                    Ubicación
                  </Label>
                  <Input
                    id="perfil-ubicacion"
                    autoComplete="address-level2"
                    value={form.ubicacion}
                    onChange={(e) => setProfileField("ubicacion", e.target.value)}
                    aria-invalid={!!formErrors.ubicacion}
                    className={cn("h-11 rounded-lg", formErrors.ubicacion && "border-destructive")}
                  />
                  {formErrors.ubicacion && (
                    <p className="mt-1.5 text-xs font-medium text-destructive">{formErrors.ubicacion}</p>
                  )}
                </div>

                <div className="flex flex-col-reverse gap-2 pt-1 sm:flex-row sm:justify-end">
                  <Button
                    type="button"
                    variant="outline"
                    className="h-11 rounded-lg px-4 text-[13px] font-semibold"
                    onClick={() => {
                      setForm({ nombre: user.name, correo: user.email, ubicacion: user.location });
                      setFormErrors({});
                    }}
                  >
                    Cancelar
                  </Button>
                  <Button
                    type="submit"
                    disabled={savingProfile}
                    className="h-11 rounded-lg px-5 text-[13px] font-semibold"
                  >
                    {savingProfile && <Loader2 className="h-4 w-4 animate-spin" />}
                    Guardar cambios
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </Reveal>

        {/* Notificaciones */}
        <Reveal delay={80} className="lg:col-span-2">
          <Card className="h-full rounded-2xl border-border/80 shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-display text-xl font-semibold tracking-tight">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Bell className="h-[18px] w-[18px]" />
                </span>
                Notificaciones
              </CardTitle>
              <CardDescription>Elige qué avisos quieres recibir de tu huerta.</CardDescription>
            </CardHeader>
            <CardContent className="divide-y divide-border/60">
              {notificaciones.map((item) => (
                <div
                  key={item.key}
                  className="flex items-center justify-between gap-4 py-3.5 first:pt-0 last:pb-0"
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={cn(
                        "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl",
                        item.chip,
                      )}
                    >
                      <item.icon className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-foreground">{item.titulo}</p>
                      <p className="mt-0.5 text-[13px] text-muted-foreground">{item.descripcion}</p>
                    </div>
                  </div>
                  <Switch
                    checked={notifs[item.key]}
                    onCheckedChange={(checked) =>
                      setNotifs((prev) => ({ ...prev, [item.key]: checked }))
                    }
                    aria-label={item.titulo}
                    className="shrink-0"
                  />
                </div>
              ))}
              <p className="pt-3.5 text-xs text-muted-foreground">
                Los cambios se aplican al instante en esta demo.
              </p>
            </CardContent>
          </Card>
        </Reveal>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        {/* Seguridad */}
        <Reveal className="lg:col-span-2">
          <Card className="h-full rounded-2xl border-border/80 shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-display text-xl font-semibold tracking-tight">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-water/10 text-water">
                  <Lock className="h-[18px] w-[18px]" />
                </span>
                Seguridad
              </CardTitle>
              <CardDescription>Actualiza tu contraseña de acceso.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleChangePassword} noValidate className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <Label htmlFor="pass-actual" className="mb-1.5 block font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                      Contraseña actual
                    </Label>
                    <Input
                      id="pass-actual"
                      type="password"
                      autoComplete="current-password"
                      placeholder="••••••••"
                      value={pass.actual}
                      onChange={(e) => setPassField("actual", e.target.value)}
                      aria-invalid={!!passErrors.actual}
                      className={cn("h-11 rounded-lg", passErrors.actual && "border-destructive")}
                    />
                    {passErrors.actual && (
                      <p className="mt-1.5 text-xs font-medium text-destructive">{passErrors.actual}</p>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="pass-nueva" className="mb-1.5 block font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                      Nueva contraseña
                    </Label>
                    <Input
                      id="pass-nueva"
                      type="password"
                      autoComplete="new-password"
                      placeholder="Mín. 8 caracteres"
                      value={pass.nueva}
                      onChange={(e) => setPassField("nueva", e.target.value)}
                      aria-invalid={!!passErrors.nueva}
                      className={cn("h-11 rounded-lg", passErrors.nueva && "border-destructive")}
                    />
                    {passErrors.nueva && (
                      <p className="mt-1.5 text-xs font-medium text-destructive">{passErrors.nueva}</p>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="pass-confirmar" className="mb-1.5 block font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                      Confirmar nueva
                    </Label>
                    <Input
                      id="pass-confirmar"
                      type="password"
                      autoComplete="new-password"
                      placeholder="Repite la nueva"
                      value={pass.confirmar}
                      onChange={(e) => setPassField("confirmar", e.target.value)}
                      aria-invalid={!!passErrors.confirmar}
                      className={cn("h-11 rounded-lg", passErrors.confirmar && "border-destructive")}
                    />
                    {passErrors.confirmar && (
                      <p className="mt-1.5 text-xs font-medium text-destructive">{passErrors.confirmar}</p>
                    )}
                  </div>
                </div>

                <div className="flex flex-col-reverse gap-3 border-t border-border/70 pt-4 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs text-muted-foreground">
                    Demo: no se almacena una contraseña real.
                  </p>
                  <Button
                    type="submit"
                    disabled={savingPass}
                    className="h-11 rounded-lg px-5 text-[13px] font-semibold"
                  >
                    {savingPass ? <Loader2 className="h-4 w-4 animate-spin" /> : <Lock className="h-4 w-4" />}
                    Cambiar contraseña
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </Reveal>

        {/* Estadísticas */}
        <Reveal delay={80}>
          <Card className="h-full rounded-2xl border-border/80 shadow-card">
            <CardHeader>
              <CardTitle className="font-display text-xl font-semibold tracking-tight">
                Estadísticas de la cuenta
              </CardTitle>
              <CardDescription>Tu actividad en AgroControl.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-lg border border-border/80 bg-muted/35 p-4"
                  >
                    <p className="font-display text-2xl font-semibold leading-none tracking-tight text-foreground">
                      {stat.value}
                    </p>
                    <p className="mt-2 font-mono text-[8px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </Reveal>
      </div>
    </div>
  );
}
