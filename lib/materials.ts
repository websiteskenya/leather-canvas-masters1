// Swatches are cut from photos of real work (public/swatches). Only list what a photo shows.
export type Material = { id: string; name: string; used: string; cat: string };

export const materials: Material[] = [
  { id: "canvas-beige", name: "Beige canvas", used: "Director's chairs, travel bags, wheel covers", cat: "chairs" },
  { id: "canvas-grey", name: "Grey canvas", used: "Travel bags", cat: "canvas-bags" },
  { id: "canvas-cream", name: "Cream canvas", used: "Travel bags and box covers", cat: "canvas-bags" },
  { id: "leather-tan", name: "Tan leather", used: "Duffels, bag straps and trim", cat: "leather-bags" },
  { id: "leather-black", name: "Black leather", used: "Duffel bags", cat: "leather-bags" },
  { id: "cowhide-brown", name: "Brown & white cowhide", used: "Tote bags and chairs", cat: "totes" },
  { id: "cowhide-black", name: "Black & white cowhide", used: "Sling chairs", cat: "chairs" },
  { id: "maasai-check", name: "Red Maasai check", used: "Vehicle seat covers", cat: "seat-covers" },
  { id: "quilted", name: "Quilted grey", used: "Vehicle seat covers", cat: "seat-covers" },
  { id: "african-print", name: "African print", used: "Crossbody bags", cat: "maasai" },
  { id: "beadwork", name: "Maasai beadwork", used: "Handbags", cat: "maasai" },
];
