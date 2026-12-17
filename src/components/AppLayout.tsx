import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Bell,
  ChevronDown,
  Info,
  LogOut,
  Plus,
  ShieldAlert,
  TriangleAlert,
  User as UserIcon,
} from "lucide-react";
import { toast } from "sonner";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { BottomNav } from "@/components/BottomNav";
import { BrandLogo } from "@/components/BrandLogo";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { clearSession, initialsFromName } from "@/lib/auth";
import { useSession } from "@/hooks/use-session";
import { notificationsData } from "@/data/notification_data";
import type { NotificationState } from "@/models/notification_model";

const routeMeta: Record<string, { index: string; section: string; label: string }> = {
  "/dashboard": { index: "01", section: "Principal", label: "Dashboard" },
  "/cultivos": { index: "02", section: "Principal", label: "Control de cultivos" },
  "/riego": { index: "03", section: "Principal", label: "Gestión de riego" },
  "/catalogo": { index: "04", section: "Conocimiento", label: "Catálogo de cultivos" },
  "/recomendaciones": { index: "05", section: "Conocimiento", label: "Recomendaciones" },
  "/comunidad": { index: "06", section: "Conocimiento", label: "Comunidad" },
  "/perfil": { index: "07", section: "Cuenta", label: "Perfil" },
};

const stateStyles: Record<NotificationState, { icon: typeof Info; chip: string; label: string }> = {
  informativo: { icon: Info, chip: "bg-water/10 text-water", label: "Informativo" },
  alerta: { icon: TriangleAlert, chip: "bg-warning/10 text-warning", label: "Alerta" },
  critico: { icon: ShieldAlert, chip: "bg-destructive/10 text-destructive", label: "Crítico" },
};

export function AppLayout({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const user = useSession();
  const current = routeMeta[pathname] ?? { index: "00", section: "AgroControl", label: "Panel" };
  const [unread, setUnread] = useState(notificationsData.length);

  useEffect(() => {
    document.title = `${current.label} · AgroControl`;
  }, [current.label]);

  const handleLogout = () => {
    clearSession();
    toast("Sesión cerrada", { description: "Vuelve pronto a tu huerta." });
    navigate("/");
  };

  return (
    <SidebarProvider>
      <div className="flex min-h-svh w-full bg-background">
        <AppSidebar />
        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-30 flex min-h-16 shrink-0 items-center gap-2 border-b border-border/70 bg-background/85 px-3 pt-[env(safe-area-inset-top)] backdrop-blur-xl sm:gap-3 sm:px-5 md:h-[68px] md:min-h-[68px] md:pt-0 lg:px-8">
            {/* Móvil: marca compacta + título (sin hamburguesa; la navegación vive abajo) */}
            <div className="flex min-w-0 items-center gap-2.5 md:hidden">
              <BrandLogo showText={false} markClassName="h-8 w-8" />
              <div className="min-w-0">
                <div className="font-mono text-[8px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                  AgroControl / {current.index}
                </div>
                <div className="truncate font-display text-[18px] font-semibold leading-none tracking-tight text-foreground">
                  {current.label}
                </div>
              </div>
            </div>

            {/* Escritorio: trigger + migas editoriales */}
            <div className="hidden min-w-0 items-center gap-3 md:flex">
              <SidebarTrigger className="h-11 w-11 shrink-0 rounded-lg border border-border/80 bg-card text-foreground shadow-sm transition hover:bg-accent [&>svg]:size-[18px]" />
              <div className="h-7 w-px bg-border" aria-hidden="true" />
              <div className="min-w-0">
                <div className="flex items-center gap-2 font-mono text-[9px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                  <span className="text-primary">{current.index}</span>
                  <span className="h-px w-4 bg-border" aria-hidden="true" />
                  <span>{current.section}</span>
                </div>
                <div className="truncate font-display text-[19px] font-semibold leading-tight tracking-tight text-foreground">
                  {current.label}
                </div>
              </div>
            </div>

            <div className="ml-auto flex items-center gap-2">
              <Link
                to="/cultivos?nuevo=1"
                className={`${pathname === "/cultivos" ? "hidden" : "hidden lg:inline-flex"} h-11 items-center gap-2 rounded-lg bg-primary px-4 text-[13px] font-semibold text-primary-foreground shadow-glow transition hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2`}
              >
                <Plus className="h-4 w-4" />
                Nuevo lote
              </Link>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button
                    type="button"
                    aria-label={`Notificaciones: ${unread} sin leer`}
                    className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-border/80 bg-card text-foreground shadow-sm transition hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <Bell className="h-[18px] w-[18px]" />
                    {unread > 0 && (
                      <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full border-2 border-background bg-clay px-1 font-mono text-[9px] font-bold leading-none text-clay-foreground">
                        {unread}
                      </span>
                    )}
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="end"
                  className="w-[340px] max-w-[calc(100vw-1.5rem)] rounded-2xl border-border/80 p-0 shadow-lg"
                >
                  <div className="flex items-center justify-between px-4 py-3">
                    <div>
                      <p className="font-display text-[17px] font-semibold leading-none text-foreground">
                        Notificaciones
                      </p>
                      <p className="mt-1 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                        {unread > 0 ? `${unread} novedades de tu huerta` : "Estás al día"}
                      </p>
                    </div>
                    {unread > 0 && (
                      <button
                        type="button"
                        onClick={() => setUnread(0)}
                        className="rounded-lg px-2.5 py-1.5 font-mono text-[9px] font-semibold uppercase tracking-[0.1em] text-primary transition hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        Marcar leídas
                      </button>
                    )}
                  </div>
                  <div className="max-h-[340px] divide-y divide-border/70 overflow-y-auto scrollbar-slim border-t border-border/70">
                    {notificationsData.map((notification) => {
                      const style = stateStyles[notification.estado];
                      const Icon = style.icon;
                      return (
                        <div key={notification.id} className="flex gap-3 px-4 py-3">
                          <span
                            className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${style.chip}`}
                          >
                            <Icon className="h-4 w-4" />
                          </span>
                          <div className="min-w-0">
                            <p className="text-[13px] font-semibold leading-snug text-foreground">
                              {notification.titulo}
                            </p>
                            <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                              {notification.description}
                            </p>
                            <span className="mt-1.5 inline-block font-mono text-[8.5px] font-semibold uppercase tracking-[0.14em] text-muted-foreground/80">
                              {style.label}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </DropdownMenuContent>
              </DropdownMenu>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button
                    type="button"
                    aria-label="Menú de usuario"
                    className="flex h-11 items-center gap-2 rounded-xl border border-border/80 bg-card p-1 pr-1.5 shadow-sm transition hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:pr-2.5"
                  >
                    <Avatar className="h-8 w-8 rounded-lg">
                      <AvatarFallback className="rounded-lg bg-lime-300 text-[11px] font-bold text-emerald-950">
                        {initialsFromName(user.name)}
                      </AvatarFallback>
                    </Avatar>
                    <span className="hidden max-w-[110px] truncate text-[13px] font-semibold text-foreground md:block">
                      {user.name.split(" ")[0]}
                    </span>
                    <ChevronDown className="hidden h-4 w-4 text-muted-foreground sm:block" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-60 rounded-2xl border-border/80 shadow-lg">
                  <DropdownMenuLabel className="font-normal">
                    <p className="truncate text-sm font-semibold text-foreground">{user.name}</p>
                    <p className="truncate font-mono text-[9px] uppercase tracking-[0.04em] text-muted-foreground">
                      {user.email}
                    </p>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={() => navigate("/perfil")}
                    className="h-10 cursor-pointer gap-2.5 rounded-lg text-[13px] font-medium"
                  >
                    <UserIcon className="h-4 w-4 text-muted-foreground" />
                    Mi perfil
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={handleLogout}
                    className="h-10 cursor-pointer gap-2.5 rounded-lg text-[13px] font-medium text-destructive focus:bg-destructive/10 focus:text-destructive"
                  >
                    <LogOut className="h-4 w-4" />
                    Cerrar sesión
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </header>

          <main className="flex-1">
            <div className="mx-auto w-full max-w-[1320px] px-4 pb-[calc(7.5rem+env(safe-area-inset-bottom))] pt-5 sm:px-6 sm:pt-6 md:pb-14 lg:px-8 lg:pt-8">
              {children}
            </div>
          </main>
        </div>
      </div>
      <BottomNav />
    </SidebarProvider>
  );
}
