import { DataTable } from "@/components/admin/DataTable";
import { users } from "@/lib/mock-data";
import { calculateAge, formatPKR } from "@/lib/utils";

export default function AdminUsersPage() {
  return (
    <div>
      <h1 className="text-3xl font-black">Users Management</h1>
      <p className="mb-6 mt-2 text-slate-400">Search and filters are scaffolded for database-backed management.</p>
      <DataTable
        headers={["User ID", "Full Name", "Username", "Email", "Phone", "Gender", "Age/DOB", "City", "Signup Date", "Orders", "Wallet", "Status", "Actions"]}
        rows={users.map((user) => [user.id, user.fullName, user.username, user.email, user.phone, user.gender, calculateAge(user.dateOfBirth), user.city, user.createdAt, "2", formatPKR(user.walletBalance), user.status, "View | Ban | Delete"])}
      />
    </div>
  );
}
