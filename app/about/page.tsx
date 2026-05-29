import { TAGLINE, TAGLINE_URDU } from "@/lib/constants";

export default function AboutPage() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-10">
      <div className="glass rounded-lg p-8">
        <h1 className="text-4xl font-black">About Nukta.Shop</h1>
        <p className="mt-3 text-xl text-gold">{TAGLINE} <span className="urdu">{TAGLINE_URDU}</span></p>
        <p className="mt-6 leading-8 text-slate-300">Nukta.Shop is a modern Pakistani shopping platform built around trusted advance payments, free delivery, and a coin-based digital wallet. The goal is simple: make online shopping feel clearer, faster, and more reliable for customers across Pakistan.</p>
      </div>
    </section>
  );
}
