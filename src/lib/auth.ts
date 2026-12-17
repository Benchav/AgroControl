export type AgroUser = {
  name: string;
  email: string;
  location: string;
};

const USER_KEY = "agrocontrol_user";
const TOKEN_KEY = "auth_token";

function emitSessionChange() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("agrocontrol:session"));
  }
}

export const DEFAULT_USER: AgroUser = {
  name: "Juan Pérez",
  email: "juan@agrocontrol.com",
  location: "Managua, Nicaragua",
};

/** "maria.garcia@x.com" -> "Maria Garcia" */
export function nameFromEmail(email: string): string {
  const local = email.trim().split("@")[0] ?? "";
  const parts = local
    .split(/[._\-+]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1));
  return parts.join(" ") || "Agricultor Demo";
}

export function saveSession({
  email,
  name,
  location = "Managua, Nicaragua",
  remember = false,
}: {
  email: string;
  name?: string;
  location?: string;
  remember?: boolean;
}): AgroUser {
  const user: AgroUser = {
    name: (name ?? "").trim() || nameFromEmail(email),
    email: email.trim().toLowerCase(),
    location,
  };
  try {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
    const token = `demo-${Date.now()}`;
    if (remember) localStorage.setItem(TOKEN_KEY, token);
    else sessionStorage.setItem(TOKEN_KEY, token);
  } catch {
    /* almacenamiento no disponible: la demo sigue funcionando en memoria */
  }
  emitSessionChange();
  return user;
}

export function getSession(): AgroUser {
  try {
    const raw = localStorage.getItem(USER_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<AgroUser>;
      if (parsed.email) {
        return {
          name: parsed.name || nameFromEmail(parsed.email),
          email: parsed.email,
          location: parsed.location || DEFAULT_USER.location,
        };
      }
    }
  } catch {
    /* ignorar JSON corrupto */
  }
  return DEFAULT_USER;
}

export function updateSession(patch: Partial<AgroUser>): AgroUser {
  const next = { ...getSession(), ...patch };
  try {
    localStorage.setItem(USER_KEY, JSON.stringify(next));
  } catch {
    /* noop */
  }
  emitSessionChange();
  return next;
}

export function clearSession() {
  try {
    localStorage.removeItem(USER_KEY);
    localStorage.removeItem(TOKEN_KEY);
    sessionStorage.removeItem(TOKEN_KEY);
  } catch {
    /* noop */
  }
  emitSessionChange();
}

export function initialsFromName(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "AC";
  return (parts[0][0] + (parts[1]?.[0] ?? (parts.length === 1 ? parts[0][1] ?? "" : ""))).toUpperCase();
}
