"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { categories } from "@/lib/catalog";

const NAMES: Record<string, string> = {
  "/products": "Products",
  "/gallery": "Gallery",
  "/safari": "Safari & Camps",
  "/how-to-order": "How to Order",
  "/about": "About",
  "/contact": "Contact",
  "/order": "Build Your Order",
  "/care": "Care Guide",
  "/faq": "Delivery & FAQ",
  "/reviews": "Reviews",
  "/quote-list": "Quote List",
  "/privacy": "Privacy",
  ...Object.fromEntries(categories.map((c) => [`/products/${c.id}`, c.name])),
};

export function Breadcrumbs() {
  const path = usePathname();
  if (!NAMES[path]) return null;
  const parts = path.split("/").filter(Boolean);
  const trail = parts.map((_, i) => "/" + parts.slice(0, i + 1).join("/"));
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <ol>
        <li><Link href="/">Home</Link></li>
        {trail.map((href) => (
          <li key={href}>
            {href === path ? <span aria-current="page">{NAMES[href]}</span> : <Link href={href}>{NAMES[href]}</Link>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
