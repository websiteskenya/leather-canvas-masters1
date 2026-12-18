"use client";

import { useState } from "react";
import { removeItem, saveItem, useQuoteList, type ListItem } from "@/lib/quoteList";

/** Adds an item to the quote list; pressing it again takes it off. */
export function AddToList({ item, className = "list-add" }: { item: Omit<ListItem, "qty"> & { qty?: number }; className?: string }) {
  const list = useQuoteList();
  const [justAdded, setJustAdded] = useState(false);
  const saved = list.find((i) => i.id === item.id);
  const qtyChanged = !!saved && item.qty !== undefined && saved.qty !== item.qty;
  const inList = !!saved && !qtyChanged;
  return (
    <button
      type="button"
      className={`${className}${inList ? " is-on" : ""}${inList && justAdded ? " just-added" : ""}`}
      aria-pressed={inList}
      onClick={() => {
        setJustAdded(!inList);
        if (inList) removeItem(item.id);
        else saveItem({ ...item, qty: item.qty ?? 1 });
      }}
    >
      {inList ? (
        <>
          <svg className="tick" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M2 8.5l4 4 8-9" />
          </svg>
          In your quote list
        </>
      ) : qtyChanged ? "Update quote list" : "+ Add to quote list"}
    </button>
  );
}
