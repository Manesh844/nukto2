import { HelpCircle, MessageCircle } from "lucide-react";
import { Input, Textarea } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { WHATSAPP_DISPLAY } from "@/lib/constants";

const faqs = [
  "How do I place an order?",
  "What payment methods are accepted?",
  "What is Nukta Wallet and how does it work?",
  "How long does delivery take?",
  "Is delivery really free?",
  "How do I deposit money into my Nukta Wallet?",
  "How do I withdraw from my Nukta Wallet?",
  "How can I contact support?"
];

export default function SupportPage() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-4xl font-black">Need Help? We&apos;re Here!</h1>
      <p className="urdu mt-2 text-2xl text-gold">مدد چاہیے؟ ہم یہاں ہیں!</p>
      <div className="mt-8 grid gap-3">
        {faqs.map((faq, index) => (
          <details key={faq} className="glass rounded-lg p-4">
            <summary className="flex cursor-pointer items-center gap-2 font-semibold"><HelpCircle className="h-4 w-4 text-emerald" /> {faq}</summary>
            <p className="mt-3 text-sm leading-6 text-slate-400">Our support team can guide you through this. For urgent help, use WhatsApp and include your order ID if available.</p>
          </details>
        ))}
      </div>
      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <div className="glass rounded-lg p-5">
          <h2 className="text-xl font-bold">Contact</h2>
          <a href="https://wa.me/9203420286170" className="mt-4 flex items-center gap-2 text-emerald"><MessageCircle className="h-5 w-5" /> WhatsApp: {WHATSAPP_DISPLAY}</a>
          <p className="mt-3 text-slate-400">Email: support@nukta.shop</p>
          <p className="mt-3 text-sm text-slate-500">Our team typically responds within 2 hours during business hours (9 AM - 11 PM PKT).</p>
        </div>
        <form className="glass grid gap-3 rounded-lg p-5">
          <Input placeholder="Name" />
          <Input type="email" placeholder="Email" />
          <Input placeholder="Subject" />
          <Textarea placeholder="Message" rows={5} />
          <Button type="button">Submit</Button>
        </form>
      </div>
    </section>
  );
}
