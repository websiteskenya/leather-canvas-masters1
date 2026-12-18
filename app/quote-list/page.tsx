import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { QuoteList } from "@/components/QuoteList";

export const metadata: Metadata = {
  title: "Your Quote List",
  description: "The items you have saved, ready to send to Leather & Canvas Masters in one WhatsApp message.",
  alternates: { canonical: "/quote-list" },
  robots: { index: false },
};

export default function QuoteListPage() {
  return (
    <>
      <PageHero
        eyebrow="QUOTE LIST"
        title={<>Your list, <em>one message.</em></>}
        intro="Set the quantities, add any notes and send everything to us together on WhatsApp."
      />
      <section className="page-sec page-sec-sand">
        <div className="wrap">
          <QuoteList />
        </div>
      </section>
    </>
  );
}
