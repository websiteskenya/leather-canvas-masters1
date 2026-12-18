"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type TouchEvent } from "react";
import { categories, countIn, photos, type Photo } from "@/lib/catalog";
import { hello, waLink } from "@/lib/wa";
import { useCatalog } from "./CatalogProvider";

export function Gallery() {
  const { filter, setFilter } = useCatalog();
  const visible = filter === "all" ? photos : photos.filter((p) => p.cat === filter);

  const [openFile, setOpenFile] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchX = useRef<number | null>(null);

  const index = openFile ? visible.findIndex((p) => p.file === openFile) : -1;
  const current: Photo | null = index >= 0 ? visible[index] : null;

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (current && !d.open) d.showModal();
    if (!current && d.open) d.close();
  }, [current]);

  const step = (dir: number) => {
    if (!visible.length || index < 0) return;
    setOpenFile(visible[(index + dir + visible.length) % visible.length].file);
  };

  const onTouchEnd = (e: TouchEvent) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    touchX.current = null;
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
  };

  return (
    <section id="gallery" className="gallery">
      <div className="wrap">
        <div className="section-head">
          <div>
            <span className="eyebrow">OUR WORK</span>
            <h2>From the Workshop</h2>
          </div>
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

        <div className="masonry">
          {visible.map((p) => (
            <button key={p.file} type="button" className="g-item" aria-label={`View photo: ${p.alt}`} onClick={() => setOpenFile(p.file)}>
              <Image src={`/photos/${p.file}.jpg`} width={p.w} height={p.h} alt={p.alt} sizes="(max-width: 560px) 50vw, (max-width: 980px) 50vw, 400px" />
            </button>
          ))}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-label="Photo viewer"
        onClose={() => setOpenFile(null)}
        onClick={(e) => e.target === dialogRef.current && setOpenFile(null)}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") step(-1);
          else if (e.key === "ArrowRight") step(1);
        }}
        onTouchStart={(e) => (touchX.current = e.changedTouches[0].clientX)}
        onTouchEnd={onTouchEnd}
      >
        <button type="button" className="lb-close" aria-label="Close photo" onClick={() => setOpenFile(null)}>&times;</button>
        <div className="lb-stage">
          <button type="button" className="lb-nav lb-prev" aria-label="Previous photo" onClick={() => step(-1)}>&#8249;</button>
          <figure>
            {current && (
              <>
                <Image src={`/photos/${current.file}.jpg`} width={current.w} height={current.h} alt={current.alt} sizes="90vw" />
                <figcaption>
                  <span>{current.alt}</span> <span className="lb-pos">{index + 1} / {visible.length}</span>
                </figcaption>
              </>
            )}
          </figure>
          <button type="button" className="lb-nav lb-next" aria-label="Next photo" onClick={() => step(1)}>&#8250;</button>
        </div>
        <a
          className="btn btn-tan btn-sm"
          href={waLink(hello(`I saw this on your website and would like a quote: ${current?.alt ?? ""}`))}
          target="_blank"
          rel="noopener"
        >
          Ask about this on WhatsApp
        </a>
      </dialog>
    </section>
  );
}
