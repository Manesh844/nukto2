import type { LucideIcon } from "lucide-react";

export function StatCard({ label, value, icon: Icon, tone = "emerald" }: { label: string; value: string; icon: LucideIcon; tone?: "emerald" | "gold" }) {
  return (
    <div className="glass rounded-lg p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-slate-400">{label}</p>
          <p className={`mt-2 text-2xl font-black ${tone === "gold" ? "text-gold" : "text-emerald"}`}>{value}</p>
        </div>
        <div className={`rounded-md p-3 ${tone === "gold" ? "bg-gold/10 text-gold" : "bg-emerald/10 text-emerald"}`}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </div>
  );
}
