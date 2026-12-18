"use client";

import { useState } from "react";
import { categories, countIn, photos } from "@/lib/catalog";
import { PhotoGrid } from "./PhotoGrid";

/** Filterable gallery. `bare` drops the section heading (used on the /gallery page, which has its own). */
export function Gallery({ bare = false }: { bare?: boolean }) {
  const [filter, setFilter] = useState("all");
  const visible = filter === "all" ? photos : photos.filter((p) => p.cat === filter);

  return (
    <section id="gallery" className="gallery">
      <div className="wrap">
        <div className="section-head">
          {bare ? <div /> : (
            <div>
              <span className="eyebrow">OUR WORK</span>
              <h2>From the Workshop</h2>
            </div>
          )}
          <p className="section-note">{visible.length} photos. Tap any photo to see it larger.</p>
        </div>

        <div className="filters" role="group" aria-label="Filter photos by category">
          {[{ id: "all", name: "All", n: photos.length }, ...categories.map((c) => ({ id: c.id, name: c.name, n: countIn(c.id) }))].map((c) => (
            <button
              key={c.id}
              type="button"
              className={`chip${filter === c.id ? " is-on" : ""}`}
              aria-pressed={filter === c.id}
              onClick={() => setFilter(c.id)}
            >
              {c.name} <span className="chip-n">{c.n}</span>
            </button>
          ))}
        </div>

        <PhotoGrid key={filter} photos={visible} />
      </div>
    </section>
  );
}
