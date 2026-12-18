"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { useCatalog } from "./CatalogProvider";

/** A link that jumps to the gallery on the home page, already filtered to one category. */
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
  const onHome = usePathname() === "/";
  return (
    <Link href={onHome ? "#gallery" : "/#gallery"} className={className} aria-label={ariaLabel} onClick={() => setFilter(cat)}>
      {children}
    </Link>
  );
}
