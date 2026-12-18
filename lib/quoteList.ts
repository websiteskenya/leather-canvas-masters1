"use client";

// The customer's quote list, kept in their own browser. Nothing is sent until they press send in WhatsApp.
import { useSyncExternalStore } from "react";

export type ListItem = { id: string; name: string; detail?: string; qty: number; image?: string; photo?: boolean };

const KEY = "lcm-quote-list";
const EMPTY: ListItem[] = [];
let cache: ListItem[] | null = null;
const listeners = new Set<() => void>();

function read(): ListItem[] {
  if (cache) return cache;
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    cache = Array.isArray(saved) ? saved.filter((i): i is ListItem => !!i && typeof i.id === "string" && typeof i.name === "string") : EMPTY;
  } catch {
    cache = EMPTY;
  }
  return cache;
}

function write(items: ListItem[]) {
  cache = items;
  try {
    localStorage.setItem(KEY, JSON.stringify(items));
  } catch {
    // Storage can be blocked. The list then lasts until the page is closed.
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  // Keeps two open tabs in step.
  const onStorage = (e: StorageEvent) => {
    if (e.key !== KEY && e.key !== null) return;
    cache = null;
    listener();
  };
  listeners.add(listener);
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export const useQuoteList = () => useSyncExternalStore(subscribe, read, () => EMPTY);

/** Adds an item, or replaces the one with the same id. */
export const saveItem = (item: ListItem) => {
  const items = read();
  write(items.some((i) => i.id === item.id) ? items.map((i) => (i.id === item.id ? item : i)) : [...items, item]);
};
export const removeItem = (id: string) => write(read().filter((i) => i.id !== id));
export const setQty = (id: string, qty: number) => write(read().map((i) => (i.id === id ? { ...i, qty } : i)));
export const clearList = () => write([]);
