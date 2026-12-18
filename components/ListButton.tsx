"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useQuoteList } from "@/lib/quoteList";

/** Floating shortcut to the quote list, shown once something is on it. */
export function ListButton() {
  const count = useQuoteList().length;
  const path = usePathname();
  if (!count || path === "/quote-list") return null;
  return (
    <Link href="/quote-list" className="list-float">
      My quote list <span key={count}>{count}</span>
    </Link>
  );
}
