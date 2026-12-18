"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type TouchEvent } from "react";
import { categories, type Photo } from "@/lib/catalog";
import { hello, waLink } from "@/lib/wa";
import { AddToList } from "./AddToList";

/** Masonry photo grid with a previous/next lightbox. */
export function PhotoGrid({ photos }: { photos: Photo[] }) {
  const [openFile, setOpenFile] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchX = useRef<number | null>(null);

  const index = openFile ? photos.findIndex((p) => p.file === openFile) : -1;
  const current: Photo | null = index >= 0 ? photos[index] : null;

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (current && !d.open) d.showModal();
    if (!current && d.open) d.close();
  }, [current]);

  const step = (dir: number) => {
    if (!photos.length || index < 0) return;
    setOpenFile(photos[(index + dir + photos.length) % photos.length].file);
  };

  const onTouchEnd = (e: TouchEvent) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    touchX.current = null;
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
  };

  return (
    <>
      <div className="masonry">
        {photos.map((p) => (
          <button key={p.file} type="button" className="g-item" aria-label={`View photo: ${p.alt}`} onClick={() => setOpenFile(p.file)}>
            <Image src={`/photos/${p.file}.jpg`} width={p.w} height={p.h} alt={p.alt} sizes="(max-width: 980px) 50vw, 400px" />
          </button>
        ))}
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
                  <span>{current.alt}</span> <span className="lb-pos">{index + 1} / {photos.length}</span>
                </figcaption>
              </>
            )}
          </figure>
          <button type="button" className="lb-nav lb-next" aria-label="Next photo" onClick={() => step(1)}>&#8250;</button>
        </div>
        <div className="lb-actions">
        {current && (
          <AddToList
            key={current.file}
            className="btn btn-line btn-sm"
            item={{ id: `photo:${current.file}`, name: categories.find((c) => c.id === current.cat)!.name, detail: current.alt, image: `/photos/${current.file}.jpg`, photo: true }}
          />
        )}
        <a
          className="btn btn-tan btn-sm"
          href={waLink(hello(`I saw this on your website and would like a quote: ${current?.alt ?? ""}`))}
          target="_blank"
          rel="noopener"
        >
          Ask about this on WhatsApp
        </a>
        </div>
      </dialog>
    </>
  );
}
