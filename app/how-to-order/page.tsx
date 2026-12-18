import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { guides, photoTips } from "@/lib/guides";
import { photoByFile } from "@/lib/catalog";
import { hello, waLink } from "@/lib/wa";

export const metadata: Metadata = {
  title: "How to Order and Measuring Guide",
  description:
    "How to order from Leather & Canvas Masters in Nairobi: what to send on WhatsApp and how to measure for seat covers, tents, bags, chairs and covers.",
  alternates: { canonical: "/how-to-order" },
};

const steps: [string, string][] = [
  ["Message us on WhatsApp", "Tell us what you need. Use the checklists below so we have what we need to quote."],
  ["Get your quote", "We reply with the price and how long it will take."],
  ["Confirm", "Agree the details with us. There is no online payment on this website, so payment is arranged with us directly."],
  ["We make it", "Your order is cut, stitched and finished by hand in our Nairobi workshop."],
];

export default function HowToOrderPage() {
  return (
    <>
      <PageHero
        eyebrow="HOW TO ORDER"
        title={<>Send us the details. <em>We send you a quote.</em></>}
        intro="Everything starts on WhatsApp. Use the checklists on this page so your first message has what we need to give you an accurate quote."
      >
        <a className="btn btn-tan btn-lg" href={waLink(hello("I would like a quote please."))} target="_blank" rel="noopener">
          <WhatsAppIcon className="ico" />
          Message us on WhatsApp
        </a>
        <Link className="btn btn-line btn-lg" href="/order">Build your order</Link>
      </PageHero>

      <section className="page-sec">
        <div className="wrap">
          <ol className="steps steps-4">
            {steps.map(([b, t], i) => (
              <li key={b}>
                <span>{i + 1}</span>
                <div><b>{b}</b><p>{t}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="page-sec page-sec-sand">
        <div className="wrap">
          <span className="eyebrow">WHAT TO SEND</span>
          <h2>Pick what you are ordering</h2>
          <nav className="jump" aria-label="Jump to a product guide">
            {guides.map((g) => (
              <a key={g.id} href={`#${g.id}`} className="chip">{g.title}</a>
            ))}
          </nav>

          <div className="guides">
            {guides.map((g) => {
              const p = g.photo ? photoByFile(g.photo) : null;
              const message = hello(`I would like a quote for: ${g.title}.\n${g.template.map((t) => `${t}: `).join("\n")}`);
              return (
                <article className="guide" id={g.id} key={g.id}>
                  {p ? (
                    <div className="guide-media">
                      <Image src={`/photos/${p.file}.jpg`} width={p.w} height={p.h} alt={p.alt} sizes="(max-width: 900px) 90vw, 30vw" />
                    </div>
                  ) : null}
                  <div className="guide-body">
                    <h3>{g.title}</h3>
                    <p className="guide-intro">{g.intro}</p>
                    <h4>Send us</h4>
                    <ul className="checklist">
                      {g.send.map((s) => <li key={s}>{s}</li>)}
                    </ul>
                    <h4>How to measure</h4>
                    <ul className="measure">
                      {g.measure.map((m) => <li key={m}>{m}</li>)}
                    </ul>
                    <a className="btn btn-brown" href={waLink(message)} target="_blank" rel="noopener">
                      <WhatsAppIcon className="ico" />
                      {g.cta}
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="page-sec">
        <div className="wrap tips-wrap">
          <div>
            <span className="eyebrow">PHOTO TIPS</span>
            <h2>Good photos get better quotes</h2>
          </div>
          <ul className="checklist tips">
            {photoTips.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </div>
      </section>

      <section className="page-cta">
        <div className="wrap">
          <h2>Not sure what to send?</h2>
          <p>Message us with what you have in mind and we will tell you what we need.</p>
          <a className="btn btn-tan btn-lg" href={waLink(hello("I am not sure what to send for a quote. Here is what I am looking for:"))} target="_blank" rel="noopener">
            <WhatsAppIcon className="ico" />
            Ask on WhatsApp
          </a>
        </div>
      </section>
    </>
  );
}
