"use client";

import { useState, type FormEvent } from "react";
import { hello, waLink } from "@/lib/wa";
import { WhatsAppIcon } from "./WhatsAppIcon";

const ITEMS = ["Seat covers", "Spare wheel covers", "Cooler box covers", "Pickup bed covers"];
const FABRICS = ["Not sure yet", "Red Maasai check with grey trim", "Quilted beige and grey", "Something else"];

export function FleetForm() {
  const [company, setCompany] = useState("");
  const [vehicle, setVehicle] = useState("");
  const [count, setCount] = useState("1");
  const [items, setItems] = useState<string[]>([]);
  const [fabric, setFabric] = useState(FABRICS[0]);
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");

  const toggle = (item: string) => {
    setError("");
    setItems((list) => (list.includes(item) ? list.filter((i) => i !== item) : [...list, item]));
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!items.length) {
      setError("Tick at least one item.");
      return;
    }
    const msg = [
      hello("I would like a fleet quote for safari vehicles."),
      company.trim() && `Company: ${company.trim()}`,
      vehicle.trim() && `Vehicle make and model: ${vehicle.trim()}`,
      `Number of vehicles: ${count || "1"}`,
      `Items: ${items.join(", ")}`,
      items.includes("Seat covers") && `Seat cover fabric: ${fabric}`,
      notes.trim() && `Notes: ${notes.trim()}`,
    ]
      .filter(Boolean)
      .join("\n");
    window.open(waLink(msg), "_blank", "noopener");
  };

  return (
    <form className="quote-form" onSubmit={onSubmit} noValidate>
      <h3>Fleet quote</h3>
      <p>For safari operators with one vehicle or many. It opens WhatsApp with your request ready to send.</p>
      <label htmlFor="f-company">Company or your name</label>
      <input id="f-company" type="text" autoComplete="organization" value={company} onChange={(e) => setCompany(e.target.value)} />
      <label htmlFor="f-vehicle">Vehicle make and model</label>
      <input id="f-vehicle" type="text" placeholder="e.g. Land Cruiser safari conversion" value={vehicle} onChange={(e) => setVehicle(e.target.value)} />
      <label htmlFor="f-count">Number of vehicles</label>
      <input id="f-count" type="number" min={1} inputMode="numeric" value={count} onChange={(e) => setCount(e.target.value)} />
      <fieldset className="checks">
        <legend>What do the vehicles need?</legend>
        {ITEMS.map((i) => (
          <label key={i}>
            <input type="checkbox" checked={items.includes(i)} onChange={() => toggle(i)} /> {i}
          </label>
        ))}
      </fieldset>
      {items.includes("Seat covers") && (
        <>
          <label htmlFor="f-fabric">Seat cover fabric</label>
          <select id="f-fabric" value={fabric} onChange={(e) => setFabric(e.target.value)}>
            {FABRICS.map((f) => <option key={f}>{f}</option>)}
          </select>
        </>
      )}
      <label htmlFor="f-notes">Anything else</label>
      <textarea id="f-notes" rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} />
      {error && <p className="form-error" role="alert">{error}</p>}
      <button className="btn btn-tan btn-lg" type="submit">
        <WhatsAppIcon className="ico" />
        Ask for a fleet quote
      </button>
    </form>
  );
}
