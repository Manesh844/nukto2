import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Coins, Headphones, PackageCheck, Search, ShieldCheck, Sparkles, Truck } from "lucide-react";
import { categories, products } from "@/lib/mock-data";
import { ButtonLink } from "@/components/ui/Button";
import { ProductGrid } from "@/components/products/ProductGrid";
import { TAGLINE, TAGLINE_URDU } from "@/lib/constants";

export default function HomePage() {
  const featured = products.slice(0, 8);
  const recommended = products.filter((product) => product.tags.includes("popular") || product.tags.includes("tech")).slice(0, 4);

  return (
    <div>
      <section className="relative overflow-hidden px-4 pb-16 pt-10">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1fr_520px]">
          <div>
            <p className="inline-flex rounded-full border border-emerald/30 bg-emerald/10 px-4 py-2 text-sm font-semibold text-emerald">1 Nukta Coin = 1 PKR</p>
            <h1 className="mt-6 text-5xl font-black tracking-tight sm:text-7xl">Nukta.Shop</h1>
            <p className="mt-4 text-2xl font-bold text-gold">{TAGLINE} <span className="urdu ml-2">{TAGLINE_URDU}</span></p>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">Pakistan&apos;s smartest shopping platform. Shop premium products, pay with Nukta Coins, and get free delivery nationwide.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/products">Shop Now <ArrowRight className="h-4 w-4" /></ButtonLink>
              <ButtonLink href="/signup" variant="ghost">Create Account</ButtonLink>
            </div>
          </div>
          <div className="relative min-h-[420px]">
            <div className="glass absolute left-0 top-10 w-64 rotate-[-6deg] rounded-lg p-4 shadow-glow">
              <Image src={products[0].images[0]} alt={products[0].title} width={400} height={400} className="rounded-md" />
              <p className="mt-3 font-semibold">{products[0].title}</p>
            </div>
            <div className="glass absolute right-0 top-24 w-64 rotate-6 rounded-lg p-4 shadow-glow">
              <Image src={products[3].images[0]} alt={products[3].title} width={400} height={400} className="rounded-md" />
              <p className="mt-3 font-semibold">{products[3].title}</p>
            </div>
            <div className="glass absolute bottom-0 left-20 w-72 rounded-lg p-5">
              <div className="flex items-center gap-3">
                <Coins className="h-9 w-9 text-gold" />
                <div>
                  <p className="font-bold">Nukta Wallet Ready</p>
                  <p className="text-sm text-slate-400">Top up once. Shop faster.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10">
        <div className="mb-5 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-black">Trending Categories</h2>
            <p className="text-slate-400">Fast picks for every kind of shopper.</p>
          </div>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-2">
          {categories.map((category) => (
            <Link key={category.id} href={`/category/${category.slug}`} className="glass min-w-56 rounded-lg p-4 transition hover:-translate-y-1">
              <Image src={category.imageUrl || ""} alt={category.name} width={320} height={180} className="aspect-[4/3] rounded-md object-cover" />
              <p className="mt-3 font-semibold">{category.name}</p>
              <p className="mt-1 text-sm text-slate-500">{category.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10">
        <h2 className="text-2xl font-black">Featured Products</h2>
        <p className="mb-5 text-slate-400">Premium picks, Pakistani prices.</p>
        <ProductGrid products={featured} />
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10">
        <h2 className="text-2xl font-black">Recommended For You</h2>
        <p className="mb-5 text-slate-400">Personalized sections are ready for signup-based gender, age, and city signals.</p>
        <ProductGrid products={recommended} />
      </section>

      <section className="mx-auto grid max-w-7xl gap-4 px-4 py-10 md:grid-cols-3">
        {[
          { icon: Search, title: "Browse Products", text: "Explore categories, search suggestions, and sale items." },
          { icon: Coins, title: "Pay with Nukta Coins or Cash", text: "Use Nukta Wallet, EasyPaisa, or JazzCash manual payments." },
          { icon: Truck, title: "Free Delivery Nationwide", text: "Every order ships free across Pakistan." }
        ].map((step) => {
          const Icon = step.icon;
          return (
            <div key={step.title} className="glass rounded-lg p-6">
              <Icon className="h-8 w-8 text-emerald" />
              <h3 className="mt-4 text-xl font-bold">{step.title}</h3>
              <p className="mt-2 text-slate-400">{step.text}</p>
            </div>
          );
        })}
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10">
        <div className="glass flex flex-col justify-between gap-6 rounded-lg p-6 md:flex-row md:items-center">
          <div>
            <h2 className="text-2xl font-black">Top up your Nukta Wallet → Shop with Nukta Coins!</h2>
            <p className="mt-2 text-gold">1 Nukta Coin = 1 PKR</p>
          </div>
          <ButtonLink href="/account/wallet" variant="secondary">Open Wallet</ButtonLink>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-4 px-4 py-10 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { icon: Truck, text: "Free Delivery" },
          { icon: ShieldCheck, text: "Secure Payments" },
          { icon: Headphones, text: "24/7 Support" },
          { icon: PackageCheck, text: "Easy Returns" }
        ].map((badge) => {
          const Icon = badge.icon;
          return <div key={badge.text} className="glass flex items-center gap-3 rounded-lg p-4"><Icon className="h-6 w-6 text-emerald" /><span className="font-semibold">{badge.text}</span></div>;
        })}
      </section>
    </div>
  );
}
