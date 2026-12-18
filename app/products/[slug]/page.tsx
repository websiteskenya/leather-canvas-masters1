import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToList } from "@/components/AddToList";
import { PageHero } from "@/components/PageHero";
import { PhotoGrid } from "@/components/PhotoGrid";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { categories, photos } from "@/lib/catalog";
import { categoryPages } from "@/lib/categoryPages";
import { guides } from "@/lib/guides";
import { hello, waLink } from "@/lib/wa";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = categoryPages[slug];
  if (!page) return {};
  return {
    title: page.title,
    description: `${page.intro} Handmade by Leather & Canvas Masters in Nairobi. Get a quote on WhatsApp.`,
    alternates: { canonical: `/products/${slug}` },
    openGraph: { images: [{ url: `/photos/${photos.find((p) => p.cat === slug)?.file}.jpg` }] },
  };
}

export default async function CategoryPageRoute({ params }: Props) {
  const { slug } = await params;
  const cat = categories.find((c) => c.id === slug);
  const page = categoryPages[slug];
  if (!cat || !page) notFound();

  const list = photos.filter((p) => p.cat === slug);
  const guide = guides.find((g) => g.id === page.guide)!;
  const message = hello(`I would like a quote for ${cat.name}.\n${guide.template.map((t) => `${t}: `).join("\n")}`);
  const others = categories.filter((c) => c.id !== slug);

  return (
    <>
      <PageHero eyebrow="PRODUCTS" title={page.title} intro={page.intro}>
        <a className="btn btn-tan btn-lg" href={waLink(message)} target="_blank" rel="noopener">
          <WhatsAppIcon className="ico" />
          Get a quote on WhatsApp
        </a>
        <AddToList className="btn btn-line btn-lg" item={{ id: `cat:${cat.id}`, name: cat.name, image: `/photos/${cat.cover}.jpg` }} />
        <Link className="btn btn-line btn-lg" href="/how-to-order">How to order</Link>
      </PageHero>

      <section className="page-sec">
        <div className="wrap">
          <span className="eyebrow">PHOTOS</span>
          <h2>{cat.name}</h2>
          <PhotoGrid photos={list} />
        </div>
      </section>

      <section className="page-sec page-sec-sand">
        <div className="wrap cat-info">
          <div>
            <span className="eyebrow">WHAT WE MAKE</span>
            <h2>In this range</h2>
            <ul className="checklist">
              {page.options.map((o) => <li key={o}>{o}</li>)}
            </ul>
          </div>
          <div className="guide-body cat-guide">
            <span className="eyebrow">FOR YOUR QUOTE</span>
            <h3>What to send us</h3>
            <ul className="checklist">
              {guide.send.map((s) => <li key={s}>{s}</li>)}
            </ul>
            <h4>How to measure</h4>
            <ul className="measure">
              {guide.measure.map((m) => <li key={m}>{m}</li>)}
            </ul>
            <p className="cat-more"><Link href={`/how-to-order#${guide.id}`} className="text-link-dark">Full measuring guide →</Link></p>
          </div>
        </div>
      </section>

      <section className="page-sec">
        <div className="wrap">
          <span className="eyebrow">MORE FROM THE WORKSHOP</span>
          <h2>Other ranges</h2>
          <div className="jump">
            {others.map((c) => (
              <Link key={c.id} href={`/products/${c.id}`} className="chip">{c.name}</Link>
            ))}
          </div>
        </div>
      </section>

      <section className="page-cta">
        <div className="wrap">
          <h2>Ready to order?</h2>
          <p>Send your size, colour and a photo on WhatsApp and we reply with a quote.</p>
          <a className="btn btn-tan btn-lg" href={waLink(message)} target="_blank" rel="noopener">
            <WhatsAppIcon className="ico" />
            Get a quote on WhatsApp
          </a>
        </div>
      </section>
    </>
  );
}
