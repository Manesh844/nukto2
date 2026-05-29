import type { Metadata } from "next";
import { Toaster } from "sonner";
import "./globals.css";
import { SiteChrome } from "@/components/layout/SiteChrome";

export const metadata: Metadata = {
  title: {
    default: "Nukta.Shop | Har Click Ka Nukta",
    template: "%s | Nukta.Shop"
  },
  description: "Pakistan's smartest shopping platform with Nukta Wallet, free delivery, and bilingual shopping experiences.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "https://nukta.shop"),
  openGraph: {
    title: "Nukta.Shop",
    description: "Har Click Ka Nukta - Pakistan's smartest shopping platform.",
    url: "https://nukta.shop",
    siteName: "Nukta.Shop",
    type: "website"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="font-sans antialiased">
        <SiteChrome>{children}</SiteChrome>
        <Toaster richColors position="bottom-right" theme="dark" />
      </body>
    </html>
  );
}
