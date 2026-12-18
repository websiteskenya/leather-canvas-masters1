// Answers state only what is known. When the delivery areas, order times and payment methods
// are confirmed, replace the three marked answers with the real details.
export type Faq = { q: string; a: string; link?: { href: string; label: string } };
export type FaqGroup = { title: string; items: Faq[] };

export const faqGroups: FaqGroup[] = [
  {
    title: "Ordering",
    items: [
      { q: "How do I order?", a: "Message us on WhatsApp with what you need, the size, the colour and a photo if you have one. We reply with a quote.", link: { href: "/order", label: "Build your order" } },
      { q: "Can you make it in my size and colour?", a: "Yes. Our pieces are made to order. Tell us the size and colour you want and we will confirm what is possible.", link: { href: "/how-to-order", label: "Measuring guide" } },
      { q: "How much does it cost?", a: "The price depends on the size, material and quantity, so we quote each order. Send us the details on WhatsApp." },
      { q: "Is there a price for several items or vehicles?", a: "Send us the quantities in one message and we will quote for the whole order.", link: { href: "/safari#fleet", label: "Fleet and camp quotes" } },
    ],
  },
  {
    title: "Delivery, timing and payment",
    items: [
      // DELIVERY: replace with the areas served and any charges once confirmed.
      { q: "Where do you deliver?", a: "Tell us where you are when you ask for a quote and we will tell you what we can arrange. You are also welcome to collect from our workshop." },
      // ORDER TIMES: replace with typical times once confirmed.
      { q: "How long does an order take?", a: "It depends on what you order and how many. We tell you how long with your quote. If you need it by a certain date, say so in your first message." },
      // PAYMENT: replace with accepted methods and deposit terms once confirmed.
      { q: "How do I pay?", a: "There is no payment on this website. We agree payment with you directly when you confirm your order." },
    ],
  },
  {
    title: "Workshop and care",
    items: [
      { q: "Where is your workshop?", a: "Santak Estate, off Ngong Road, Nairobi.", link: { href: "/contact", label: "Map and directions" } },
      { q: "Can I visit?", a: "Yes. We are open Monday to Saturday, 8 am to 5 pm, and closed on Sunday. Call or message first so we know to expect you." },
      { q: "How do I look after my order?", a: "It depends on the material. Our care guide covers canvas, leather, cowhide, tents, seat covers and wooden chairs.", link: { href: "/care", label: "Care guide" } },
    ],
  },
];
