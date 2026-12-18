import Image from "next/image";
import Link from "next/link";
import { Header } from "./Header";
import { OpenStatus } from "./OpenStatus";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { photoByFile } from "@/lib/catalog";
import { hello, waLink } from "@/lib/wa";

/** "Diagonal Cut": copy on coffee brown, photo sliced in on the right (above the copy on tablet and phone). */
export function Hero() {
  const p = photoByFile("chair-director-cowhide");
  return (
    <section id="top" className="hero hero-cut">
      <div className="cut-photo">
        <Image src={`/photos/${p.file}.jpg`} alt={p.alt} fill priority sizes="(max-width: 900px) 100vw, 62vw" />
      </div>
      <div className="cut-edge" aria-hidden="true" />
      <Header />
      <div className="cut-body">
        <h1>
          Sit down in the wild. <span>Stay a while.</span>
        </h1>
        <p className="lead">
          Director&apos;s chairs in canvas and cowhide, with tents and camp gear to match, made by hand in Nairobi.
        </p>
        <div className="actions">
          <a className="btn btn-tan btn-lg" href={waLink(hello("I would like a quote please."))} target="_blank" rel="noopener">
            <WhatsAppIcon className="ico" />
            Get a quote on WhatsApp
          </a>
          <Link className="btn btn-line btn-lg" href="/products/chairs">See chairs</Link>
        </div>
        <ul className="cut-facts">
          <li><b>2015</b>Making since</li>
          <li><b>Mon–Sat</b>8 am to 5 pm</li>
          <li><b>Nairobi</b>Off Ngong Road</li>
        </ul>
        <OpenStatus />
      </div>
    </section>
  );
}
