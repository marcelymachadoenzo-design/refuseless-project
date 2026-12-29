import { useSyncExternalStore } from "react";

import type { GatewayUser } from "./gateway";

/**
 * Customer session backed by the New API gateway.
 * Stored in localStorage so the site and the gateway keep the same account:
 * there is no second user base here — every field comes from /api/user/*.
 */
export type Session = {
  token: string;
  expiresAt: number | null;
  user: GatewayUser;
};

const STORAGE_KEY = "semrecusa.session";

let current: Session | null = null;
let loaded = false;
const listeners = new Set<() => void>();

function emit() {
  for (const listener of listeners) listener();
}

function load(): void {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const parsed: unknown = JSON.parse(raw);
    if (
      parsed &&
      typeof parsed === "object" &&
      typeof (parsed as { token?: unknown }).token === "string" &&
      (parsed as { user?: unknown }).user &&
      typeof (parsed as { user?: { id?: unknown } }).user?.id === "number"
    ) {
      current = parsed as Session;
    }
  } catch {
    // Corrupted storage: start anonymous.
  }
}

export function getSession(): Session | null {
  load();
  return current;
}

export function setSession(session: Session | null): void {
  loaded = true;
  current = session;
  if (typeof window !== "undefined") {
    try {
      if (session) {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
      } else {
        window.localStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // Storage unavailable (private mode): session stays in memory only.
    }
  }
  emit();
}

/** Replaces the cached user (after /api/user/self) while keeping the token. */
export function updateSessionUser(user: GatewayUser): void {
  const session = getSession();
  if (!session) return;
  setSession({ ...session, user });
}

export function subscribeSession(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useSession(): Session | null {
  return useSyncExternalStore(subscribeSession, getSession, () => null);
}
