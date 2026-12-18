import { Hero } from "@/components/Hero";
import { TrustStrip } from "@/components/TrustStrip";
import { Products } from "@/components/Products";
import { TentsBand } from "@/components/TentsBand";
import { Featured } from "@/components/Featured";
import { Gallery } from "@/components/Gallery";
import { About, Why, Steps } from "@/components/Sections";
import { Contact } from "@/components/Contact";
import { Materials } from "@/components/Materials";
import { Reviews } from "@/components/Reviews";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Leather & Canvas Masters",
  description:
    "Makers and dealers of tents, car seat covers, tarpaulins, bags, car ports, seat cushioning, camping essentials, travel bags and leather belts.",
  url: "https://leather-canvas-masters.vercel.app",
  foundingDate: "2015",
  telephone: ["+254724293396", "+254752293396", "+254726504117"],
  address: {
    "@type": "PostalAddress",
    streetAddress: "Santak Estate, Off Ngong Road, P.O. Box 45627-00100",
    addressLocality: "Nairobi",
    addressCountry: "KE",
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "08:00",
    closes: "17:00",
  },
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Hero />
        <TrustStrip />
        <Products />
        <TentsBand />
        <Featured />
        <Materials />
        <Gallery />
        <About />
        <Why />
        <Reviews />
        <Steps />
        <Contact />
    </>
  );
}
