"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/Button";
import { Input, Select } from "@/components/ui/Input";
import { EASYPAISA_ACCOUNT, JAZZCASH_ACCOUNT, USDT_WALLET_ADDRESS } from "@/lib/constants";
import { useWalletStore } from "@/stores/walletStore";

export function DepositModal() {
  const [amount, setAmount] = useState(100);
  const [method, setMethod] = useState<"easypaisa" | "jazzcash" | "usdt">("easypaisa");
  const [ref, setRef] = useState("");
  const submitDeposit = useWalletStore((state) => state.submitDeposit);
  const account = method === "easypaisa" ? EASYPAISA_ACCOUNT : method === "jazzcash" ? JAZZCASH_ACCOUNT : USDT_WALLET_ADDRESS;

  return (
    <div className="glass rounded-lg p-5">
      <h3 className="text-xl font-bold">Deposit / Top-Up</h3>
      <div className="mt-4 grid gap-3">
        <Input type="number" min={100} value={amount} onChange={(event) => setAmount(Number(event.target.value))} />
        <Select value={method} onChange={(event) => setMethod(event.target.value as typeof method)}>
          <option value="easypaisa">EasyPaisa</option>
          <option value="jazzcash">JazzCash</option>
          <option value="usdt">USDT</option>
        </Select>
        <div className="rounded-md bg-white/5 p-3 text-sm text-slate-300">Send payment to: <span className="font-bold text-emerald">{account}</span></div>
        <Input placeholder="Transaction ID / TxHash" value={ref} onChange={(event) => setRef(event.target.value)} />
        <Input type="file" />
        <Button onClick={() => { submitDeposit(amount, method, ref || "pending-ref"); toast.success("Deposit submitted for verification"); }}>Submit Deposit</Button>
      </div>
    </div>
  );
}
