const sections = [
  ["Introduction & Acceptance", "By using Nukta.Shop, you agree to these terms and all policies displayed on the platform."],
  ["User Account Responsibilities", "You are responsible for accurate signup information, password safety, and lawful use of your account."],
  ["Product Listings & Pricing", "All prices are shown in PKR and may change without prior notice. We aim to keep listings accurate."],
  ["Nukta Wallet Terms", "1 Nukta Coin = 1 PKR. Deposits are non-refundable except at admin discretion after verification."],
  ["Advance Payment Policy", "Advance payment helps us verify genuine buyers, process orders faster, and avoid delivery losses from unreceived orders."],
  ["Delivery Policy", "Delivery is free on all orders in Pakistan. Estimated timelines depend on city and courier availability."],
  ["Returns & Refunds", "A 7-day return window applies where products are unused, undamaged, and returned with packaging."],
  ["Privacy & Data Usage", "We use account, order, and wallet data to provide shopping, delivery, and support services."],
  ["Prohibited Activities", "Fraud, false payment proofs, abuse, resale misuse, and attempts to disrupt the service are prohibited."],
  ["Limitation of Liability", "Nukta.Shop is not liable for indirect losses, courier delays beyond control, or misuse of accounts."],
  ["Contact Information", "For support, contact WhatsApp 03420286170 or email support@nukta.shop."]
];

export default function TermsPage() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="text-4xl font-black">Terms & Conditions</h1>
      <p className="urdu mt-2 text-gold">شرائط و ضوابط</p>
      <div className="mt-8 grid gap-4">
        {sections.map(([title, text]) => (
          <article key={title} className="glass rounded-lg p-5">
            <h2 className="text-xl font-bold text-emerald">{title}</h2>
            <p className="mt-3 leading-7 text-slate-300">{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
