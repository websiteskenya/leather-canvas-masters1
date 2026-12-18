import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { categories, photoByFile } from "@/lib/catalog";
import { hello, waLink } from "@/lib/wa";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Leather & Canvas Masters are makers and dealers of tents, car seat covers, tarpaulins, bags, car ports, seat cushioning and camping essentials, working from Santak Estate, off Ngong Road, Nairobi since 2015.",
  alternates: { canonical: "/about" },
};

const pillars = [
  { h: "Made by hand", p: "Every piece is cut, stitched and finished by hand in our Nairobi workshop." },
  { h: "Real materials", p: "Leather, heavy canvas, cowhide and solid hardware, chosen to take daily use and long journeys." },
  { h: "Made to your size", p: "Seat covers, bags, tents and canvas work are made to fit what you ask for, in the colours you choose." },
  { h: "Ordered on WhatsApp", p: "Send your size, colour and a photo. We reply with a quote. There is no online payment." },
];

export default function AboutPage() {
  const a = photoByFile("chair-director-cowhide");
  const b = photoByFile("duffel-tan-engraved");
  const c = photoByFile("tent-lodge-deck");
  return (
    <>
      <PageHero
        eyebrow="ABOUT US"
        title={<>Craftsmen of leather, canvas <em>and comfort.</em></>}
        intro="Makers and dealers working from Santak Estate, off Ngong Road, Nairobi, since 2015."
      />

      <section className="page-sec">
        <div className="wrap about-page">
          <div className="about-page-copy">
            <span className="eyebrow">WHO WE ARE</span>
            <h2>Handmade goods, made to order</h2>
            <p>
              Leather &amp; Canvas Masters makes and sells tents, car seat covers, tarpaulins, bags, car ports, seat cushioning, camping essentials, travel bags and leather belts. We have done this work in Nairobi since 2015.
            </p>
            <p>
              Our customers range from people who want a bag or a chair for themselves to safari operators who need seat covers, wheel covers and tents for their vehicles and camps. From a folding director&apos;s chair to a full set of safari van seat covers, each piece is made to the size and colours you ask for.
            </p>
            <div className="facts">
              <div><strong>2015</strong><span>Established</span></div>
              <div><strong>Nairobi</strong><span>Santak Estate, off Ngong Road</span></div>
              <div><strong>By hand</strong><span>Cut, stitched and finished in our workshop</span></div>
            </div>
          </div>
          <div className="about-page-media">
            <Image src={`/photos/${a.file}.jpg`} width={a.w} height={a.h} alt={a.alt} sizes="(max-width: 900px) 90vw, 40vw" priority />
          </div>
        </div>
      </section>

      <section className="page-sec page-sec-sand">
        <div className="wrap">
          <span className="eyebrow">HOW WE WORK</span>
          <h2>What you can expect</h2>
          <div className="pillars">
            {pillars.map((p, i) => (
              <div className="pillar" key={p.h}>
                <span className="tile-num">0{i + 1}</span>
                <h3>{p.h}</h3>
                <p>{p.p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="page-sec">
        <div className="wrap">
          <span className="eyebrow">WHAT WE MAKE</span>
          <h2>Our ranges</h2>
          <ul className="ranges">
            {categories.map((c2) => (
              <li key={c2.id}>
                <h3>{c2.name}</h3>
                <p>{c2.blurb}</p>
              </li>
            ))}
            <li>
              <h3>Also made to order</h3>
              <p>Tarpaulins, car ports, seat cushioning, camping essentials and leather belts.</p>
            </li>
          </ul>
          <div className="about-photos">
            <Image src={`/photos/${b.file}.jpg`} width={b.w} height={b.h} alt={b.alt} sizes="(max-width: 760px) 50vw, 30vw" loading="lazy" />
            <Image src={`/photos/${c.file}.jpg`} width={c.w} height={c.h} alt={c.alt} sizes="(max-width: 760px) 50vw, 30vw" loading="lazy" />
          </div>
          <p className="about-links">
            <Link href="/#gallery" className="text-link-dark">See the photo gallery →</Link>
            <Link href="/how-to-order" className="text-link-dark">How to order →</Link>
          </p>
        </div>
      </section>

      <section className="page-cta">
        <div className="wrap">
          <h2>Visit the workshop or send us a message</h2>
          <p>Santak Estate, off Ngong Road, Nairobi. See the materials and pick your colours.</p>
          <div className="actions center">
            <a className="btn btn-tan btn-lg" href={waLink(hello("I would like a quote please."))} target="_blank" rel="noopener">
              <WhatsAppIcon className="ico" />
              Get a Quote on WhatsApp
            </a>
            <Link className="btn btn-line btn-lg" href="/contact">Find the workshop</Link>
          </div>
        </div>
      </section>
    </>
  );
}
