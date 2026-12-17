import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { BookOpen, Droplets, LayoutDashboard, Lightbulb, LogOut, MessageSquare, Sprout, User, X } from "lucide-react";
import { toast } from "sonner";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { BrandLogo } from "@/components/BrandLogo";
import { clearSession, initialsFromName } from "@/lib/auth";
import { useSession } from "@/hooks/use-session";
import { plantsData } from "@/data/plants_data";
import { cn } from "@/lib/utils";

const groups = [
  {
    label: "Principal",
    items: [
      { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
      { title: "Cultivos", url: "/cultivos", icon: Sprout },
      { title: "Riego", url: "/riego", icon: Droplets },
    ],
  },
  {
    label: "Conocimiento",
    items: [
      { title: "Catálogo", url: "/catalogo", icon: BookOpen },
      { title: "Recomendaciones", url: "/recomendaciones", icon: Lightbulb },
      { title: "Comunidad", url: "/comunidad", icon: MessageSquare },
    ],
  },
  {
    label: "Cuenta",
    items: [{ title: "Perfil", url: "/perfil", icon: User }],
  },
];

const navItemClass =
  "relative h-11 rounded-lg px-3 font-mono text-[10.5px] font-medium uppercase tracking-[0.1em] text-white/75 transition-colors hover:bg-white/[0.06] hover:text-white data-[active=true]:bg-lime-300 data-[active=true]:font-semibold data-[active=true]:text-emerald-950 data-[active=true]:hover:bg-lime-300 focus-visible:ring-2 focus-visible:ring-sidebar-ring [&>svg]:size-[17px] group-data-[collapsible=icon]:!size-10 group-data-[collapsible=icon]:!p-0 group-data-[collapsible=icon]:justify-center";

export function AppSidebar() {
  const { state, isMobile, setOpenMobile } = useSidebar();
  const isCollapsed = state === "collapsed";
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const user = useSession();

  const totalLotes = plantsData.length;
  const totalPlantas = plantsData.reduce((sum, lote) => sum + lote.plantas, 0);

  const handleLogout = () => {
    clearSession();
    toast("Sesión cerrada", { description: "Vuelve pronto a tu huerta." });
    navigate("/");
  };

  const closeMobile = () => {
    if (isMobile) setOpenMobile(false);
  };

  return (
    <Sidebar collapsible="icon" className="border-r border-white/10">
      <SidebarHeader className="px-3 pb-2 pt-4 group-data-[collapsible=icon]:px-1.5">
        <div className="flex items-center justify-between gap-2">
          <Link
            to="/dashboard"
            onClick={closeMobile}
            aria-label="AgroControl · Ir al dashboard"
            className="flex h-12 items-center gap-2.5 rounded-lg px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring"
          >
            <BrandLogo tone="light" showText={!isCollapsed} markClassName="h-9 w-9" />
          </Link>
          {!isCollapsed && !isMobile && (
            <span className="shrink-0 rounded-md border border-white/20 px-2 py-0.5 font-mono text-[8px] font-semibold uppercase tracking-[0.14em] text-white/70">
              v2
            </span>
          )}
          {isMobile && (
            <button
              type="button"
              onClick={() => setOpenMobile(false)}
              aria-label="Cerrar menú"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-white/70 transition hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>
        {!isCollapsed && (
          <p className="mt-0.5 flex items-center gap-2 px-1 font-mono text-[8.5px] font-semibold uppercase tracking-[0.2em] text-white/70">
            <span className="h-1.5 w-1.5 rounded-full bg-lime-300 animate-pulse-soft" />
            Temporada 2025 · {totalLotes} lotes
          </p>
        )}
      </SidebarHeader>

      <SidebarContent className="gap-0 px-2 py-1 group-data-[collapsible=icon]:px-1">
        {groups.map((group, groupIndex) => (
          <SidebarGroup key={group.label} className="px-0 py-2">
            <SidebarGroupLabel className="flex h-7 items-center gap-2 px-3 font-mono text-[8.5px] font-semibold uppercase tracking-[0.2em] text-white/65">
              <span className="text-lime-300/80">{String(groupIndex + 1).padStart(2, "0")}</span>
              <span className="h-px flex-1 bg-white/10" aria-hidden="true" />
              <span className="shrink-0">{group.label}</span>
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu className="mt-1 gap-1">
                {group.items.map((item) => {
                  const active = pathname === item.url;
                  return (
                    <SidebarMenuItem key={item.url}>
                      <SidebarMenuButton
                        asChild
                        isActive={active}
                        tooltip={item.title}
                        className={navItemClass}
                      >
                        <NavLink
                          to={item.url}
                          onClick={closeMobile}
                          aria-current={active ? "page" : undefined}
                        >
                          <item.icon />
                          <span>{item.title}</span>
                        </NavLink>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>

      <SidebarFooter className="gap-2.5 border-t border-white/10 p-3 group-data-[collapsible=icon]:p-1.5">
        {!isCollapsed && (
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2.5">
              <p className="font-display text-xl font-semibold leading-none text-white">{totalLotes}</p>
                <p className="mt-1.5 font-mono text-[8px] font-semibold uppercase tracking-[0.16em] text-white/65">
                Lotes activos
              </p>
            </div>
            <div className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2.5">
              <p className="font-display text-xl font-semibold leading-none text-lime-300">{totalPlantas}</p>
              <p className="mt-1.5 font-mono text-[8px] font-semibold uppercase tracking-[0.16em] text-white/65">
                Plantas
              </p>
            </div>
          </div>
        )}

        <div
          className={cn(
            "flex items-center gap-2.5 rounded-lg border border-white/10 bg-white/[0.04]",
            isCollapsed ? "justify-center p-2" : "p-2.5",
          )}
        >
          <Avatar className="h-9 w-9 shrink-0 rounded-xl">
            <AvatarFallback className="rounded-xl bg-lime-300 text-[11px] font-bold text-emerald-950">
              {initialsFromName(user.name)}
            </AvatarFallback>
          </Avatar>
          {!isCollapsed && (
            <div className="min-w-0">
              <p className="truncate text-[13px] font-semibold leading-tight text-white">{user.name}</p>
              <p className="mt-0.5 truncate font-mono text-[8.5px] uppercase leading-tight tracking-[0.04em] text-white/70">
                {user.email}
              </p>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={handleLogout}
          aria-label="Cerrar sesión"
          className="flex h-11 w-full items-center justify-center gap-2.5 rounded-lg px-3 font-mono text-[9.5px] font-semibold uppercase tracking-[0.12em] text-white/75 transition-colors hover:bg-red-400/10 hover:text-red-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring group-data-[collapsible=icon]:px-0"
        >
          <LogOut className="h-4 w-4 shrink-0" />
          {!isCollapsed && <span>Salir</span>}
        </button>
      </SidebarFooter>
    </Sidebar>
  );
}
