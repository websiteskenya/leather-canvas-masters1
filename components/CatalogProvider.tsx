"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

type Ctx = { filter: string; setFilter: (id: string) => void };
const CatalogContext = createContext<Ctx>({ filter: "all", setFilter: () => {} });

export function CatalogProvider({ children }: { children: ReactNode }) {
  const [filter, setFilter] = useState("all");
  return <CatalogContext.Provider value={{ filter, setFilter }}>{children}</CatalogContext.Provider>;
}

export const useCatalog = () => useContext(CatalogContext);
