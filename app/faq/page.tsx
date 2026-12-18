import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { faqGroups } from "@/lib/faq";
import { hello, waLink } from "@/lib/wa";

export const metadata: Metadata = {
  title: "Delivery and FAQ",
  description:
    "Questions about ordering, delivery, timing and payment at Leather & Canvas Masters, Santak Estate, off Ngong Road, Nairobi.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="DELIVERY & FAQ"
        title={<>Questions, <em>answered.</em></>}
        intro="Ordering, delivery, timing and payment. If your question is not here, ask us on WhatsApp."
      >
        <a className="btn btn-tan btn-lg" href={waLink(hello("I have a question."))} target="_blank" rel="noopener">
          <WhatsAppIcon className="ico" />
          Ask a question
        </a>
      </PageHero>

      <section className="page-sec">
        <div className="wrap faq">
          {faqGroups.map((g) => (
            <div key={g.title}>
              <h2>{g.title}</h2>
              {g.items.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                  {f.link && <p><Link href={f.link.href} className="text-link-dark">{f.link.label} →</Link></p>}
                </details>
              ))}
            </div>
          ))}
        </div>
      </section>

      <section className="page-cta">
        <div className="wrap">
          <h2>Still have a question?</h2>
          <p>Message us and we will answer.</p>
          <a className="btn btn-tan btn-lg" href={waLink(hello("I have a question."))} target="_blank" rel="noopener">
            <WhatsAppIcon className="ico" />
            Ask on WhatsApp
          </a>
        </div>
      </section>
    </>
  );
}
