import Image from "next/image";
import Link from "next/link";
import { materials } from "@/lib/materials";

export function Materials() {
  return (
    <section id="materials" className="materials">
      <div className="wrap">
        <div className="section-head">
          <div>
            <span className="eyebrow">MATERIALS &amp; COLOURS</span>
            <h2>What our pieces are made of</h2>
          </div>
          <Link className="btn btn-brown btn-sm" href="/order">Build your order</Link>
        </div>
        <ul className="swatches">
          {materials.map((m) => (
            <li key={m.id}>
              <Link href={`/products/${m.cat}`} className="swatch">
                <Image src={`/swatches/${m.id}.jpg`} width={360} height={360} alt={m.name} sizes="(max-width: 560px) 45vw, 190px" />
                <b>{m.name}</b>
                <span>{m.used}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="swatch-note">
          These are cut from photos of our own work, so shades can look different on your screen. Ask us about other colours.
        </p>
      </div>
    </section>
  );
}
