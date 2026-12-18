// Real customer reviews only, and a name only if the customer has agreed to it.
// Add one object per review; the reviews section appears on the site as soon as this list is not empty.
// Example: { quote: "Their exact words.", name: "Name or initials", item: "What they bought" }
export type Review = { quote: string; name: string; item: string };

export const reviews: Review[] = [];
