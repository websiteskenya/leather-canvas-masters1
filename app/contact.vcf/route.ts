import { SITE_URL } from "@/lib/site";
import { BRAND, PHONES } from "@/lib/wa";

export const dynamic = "force-static";

// The "Save our contact" button: a contact card built from the same numbers the site shows.
export function GET() {
  const card = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${BRAND};;;;`,
    `FN:${BRAND}`,
    `ORG:${BRAND}`,
    "X-ABShowAs:COMPANY",
    ...PHONES.map((p) => `TEL;TYPE=CELL:${p.tel}`),
    "ADR;TYPE=WORK:45627;;Santak Estate\\, Off Ngong Road;Nairobi;;00100;Kenya",
    `URL:${SITE_URL}`,
    "END:VCARD",
    "",
  ].join("\r\n");

  return new Response(card, {
    headers: {
      "Content-Type": "text/vcard; charset=utf-8",
      "Content-Disposition": 'inline; filename="leather-canvas-masters.vcf"',
    },
  });
}
