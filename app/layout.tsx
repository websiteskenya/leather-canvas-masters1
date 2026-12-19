import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "./motion.css";
import { ContactChooser } from "@/components/ContactChooser";
import { Footer } from "@/components/Footer";
import { ListButton } from "@/components/ListButton";
import { MobileBar } from "@/components/MobileBar";
import { DesignerCredit } from "@/components/DesignerCredit";
import { Motion } from "@/components/Motion";
import { ScrollTools } from "@/components/ScrollTools";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { SITE_URL } from "@/lib/site";

// Stored in app/fonts so builds do not depend on downloading from Google Fonts.
const fraunces = localFont({
  src: [
    { path: "./fonts/fraunces-latin.woff2", weight: "500 700", style: "normal" },
    { path: "./fonts/fraunces-italic-latin.woff2", weight: "500 700", style: "italic" },
  ],
  variable: "--font-fraunces",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});
const inter = localFont({
  src: "./fonts/inter-latin.woff2",
  weight: "400 600",
  variable: "--font-inter",
  display: "swap",
});

// Used by the home hero and the navbar.
const marcellus = localFont({
  src: "./fonts/marcellus-latin.woff2",
  weight: "400",
  variable: "--font-marcellus",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});
const mulish = localFont({
  src: "./fonts/mulish-latin.woff2",
  weight: "400 800",
  variable: "--font-mulish",
  display: "swap",
});

const description =
  "Handmade director's chairs, safari vehicle seat covers, travel bags, leather duffels, tents, tarpaulins and camping gear from Santak Estate, off Ngong Road, Nairobi. Since 2015. Get a quote on WhatsApp.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Leather & Canvas Masters | Handmade Leather & Canvas Goods, Nairobi", template: "%s | Leather & Canvas Masters" },
  description,
  openGraph: {
    title: "Leather & Canvas Masters, Nairobi",
    description: "Handmade leather and canvas goods since 2015. Chairs, seat covers, bags, tents and camping gear. Quote on WhatsApp.",
    type: "website",
    images: [{ url: "/photos/bag-canvas-tan-2.jpg", width: 1050, height: 1400 }],
  },
};

export const viewport: Viewport = { themeColor: "#2B1D14" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable} ${marcellus.variable} ${mulish.variable}`}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <main id="main">{children}</main>
        <Footer />
        <DesignerCredit />
        <WhatsAppFloat />
        <MobileBar />
        <ScrollTools />
        <ListButton />
        <ContactChooser />
        <Motion />
      </body>
    </html>
  );
}
