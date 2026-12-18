"use client";

import { useEffect, useState, type ReactNode } from "react";

let visited = false;

/** Fades the new page in when you move around the site. The first page loads without it. */
export default function Template({ children }: { children: ReactNode }) {
  const [fade] = useState(() => visited);
  useEffect(() => {
    visited = true;
  }, []);
  return <div className={fade ? "page-in" : undefined}>{children}</div>;
}
