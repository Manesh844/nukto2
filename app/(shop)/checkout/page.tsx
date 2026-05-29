"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { CreditCard, MapPin, ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input, Select, Textarea } from "@/components/ui/Input";
import { EASYPAISA_ACCOUNT, JAZZCASH_ACCOUNT, provinces } from "@/lib/constants";
import { formatPKR } from "@/lib/utils";
import { useAuthStore } from "@/stores/authStore";
import { useCartStore } from "@/stores/cartStore";
import { useWalletStore } from "@/stores/walletStore";

export default function CheckoutPage() {
  const router = useRouter();
  const search = useSearchParams();
  const user = useAuthStore((state) => state.user);
  const items = useCartStore((state) => state.items);
  const total = useCartStore((state) => state.totalAmount());
  const clearCart = useCartStore((state) => state.clearCart);
  const balance = useWalletStore((state) => state.balance);
  const [payment, setPayment] = useState("easypaisa");
  const [placed, setPlaced] = useState(false);
  const orderId = useMemo(() => `NS-${Math.floor(100000 + Math.random() * 899999)}`, []);

  useEffect(() => {
    if (!user) router.replace(`/login?redirect=/checkout`);
  }, [router, user]);

  if (!user) return null;
  if (placed) {
    return (
      <section className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-4 text-center">
        <div className="glass rounded-lg p-8">
          <h1 className="text-4xl font-black text-emerald">Order Confirmed</h1>
          <p className="mt-3 text-slate-300">Your order ID is <span className="font-bold text-gold">{orderId}</span>.</p>
          <p className="mt-2 text-slate-400">Estimated delivery time: 3-5 business days across Pakistan.</p>
          <Button className="mt-8" onClick={() => router.push("/account/orders")}>Track Order</Button>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="text-4xl font-black">Checkout</h1>
      <div className="mt-4 rounded-lg border border-emerald/30 bg-emerald/10 p-4 text-emerald">
        🚚 FREE Delivery on ALL orders — No minimum purchase required!
        <p className="urdu mt-2">🚚 تمام آرڈرز پر مفت ڈیلیوری — کوئی کم از کم خریداری ضروری نہیں!</p>
      </div>
      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_380px]">
        <div className="grid gap-6">
          <section className="glass rounded-lg p-5">
            <h2 className="flex items-center gap-2 text-xl font-bold"><MapPin className="h-5 w-5 text-emerald" /> Step 1: Delivery Information</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <Input defaultValue={user.fullName} placeholder="Full Name" />
              <Input defaultValue={user.phone} placeholder="Phone Number" />
              <Textarea className="sm:col-span-2" placeholder="Delivery Address" required />
              <Input defaultValue={user.city} placeholder="City" />
              <Select defaultValue="Punjab">{provinces.map((province) => <option key={province}>{province}</option>)}</Select>
              <Input placeholder="Postal Code (optional)" />
              <Textarea placeholder="Delivery Note (optional)" />
            </div>
          </section>
          <section className="glass rounded-lg p-5">
            <h2 className="flex items-center gap-2 text-xl font-bold"><CreditCard className="h-5 w-5 text-emerald" /> Step 2: Payment Method</h2>
            <div className="mt-5 grid gap-3">
              {[
                { id: "nukta_wallet", label: `Nukta Wallet (${formatPKR(balance)} available)`, disabled: balance < total },
                { id: "easypaisa", label: `EasyPaisa - send to ${EASYPAISA_ACCOUNT}` },
                { id: "jazzcash", label: `JazzCash - send to ${JAZZCASH_ACCOUNT}` }
              ].map((option) => (
                <label key={option.id} className="flex items-center gap-3 rounded-md border border-white/10 bg-white/5 p-4">
                  <input type="radio" name="payment" value={option.id} checked={payment === option.id} disabled={option.disabled} onChange={(event) => setPayment(event.target.value)} className="accent-emerald" />
                  <span className={option.disabled ? "text-slate-500" : ""}>{option.label}</span>
                </label>
              ))}
              {payment !== "nukta_wallet" && (
                <div className="grid gap-3 rounded-md bg-white/5 p-4">
                  <Input placeholder="Payment transaction ID" />
                  <Input type="file" />
                  <p className="text-sm text-gold">Order status will be Payment Verification Pending until admin approval.</p>
                </div>
              )}
            </div>
          </section>
          <section className="glass rounded-lg p-5">
            <h2 className="text-xl font-bold">Step 3: Order Review</h2>
            <div className="mt-4 divide-y divide-white/10">
              {items.map((item) => (
                <div key={item.id} className="flex justify-between py-3 text-sm">
                  <span>{item.title} × {item.quantity}</span>
                  <span>{formatPKR(item.price * item.quantity)}</span>
                </div>
              ))}
            </div>
            <div className="mt-5 rounded-lg border border-gold/40 bg-gold/10 p-4">
              <h3 className="flex items-center gap-2 font-bold text-gold"><ShieldAlert className="h-5 w-5" /> Why Advance Payment?</h3>
              <p className="mt-3 text-sm leading-6 text-slate-300">To ensure a smooth and trusted shopping experience, we require advance payment before dispatching your order. In the past, some orders were placed but never received by customers, resulting in delivery losses for our team. Advance payment helps us verify genuine buyers, process orders faster, and provide you with the best service. Your trust means everything to us!</p>
              <p className="urdu mt-3 text-sm leading-8 text-slate-300">⚠️ ایڈوانس پیمنٹ کیوں ضروری ہے؟ آپ کے آرڈر کو محفوظ اور بھروسے مند بنانے کے لیے ہم ایڈوانس پیمنٹ لیتے ہیں۔ پہلے کئی صارفین نے آرڈر دیا لیکن پروڈکٹ وصول نہیں کیا، جس سے ہماری ڈیلیوری ٹیم کو نقصان ہوا۔ ایڈوانس پیمنٹ سے ہم آپ کے آرڈر کی تصدیق کر کے جلد از جلد ڈسپیچ کر سکتے ہیں۔ آپ کا اعتماد ہمارے لیے سب سے اہم ہے!</p>
            </div>
          </section>
        </div>
        <aside className="glass h-fit rounded-lg p-5 lg:sticky lg:top-24">
          <h2 className="text-xl font-bold">Total</h2>
          <div className="mt-5 flex justify-between text-lg font-black">
            <span>Payable</span>
            <span className="text-emerald">{formatPKR(total)}</span>
          </div>
          <Button className="mt-6 w-full" disabled={items.length === 0} onClick={() => { clearCart(); setPlaced(true); toast.success("Order placed successfully"); }}>
            Place Order
          </Button>
        </aside>
      </div>
    </section>
  );
}
