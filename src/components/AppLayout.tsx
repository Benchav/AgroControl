import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Bell,
  ChevronDown,
  Info,
  LogOut,
  ShieldAlert,
  TriangleAlert,
  User as UserIcon,
} from "lucide-react";
import { toast } from "sonner";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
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

const routeMeta: Record<string, { section: string; label: string }> = {
  "/dashboard": { section: "Principal", label: "Dashboard" },
  "/cultivos": { section: "Principal", label: "Control de cultivos" },
  "/riego": { section: "Principal", label: "Gestión de riego" },
  "/catalogo": { section: "Conocimiento", label: "Catálogo de cultivos" },
  "/recomendaciones": { section: "Conocimiento", label: "Recomendaciones" },
  "/comunidad": { section: "Conocimiento", label: "Comunidad" },
  "/perfil": { section: "Cuenta", label: "Perfil" },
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
  const current = routeMeta[pathname] ?? { section: "AgroControl", label: "Panel" };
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
          <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center gap-2 border-b border-border/70 bg-background/80 px-3 backdrop-blur-xl sm:gap-3 sm:px-5 lg:px-8">
            <SidebarTrigger className="h-11 w-11 shrink-0 rounded-xl border border-border/70 bg-card text-foreground shadow-sm transition hover:bg-accent [&>svg]:size-[18px]" />
            <div className="hidden h-6 w-px bg-border sm:block" aria-hidden="true" />
            <div className="min-w-0">
              <div className="hidden text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground sm:block">
                {current.section}
              </div>
              <div className="truncate text-sm font-semibold text-foreground sm:text-[15px]">
                {current.label}
              </div>
            </div>

            <div className="ml-auto flex items-center gap-2">
              <Link
                to="/cultivos?nuevo=1"
                className={`${pathname === "/cultivos" ? "hidden" : "hidden lg:inline-flex"} h-11 items-center gap-2 rounded-xl bg-primary px-4 text-[13px] font-semibold text-primary-foreground shadow-glow transition hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2`}
              >
                Nuevo lote
              </Link>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button
                    type="button"
                    aria-label={`Notificaciones: ${unread} sin leer`}
                    className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-border/70 bg-card text-foreground shadow-sm transition hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <Bell className="h-[18px] w-[18px]" />
                    {unread > 0 && (
                      <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full border-2 border-background bg-warning px-1 text-[10px] font-bold leading-none text-warning-foreground">
                        {unread}
                      </span>
                    )}
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="end"
                  className="w-[340px] max-w-[calc(100vw-1.5rem)] rounded-2xl border-border/70 p-0 shadow-lg"
                >
                  <div className="flex items-center justify-between px-4 py-3">
                    <div>
                      <p className="text-sm font-semibold text-foreground">Notificaciones</p>
                      <p className="text-xs text-muted-foreground">
                        {unread > 0 ? `${unread} novedades de tu huerta` : "Estás al día"}
                      </p>
                    </div>
                    {unread > 0 && (
                      <button
                        type="button"
                        onClick={() => setUnread(0)}
                        className="rounded-lg px-2.5 py-1.5 text-xs font-semibold text-primary transition hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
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
                            <span className="mt-1.5 inline-block text-[10px] font-bold uppercase tracking-[0.12em] text-muted-foreground/80">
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
                    className="flex h-11 items-center gap-2 rounded-xl border border-border/70 bg-card p-1 pr-1.5 shadow-sm transition hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:pr-2.5"
                  >
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="bg-lime-300 text-[11px] font-bold text-emerald-950">
                        {initialsFromName(user.name)}
                      </AvatarFallback>
                    </Avatar>
                    <span className="hidden max-w-[110px] truncate text-[13px] font-semibold text-foreground md:block">
                      {user.name.split(" ")[0]}
                    </span>
                    <ChevronDown className="hidden h-4 w-4 text-muted-foreground sm:block" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-60 rounded-2xl border-border/70 shadow-lg">
                  <DropdownMenuLabel className="font-normal">
                    <p className="truncate text-sm font-semibold text-foreground">{user.name}</p>
                    <p className="truncate text-xs font-normal text-muted-foreground">{user.email}</p>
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
            <div className="mx-auto w-full max-w-[1320px] px-4 pb-14 pt-6 sm:px-6 lg:px-8 lg:pt-8">
              {children}
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
