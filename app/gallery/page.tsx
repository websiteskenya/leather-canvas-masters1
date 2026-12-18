import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Gallery } from "@/components/Gallery";
import { photos } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Photo Gallery",
  description:
    "Photos of work from the Leather & Canvas Masters workshop in Nairobi: safari tents, chairs, vehicle seat covers, canvas and leather bags, cowhide totes and Maasai bags.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="OUR WORK"
        title={<>From the workshop, <em>{photos.length} photos.</em></>}
        intro="Filter by category, tap a photo to see it larger, and ask about anything you like on WhatsApp."
      />
      <Gallery bare />
    </>
  );
}
