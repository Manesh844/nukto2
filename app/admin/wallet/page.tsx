import { DataTable } from "@/components/admin/DataTable";
import { transactions, users } from "@/lib/mock-data";
import { formatPKR } from "@/lib/utils";

export default function AdminWalletPage() {
  const deposits = transactions.filter((item) => item.type === "deposit");
  const withdrawals = transactions.filter((item) => item.type === "withdrawal");
  return (
    <div>
      <h1 className="text-3xl font-black">Wallet Management</h1>
      <div className="mt-6 grid gap-6">
        <section>
          <h2 className="mb-3 text-xl font-bold">Pending Deposits</h2>
          <DataTable headers={["User", "Amount", "Method", "Transaction ID", "Proof", "Date", "Actions"]} rows={deposits.map((tx) => [users.find((user) => user.id === tx.userId)?.username || tx.userId, formatPKR(tx.amount), tx.method || "-", tx.transactionRef || "-", "View", tx.createdAt, "Approve | Reject"])} />
        </section>
        <section>
          <h2 className="mb-3 text-xl font-bold">Pending Withdrawals</h2>
          <DataTable headers={["User", "Amount", "Method", "Account", "Date", "Actions"]} rows={withdrawals.map((tx) => [users.find((user) => user.id === tx.userId)?.username || tx.userId, formatPKR(tx.amount), tx.method || "-", tx.transactionRef || "-", tx.createdAt, "Approve | Reject"])} />
        </section>
        <section>
          <h2 className="mb-3 text-xl font-bold">All Transactions</h2>
          <DataTable headers={["ID", "User", "Type", "Amount", "Status", "Date"]} rows={transactions.map((tx) => [tx.id, tx.userId, tx.type, formatPKR(tx.amount), tx.status, tx.createdAt])} />
        </section>
      </div>
    </div>
  );
}
