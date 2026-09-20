export type AdminSession = {
  userId: string;
  email: string;
  name: string;
  loggedInAt: string;
};

const SESSION_KEY = "casashop-admin-session";

/** Hardcoded admin credentials (client-side demo only). */
export const ADMIN_CREDENTIALS = {
  email: "admin@casashop.tn",
  password: "Casashop2026!",
  name: "CASASHOP Admin",
  userId: "admin-hardcoded",
} as const;

export function getCurrentAdmin(): AdminSession | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as AdminSession;
  } catch {
    return null;
  }
}

export function isAdminAuthenticated(): boolean {
  return getCurrentAdmin() !== null;
}

export function loginAdmin(input: {
  email: string;
  password: string;
}): { ok: true } | { ok: false; error: string } {
  const email = input.email.trim().toLowerCase();
  if (email !== ADMIN_CREDENTIALS.email || input.password !== ADMIN_CREDENTIALS.password) {
    return { ok: false, error: "E-mail ou mot de passe incorrect." };
  }

  const session: AdminSession = {
    userId: ADMIN_CREDENTIALS.userId,
    email: ADMIN_CREDENTIALS.email,
    name: ADMIN_CREDENTIALS.name,
    loggedInAt: new Date().toISOString(),
  };
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  return { ok: true };
}

export function logoutAdmin() {
  localStorage.removeItem(SESSION_KEY);
}
