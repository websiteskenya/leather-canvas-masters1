"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

// What moves as it scrolls into view. Nothing is hidden unless this script is running,
// and it does nothing for visitors who have asked their device to reduce motion.
const EFFECTS = [
  ["rise", ".card,.tile,.trust-item,.steps li,.featured-copy,.about-copy,.tents-copy,.also,.swatch,.guide,.reviews>*,.section-head,.g-item"],
  ["wipe", ".tents-media img,.about-media img,.about-page-media img,.about-photos img,.featured-media,.safari-card"],
  ["stitch", "h2:not(.prose h2)"],
] as const;

export function Motion() {
  const path = usePathname();

  // Cards rise one after another, large photos uncover on a slant, headings stitch themselves.
  useEffect(() => {
    const main = document.getElementById("main");
    if (!main || !("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const waiting = new Set<HTMLElement>();
    const done = (e: AnimationEvent) => {
      const el = e.target as HTMLElement;
      if (el.dataset.state === "in") delete el.dataset.state;
    };
    const watcher = new IntersectionObserver(
      (entries) => {
        let n = 0;
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          watcher.unobserve(el);
          waiting.delete(el);
          el.style.setProperty("--delay", `${Math.min(n++, 5) * 90}ms`);
          el.dataset.state = "in";
        }
      },
      // The very tall top margin also catches anything jumped past by a link.
      { rootMargin: "100000px 0px -8% 0px" },
    );

    for (const [fx, selector] of EFFECTS) {
      main.querySelectorAll<HTMLElement>(selector).forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return; // already on screen
        el.dataset.fx = fx;
        el.dataset.state = "wait";
        waiting.add(el);
        watcher.observe(el);
      });
    }
    main.addEventListener("animationend", done);

    return () => {
      watcher.disconnect();
      main.removeEventListener("animationend", done);
      waiting.forEach((el) => delete el.dataset.state);
    };
  }, [path]);

  // "How to order": the stitched line travels from step to step with the scroll.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lists = [...document.querySelectorAll<HTMLElement>("ol.steps")];
    if (!lists.length) return;

    const update = () => {
      const view = window.innerHeight;
      for (const list of lists) {
        const box = list.getBoundingClientRect();
        const progress = Math.max(0, Math.min(1, (view * 0.82 - box.top) / Math.max(box.height, view * 0.35)));
        const steps = [...list.children] as HTMLElement[];
        const gaps = steps.length - 1;
        steps.forEach((li, i) => {
          li.style.setProperty("--seg", String(Math.max(0, Math.min(1, progress * gaps - i))));
          li.dataset.lit = String(i === 0 ? progress > 0 : progress * gaps >= i - 0.02);
        });
      }
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [path]);

  return null;
}
