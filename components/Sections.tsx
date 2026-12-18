import Image from "next/image";
import Link from "next/link";
import { photoByFile } from "@/lib/catalog";

export function About() {
  const p = photoByFile("chair-director-cowhide");
  return (
    <section id="about" className="about">
      <div className="about-media">
        <Image src={`/photos/${p.file}.jpg`} width={p.w} height={p.h} alt={p.alt} sizes="(max-width: 900px) 90vw, 45vw" />
      </div>
      <div className="about-copy">
        <span className="eyebrow eyebrow-gold">OUR CRAFT</span>
        <h2>Craftsmen of leather, canvas and comfort.</h2>
        <p>
          Leather &amp; Canvas Masters has made tents, car seat covers, tarpaulins, bags and camping gear in Nairobi since 2015. We are makers and dealers working from Santak Estate, off Ngong Road.
        </p>
        <p>
          From a folding director&apos;s chair to a full set of safari van seat covers, each piece is cut, stitched and finished by hand, to the size and colours you ask for.
        </p>
        <div className="actions">
          <Link className="btn btn-line btn-lg" href="/contact">Visit the Workshop</Link>
          <Link className="btn btn-line btn-lg" href="/about">Our story</Link>
        </div>
      </div>
    </section>
  );
}

const TILES = [
  { n: "01", cls: "tile-dark", h: "The Art of Craftsmanship", p: "Handmade in Nairobi, with experience built up since 2015." },
  { n: "02", cls: "tile-brown", h: "Only Strong Materials", p: "Real leather, heavy canvas and solid hardware." },
  { n: "03", cls: "tile-sand", h: "Made to Your Size", p: "Seat covers, bags and canvas work cut to fit what you need." },
  { n: "04", cls: "tile-cream", h: "Easy to Order", p: "Send a photo, your size and colour on WhatsApp and we reply with a quote." },
];

export function Why() {
  return (
    <section id="why" className="why">
      <div className="wrap">
        <div className="section-head">
          <div>
            <span className="eyebrow">WHY CHOOSE US</span>
            <h2>Why customers come to us</h2>
          </div>
        </div>
      </div>
      <div className="tiles">
        {TILES.map((t) => (
          <div className={`tile ${t.cls}`} key={t.n}>
            <span className="tile-num">{t.n}</span>
            <h3>{t.h}</h3>
            <p>{t.p}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Steps() {
  const steps = [
    ["Message us", "Tell us what you need, with the size, the colour and a photo if you have one."],
    ["Get your quote", "We reply on WhatsApp with the price and how long it will take."],
    ["We make it", "Confirm with us and we cut and stitch it by hand. No online payment needed."],
  ];
  return (
    <section className="steps-sec" aria-labelledby="steps-h">
      <div className="wrap">
        <h2 id="steps-h">How to order</h2>
        <ol className="steps">
          {steps.map(([b, t], i) => (
            <li key={b}>
              <span>{i + 1}</span>
              <div><b>{b}</b><p>{t}</p></div>
            </li>
          ))}
        </ol>
        <p className="steps-more"><Link href="/how-to-order" className="text-link-dark">Read the full ordering and measuring guide →</Link></p>
      </div>
    </section>
  );
}
