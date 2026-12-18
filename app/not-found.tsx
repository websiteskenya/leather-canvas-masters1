import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { hello, waLink } from "@/lib/wa";

export default function NotFound() {
  return (
    <PageHero
      eyebrow="404"
      title={<>We could not find <em>that page.</em></>}
      intro="The link may be old or mistyped. Try the products, or message us and we will help."
    >
      <Link className="btn btn-tan btn-lg" href="/products">See products</Link>
      <Link className="btn btn-line btn-lg" href="/">Go home</Link>
      <a className="btn btn-line btn-lg" href={waLink(hello("I could not find what I was looking for on your website."))} target="_blank" rel="noopener">
        <WhatsAppIcon className="ico" />
        Ask on WhatsApp
      </a>
    </PageHero>
  );
}
