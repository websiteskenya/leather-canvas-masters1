// Page copy for /products/[slug]. Only describes what the photos and your product list show.
export type CategoryPage = {
  title: string; // page headline and search title
  intro: string;
  options: string[];
  guide: string; // id in lib/guides.ts
};

export const categoryPages: Record<string, CategoryPage> = {
  tents: {
    title: "Safari tents in Nairobi",
    intro:
      "Canvas safari tents on timber poles, pitched on grass or fitted to a raised deck with steps. Each one is made to the size and layout you need.",
    options: [
      "Canvas on timber poles, pitched on grass",
      "Fitted to a raised timber deck with steps",
      "Sized and laid out for your camp, lodge or event",
    ],
    guide: "tents",
  },
  chairs: {
    title: "Director's chairs, camp chairs and cushions",
    intro:
      "Folding wooden director's chairs in beige canvas or cowhide print, a cowhide sling chair, camp loungers and padded cushions for chairs you already own.",
    options: [
      "Folding wooden director's chairs with beige canvas seats and backs",
      "Director's chairs with cowhide-print seats and backs",
      "Wooden sling chair with a black and white cowhide seat",
      "Folding camp lounger with a leather seat and wooden arms",
      "Padded cushions for reclining chairs",
    ],
    guide: "chairs",
  },
  "seat-covers": {
    title: "Vehicle seat covers for safari vans and cars",
    intro:
      "Seat covers made to fit your vehicle, in red Maasai check or quilted beige and grey. We make them for safari vans and cars.",
    options: [
      "Red Maasai check panels with grey trim",
      "Quilted beige and grey covers with matching headrest covers",
      "Made to fit your seats, row by row",
      "Quilted covers with a padded cooler box cover between the seats, as in the photo",
    ],
    guide: "seat-covers",
  },
  vehicle: {
    title: "Spare wheel covers and pickup covers",
    intro: "Canvas spare wheel covers for safari vehicles and fitted covers for the bed of a pickup truck.",
    options: [
      "Beige canvas spare wheel covers, shown here as a pair on a safari vehicle",
      "Fitted covers for the bed of a pickup truck",
      "Cut to your vehicle and tyre size",
    ],
    guide: "covers",
  },
  cooler: {
    title: "Cooler box covers and insulated covers",
    intro: "Padded, zip-up covers in canvas with leather trim, and a cooler box cover with leather handles and a front pocket.",
    options: [
      "Padded zip-up covers in beige canvas with tan leather trim",
      "Cooler box cover with leather handles and a front pocket",
    ],
    guide: "covers",
  },
  "canvas-bags": {
    title: "Canvas travel bags with leather trim",
    intro: "Roomy canvas travel bags and duffels with real leather straps, handles and trim, plus zip pockets on the front and sides.",
    options: [
      "Beige canvas with tan leather straps and pockets",
      "Grey canvas with tan leather trim and brown carry straps",
      "Olive green and beige duffels with tan leather handles",
      "Cream canvas bag with leather straps, buckles and a flap pocket",
    ],
    guide: "bags",
  },
  "leather-bags": {
    title: "Leather duffel bags and satchels",
    intro: "Duffel bags in black and tan leather with handles and shoulder straps, and a leather satchel with buckles.",
    options: [
      "Black leather duffels with brass studs and a padded shoulder strap",
      "Tan leather duffels, shown here with a name engraved on the front",
      "Brown leather satchel with buckle straps",
    ],
    guide: "bags",
  },
  totes: {
    title: "Cowhide tote bags and wallets",
    intro: "Hair-on cowhide tote bags with tan leather handles, buckles and zip pockets, with matching cowhide wallets.",
    options: [
      "Brown and white cowhide with tan leather handles",
      "A zip pocket on the front",
      "Matching grey cowhide wallet",
    ],
    guide: "bags",
  },
  maasai: {
    title: "Maasai print and beaded bags",
    intro: "Bags made with African print and Maasai beadwork: a crossbody bag with a printed flap and leather strap, and a handbag with beaded detail.",
    options: [
      "Crossbody bag with a colourful African print flap and tan leather strap",
      "Black handbag with Maasai beadwork, a zip pocket and a shoulder strap",
    ],
    guide: "bags",
  },
};
