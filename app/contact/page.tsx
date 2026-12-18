import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Contact } from "@/components/Contact";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { SITE_URL, MAPS_DIRECTIONS, MAPS_VIEW } from "@/lib/site";
import { hello, waLink } from "@/lib/wa";

export const metadata: Metadata = {
  title: "Contact and Directions",
  description:
    "Call, WhatsApp or visit Leather & Canvas Masters at Santak Estate, off Ngong Road, Nairobi. Phone numbers, map, directions and a quick quote request.",
  alternates: { canonical: "/contact" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Leather & Canvas Masters",
  url: SITE_URL,
  hasMap: MAPS_VIEW,
  telephone: ["+254724293396", "+254752293396", "+254726504117"],
  address: {
    "@type": "PostalAddress",
    streetAddress: "Santak Estate, Off Ngong Road, P.O. Box 45627-00100",
    addressLocality: "Nairobi",
    addressCountry: "KE",
  },
};

export default function ContactPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero
        eyebrow="CONTACT"
        title={<>Call, message or <em>visit the workshop.</em></>}
        intro="Santak Estate, off Ngong Road, Nairobi. Send us your size, colour and a photo on WhatsApp and we reply with a quote."
      >
        <a className="btn btn-tan btn-lg" href={waLink(hello("I would like a quote please."))} target="_blank" rel="noopener">
          <WhatsAppIcon className="ico" />
          Chat on WhatsApp
        </a>
        <a className="btn btn-line btn-lg" href={MAPS_DIRECTIONS} target="_blank" rel="noopener">Get directions</a>
      </PageHero>
      <Contact page />
    </>
  );
}
