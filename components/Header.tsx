"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { hello, waLink } from "@/lib/wa";

const LINKS = [
  ["/products", "Products"],
  ["/gallery", "Gallery"],
  ["/safari", "Safari & Camps"],
  ["/how-to-order", "How to Order"],
  ["/about", "About"],
  ["/contact", "Contact"],
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const [stuck, setStuck] = useState(false);
  const [slotHeight, setSlotHeight] = useState<number>();
  const slot = useRef<HTMLDivElement>(null);
  const path = usePathname();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  // Once the header has scrolled out of view it comes back as a bar fixed to the top.
  useEffect(() => {
    let wasStuck = false;
    const onScroll = () => {
      const next = window.scrollY > 140;
      if (next === wasStuck) return;
      // Hold the header's place so the page does not jump when it leaves the layout.
      if (next) setSlotHeight(slot.current?.offsetHeight);
      wasStuck = next;
      setStuck(next);
      setOpen(false);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div ref={slot} className="nav-slot" style={{ minHeight: stuck ? slotHeight : undefined }}>
      <header className={`nav${stuck ? " is-stuck" : ""}`}>
        <Link href="/" className="brand" aria-label="Leather & Canvas Masters, established 2015, home">
          <Image src="/logo-cream.png" width={640} height={403} alt="Leather & Canvas Masters, est. 2015" priority />
        </Link>
        <button
          className="nav-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>
        <nav id="site-nav" className={`nav-links${open ? " open" : ""}`} aria-label="Main" onClick={(e) => (e.target as HTMLElement).closest("a") && setOpen(false)}>
          {LINKS.map(([href, label]) => (
            <Link key={href} href={href} aria-current={path === href || path.startsWith(`${href}/`) ? "page" : undefined}>{label}</Link>
          ))}
          <a className="btn btn-tan btn-sm" href={waLink(hello("I would like to ask about your products."))} target="_blank" rel="noopener">
            WhatsApp Us
          </a>
        </nav>
      </header>
    </div>
  );
}
