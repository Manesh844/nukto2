"use client";

import { Bar, BarChart, CartesianGrid, Cell, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const revenue = Array.from({ length: 12 }).map((_, index) => ({ day: `${index + 1}`, revenue: 15000 + index * 1800 + (index % 3) * 2500, orders: 8 + index + (index % 4) }));
const topProducts = [
  { name: "Earbuds", sales: 210 },
  { name: "Charger", sales: 190 },
  { name: "Hijab Set", sales: 156 },
  { name: "Wallet", sales: 140 },
  { name: "Power Bank", sales: 72 }
];
const cities = [
  { name: "Karachi", value: 38 },
  { name: "Lahore", value: 26 },
  { name: "Islamabad", value: 14 },
  { name: "Other", value: 22 }
];
const payments = [
  { name: "Wallet", value: 42 },
  { name: "EasyPaisa", value: 35 },
  { name: "JazzCash", value: 23 }
];
const colors = ["#10B981", "#F59E0B", "#38BDF8", "#F472B6"];

export function AdminCharts() {
  return (
    <div className="grid gap-5 xl:grid-cols-2">
      <ChartPanel title="Revenue Over Time">
        <ResponsiveContainer width="100%" height={260}>
          <LineChart data={revenue}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
            <XAxis dataKey="day" stroke="#94A3B8" />
            <YAxis stroke="#94A3B8" />
            <Tooltip contentStyle={{ background: "#0f172a", border: "1px solid rgba(255,255,255,0.1)" }} />
            <Line type="monotone" dataKey="revenue" stroke="#10B981" strokeWidth={3} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </ChartPanel>
      <ChartPanel title="Orders Over Time">
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={revenue}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
            <XAxis dataKey="day" stroke="#94A3B8" />
            <YAxis stroke="#94A3B8" />
            <Tooltip contentStyle={{ background: "#0f172a", border: "1px solid rgba(255,255,255,0.1)" }} />
            <Bar dataKey="orders" fill="#F59E0B" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartPanel>
      <ChartPanel title="Top Selling Products">
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={topProducts} layout="vertical">
            <XAxis type="number" stroke="#94A3B8" />
            <YAxis type="category" dataKey="name" stroke="#94A3B8" width={90} />
            <Tooltip contentStyle={{ background: "#0f172a", border: "1px solid rgba(255,255,255,0.1)" }} />
            <Bar dataKey="sales" fill="#10B981" radius={[0, 4, 4, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartPanel>
      <div className="grid gap-5 md:grid-cols-2">
        <ChartPanel title="Users by City">
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={cities} dataKey="value" nameKey="name" innerRadius={48} outerRadius={82}>
                {cities.map((_, index) => <Cell key={index} fill={colors[index % colors.length]} />)}
              </Pie>
              <Tooltip contentStyle={{ background: "#0f172a", border: "1px solid rgba(255,255,255,0.1)" }} />
            </PieChart>
          </ResponsiveContainer>
        </ChartPanel>
        <ChartPanel title="Payment Mix">
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={payments} dataKey="value" nameKey="name" outerRadius={82}>
                {payments.map((_, index) => <Cell key={index} fill={colors[index % colors.length]} />)}
              </Pie>
              <Tooltip contentStyle={{ background: "#0f172a", border: "1px solid rgba(255,255,255,0.1)" }} />
            </PieChart>
          </ResponsiveContainer>
        </ChartPanel>
      </div>
    </div>
  );
}

function ChartPanel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="glass rounded-lg p-5">
      <h3 className="mb-4 font-semibold">{title}</h3>
      {children}
    </div>
  );
}
