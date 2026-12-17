import { useEffect, useState } from "react";
import { getSession, type AgroUser } from "@/lib/auth";

/** Sesión demo reactiva: se actualiza al guardar el perfil o cerrar sesión. */
export function useSession(): AgroUser {
  const [user, setUser] = useState<AgroUser>(() => getSession());

  useEffect(() => {
    const refresh = () => setUser(getSession());
    window.addEventListener("agrocontrol:session", refresh);
    window.addEventListener("storage", refresh);
    return () => {
      window.removeEventListener("agrocontrol:session", refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);

  return user;
}
