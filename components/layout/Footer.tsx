import Link from "next/link";
import { Facebook, Instagram, MessageCircle } from "lucide-react";
import { TAGLINE, TAGLINE_URDU, WHATSAPP_DISPLAY } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#070711]/80">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center text-2xl font-black">
            nukta<span className="mx-1 h-3 w-3 rounded-full bg-emerald" /><span className="text-emerald">shop</span>
          </div>
          <p className="mt-3 text-slate-400">{TAGLINE} <span className="urdu ml-2">{TAGLINE_URDU}</span></p>
          <p className="mt-4 max-w-md text-sm text-slate-500">Pakistan's modern shopping platform with Nukta Wallet, verified payments, and free delivery nationwide.</p>
        </div>
        <div>
          <h3 className="font-semibold">Quick Links</h3>
          <div className="mt-4 grid gap-2 text-sm text-slate-400">
            <Link href="/">Home</Link>
            <Link href="/products">Products</Link>
            <Link href="/support">Support</Link>
            <Link href="/terms">Terms & Conditions</Link>
            <Link href="/about">About</Link>
          </div>
        </div>
        <div>
          <h3 className="font-semibold">Contact</h3>
          <a href="https://wa.me/9203420286170" target="_blank" className="mt-4 block text-sm text-emerald" rel="noreferrer">WhatsApp: {WHATSAPP_DISPLAY}</a>
          <div className="mt-5 flex gap-3">
            <a href="#" aria-label="Facebook" className="rounded-full border border-white/10 p-2 hover:text-emerald"><Facebook className="h-4 w-4" /></a>
            <a href="#" aria-label="Instagram" className="rounded-full border border-white/10 p-2 hover:text-emerald"><Instagram className="h-4 w-4" /></a>
            <a href="#" aria-label="WhatsApp" className="rounded-full border border-white/10 p-2 hover:text-emerald"><MessageCircle className="h-4 w-4" /></a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-sm text-slate-500">© 2025 Nukta.Shop — All Rights Reserved</div>
    </footer>
  );
}
