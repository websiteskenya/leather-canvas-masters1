"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

type Ctx = { filter: string; setFilter: (id: string) => void };
const CatalogContext = createContext<Ctx>({ filter: "all", setFilter: () => {} });

export function CatalogProvider({ children }: { children: ReactNode }) {
  const [filter, setFilter] = useState("all");

  // A link such as /?cat=tents#gallery opens the gallery already filtered.
  useEffect(() => {
    const cat = new URLSearchParams(window.location.search).get("cat");
    if (cat) {
      setFilter(cat);
      setTimeout(() => document.getElementById("gallery")?.scrollIntoView(), 50);
    }
  }, []);

  return <CatalogContext.Provider value={{ filter, setFilter }}>{children}</CatalogContext.Provider>;
}

export const useCatalog = () => useContext(CatalogContext);
