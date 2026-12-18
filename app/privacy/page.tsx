import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { PHONES } from "@/lib/wa";

export const metadata: Metadata = {
  title: "Privacy",
  description: "How the Leather & Canvas Masters website handles your information.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="PRIVACY"
        title="Privacy"
        intro="This website is a catalog. It does not take payments or create accounts."
      />
      <section className="page-sec">
        <div className="wrap prose">
          <h2>What this website collects</h2>
          <p>
            We do not collect or store your information on our servers through this website. There are no accounts and no online payments. We have not added advertising or analytics tools. If you use the quote list, it is saved in your own browser so it is still there when you come back. You can remove items or clear it at any time.
          </p>

          <h2>The quote forms</h2>
          <p>
            The quote forms, the order builder and the review form put together a message on your own device and open WhatsApp with it ready to send. We only receive what you choose to send us in WhatsApp. A review is published only if you allow it. WhatsApp&apos;s own terms and privacy policy apply to that conversation.
          </p>

          <h2>When you contact us</h2>
          <p>
            If you call or message us, we see your phone number and whatever you tell us. We use it to answer your question and prepare your quote.
          </p>

          <h2>Maps and hosting</h2>
          <p>
            The Contact page shows a Google Map. Loading it connects your browser to Google, which may use cookies under Google&apos;s own policies. The website is hosted on Vercel, which keeps standard server logs.
          </p>

          <h2>Questions</h2>
          <p>
            Ask us on {PHONES.map((p, i) => <span key={p.tel}>{i > 0 ? ", " : ""}<a href={`tel:${p.tel}`}>{p.display}</a></span>)}.
          </p>
          <p className="prose-date">Last updated 18 December 2026.</p>
        </div>
      </section>
    </>
  );
}
