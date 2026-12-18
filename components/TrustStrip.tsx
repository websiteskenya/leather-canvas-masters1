const ITEMS = [
  {
    title: "Handmade",
    text: "Cut and stitched in Nairobi.",
    icon: (
      <svg width="40" height="40" viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
        <path d="M6 30 L30 6" /><circle cx="27" cy="9" r="1.7" /><path d="M8 28 l3 -1 M13 23 l3 -1 M19 17 l3 -1" />
      </svg>
    ),
  },
  {
    title: "Strong Materials",
    text: "Real leather and heavy canvas.",
    icon: (
      <svg width="40" height="40" viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
        <path d="M18 5 L32 12 L18 19 L4 12 Z" /><path d="M4 18 L18 25 L32 18" /><path d="M4 24 L18 31 L32 24" />
      </svg>
    ),
  },
  {
    title: "Safari Ready",
    text: "Seat covers, tents and camp gear.",
    icon: (
      <svg width="40" height="40" viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 31 L18 6 L33 31 Z" /><path d="M14 31 L18 20 L22 31" />
      </svg>
    ),
  },
  {
    title: "Quote on WhatsApp",
    text: "Send your size and colour.",
    icon: (
      <svg width="40" height="40" viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
        <path d="M5 7 H31 V25 H16 L9 31 V25 H5 Z" />
      </svg>
    ),
  },
];

export function TrustStrip() {
  return (
    <section className="trust" aria-label="Highlights">
      {ITEMS.map((i) => (
        <div className="trust-item" key={i.title}>
          {i.icon}
          <div>
            <b>{i.title}</b>
            <span>{i.text}</span>
          </div>
        </div>
      ))}
    </section>
  );
}
