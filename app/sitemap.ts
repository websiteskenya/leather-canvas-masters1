import type { MetadataRoute } from "next";
import { categories } from "@/lib/catalog";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/products", ...categories.map((c) => `/products/${c.id}`), "/gallery", "/safari", "/order", "/how-to-order", "/care", "/faq", "/reviews", "/about", "/contact", "/privacy"].map((path) => ({
    url: `${SITE_URL}${path}`,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : path === "/privacy" ? 0.3 : 0.7,
  }));
}
