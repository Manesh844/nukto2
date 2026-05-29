"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

type User = {
  fullName: string;
  username: string;
  email: string;
  phone: string;
  gender: string;
  city: string;
  walletBalance: number;
};

type AuthState = {
  user: User | null;
  admin: boolean;
  login: (user: User) => void;
  logout: () => void;
  adminLogin: () => void;
  adminLogout: () => void;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      admin: false,
      login: (user) => set({ user }),
      logout: () => set({ user: null }),
      adminLogin: () => set({ admin: true }),
      adminLogout: () => set({ admin: false })
    }),
    { name: "nukta-auth" }
  )
);
