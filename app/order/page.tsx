import type { Metadata } from "next";
import Link from "next/link";
import { OrderBuilder } from "@/components/OrderBuilder";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Build Your Order",
  description:
    "Choose a product, colour and quantity, and send your order request to Leather & Canvas Masters in Nairobi on WhatsApp.",
  alternates: { canonical: "/order" },
};

export default function OrderPage() {
  return (
    <>
      <PageHero
        eyebrow="BUILD YOUR ORDER"
        title={<>Pick it, colour it, <em>send it.</em></>}
        intro="Choose what you want made, the colour and how many. We reply on WhatsApp with a quote. There is no payment on this website."
      >
        <Link className="btn btn-line btn-lg" href="/how-to-order">How to measure</Link>
      </PageHero>
      <section className="page-sec page-sec-sand">
        <div className="wrap">
          <OrderBuilder />
        </div>
      </section>
    </>
  );
}
