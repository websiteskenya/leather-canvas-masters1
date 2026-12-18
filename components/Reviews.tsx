import Link from "next/link";
import { reviews } from "@/lib/reviews";

/** Shows nothing until there is at least one real review in lib/reviews.ts. */
export function Reviews() {
  if (!reviews.length) return null;
  return (
    <section id="reviews" className="page-sec page-sec-sand">
      <div className="wrap">
        <span className="eyebrow">FROM OUR CUSTOMERS</span>
        <h2>What customers say</h2>
        <div className="reviews">
          {reviews.map((r) => (
            <figure className="review" key={r.name + r.quote}>
              <blockquote>{r.quote}</blockquote>
              <figcaption><b>{r.name}</b><span>{r.item}</span></figcaption>
            </figure>
          ))}
        </div>
        <p className="about-links"><Link href="/reviews" className="text-link-dark">Leave a review →</Link></p>
      </div>
    </section>
  );
}
