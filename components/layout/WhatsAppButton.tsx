import { WHATSAPP_NUMBER } from "@/lib/constants";

export function WhatsAppButton() {
  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=Assalam%20o%20Alaikum!%20I%20need%20help%20with%20Nukta.Shop`;
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="group fixed bottom-5 right-5 z-50 grid h-12 w-12 place-items-center rounded-full bg-[#25D366] text-white shadow-2xl transition hover:scale-110 md:bottom-6 md:right-6 md:h-14 md:w-14 animate-pulse-whatsapp"
    >
      <span className="pointer-events-none absolute bottom-16 right-0 hidden whitespace-nowrap rounded-md bg-slate-950 px-3 py-1 text-xs opacity-0 shadow-xl transition group-hover:opacity-100 md:block">Chat on WhatsApp</span>
      <svg viewBox="0 0 32 32" className="h-7 w-7 fill-current" aria-hidden="true">
        <path d="M16.02 3.2A12.69 12.69 0 0 0 5.08 22.35L3.2 29l6.83-1.79A12.7 12.7 0 1 0 16.02 3.2Zm0 23.18a10.5 10.5 0 0 1-5.35-1.46l-.38-.23-4.05 1.06 1.08-3.94-.25-.41a10.48 10.48 0 1 1 8.95 4.98Zm5.75-7.84c-.31-.16-1.86-.92-2.15-1.02-.29-.11-.5-.16-.71.16s-.81 1.02-.99 1.23-.37.24-.68.08a8.6 8.6 0 0 1-2.54-1.56 9.5 9.5 0 0 1-1.76-2.19c-.18-.31-.02-.48.14-.63.14-.14.31-.37.47-.55.16-.18.21-.31.31-.52.11-.21.05-.39-.03-.55-.08-.16-.71-1.7-.97-2.33-.26-.61-.52-.53-.71-.54h-.61c-.21 0-.55.08-.84.39s-1.1 1.07-1.1 2.62 1.13 3.04 1.29 3.25c.16.21 2.22 3.39 5.38 4.75.75.32 1.34.52 1.79.66.75.24 1.44.21 1.98.13.6-.09 1.86-.76 2.12-1.49.26-.73.26-1.36.18-1.49-.08-.13-.29-.21-.6-.37Z" />
      </svg>
    </a>
  );
}
