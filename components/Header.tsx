"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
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

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="nav">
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
          <Link key={href} href={href}>{label}</Link>
        ))}
        <a className="btn btn-tan btn-sm" href={waLink(hello("I would like to ask about your products."))} target="_blank" rel="noopener">
          WhatsApp Us
        </a>
      </nav>
    </header>
  );
}
