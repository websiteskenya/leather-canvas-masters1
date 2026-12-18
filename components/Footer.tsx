import Image from "next/image";
import Link from "next/link";
import { PHONES } from "@/lib/wa";
import { CategoryLink } from "./CategoryLink";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <Image className="foot-logo" src="/logo-cream.png" width={640} height={403} alt="Leather & Canvas Masters, est. 2015" />
          <p>Tents, car seat covers, tarpaulins, bags, car ports, seat cushioning, camping essentials, travel bags and leather belts.</p>
        </div>
        <div>
          <h4>SHOP</h4>
          <ul>
            <li><CategoryLink cat="tents">Safari Tents</CategoryLink></li>
            <li><CategoryLink cat="chairs">Chairs &amp; Cushions</CategoryLink></li>
            <li><CategoryLink cat="seat-covers">Vehicle Seat Covers</CategoryLink></li>
            <li><CategoryLink cat="canvas-bags">Canvas Travel Bags</CategoryLink></li>
            <li><CategoryLink cat="leather-bags">Leather Duffels</CategoryLink></li>
          </ul>
        </div>
        <div>
          <h4>PAGES</h4>
          <ul>
            <li><Link href="/how-to-order">How to Order</Link></li>
            <li><Link href="/about">About Us</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4>VISIT US</h4>
          <p>Santak Estate, Off Ngong Road<br />P.O. Box 45627-00100<br />Nairobi, Kenya</p>
        </div>
        <div>
          <h4>CALL OR WHATSAPP</h4>
          <ul>
            {PHONES.map((p) => (
              <li key={p.tel}><a href={`tel:${p.tel}`}>{p.display}</a></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="wrap foot-base">© {new Date().getFullYear()} Leather &amp; Canvas Masters. All rights reserved.</div>
    </footer>
  );
}
