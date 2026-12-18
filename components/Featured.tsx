"use client";

import Image from "next/image";
import { useState } from "react";
import { photoByFile } from "@/lib/catalog";
import { hello, waLink } from "@/lib/wa";

const FILES = ["bag-canvas-tan-2", "bag-canvas-satchel", "bag-canvas-grey", "bag-canvas-pair"];
const LABELS = ["beige and tan duffel", "cream canvas bag with buckles", "grey and tan travel bag", "olive and beige duffels"];

export function Featured() {
  const [i, setI] = useState(0);
  const main = photoByFile(FILES[i]);
  return (
    <section id="featured" className="wrap featured-wrap">
      <div className="featured">
        <div className="featured-copy">
          <span className="eyebrow">FEATURED PRODUCT</span>
          <h2>Canvas &amp; Leather Travel Duffel</h2>
          <p className="featured-price">Price on request</p>
          <p>
            A roomy travel duffel in tough canvas with real leather straps and trim, plus front and side zip pockets. Tell us the size and colours you want and we will send you a quote.
          </p>
          <dl className="specs">
            <div><dt>MATERIAL</dt><dd>Canvas, leather trim</dd></div>
            <div><dt>SIZE</dt><dd>Made to your size</dd></div>
            <div><dt>COLOURS</dt><dd>Beige and brown, grey and tan, olive and tan</dd></div>
          </dl>
          <div>
            <a className="btn btn-brown btn-lg" href={waLink(hello("I would like to order the Canvas & Leather Travel Duffel."))} target="_blank" rel="noopener">
              Order on WhatsApp
            </a>
          </div>
        </div>
        <div className="featured-media">
          <Image src={`/photos/${main.file}.jpg`} width={main.w} height={main.h} alt={main.alt} sizes="(max-width: 900px) 90vw, 45vw" />
          <div className="thumbs" role="group" aria-label="More canvas bag photos">
            {FILES.map((f, idx) => {
              const p = photoByFile(f);
              return (
                <button
                  key={f}
                  type="button"
                  className={`thumb${idx === i ? " is-active" : ""}`}
                  aria-label={`Show ${LABELS[idx]}`}
                  aria-pressed={idx === i}
                  onClick={() => setI(idx)}
                >
                  <Image src={`/photos/${p.file}.jpg`} width={76} height={76} alt="" sizes="76px" />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
