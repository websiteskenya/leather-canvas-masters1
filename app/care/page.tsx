import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { hello, waLink } from "@/lib/wa";

export const metadata: Metadata = {
  title: "Care Guide",
  description: "How to look after canvas, leather, cowhide, tents, seat covers and wooden chairs.",
  alternates: { canonical: "/care" },
};

const guides = [
  {
    title: "Canvas bags and covers",
    tips: [
      "Brush off dust and dry mud before cleaning.",
      "Spot clean with a soft cloth, cold water and a little mild soap.",
      "Avoid bleach and the washing machine.",
      "Let it dry completely in the shade before storing, to prevent mildew.",
    ],
  },
  {
    title: "Tents and tarpaulins",
    tips: [
      "Never pack it away wet or damp. If you have to, open and dry it as soon as you can.",
      "Sweep out sand, leaves and food before folding.",
      "Keep insect spray and fuel off the canvas, as they can damage it.",
      "Check ropes, poles and pegs, and keep sharp edges away from the fabric.",
    ],
  },
  {
    title: "Leather",
    tips: [
      "Wipe with a soft, slightly damp cloth.",
      "Condition now and then with a leather conditioner. Try it on a hidden spot first, as it can darken the colour.",
      "If it gets wet, let it dry naturally, away from fires, heaters and strong sun.",
      "Store it stuffed with paper or cloth so it keeps its shape, not in a plastic bag.",
    ],
  },
  {
    title: "Cowhide",
    tips: [
      "Brush gently in the direction the hair lies.",
      "Blot spills at once. Do not rub or soak.",
      "Keep it out of long, strong sunlight, which fades the hair.",
      "Keep it dry and let air move around it.",
    ],
  },
  {
    title: "Vehicle seat covers",
    tips: [
      "Shake out or vacuum dust often, especially after game drives.",
      "Spot clean spills early with cold water and mild soap.",
      "Make sure covers are fully dry before people sit on them again.",
      "Check straps and fastenings stay tight, so the cover does not rub.",
    ],
  },
  {
    title: "Wooden chairs",
    tips: [
      "Wipe the frame with a dry or lightly damp cloth.",
      "Bring them indoors or under cover when it rains.",
      "Check screws and joints from time to time.",
      "Fold them gently and do not stack heavy things on top.",
    ],
  },
];

export default function CarePage() {
  return (
    <>
      <PageHero
        eyebrow="CARE GUIDE"
        title={<>Look after it, <em>and it lasts.</em></>}
        intro="General care for canvas, leather and cowhide. If you are not sure, test on a hidden spot first or ask us."
      />
      <section className="page-sec page-sec-sand">
        <div className="wrap">
          <div className="care-grid">
            {guides.map((g) => (
              <article className="pillar" key={g.title}>
                <h3>{g.title}</h3>
                <ul className="checklist">
                  {g.tips.map((t) => <li key={t}>{t}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="page-cta">
        <div className="wrap">
          <h2>Not sure how to clean something?</h2>
          <p>Send us a photo on WhatsApp before you try.</p>
          <a className="btn btn-tan btn-lg" href={waLink(hello("how should I clean this item? I will send a photo."))} target="_blank" rel="noopener">
            <WhatsAppIcon className="ico" />
            Ask on WhatsApp
          </a>
        </div>
      </section>
    </>
  );
}
