"use client";

import { removeItem, saveItem, useQuoteList, type ListItem } from "@/lib/quoteList";

/** Adds an item to the quote list; pressing it again takes it off. */
export function AddToList({ item, className = "list-add" }: { item: Omit<ListItem, "qty"> & { qty?: number }; className?: string }) {
  const list = useQuoteList();
  const saved = list.find((i) => i.id === item.id);
  const qtyChanged = !!saved && item.qty !== undefined && saved.qty !== item.qty;
  const inList = !!saved && !qtyChanged;
  return (
    <button
      type="button"
      className={`${className}${inList ? " is-on" : ""}`}
      aria-pressed={inList}
      onClick={() => (inList ? removeItem(item.id) : saveItem({ ...item, qty: item.qty ?? 1 }))}
    >
      {inList ? "✓ In your quote list" : qtyChanged ? "Update quote list" : "+ Add to quote list"}
    </button>
  );
}
