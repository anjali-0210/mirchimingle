"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface User { id: number; name: string; email?: string; phone?: string; }
interface AuthState {
  token: string | null;
  user: User | null;
  setAuth: (token: string, user: User) => void;
  logout: () => void;
  isAuthed: () => boolean;
}

export const useAuth = create<AuthState>()(
  persist(
    (set, get) => ({
      token: null,
      user: null,
      setAuth: (token, user) => {
        if (typeof window !== "undefined") window.localStorage.setItem("mm_token", token);
        set({ token, user });
      },
      logout: () => {
        if (typeof window !== "undefined") window.localStorage.removeItem("mm_token");
        set({ token: null, user: null });
      },
      isAuthed: () => !!get().token,
    }),
    { name: "mm_auth" }
  )
);

/** Avoids hydration mismatch for persisted client state. */
export function useHydrated() {
  if (typeof window === "undefined") return false;
  return true;
}
