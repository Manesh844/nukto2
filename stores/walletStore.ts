"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Transaction } from "@/lib/types";

type WalletState = {
  balance: number;
  transactions: Transaction[];
  submitDeposit: (amount: number, method: Transaction["method"], transactionRef: string) => void;
  submitWithdrawal: (amount: number, method: Transaction["method"], transactionRef: string) => void;
};

export const useWalletStore = create<WalletState>()(
  persist(
    (set, get) => ({
      balance: 1250,
      transactions: [],
      submitDeposit: (amount, method, transactionRef) =>
        set({
          transactions: [
            { id: crypto.randomUUID(), userId: "local", type: "deposit", amount, method, transactionRef, status: "pending", createdAt: new Date().toISOString() },
            ...get().transactions
          ]
        }),
      submitWithdrawal: (amount, method, transactionRef) =>
        set({
          transactions: [
            { id: crypto.randomUUID(), userId: "local", type: "withdrawal", amount, method, transactionRef, status: "pending", createdAt: new Date().toISOString() },
            ...get().transactions
          ]
        })
    }),
    { name: "nukta-wallet" }
  )
);
