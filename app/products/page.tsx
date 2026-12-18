import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Materials } from "@/components/Materials";
import { PageHero } from "@/components/PageHero";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { AddToList } from "@/components/AddToList";
import { categories, countIn, photoByFile } from "@/lib/catalog";
import { hello, waLink } from "@/lib/wa";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Safari tents, director's chairs, vehicle seat covers, spare wheel and pickup covers, cooler box covers, canvas travel bags, leather duffels, cowhide totes and Maasai bags, made by hand in Nairobi.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="PRODUCTS"
        title={<>Everything we make, <em>by category.</em></>}
        intro="Choose a range to see the photos, what is in it and what to send us for a quote."
      >
        <a className="btn btn-tan btn-lg" href={waLink(hello("please send me your full product list."))} target="_blank" rel="noopener">
          <WhatsAppIcon className="ico" />
          Ask for the full list
        </a>
      </PageHero>

      <section className="page-sec page-sec-sand">
        <div className="wrap">
          <div className="cards">
            {categories.map((c) => {
              const cover = photoByFile(c.cover);
              const n = countIn(c.id);
              return (
                <article className="card" key={c.id}>
                  <Link href={`/products/${c.id}`} className="card-media" aria-label={`See ${c.name}`}>
                    <Image src={`/photos/${cover.file}.jpg`} width={cover.w} height={cover.h} alt={cover.alt} sizes="(max-width: 560px) 100vw, (max-width: 980px) 50vw, 400px" />
                    <span className="card-count">{n} {n === 1 ? "photo" : "photos"}</span>
                  </Link>
                  <div className="card-body">
                    <h3>{c.name}</h3>
                    <p>{c.blurb}</p>
                    <div className="card-actions">
                      <Link className="card-link" href={`/products/${c.id}`}>See the range<span> →</span></Link>
                      <a className="card-quote" href={waLink(hello(`I would like a quote for ${c.name}.`))} target="_blank" rel="noopener">Get a quote</a>
                    </div>
                    <AddToList item={{ id: `cat:${c.id}`, name: c.name, image: `/photos/${cover.file}.jpg` }} />
                  </div>
                </article>
              );
            })}
          </div>
          <div className="also">
            <div className="also-copy">
              <h3>Also made to order</h3>
              <p>Tarpaulins, car ports, seat cushioning, camping essentials and leather belts. Message us with your size and what you need.</p>
              <div className="chips"><span>Tarpaulins</span><span>Car Ports</span><span>Seat Cushioning</span><span>Camping Essentials</span><span>Leather Belts</span></div>
            </div>
            <Link className="btn btn-tan" href="/how-to-order#canvas">What to send</Link>
          </div>
        </div>
      </section>
      <Materials />
    </>
  );
}
