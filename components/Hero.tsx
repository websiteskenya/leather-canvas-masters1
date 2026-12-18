import Image from "next/image";
import { Header } from "./Header";
import { OpenStatus } from "./OpenStatus";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { hello, waLink } from "@/lib/wa";
import { photoByFile } from "@/lib/catalog";

export function Hero() {
  const p = photoByFile("bag-canvas-tan-2");
  return (
    <section id="top" className="hero">
      <Header />
      <div className="hero-body">
        <div className="hero-copy">
          <span className="eyebrow eyebrow-gold">HANDMADE IN NAIROBI</span>
          <h1>
            Built from leather and canvas. <em>Made to last the journey.</em>
          </h1>
          <p className="lead">
            Director&apos;s chairs, safari vehicle seat covers, travel bags, tents and camping gear, crafted by hand off Ngong Road.
          </p>
          <div className="actions">
            <a className="btn btn-tan btn-lg" href={waLink(hello("I would like a quote please."))} target="_blank" rel="noopener">
              <WhatsAppIcon className="ico" />
              Get a Quote on WhatsApp
            </a>
            <a className="btn btn-line btn-lg" href="#products">Explore Products</a>
          </div>
          <OpenStatus />
        </div>
        <div className="hero-media">
          <Image src={`/photos/${p.file}.jpg`} width={p.w} height={p.h} alt={p.alt} priority sizes="(max-width: 900px) 100vw, 50vw" />
          <div className="badge">
            <strong>Since 2015</strong>
            <span>Santak Estate, Nairobi</span>
          </div>
        </div>
      </div>
    </section>
  );
}
