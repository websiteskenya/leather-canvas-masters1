import Image from "next/image";
import { AddToList } from "@/components/AddToList";
import { categories, countIn, photoByFile } from "@/lib/catalog";
import { hello, waLink } from "@/lib/wa";
import Link from "next/link";

export function Products() {
  return (
    <section id="products" className="products">
      <div className="wrap">
        <div className="section-head">
          <div>
            <span className="eyebrow">WHAT WE MAKE</span>
            <h2>Explore by Category</h2>
          </div>
          <Link className="btn btn-ink-line btn-sm" href="/products">See all products</Link>
        </div>

        <div className="cards">
          {categories.map((c) => {
            const cover = photoByFile(c.cover);
            const n = countIn(c.id);
            return (
              <article className="card" key={c.id}>
                <Link href={`/products/${c.id}`} className="card-media" aria-label={`See ${c.name}`}>
                  <Image
                    src={`/photos/${cover.file}.jpg`}
                    width={cover.w}
                    height={cover.h}
                    alt={cover.alt}
                    sizes="(max-width: 560px) 100vw, (max-width: 980px) 50vw, 400px"
                  />
                  <span className="card-count">{n} {n === 1 ? "photo" : "photos"}</span>
                </Link>
                <div className="card-body">
                  <h3>{c.name}</h3>
                  <p>{c.blurb}</p>
                  <div className="card-actions">
                    <Link className="card-link" href={`/products/${c.id}`}>
                      See the range<span> →</span>
                    </Link>
                    <a className="card-quote" href={waLink(hello(`I would like a quote for ${c.name}.`))} target="_blank" rel="noopener">
                      Get a quote
                    </a>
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
            <p>
              Tarpaulins, car ports, seat cushioning, camping essentials and leather belts. Photos are on the way, so message us with your size and what you need.
            </p>
            <div className="chips">
              <span>Tarpaulins</span><span>Car Ports</span><span>Seat Cushioning</span><span>Camping Essentials</span><span>Leather Belts</span>
            </div>
          </div>
          <a
            className="btn btn-tan"
            href={waLink(hello("I need a tarpaulin, car port, cushion, camping gear or leather belt. Here is what I am looking for:"))}
            target="_blank"
            rel="noopener"
          >
            Ask on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
