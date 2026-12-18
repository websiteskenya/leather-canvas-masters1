export const WA_NUMBER = "254724293396";

export const PHONES = [
  { display: "+254 724 293 396", tel: "+254724293396", wa: "254724293396" },
  { display: "+254 752 293 396", tel: "+254752293396", wa: "254752293396" },
  { display: "+254 726 504 117", tel: "+254726504117", wa: "254726504117" },
];

export const BRAND = "Leather & Canvas Masters";

/** WhatsApp link with a ready-typed message. */
export function waLink(message: string, number: string = WA_NUMBER): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

/** Standard greeting used in every prefilled message. */
export function hello(rest: string): string {
  return `Hello ${BRAND}, ${rest}`;
}
