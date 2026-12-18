// Choices for the order builder. Colours listed are ones shown in photos; customers can always describe another.
export type BuildProduct = { id: string; name: string; colours: string[]; sizeHint: string };

export const buildProducts: BuildProduct[] = [
  { id: "chair", name: "Director's chair", colours: ["Beige canvas", "Cowhide print"], sizeHint: "Anything we should know, e.g. seat height" },
  { id: "cushion", name: "Chair cushion", colours: ["Grey"], sizeHint: "Seat width and depth, backrest height (cm)" },
  { id: "seat-covers", name: "Vehicle seat covers", colours: ["Red Maasai check with grey trim", "Quilted beige and grey"], sizeHint: "Vehicle make, model, year and number of seats" },
  { id: "wheel-cover", name: "Spare wheel cover", colours: ["Beige canvas"], sizeHint: "Vehicle make and tyre size, e.g. 265/65 R17" },
  { id: "pickup-cover", name: "Pickup bed cover", colours: ["Grey"], sizeHint: "Make, model, year and bed size (cm)" },
  { id: "cooler-cover", name: "Cooler box cover", colours: ["Beige canvas with tan leather trim", "Cream canvas with leather handles"], sizeHint: "Box size: length, width, height (cm)" },
  { id: "travel-bag", name: "Canvas travel bag", colours: ["Beige with tan leather", "Grey with tan leather", "Olive and beige", "Cream with tan leather"], sizeHint: "Size: length, height, width (cm)" },
  { id: "duffel", name: "Leather duffel bag", colours: ["Black leather", "Tan leather"], sizeHint: "Size: length, height, width (cm)" },
  { id: "tote", name: "Cowhide tote", colours: ["Brown and white cowhide"], sizeHint: "Size you want, and what must fit inside" },
  { id: "maasai-bag", name: "Maasai print or beaded bag", colours: ["African print", "Black with beadwork"], sizeHint: "Size and strap you want" },
  { id: "tent", name: "Safari tent", colours: ["Beige canvas", "Dark grey canvas"], sizeHint: "Length, width and wall height (metres), grass or deck" },
  { id: "tarpaulin", name: "Tarpaulin", colours: [], sizeHint: "Length and width (metres) and what it is for" },
  { id: "car-port", name: "Car port", colours: [], sizeHint: "Length, width, height and number of vehicles" },
  { id: "belt", name: "Leather belt", colours: [], sizeHint: "Waist size and width of belt" },
];
