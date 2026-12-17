import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  BookOpen,
  ChevronRight,
  Droplets,
  LayoutDashboard,
  LayoutGrid,
  Lightbulb,
  LogOut,
  MessageSquare,
  Sprout,
  User,
} from "lucide-react";
import { toast } from "sonner";
import { Drawer, DrawerContent, DrawerDescription, DrawerTitle } from "@/components/ui/drawer";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { clearSession, initialsFromName } from "@/lib/auth";
import { useSession } from "@/hooks/use-session";
import { cn } from "@/lib/utils";

const tabs = [
  { to: "/dashboard", label: "Inicio", icon: LayoutDashboard },
  { to: "/cultivos", label: "Cultivos", icon: Sprout },
  { to: "/riego", label: "Riego", icon: Droplets, center: true },
  { to: "/catalogo", label: "Catálogo", icon: BookOpen },
] as const;

const moreRoutes = ["/recomendaciones", "/comunidad", "/perfil"];

const moreItems = [
  {
    to: "/recomendaciones",
    label: "Recomendaciones",
    description: "Combinaciones para tu espacio",
    icon: Lightbulb,
    chip: "bg-warning/10 text-warning",
  },
  {
    to: "/comunidad",
    label: "Comunidad",
    description: "Chat, temas y normas",
    icon: MessageSquare,
    chip: "bg-primary/10 text-primary",
  },
  {
    to: "/perfil",
    label: "Perfil",
    description: "Tus datos y preferencias",
    icon: User,
    chip: "bg-water/10 text-water",
  },
];

/**
 * Barra de navegación inferior tipo app nativa.
 * Solo se muestra en teléfonos (<768 px); en tablet/escritorio manda el sidebar.
 */
export function BottomNav() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const user = useSession();
  const [open, setOpen] = useState(false);
  const isMoreActive = moreRoutes.some((route) => pathname.startsWith(route));

  const handleLogout = () => {
    setOpen(false);
    clearSession();
    toast("Sesión cerrada", { description: "Vuelve pronto a tu huerta." });
    navigate("/");
  };

  return (
    <>
      <nav
        aria-label="Navegación principal móvil"
        className="fixed inset-x-0 bottom-0 z-40 md:hidden"
      >
        <div className="border-t border-white/10 bg-[hsl(var(--sidebar-background))]/95 pb-[max(env(safe-area-inset-bottom),0.65rem)] pt-1.5 shadow-[0_-22px_45px_-26px_rgba(0,0,0,0.85)] backdrop-blur-xl">
          <div className="mx-auto grid max-w-lg grid-cols-5 items-end px-2">
            {tabs.map((tab) => {
              const active = pathname === tab.to || pathname.startsWith(`${tab.to}/`);
              const Icon = tab.icon;

              if ("center" in tab && tab.center) {
                return (
                  <Link
                    key={tab.to}
                    to={tab.to}
                    aria-current={active ? "page" : undefined}
                    className="group relative flex flex-col items-center justify-end pb-0.5 focus-visible:outline-none"
                  >
                    <span
                      className={cn(
                        "flex h-[52px] w-[52px] -translate-y-4 items-center justify-center rounded-2xl border-[4px] border-[hsl(var(--sidebar-background))] transition-all duration-200",
                        active
                          ? "bg-lime-300 text-emerald-950 shadow-signal"
                          : "bg-white/[0.08] text-white ring-1 ring-inset ring-white/15 group-hover:bg-white/[0.15]",
                      )}
                    >
                      <Icon className="h-[22px] w-[22px]" strokeWidth={active ? 2.4 : 2} />
                    </span>
                    <span
                      className={cn(
                        "-mt-3 font-mono text-[9px] font-semibold uppercase tracking-[0.12em]",
                        active ? "text-lime-300" : "text-white/80",
                      )}
                    >
                      {tab.label}
                    </span>
                  </Link>
                );
              }

              return (
                <Link
                  key={tab.to}
                  to={tab.to}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex min-h-[56px] flex-col items-center justify-center gap-1 rounded-xl px-1 pb-1 pt-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-300",
                    active ? "text-lime-300" : "text-white/65 hover:text-white",
                  )}
                >
                  <Icon className="h-[21px] w-[21px]" strokeWidth={active ? 2.4 : 1.9} />
                  <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.1em]">
                    {tab.label}
                  </span>
                  <span
                    className={cn(
                      "h-1 w-1 rounded-full bg-lime-300 transition-opacity",
                      active ? "opacity-100" : "opacity-0",
                    )}
                  />
                </Link>
              );
            })}

            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-haspopup="dialog"
              aria-expanded={open}
              className={cn(
                "flex min-h-[56px] flex-col items-center justify-center gap-1 rounded-xl px-1 pb-1 pt-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-300",
                isMoreActive ? "text-lime-300" : "text-white/65 hover:text-white",
              )}
            >
              <LayoutGrid className="h-[21px] w-[21px]" strokeWidth={isMoreActive ? 2.4 : 1.9} />
              <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.1em]">Más</span>
              <span
                className={cn(
                  "h-1 w-1 rounded-full bg-lime-300 transition-opacity",
                  isMoreActive ? "opacity-100" : "opacity-0",
                )}
              />
            </button>
          </div>
        </div>
      </nav>

      <Drawer open={open} onOpenChange={setOpen}>
        <DrawerContent className="rounded-t-[28px] border-border/80 bg-background p-0 [&>div:first-child]:mt-3 [&>div:first-child]:h-1.5 [&>div:first-child]:w-10 [&>div:first-child]:bg-border">
          <DrawerTitle className="sr-only">Más secciones de AgroControl</DrawerTitle>
          <DrawerDescription className="sr-only">
            Accede a recomendaciones, comunidad, perfil o cierra sesión.
          </DrawerDescription>

          <div className="px-5 pb-[max(env(safe-area-inset-bottom),1.25rem)] pt-5">
            <div className="flex items-center gap-3">
              <Avatar className="h-12 w-12 rounded-xl">
                <AvatarFallback className="rounded-xl bg-lime-300 font-display text-base font-semibold text-emerald-950">
                  {initialsFromName(user.name)}
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0 flex-1">
                <p className="truncate font-display text-lg font-semibold leading-tight text-foreground">
                  {user.name}
                </p>
                <p className="mt-0.5 truncate font-mono text-[9.5px] uppercase tracking-[0.04em] text-muted-foreground">
                  {user.email}
                </p>
              </div>
              <span className="rounded-md border border-primary/20 bg-primary/[0.05] px-2 py-1 font-mono text-[8.5px] font-semibold uppercase tracking-[0.14em] text-primary">
                Demo
              </span>
            </div>

            <div className="mt-5 overflow-hidden rounded-2xl border border-border/80 bg-card shadow-card">
              {moreItems.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3 border-b border-border/70 px-4 py-3.5 transition-colors last:border-b-0 hover:bg-muted/40 active:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span
                    className={cn(
                      "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl",
                      item.chip,
                    )}
                  >
                    <item.icon className="h-[18px] w-[18px]" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold text-foreground">{item.label}</span>
                    <span className="mt-0.5 block text-xs text-muted-foreground">
                      {item.description}
                    </span>
                  </span>
                  <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
                </Link>
              ))}
            </div>

            <button
              type="button"
              onClick={handleLogout}
              className="mt-3 flex h-12 w-full items-center justify-center gap-2 rounded-2xl border border-destructive/20 bg-destructive/[0.04] text-sm font-semibold text-destructive transition-colors hover:bg-destructive/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-destructive/40"
            >
              <LogOut className="h-4 w-4" />
              Cerrar sesión
            </button>
            <p className="mt-3 text-center font-mono text-[8.5px] uppercase tracking-[0.18em] text-muted-foreground/70">
              AgroControl · Demo local
            </p>
          </div>
        </DrawerContent>
      </Drawer>
    </>
  );
}
