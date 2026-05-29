"use client";

import { orders } from "@/lib/mock-data";
import { formatPKR } from "@/lib/utils";

const steps = ["pending", "processing", "shipped", "delivered"];

export default function AccountOrdersPage() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-4xl font-black">Order History</h1>
      <div className="mt-8 grid gap-5">
        {orders.map((order) => {
          const active = steps.indexOf(order.orderStatus);
          return (
            <article key={order.id} className="glass rounded-lg p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-bold">{order.id}</h2>
                  <p className="text-sm text-slate-400">{order.createdAt} • {order.paymentMethod}</p>
                </div>
                <p className="text-xl font-black text-emerald">{formatPKR(order.totalAmount)}</p>
              </div>
              <div className="mt-5 grid grid-cols-4 gap-2">
                {steps.map((step, index) => (
                  <div key={step}>
                    <div className={`h-2 rounded-full ${index <= active ? "bg-emerald" : "bg-white/10"}`} />
                    <p className="mt-2 text-xs capitalize text-slate-400">{step}</p>
                  </div>
                ))}
              </div>
              <div className="mt-5 rounded-md bg-white/5 p-3 text-sm">
                {order.items.map((item) => <p key={item.productId}>{item.title} × {item.quantity}</p>)}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
