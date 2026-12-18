"use client";

import { useState } from "react";
import { buildProducts } from "@/lib/builder";
import { hello, waLink } from "@/lib/wa";
import { AddToList } from "./AddToList";
import { WhatsAppIcon } from "./WhatsAppIcon";

const OTHER = "Another colour (I will describe it)";
const UNSURE = "Not sure yet";

export function OrderBuilder() {
  const [productId, setProductId] = useState("");
  const [colour, setColour] = useState("");
  const [qty, setQty] = useState("1");
  const [details, setDetails] = useState("");
  const [name, setName] = useState("");

  const product = buildProducts.find((p) => p.id === productId);
  const colours = product ? [...product.colours, OTHER, UNSURE] : [];

  const message = product
    ? [
        hello("I would like a quote for this order:"),
        `Product: ${product.name}`,
        `Colour / material: ${colour || UNSURE}`,
        `Quantity: ${qty || "1"}`,
        details.trim() && `Size and details: ${details.trim()}`,
        name.trim() && `Name: ${name.trim()}`,
      ]
        .filter(Boolean)
        .join("\n")
    : "";

  return (
    <div className="builder">
      <div className="builder-steps">
        <fieldset>
          <legend><span>1</span> What do you want made?</legend>
          <div className="choices">
            {buildProducts.map((p) => (
              <label key={p.id} className={`choice${p.id === productId ? " is-on" : ""}`}>
                <input type="radio" name="b-product" checked={p.id === productId} onChange={() => { setProductId(p.id); setColour(""); }} />
                {p.name}
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend><span>2</span> Colour or material</legend>
          {product ? (
            <div className="choices">
              {colours.map((c) => (
                <label key={c} className={`choice${c === colour ? " is-on" : ""}`}>
                  <input type="radio" name="b-colour" checked={c === colour} onChange={() => setColour(c)} />
                  {c}
                </label>
              ))}
            </div>
          ) : (
            <p className="builder-wait">Choose a product first.</p>
          )}
        </fieldset>

        <fieldset className="builder-fields">
          <legend><span>3</span> Quantity and size</legend>
          <label htmlFor="b-qty">How many</label>
          <input id="b-qty" type="number" min={1} inputMode="numeric" value={qty} onChange={(e) => setQty(e.target.value)} />
          <label htmlFor="b-details">Size and details</label>
          <textarea id="b-details" rows={3} placeholder={product ? product.sizeHint : "Sizes, names, pockets, anything else"} value={details} onChange={(e) => setDetails(e.target.value)} />
          <label htmlFor="b-name">Your name (optional)</label>
          <input id="b-name" type="text" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
        </fieldset>
      </div>

      <aside className="builder-summary" aria-live="polite">
        <h3>Your message</h3>
        {product ? (
          <>
            <pre>{message}</pre>
            <a className="btn btn-tan btn-lg" href={waLink(message)} target="_blank" rel="noopener">
              <WhatsAppIcon className="ico" />
              Send on WhatsApp
            </a>
            <AddToList
              className="btn btn-line"
              item={{
                id: `build:${product.id}:${colour}:${details.trim()}`,
                name: product.name,
                detail: [colour || UNSURE, details.trim()].filter(Boolean).join("; "),
                qty: Math.max(1, Math.floor(Number(qty)) || 1),
              }}
            />
            <p>Opens WhatsApp with this message ready. Nothing is sent until you press send there.</p>
          </>
        ) : (
          <p>Choose a product and your WhatsApp message appears here.</p>
        )}
      </aside>
    </div>
  );
}
