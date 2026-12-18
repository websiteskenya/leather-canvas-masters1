import type { ReactNode } from "react";
import { Breadcrumbs } from "./Breadcrumbs";
import { Header } from "./Header";

/** Dark rounded banner with the site header, used at the top of inner pages. */
export function PageHero({ eyebrow, title, intro, children }: { eyebrow: string; title: ReactNode; intro: string; children?: ReactNode }) {
  return (
    <section className="hero page-hero">
      <Header />
      <div className="page-hero-body">
        <Breadcrumbs />
        <span className="eyebrow eyebrow-gold">{eyebrow}</span>
        <h1>{title}</h1>
        <p className="lead">{intro}</p>
        {children ? <div className="actions">{children}</div> : null}
      </div>
    </section>
  );
}
