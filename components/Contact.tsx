import { PHONES, hello, waLink } from "@/lib/wa";
import Link from "next/link";
import { HOURS_TEXT } from "@/lib/hours";
import { MAPS_DIRECTIONS, MAPS_VIEW } from "@/lib/site";
import { OpenStatus } from "./OpenStatus";
import { QuoteForm } from "./QuoteForm";

export function Contact({ page = false }: { page?: boolean }) {
  return (
    <section id="contact" className="contact">
      <div className="wrap">
        {!page && (
          <div className="section-head">
            <div>
              <span className="eyebrow eyebrow-gold">CONTACT</span>
              <h2>Visit us or ask for a quote</h2>
            </div>
            <Link className="btn btn-line btn-sm" href="/contact">Open the contact page</Link>
          </div>
        )}
        <div className="contact-grid">
          <div className="contact-info">
            <div className="info-block">
              <h3>Workshop</h3>
              <address>Santak Estate, Off Ngong Road<br />P.O. Box 45627-00100<br />Nairobi, Kenya</address>
              <a className="text-link" href={MAPS_DIRECTIONS} target="_blank" rel="noopener">
                Get directions →
              </a>
              <a className="text-link text-link-2" href={MAPS_VIEW} target="_blank" rel="noopener">
                Open in Google Maps →
              </a>
            </div>
            <div className="info-block">
              <h3>Call or WhatsApp</h3>
              <ul className="phones">
                {PHONES.map((p) => (
                  <li key={p.tel}>
                    <span>{p.display}</span>
                    <span className="phone-actions">
                      <a href={`tel:${p.tel}`} aria-label={`Call ${p.display}`}>Call</a>
                      <a href={waLink(hello("I would like a quote please."), p.wa)} target="_blank" rel="noopener" aria-label={`WhatsApp ${p.display}`}>WhatsApp</a>
                    </span>
                  </li>
                ))}
              </ul>
              <a className="text-link" href="/contact.vcf">Save our contact to your phone →</a>
            </div>
            <div className="info-block">
              <h3>Opening hours</h3>
              <OpenStatus />
              <p className="hours-text">{HOURS_TEXT}</p>
            </div>
            {/* EMAIL: add an <div className="info-block"> with a mailto: link here once the email address is confirmed. */}
            <QuoteForm />
          </div>

          <div className="map">
            <iframe
              title="Map showing Santak Estate, off Ngong Road, Nairobi"
              src="https://www.google.com/maps?q=Santak+Estate+Off+Ngong+Road+Nairobi&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
