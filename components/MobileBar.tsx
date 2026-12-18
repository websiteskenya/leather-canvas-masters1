import Link from "next/link";
import { hello, PHONES, waLink } from "@/lib/wa";
import { WhatsAppIcon } from "./WhatsAppIcon";

/** Call, WhatsApp and Order, fixed to the bottom of phone screens. */
export function MobileBar() {
  return (
    <nav className="mobile-bar" aria-label="Quick actions">
      <a href={`tel:${PHONES[0].tel}`}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
        </svg>
        Call
      </a>
      <a className="mb-wa" href={waLink(hello("I would like a quote please."))} target="_blank" rel="noopener">
        <WhatsAppIcon className="ico" />
        WhatsApp
      </a>
      <Link href="/order">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 8h14l-1 12H6L5 8zm4 0V6a3 3 0 0 1 6 0v2" />
        </svg>
        Order
      </Link>
    </nav>
  );
}
