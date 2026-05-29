import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-4 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald">404</p>
      <h1 className="mt-4 text-4xl font-bold">This page slipped away.</h1>
      <p className="mt-3 text-slate-400">Head back to Nukta.Shop and keep shopping with confidence.</p>
      <Link href="/" className="mt-8 rounded-full bg-emerald px-6 py-3 font-semibold text-slate-950">
        Back Home
      </Link>
    </section>
  );
}
