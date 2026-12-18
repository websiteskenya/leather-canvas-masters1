import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { CatalogProvider } from "@/components/CatalogProvider";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { SITE_URL } from "@/lib/site";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});
const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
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
    images: [{ url: "/photos/bag-canvas-tan.jpg", width: 1050, height: 1400 }],
  },
};

export const viewport: Viewport = { themeColor: "#2B1D14" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <CatalogProvider>
          <main id="main">{children}</main>
          <Footer />
          <WhatsAppFloat />
        </CatalogProvider>
      </body>
    </html>
  );
}
