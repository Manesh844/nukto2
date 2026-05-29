"use client";

import { Coins } from "lucide-react";
import { useWalletStore } from "@/stores/walletStore";
import { formatPKR } from "@/lib/utils";

export function WalletCard() {
  const balance = useWalletStore((state) => state.balance);
  return (
    <div className="glass relative overflow-hidden rounded-lg p-6">
      <div className="absolute right-4 top-4 rounded-full bg-gold/10 p-4 text-gold">
        <Coins className="h-8 w-8" />
      </div>
      <p className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald">Nukta Wallet</p>
      <h2 className="mt-4 text-4xl font-black">Nukta Coins: {balance.toLocaleString()} 🪙</h2>
      <p className="mt-2 text-slate-400">= {formatPKR(balance)}</p>
      <p className="mt-5 inline-flex rounded-full bg-white/5 px-3 py-1 text-sm text-gold">1 Nukta Coin = 1 PKR</p>
    </div>
  );
}
