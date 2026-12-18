"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { clearList, removeItem, setQty, useQuoteList } from "@/lib/quoteList";
import { SITE_URL } from "@/lib/site";
import { hello, waLink } from "@/lib/wa";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function QuoteList() {
  const items = useQuoteList();
  const [ready, setReady] = useState(false);
  const [name, setName] = useState("");
  const [notes, setNotes] = useState("");
  useEffect(() => setReady(true), []);

  if (!ready) return <p className="list-empty">Loading your list…</p>;
  if (!items.length)
    return (
      <div className="list-empty">
        <p>Your list is empty. Add items from the product pages, the photos or the order builder.</p>
        <div className="actions">
          <Link className="btn btn-brown" href="/products">Browse products</Link>
          <Link className="btn btn-ink-line" href="/order">Build your order</Link>
        </div>
      </div>
    );

  const message = [
    hello("I would like a quote for these items:"),
    ...items.map((i, n) =>
      [
        `${n + 1}. ${i.name} x ${i.qty || 1}`,
        i.detail && `   ${i.detail}`,
        i.photo && i.image && `   Photo: ${SITE_URL}${i.image}`,
      ]
        .filter(Boolean)
        .join("\n"),
    ),
    name.trim() && `Name: ${name.trim()}`,
    notes.trim() && `Notes: ${notes.trim()}`,
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <div className="list-page">
      <ul className="list-items">
        {items.map((i) => (
          <li key={i.id}>
            {i.image ? <Image src={i.image} width={84} height={84} alt="" sizes="84px" /> : <span className="list-noimg" />}
            <div className="list-text">
              <b>{i.name}</b>
              {i.detail && <p>{i.detail}</p>}
              <button type="button" onClick={() => removeItem(i.id)} aria-label={`Remove ${i.name}`}>Remove</button>
            </div>
            <label>
              Qty
              <input
                type="number"
                min={1}
                inputMode="numeric"
                value={i.qty || ""}
                onChange={(e) => setQty(i.id, Math.max(0, Math.floor(Number(e.target.value))))}
                onBlur={() => !i.qty && setQty(i.id, 1)}
              />
            </label>
          </li>
        ))}
      </ul>

      <div className="quote-form">
        <h3>Send your list</h3>
        <label htmlFor="l-name">Your name (optional)</label>
        <input id="l-name" type="text" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
        <label htmlFor="l-notes">Sizes, colours and notes</label>
        <textarea id="l-notes" rows={4} value={notes} onChange={(e) => setNotes(e.target.value)} />
        <a className="btn btn-tan btn-lg" href={waLink(message)} target="_blank" rel="noopener">
          <WhatsAppIcon className="ico" />
          Send on WhatsApp
        </a>
        <p>Nothing is sent until you press send in WhatsApp.</p>
        <button type="button" className="list-clear" onClick={clearList}>Clear the whole list</button>
      </div>
    </div>
  );
}
