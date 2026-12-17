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
  "relative h-11 rounded-xl px-3 text-[13.5px] font-medium text-sidebar-foreground/75 transition-colors hover:bg-white/[0.07] hover:text-white data-[active=true]:bg-white/[0.11] data-[active=true]:font-semibold data-[active=true]:text-white data-[active=true]:before:opacity-100 before:absolute before:left-0 before:top-1/2 before:h-5 before:w-[3px] before:-translate-y-1/2 before:rounded-r-full before:bg-lime-300 before:opacity-0 before:content-[''] focus-visible:ring-2 focus-visible:ring-sidebar-ring [&>svg]:size-[18px] group-data-[collapsible=icon]:!size-10 group-data-[collapsible=icon]:!p-0 group-data-[collapsible=icon]:justify-center";

export function AppSidebar() {
  const { state, isMobile, setOpenMobile } = useSidebar();
  const isCollapsed = state === "collapsed";
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const user = useSession();

  const handleLogout = () => {
    clearSession();
    toast("Sesión cerrada", { description: "Vuelve pronto a tu huerta." });
    navigate("/");
  };

  const closeMobile = () => {
    if (isMobile) setOpenMobile(false);
  };

  return (
    <Sidebar collapsible="icon" className="border-r border-white/5">
      <SidebarHeader className="px-3 pb-1 pt-4 group-data-[collapsible=icon]:px-1.5">
        <div className="flex items-center justify-between gap-2">
          <Link
            to="/dashboard"
            onClick={closeMobile}
            aria-label="AgroControl · Ir al dashboard"
            className="flex h-12 items-center gap-2.5 rounded-xl px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring"
          >
            <BrandLogo tone="light" showText={!isCollapsed} markClassName="h-8 w-8" />
          </Link>
          {isMobile && (
            <button
              type="button"
              onClick={() => setOpenMobile(false)}
              aria-label="Cerrar menú"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white/70 transition hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>
        {!isCollapsed && (
          <p className="px-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/65">
            Panel de gestión
          </p>
        )}
      </SidebarHeader>

      <SidebarContent className="gap-0 px-2 py-1 group-data-[collapsible=icon]:px-1">
        {groups.map((group) => (
          <SidebarGroup key={group.label} className="px-0 py-1.5">
            <SidebarGroupLabel className="h-7 px-3 text-[10px] font-bold uppercase tracking-[0.2em] text-white/65">
              {group.label}
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu className="gap-1">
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

      <SidebarFooter className="gap-2 border-t border-white/10 p-3 group-data-[collapsible=icon]:p-1.5">
        {!isCollapsed && (
          <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.05] p-2.5">
            <Avatar className="h-9 w-9 shrink-0">
              <AvatarFallback className="bg-lime-300 text-[11px] font-bold text-emerald-950">
                {initialsFromName(user.name)}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0">
              <p className="truncate text-[13px] font-semibold leading-tight text-white">{user.name}</p>
              <p className="truncate text-[11px] leading-tight text-white/70">{user.email}</p>
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={handleLogout}
          aria-label="Cerrar sesión"
          className="flex h-11 w-full items-center justify-center gap-2.5 rounded-xl px-3 text-[13.5px] font-medium text-white/70 transition-colors hover:bg-red-400/10 hover:text-red-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring group-data-[collapsible=icon]:px-0"
        >
          <LogOut className="h-[18px] w-[18px] shrink-0" />
          {!isCollapsed && <span>Cerrar sesión</span>}
        </button>
      </SidebarFooter>
    </Sidebar>
  );
}
