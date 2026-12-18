import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ReviewForm } from "@/components/ReviewForm";
import { Reviews } from "@/components/Reviews";

export const metadata: Metadata = {
  title: "Customer Reviews",
  description: "Bought from Leather & Canvas Masters? Send us your review on WhatsApp.",
  alternates: { canonical: "/reviews" },
};

export default function ReviewsPage() {
  return (
    <>
      <PageHero
        eyebrow="CUSTOMER REVIEWS"
        title={<>Bought from us? <em>Tell us how it went.</em></>}
        intro="We only publish real words from real customers, and only with their permission."
      />
      <Reviews />
      <section className="page-sec">
        <div className="wrap review-wrap">
          <ReviewForm />
        </div>
      </section>
    </>
  );
}
