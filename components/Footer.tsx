import Image from "next/image";
import Link from "next/link";
import { HOURS_TEXT } from "@/lib/hours";
import { PHONES } from "@/lib/wa";
import { OpenStatus } from "./OpenStatus";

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
            <li><Link href="/products/tents">Safari Tents</Link></li>
            <li><Link href="/products/chairs">Chairs &amp; Cushions</Link></li>
            <li><Link href="/products/seat-covers">Vehicle Seat Covers</Link></li>
            <li><Link href="/products/canvas-bags">Canvas Travel Bags</Link></li>
            <li><Link href="/products/leather-bags">Leather Duffels</Link></li>
          </ul>
        </div>
        <div>
          <h4>PAGES</h4>
          <ul>
            <li><Link href="/products">All Products</Link></li>
            <li><Link href="/gallery">Gallery</Link></li>
            <li><Link href="/safari">Safari &amp; Camps</Link></li>
            <li><Link href="/order">Build Your Order</Link></li>
            <li><Link href="/quote-list">My Quote List</Link></li>
            <li><Link href="/how-to-order">How to Order</Link></li>
            <li><Link href="/#materials">Materials &amp; Colours</Link></li>
            <li><Link href="/care">Care Guide</Link></li>
            <li><Link href="/faq">Delivery &amp; FAQ</Link></li>
            <li><Link href="/reviews">Leave a Review</Link></li>
            <li><Link href="/about">About Us</Link></li>
            <li><Link href="/contact">Contact</Link></li>
            <li><Link href="/privacy">Privacy</Link></li>
          </ul>
        </div>
        <div>
          <h4>VISIT US</h4>
          <p>Santak Estate, Off Ngong Road<br />P.O. Box 45627-00100<br />Nairobi, Kenya</p>
          <p>{HOURS_TEXT}</p>
          <OpenStatus />
        </div>
        <div>
          <h4>CALL OR WHATSAPP</h4>
          <ul>
            {PHONES.map((p) => (
              <li key={p.tel}><a href={`tel:${p.tel}`}>{p.display}</a></li>
            ))}
            <li><a href="/contact.vcf">Save our contact</a></li>
          </ul>
        </div>
      </div>
      <div className="wrap foot-base">© {new Date().getFullYear()} Leather &amp; Canvas Masters. All rights reserved.</div>
    </footer>
  );
}
