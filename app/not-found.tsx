import Link from "next/link";
import type { Metadata } from "next";
import { Bubbles, Mountains } from "@/components/Decor";
import { Icon } from "@/components/Icon";

export const metadata: Metadata = { title: { absolute: "Page introuvable | ALPES GROUP" }, robots: { index: false } };

export default function NotFound() {
  return (
    <main id="contenu">
      <section className="page-hero" aria-labelledby="page-title">
        <Bubbles />
        <div className="container page-hero__in">
          <div>
            <h1 id="page-title">Page introuvable</h1>
            <p>Cette page n&apos;existe pas ou a été déplacée. Retrouvez nos pôles et nos services depuis l&apos;accueil.</p>
            <div className="page-hero__ctas">
              <Link className="btn btn--primary btn--lg" href="/">Retour à l&apos;accueil <Icon name="arrow-right" /></Link>
              <Link className="btn btn--ghost-light btn--lg" href="/contact/">Nous contacter</Link>
            </div>
          </div>
        </div>
        <Mountains />
      </section>
    </main>
  );
}
