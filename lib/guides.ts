// Content for the "How to order" page. Practical guidance only: no prices, lead times or policies.
export type Guide = {
  id: string;
  title: string;
  photo?: string;
  intro: string;
  send: string[];
  measure: string[];
  /** Lines pre-typed into the WhatsApp message (customer fills in after the colon). */
  template: string[];
  cta: string;
};

export const guides: Guide[] = [
  {
    id: "seat-covers",
    title: "Vehicle seat covers",
    photo: "seatcovers-quilted",
    intro: "Covers are cut to fit your vehicle, so the more we know about the seats, the better the fit.",
    send: [
      "Vehicle make, model and year, or tell us it is a safari van",
      "How many seats, and in how many rows",
      "Photos of the seats from the front and from the side, with the headrests in view",
      "The fabric and colour you want: red Maasai check, quilted beige and grey, or something else",
      "Anything special: armrests, seat belts that come through the seat, a cooler box between the seats",
    ],
    measure: [
      "Photos and the vehicle details are the most useful thing you can send.",
      "If a seat is unusual or custom-made, also measure the seat back (height and widest width) and the seat base (width and depth) in centimetres.",
    ],
    template: ["Vehicle (make, model, year)", "Number of seats and rows", "Fabric and colour"],
    cta: "Start a seat cover quote",
  },
  {
    id: "tents",
    title: "Tents",
    photo: "tent-camp-lawn",
    intro: "A tent is planned around where it will stand and what it is for, so start with the space.",
    send: [
      "What the tent is for: a camp, a lodge, a family or an event",
      "The size you want: length and width in metres, and the wall height",
      "Whether it will stand on grass or on a raised deck",
      "Canvas colour, and the layout you need, such as one open room, divided rooms or a veranda",
      "A sketch, or a photo of a tent you like. If a deck is already built, send its size too",
    ],
    measure: [
      "Measure the length and width of the floor area in metres.",
      "Measure the wall height, and the height in the middle (the ridge).",
      "A rough hand sketch with the numbers written on it is enough.",
    ],
    template: ["Use (camp, lodge, family, event)", "Size (length x width x height, in metres)", "On grass or on a deck", "Canvas colour"],
    cta: "Start a tent quote",
  },
  {
    id: "bags",
    title: "Bags and duffels",
    photo: "duffel-tan-satchel",
    intro: "Canvas travel bags, leather duffels, cowhide totes and Maasai print or beaded bags are all made to order.",
    send: [
      "Which bag you want: canvas travel bag, leather duffel, cowhide tote, or Maasai print or beaded bag",
      "The size you want, or a photo of a bag you like or already own",
      "Material and colours: canvas with leather trim, black or tan leather, cowhide, print or beadwork",
      "Handles, a shoulder strap or both, and the pockets and zips you need",
      "How many, and anything you would like on it, such as a name. We will tell you what is possible",
    ],
    measure: [
      "Measure length (side to side), height, and width (front to back) in centimetres.",
      "The easiest way is to measure a bag you already like, from outside edge to outside edge.",
      "Tell us what must fit inside, for example a laptop, shoes or a camera.",
    ],
    template: ["Which bag", "Size (length x height x width, in cm)", "Material and colours", "Quantity"],
    cta: "Start a bag quote",
  },
  {
    id: "chairs",
    title: "Chairs and cushions",
    photo: "chair-director-beige",
    intro: "Director's chairs, cowhide chairs and camp loungers, plus padded cushions for chairs you already own.",
    send: [
      "Which chair: director's chair, cowhide sling chair, camp lounger, or a cushion for a chair you own",
      "Canvas colour, or cowhide print",
      "How many you need",
      "For a cushion or a new seat: photos of the chair, and its measurements",
    ],
    measure: [
      "For cushions and seat covers, measure the seat width and depth, and the height of the backrest, in centimetres.",
      "For folding frames, send a photo of the chair open and tell us the seat height from the floor.",
    ],
    template: ["Which chair or cushion", "Canvas colour or cowhide print", "Quantity", "Size, if it is for a chair you own"],
    cta: "Start a chair quote",
  },
  {
    id: "covers",
    title: "Wheel, pickup and cooler box covers",
    photo: "cover-spare-wheel",
    intro: "Spare wheel covers, fitted pickup covers and padded cooler box covers, cut to fit what you have.",
    send: [
      "Spare wheel cover: your vehicle make and model, and a photo of the wheel mounted on the back",
      "Pickup cover: make, model and year, the cab type, and a photo of the bed",
      "Cooler box cover: the make and model of the box if you know it, and a photo",
      "The colour you prefer",
    ],
    measure: [
      "Spare wheel: read the tyre size printed on the side of the tyre. It looks like a code such as 265/65 R17.",
      "Pickup bed: measure the length and width of the bed floor in centimetres.",
      "Cooler box: measure length, width and height with the lid closed, in centimetres.",
    ],
    template: ["What you need a cover for", "Vehicle or cooler box make and model", "Tyre size or measurements", "Colour"],
    cta: "Start a cover quote",
  },
  {
    id: "canvas",
    title: "Tarpaulins and car ports",
    intro: "Heavy-duty canvas work made to the size of your space.",
    send: [
      "What it is for and where it will be used",
      "The size in metres, length and width",
      "A photo of the place where it will go",
      "The colour you prefer, if it matters",
    ],
    measure: [
      "Measure the length and width of the area you want covered, in metres.",
      "For a car port, note the height you need to clear, and how many vehicles it must cover.",
    ],
    template: ["What it is for", "Size (length x width, in metres)", "Where it will be used"],
    cta: "Start a quote",
  },
];

export const photoTips = [
  "Take photos in daylight, so colours and stitching show properly.",
  "Send the whole item first, then a close-up of any detail that matters.",
  "Put a tape measure or a known object next to it for scale.",
  "Send several photos from different sides. A short video is fine too.",
];
