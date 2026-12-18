import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CampForm } from "@/components/CampForm";
import { FleetForm } from "@/components/FleetForm";
import { PageHero } from "@/components/PageHero";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { photoByFile } from "@/lib/catalog";
import { hello, waLink } from "@/lib/wa";

export const metadata: Metadata = {
  title: "Safari Vehicles and Camps",
  description:
    "Seat covers, spare wheel covers, pickup covers, cooler box covers, tents and camp chairs for safari vehicles and camps, made by hand in Nairobi.",
  alternates: { canonical: "/safari" },
};

const groups = [
  {
    id: "vehicles",
    eyebrow: "FOR THE VEHICLE",
    title: "Fit out your safari vehicle",
    text: "Seat covers, wheel covers and cooler box covers made to fit your vehicle.",
    items: [
      { file: "seatcovers-quilted", label: "Seat covers", slug: "seat-covers" },
      { file: "cover-spare-wheel", label: "Spare wheel and pickup covers", slug: "vehicle" },
      { file: "covers-insulated", label: "Cooler box and insulated covers", slug: "cooler" },
    ],
  },
  {
    id: "camps",
    eyebrow: "FOR THE CAMP",
    title: "Equip your camp or lodge",
    text: "Tents, camp chairs and canvas work made to the size of your space.",
    items: [
      { file: "tent-lodge-deck", label: "Safari tents", slug: "tents" },
      { file: "chair-camp-lounger", label: "Chairs and cushions", slug: "chairs" },
      { file: "chair-director-cowhide", label: "Cowhide director's chairs", slug: "chairs" },
    ],
  },
];

export default function SafariPage() {
  return (
    <>
      <PageHero
        eyebrow="SAFARI & CAMPS"
        title={<>Gear for the vehicle <em>and the camp.</em></>}
        intro="Seat covers, wheel covers, cooler box covers, tents and chairs, made by hand in Nairobi for safari vehicles, camps and lodges."
      >
        <a className="btn btn-tan btn-lg" href={waLink(hello("I would like a quote for safari vehicle or camp gear. Here is what I need:"))} target="_blank" rel="noopener">
          <WhatsAppIcon className="ico" />
          Get a quote on WhatsApp
        </a>
        <a className="btn btn-line btn-lg" href="#fleet">Fleet quote</a>
        <a className="btn btn-line btn-lg" href="#camp">Outfit a camp</a>
      </PageHero>

      {groups.map((g, gi) => (
        <section key={g.id} id={g.id} className={`page-sec${gi % 2 === 0 ? " page-sec-sand" : ""}`}>
          <div className="wrap">
            <span className="eyebrow">{g.eyebrow}</span>
            <h2>{g.title}</h2>
            <p className="safari-text">{g.text}</p>
            <div className="safari-cards">
              {g.items.map((it) => {
                const p = photoByFile(it.file);
                return (
                  <Link key={it.file} href={`/products/${it.slug}`} className="safari-card">
                    <Image src={`/photos/${p.file}.jpg`} width={p.w} height={p.h} alt={p.alt} sizes="(max-width: 760px) 100vw, 33vw" />
                    <span>{it.label} <b aria-hidden="true">→</b></span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      ))}

      <section className="page-sec page-sec-sand">
        <div className="wrap safari-forms">
          <div id="fleet">
            <span className="eyebrow">SAFARI OPERATORS</span>
            <h2>Fleet quotes</h2>
            <FleetForm />
          </div>
          <div id="camp">
            <span className="eyebrow">CAMPS &amp; LODGES</span>
            <h2>Outfit a camp</h2>
            <CampForm />
          </div>
        </div>
      </section>

      <section className="page-sec">
        <div className="wrap tips-wrap">
          <div>
            <span className="eyebrow">ORDERING</span>
            <h2>One vehicle or several</h2>
          </div>
          <div>
            <p className="safari-text">
              Tell us the vehicle make and model, how many seats, and send photos of the seats and the spare wheel. For tents, send the size and layout. Our ordering guide lists exactly what to send for each item.
            </p>
            <p className="safari-links">
              <Link href="/how-to-order#seat-covers" className="text-link-dark">Seat cover checklist →</Link>
              <Link href="/how-to-order#tents" className="text-link-dark">Tent checklist →</Link>
              <Link href="/how-to-order#covers" className="text-link-dark">Wheel and cooler cover checklist →</Link>
            </p>
          </div>
        </div>
      </section>

      <section className="page-cta">
        <div className="wrap">
          <h2>Tell us what your vehicle or camp needs</h2>
          <p>Send the details on WhatsApp and we reply with a quote.</p>
          <a className="btn btn-tan btn-lg" href={waLink(hello("I would like a quote for safari vehicle or camp gear. Here is what I need:"))} target="_blank" rel="noopener">
            <WhatsAppIcon className="ico" />
            Message us on WhatsApp
          </a>
        </div>
      </section>
    </>
  );
}
