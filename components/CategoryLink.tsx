"use client";

import type { ReactNode } from "react";
import { useCatalog } from "./CatalogProvider";

/** A link that jumps to the gallery already filtered to one category. */
export function CategoryLink({
  cat,
  className,
  children,
  ariaLabel,
}: {
  cat: string;
  className?: string;
  children: ReactNode;
  ariaLabel?: string;
}) {
  const { setFilter } = useCatalog();
  return (
    <a href="#gallery" className={className} aria-label={ariaLabel} onClick={() => setFilter(cat)}>
      {children}
    </a>
  );
}
