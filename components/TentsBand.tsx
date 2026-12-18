import Image from "next/image";
import { photoByFile } from "@/lib/catalog";
import { hello, waLink } from "@/lib/wa";
import { CategoryLink } from "./CategoryLink";

export function TentsBand() {
  const a = photoByFile("tent-camp-lawn");
  const b = photoByFile("tent-lodge-deck");
  return (
    <section className="tents" aria-labelledby="tents-h">
      <div className="tents-copy">
        <span className="eyebrow eyebrow-gold">CAMPS &amp; LODGES</span>
        <h2 id="tents-h">Tents built to stand in the bush.</h2>
        <p>
          Canvas safari tents on timber poles, or fitted to a raised deck with steps. Tell us the size and layout you need, and send a sketch or photo if you have one. We reply with a quote.
        </p>
        <div className="actions">
          <a className="btn btn-tan btn-lg" href={waLink(hello("I would like a quote for a tent."))} target="_blank" rel="noopener">
            Quote for a Tent
          </a>
          <CategoryLink cat="tents" className="btn btn-line btn-lg">See Tent Photos</CategoryLink>
        </div>
      </div>
      <div className="tents-media">
        <Image src={`/photos/${a.file}.jpg`} width={a.w} height={a.h} alt={a.alt} sizes="(max-width: 760px) 50vw, 35vw" />
        <Image src={`/photos/${b.file}.jpg`} width={b.w} height={b.h} alt={b.alt} sizes="(max-width: 760px) 50vw, 28vw" />
      </div>
    </section>
  );
}
