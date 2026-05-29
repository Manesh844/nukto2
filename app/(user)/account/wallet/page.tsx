"use client";

import { DepositModal } from "@/components/wallet/DepositModal";
import { WalletCard } from "@/components/wallet/WalletCard";
import { WithdrawModal } from "@/components/wallet/WithdrawModal";
import { transactions } from "@/lib/mock-data";
import { formatPKR } from "@/lib/utils";
import { useWalletStore } from "@/stores/walletStore";

export default function AccountWalletPage() {
  const localTransactions = useWalletStore((state) => state.transactions);
  const all = [...localTransactions, ...transactions];

  return (
    <section className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="text-4xl font-black">Nukta Wallet</h1>
      <p className="mt-2 text-slate-400">Deposit, withdraw, and review every coin movement.</p>
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <WalletCard />
        <div className="grid gap-6">
          <DepositModal />
          <WithdrawModal />
        </div>
      </div>
      <div className="glass mt-8 overflow-hidden rounded-lg">
        <div className="border-b border-white/10 p-5">
          <h2 className="text-xl font-bold">Transaction History</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="bg-white/5">
              <tr>{["Date", "Type", "Amount", "Status", "Reference"].map((header) => <th key={header} className="px-4 py-3">{header}</th>)}</tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {all.map((transaction) => (
                <tr key={transaction.id}>
                  <td className="px-4 py-3">{transaction.createdAt.slice(0, 10)}</td>
                  <td className="px-4 py-3 capitalize">{transaction.type}</td>
                  <td className="px-4 py-3 text-emerald">{formatPKR(transaction.amount)}</td>
                  <td className="px-4 py-3 capitalize">{transaction.status}</td>
                  <td className="px-4 py-3">{transaction.transactionRef || "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
