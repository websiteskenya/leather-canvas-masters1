// Catalog data. To add a photo: drop the file in public/photos/ (max 1400px wide) and add one line to `photos`.
export type Category = { id: string; name: string; blurb: string; cover: string };
export type Photo = { file: string; cat: string; alt: string; w: number; h: number };

export const categories: Category[] = [
  {
    "id": "tents",
    "name": "Safari Tents",
    "blurb": "Canvas tents for camps and lodges, on timber poles or raised decks.",
    "cover": "tent-camp-lawn"
  },
  {
    "id": "chairs",
    "name": "Chairs & Cushions",
    "blurb": "Director's chairs in beige canvas or cowhide, camp loungers and padded cushions.",
    "cover": "chair-director-cowhide"
  },
  {
    "id": "seat-covers",
    "name": "Vehicle Seat Covers",
    "blurb": "Red Maasai check and quilted beige-and-grey covers for safari vans.",
    "cover": "seatcovers-maasai"
  },
  {
    "id": "vehicle",
    "name": "Wheel & Pickup Covers",
    "blurb": "Canvas spare wheel covers and fitted pickup bed covers.",
    "cover": "cover-spare-wheel"
  },
  {
    "id": "cooler",
    "name": "Cooler & Insulated Covers",
    "blurb": "Padded, zip-up covers in canvas with leather trim.",
    "cover": "covers-insulated"
  },
  {
    "id": "canvas-bags",
    "name": "Canvas Travel Bags",
    "blurb": "Roomy canvas duffels and satchels with leather straps and trim.",
    "cover": "bag-canvas-tan-2"
  },
  {
    "id": "leather-bags",
    "name": "Leather Duffels & Satchels",
    "blurb": "Duffels in black and tan leather with shoulder straps, plus a leather satchel.",
    "cover": "duffel-tan-satchel"
  },
  {
    "id": "totes",
    "name": "Cowhide Totes",
    "blurb": "Hair-on cowhide totes with tan leather handles, and matching wallets.",
    "cover": "tote-cowhide-wallet"
  },
  {
    "id": "maasai",
    "name": "Maasai Print & Beaded Bags",
    "blurb": "Crossbody bags and handbags in African print and Maasai beadwork.",
    "cover": "maasai-crossbody"
  }
];

export const photos: Photo[] = [
  {"file":"bag-canvas-tan-2","cat":"canvas-bags","alt":"Beige canvas travel duffel with tan leather straps and a front pocket, resting on a director's chair","w":1050,"h":1400},
  {"file":"seatcovers-maasai","cat":"seat-covers","alt":"Safari van seats covered in red Maasai check with grey trim","w":712,"h":686},
  {"file":"tent-camp-lawn","cat":"tents","alt":"Beige safari tent on timber poles pitched on a lawn","w":720,"h":540},
  {"file":"tote-cowhide-wallet","cat":"totes","alt":"Brown and white cowhide tote with tan leather handles and a matching grey cowhide wallet","w":1280,"h":1280},
  {"file":"chair-director-cowhide","cat":"chairs","alt":"Director's chairs with cowhide-print seats and backs","w":720,"h":960},
  {"file":"duffel-tan-satchel","cat":"leather-bags","alt":"Tan leather duffel bag beside a brown leather satchel with buckles","w":780,"h":874},
  {"file":"cover-spare-wheel","cat":"vehicle","alt":"Beige canvas spare wheel covers on the back of a safari vehicle","w":1280,"h":1165},
  {"file":"maasai-crossbody","cat":"maasai","alt":"Crossbody bag with a colourful African print flap and a tan leather strap","w":640,"h":570},
  {"file":"duffel-black-front","cat":"leather-bags","alt":"Black leather duffel bag with two handles and brass studs","w":1400,"h":1400},
  {"file":"covers-insulated","cat":"cooler","alt":"Two padded beige zip-up covers with tan leather trim","w":1280,"h":1280},
  {"file":"chair-cowhide-sling","cat":"chairs","alt":"Wooden sling chair with a black and white cowhide seat","w":1280,"h":1280},
  {"file":"tent-lodge-deck","cat":"tents","alt":"Safari tent on a raised timber deck with steps","w":960,"h":1280},
  {"file":"bag-canvas-pair","cat":"canvas-bags","alt":"Two canvas duffels, olive green and beige, with tan leather handles","w":960,"h":720},
  {"file":"seatcovers-quilted","cat":"seat-covers","alt":"Quilted beige and grey seat covers in a safari vehicle, with a padded cooler box cover between the seats","w":720,"h":960},
  {"file":"duffel-tan-engraved","cat":"leather-bags","alt":"Tan leather duffel bag with a name engraved on the front","w":720,"h":540},
  {"file":"chair-director-beige","cat":"chairs","alt":"Folding wooden director's chairs with beige canvas seats and backs","w":720,"h":720},
  {"file":"maasai-beaded-tote","cat":"maasai","alt":"Black handbag with Maasai beadwork, a zip pocket and a shoulder strap","w":720,"h":960},
  {"file":"cover-pickup","cat":"vehicle","alt":"Fitted grey cover over the bed of a pickup truck","w":1280,"h":1280},
  {"file":"bag-canvas-grey","cat":"canvas-bags","alt":"Grey canvas travel bag with tan leather trim and brown carry straps","w":1050,"h":1400},
  {"file":"tote-cowhide","cat":"totes","alt":"Brown and white cowhide tote bag with tan leather handles and a zip pocket","w":1280,"h":1280},
  {"file":"chair-camp-lounger","cat":"chairs","alt":"Folding camp lounger with a mustard leather seat and wooden arms","w":1280,"h":1280},
  {"file":"duffel-black-strap","cat":"leather-bags","alt":"Black leather duffel with a padded shoulder strap","w":720,"h":666},
  {"file":"cover-cooler-box","cat":"cooler","alt":"Cream canvas box cover with leather handles and a front pocket","w":960,"h":1280},
  {"file":"bag-canvas-satchel","cat":"canvas-bags","alt":"Cream canvas travel bag with tan leather straps, buckles and a front flap pocket","w":1280,"h":1280},
  {"file":"cushion-recliner","cat":"chairs","alt":"Grey padded cushion fitted on a folding reclining chair","w":720,"h":960},
  {"file":"duffel-black-side","cat":"leather-bags","alt":"Black leather duffel seen from the side, with a front pocket and a metal ring","w":1400,"h":1400}
];

export const photoByFile = (file: string) => photos.find((p) => p.file === file)!;
export const countIn = (cat: string) => photos.filter((p) => p.cat === cat).length;
