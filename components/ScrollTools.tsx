"use client";

import { useEffect, useRef, useState } from "react";

/** The progress line along the top of the screen and the back to top button. */
export function ScrollTools() {
  const bar = useRef<HTMLDivElement>(null);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
      setShowTop(window.scrollY > 600);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    // Page height changes when you move to another page or filter the gallery.
    const watcher = new ResizeObserver(update);
    watcher.observe(document.body);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      watcher.disconnect();
    };
  }, []);

  return (
    <>
      <div ref={bar} className="progress" aria-hidden="true" />
      <button type="button" className={`to-top${showTop ? " is-on" : ""}`} aria-label="Back to top" tabIndex={showTop ? 0 : -1} aria-hidden={!showTop} onClick={() => window.scrollTo({ top: 0 })}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 19V5M5 12l7-7 7 7" />
        </svg>
      </button>
    </>
  );
}
