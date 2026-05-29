"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/Button";
import { Input, Select } from "@/components/ui/Input";
import { useWalletStore } from "@/stores/walletStore";

export function WithdrawModal() {
  const [amount, setAmount] = useState(500);
  const [method, setMethod] = useState<"easypaisa" | "jazzcash" | "usdt">("easypaisa");
  const [account, setAccount] = useState("");
  const submitWithdrawal = useWalletStore((state) => state.submitWithdrawal);

  return (
    <div className="glass rounded-lg p-5">
      <h3 className="text-xl font-bold">Withdraw</h3>
      <div className="mt-4 grid gap-3">
        <Input type="number" min={500} value={amount} onChange={(event) => setAmount(Number(event.target.value))} />
        <Select value={method} onChange={(event) => setMethod(event.target.value as typeof method)}>
          <option value="easypaisa">EasyPaisa</option>
          <option value="jazzcash">JazzCash</option>
          <option value="usdt">USDT</option>
        </Select>
        <Input placeholder="Account number or wallet address" value={account} onChange={(event) => setAccount(event.target.value)} />
        <Button variant="secondary" onClick={() => { submitWithdrawal(amount, method, account || "pending-account"); toast.success("Withdrawal request submitted"); }}>Request Withdrawal</Button>
      </div>
    </div>
  );
}
