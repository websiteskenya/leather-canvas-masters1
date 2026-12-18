"use client";

import { useEffect, useRef, type MouseEvent, type ReactNode } from "react";
import { HOURS_TEXT } from "@/lib/hours";
import { hello, PHONES, waLink } from "@/lib/wa";
import { OpenStatus } from "./OpenStatus";
import { WhatsAppIcon } from "./WhatsAppIcon";

const OPEN_EVENT = "lcm:choose-number";
const MESSAGE = hello("I would like a quote please.");

/** A WhatsApp button that opens the number chooser. Without JavaScript it goes to the main number. */
export function ChooserLink({ className, label, children }: { className?: string; label?: string; children: ReactNode }) {
  const open = (e: MouseEvent) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    window.dispatchEvent(new Event(OPEN_EVENT));
  };
  return (
    <a className={className} href={waLink(MESSAGE)} target="_blank" rel="noopener" aria-label={label} aria-haspopup="dialog" onClick={open}>
      {children}
    </a>
  );
}

export function ContactChooser() {
  const ref = useRef<HTMLDialogElement>(null);
  const close = () => ref.current?.close();

  useEffect(() => {
    const show = () => ref.current && !ref.current.open && ref.current.showModal();
    window.addEventListener(OPEN_EVENT, show);
    return () => window.removeEventListener(OPEN_EVENT, show);
  }, []);

  return (
    <dialog ref={ref} className="chooser" aria-labelledby="chooser-title" onClick={(e) => e.target === ref.current && close()}>
      <div className="chooser-box">
        <button type="button" className="chooser-close" aria-label="Close" onClick={close}>&times;</button>
        <h2 id="chooser-title">Contact us</h2>
        <p className="chooser-hours"><OpenStatus /><span>{HOURS_TEXT}</span></p>
        <ul>
          {PHONES.map((p) => (
            <li key={p.tel}>
              <span>{p.display}</span>
              <span className="chooser-actions">
                <a href={`tel:${p.tel}`} aria-label={`Call ${p.display}`} onClick={close}>Call</a>
                <a className="chooser-wa" href={waLink(MESSAGE, p.wa)} target="_blank" rel="noopener" aria-label={`WhatsApp ${p.display}`} onClick={close}>
                  <WhatsAppIcon className="ico" />
                  WhatsApp
                </a>
              </span>
            </li>
          ))}
        </ul>
        <a className="btn btn-ink-line btn-sm" href="/contact.vcf">Save our contact</a>
      </div>
    </dialog>
  );
}
