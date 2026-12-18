"use client";

import { useState, type FormEvent } from "react";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { hello, waLink } from "@/lib/wa";

const OPTIONS = [
  "Safari Tents", "Director's Chairs", "Camp Chairs & Cushions", "Vehicle Seat Covers", "Spare Wheel Covers",
  "Pickup Covers", "Cooler Box Covers", "Insulated Covers", "Canvas Travel Bags", "Leather Duffel Bags",
  "Cowhide Totes", "Maasai Print or Beaded Bags", "Tarpaulins", "Car Ports", "Camping Essentials",
  "Leather Belts", "Something else",
];

export function QuoteForm() {
  const [product, setProduct] = useState("");
  const [details, setDetails] = useState("");
  const [name, setName] = useState("");
  const [invalid, setInvalid] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!product) {
      setInvalid(true);
      return;
    }
    let msg = hello(`I would like a quote for: ${product}.`);
    if (details.trim()) msg += `\nDetails: ${details.trim()}`;
    if (name.trim()) msg += `\nName: ${name.trim()}`;
    window.open(waLink(msg), "_blank", "noopener");
  };

  return (
    <form className="quote-form" onSubmit={onSubmit} noValidate>
      <h3>Quick quote request</h3>
      <p>Fill this in and it opens WhatsApp with your message ready to send.</p>
      <label htmlFor="q-product">What do you need?</label>
      <select
        id="q-product"
        className={invalid ? "is-invalid" : undefined}
        value={product}
        onChange={(e) => { setProduct(e.target.value); setInvalid(false); }}
        required
      >
        <option value="">Choose a product</option>
        {OPTIONS.map((o) => <option key={o}>{o}</option>)}
      </select>
      <label htmlFor="q-details">Size, colour, quantity</label>
      <textarea id="q-details" rows={3} placeholder="e.g. 2 chairs, cowhide print" value={details} onChange={(e) => setDetails(e.target.value)} />
      <label htmlFor="q-name">Your name</label>
      <input id="q-name" type="text" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
      <button className="btn btn-tan btn-lg" type="submit">
        <WhatsAppIcon className="ico" />
        Send on WhatsApp
      </button>
    </form>
  );
}
