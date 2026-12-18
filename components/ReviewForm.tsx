"use client";

import { useState, type FormEvent } from "react";
import { hello, waLink } from "@/lib/wa";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function ReviewForm() {
  const [item, setItem] = useState("");
  const [review, setReview] = useState("");
  const [name, setName] = useState("");
  const [mayPublish, setMayPublish] = useState(false);
  const [mayName, setMayName] = useState(false);
  const [error, setError] = useState("");

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!review.trim()) {
      setError("Write a few words about your order first.");
      return;
    }
    const permission = !mayPublish
      ? "Please do not publish this review."
      : mayName
        ? "You may publish this review with my name."
        : "You may publish this review, but not my name.";
    const msg = [
      hello("here is my review."),
      item.trim() && `What I bought: ${item.trim()}`,
      `Review: ${review.trim()}`,
      name.trim() && `Name: ${name.trim()}`,
      permission,
    ]
      .filter(Boolean)
      .join("\n");
    window.open(waLink(msg), "_blank", "noopener");
  };

  return (
    <form className="quote-form" onSubmit={onSubmit} noValidate>
      <h3>Tell us how it went</h3>
      <p>Your review opens in WhatsApp, ready to send. Nothing appears on this website unless you allow it.</p>
      <label htmlFor="r-item">What did you buy?</label>
      <input id="r-item" type="text" value={item} onChange={(e) => setItem(e.target.value)} />
      <label htmlFor="r-review">Your review</label>
      <textarea id="r-review" rows={5} className={error ? "is-invalid" : undefined} value={review} onChange={(e) => { setReview(e.target.value); setError(""); }} />
      <label htmlFor="r-name">Your name</label>
      <input id="r-name" type="text" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
      <div className="consents">
        <label><input type="checkbox" checked={mayPublish} onChange={(e) => setMayPublish(e.target.checked)} /> You may publish my review on your website</label>
        <label><input type="checkbox" checked={mayName} disabled={!mayPublish} onChange={(e) => setMayName(e.target.checked)} /> You may show my name with it</label>
      </div>
      {error && <p className="form-error" role="alert">{error}</p>}
      <button className="btn btn-tan btn-lg" type="submit">
        <WhatsAppIcon className="ico" />
        Send my review
      </button>
    </form>
  );
}
