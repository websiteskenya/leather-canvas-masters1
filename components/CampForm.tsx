"use client";

import { useState, type FormEvent } from "react";
import { hello, waLink } from "@/lib/wa";
import { WhatsAppIcon } from "./WhatsAppIcon";

const ITEMS = ["Safari tents", "Director's chairs", "Camp loungers", "Chair cushions", "Cooler box covers", "Tarpaulins"];

export function CampForm() {
  const [camp, setCamp] = useState("");
  const [place, setPlace] = useState("");
  const [qty, setQty] = useState<Record<string, string>>({});
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const wanted = ITEMS.filter((i) => Number(qty[i]) > 0);
    if (!wanted.length) {
      setError("Enter a quantity for at least one item.");
      return;
    }
    const msg = [
      hello("I would like one quote to outfit a camp or lodge."),
      camp.trim() && `Camp or lodge: ${camp.trim()}`,
      place.trim() && `Location: ${place.trim()}`,
      ...wanted.map((i) => `${i}: ${Number(qty[i])}`),
      notes.trim() && `Sizes, colours and notes: ${notes.trim()}`,
    ]
      .filter(Boolean)
      .join("\n");
    window.open(waLink(msg), "_blank", "noopener");
  };

  return (
    <form className="quote-form" onSubmit={onSubmit} noValidate>
      <h3>Outfit your camp</h3>
      <p>Enter how many of each you need and send it as one request.</p>
      <label htmlFor="c-camp">Camp or lodge name</label>
      <input id="c-camp" type="text" autoComplete="organization" value={camp} onChange={(e) => setCamp(e.target.value)} />
      <label htmlFor="c-place">Where is it?</label>
      <input id="c-place" type="text" value={place} onChange={(e) => setPlace(e.target.value)} />
      <div className="qty-list">
        {ITEMS.map((i) => (
          <label key={i}>
            <span>{i}</span>
            <input type="number" min={0} inputMode="numeric" placeholder="0" value={qty[i] ?? ""} onChange={(e) => { setError(""); setQty((q) => ({ ...q, [i]: e.target.value })); }} />
          </label>
        ))}
      </div>
      <label htmlFor="c-notes">Sizes, colours and notes</label>
      <textarea id="c-notes" rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} />
      {error && <p className="form-error" role="alert">{error}</p>}
      <button className="btn btn-tan btn-lg" type="submit">
        <WhatsAppIcon className="ico" />
        Ask for a camp quote
      </button>
    </form>
  );
}
