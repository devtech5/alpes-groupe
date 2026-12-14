import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { ContactLink } from "@/components/ContactLink";
import { ScrollCue } from "@/components/ScrollCue";
import { Bubbles, Mountains } from "@/components/Decor";
import { IMG } from "@/lib/images";
import { pageMeta } from "@/lib/meta";
import { webPage } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = pageMeta({
  title: "Le groupe — Qui sommes-nous ? | ALPES GROUP",
  description: "Découvrez ALPES GROUP, groupe ivoirien de services et solutions multiples : mission, valeurs, domaines d'activité et organisation autour de ses pôles phares Tapis Clean, AG Nettoyage et Fin de chantier.",
  path: "/groupe/",
});

export default function GroupePage() {
  return (
    <main id="contenu">
      <JsonLd graph={[webPage("/groupe/", "Qui sommes-nous ? — ALPES GROUP")]} />
      {/* ============ EN-TÊTE DE PAGE ============ */}
      <section className="page-hero" aria-labelledby="page-title">
        <Bubbles />
        <div className="container page-hero__in">
          <div>
            <nav aria-label="Fil d'Ariane">
              <ol className="crumbs">
                <li><Link href="/">Accueil</Link></li>
                <li><span aria-current="page">Le groupe</span></li>
              </ol>
            </nav>
            <h1 id="page-title">Qui sommes-nous ?</h1>
            <p>Un groupe ivoirien de services et solutions multiples, basé à Abidjan, porté par trois pôles phares et une même culture de l'exigence.</p>
            <ul className="perks">
              <li><Icon name="layers" /> 8 domaines d'activité</li>
              <li><Icon name="award" /> 3 pôles phares</li>
              <li><Icon name="map-pin" /> Abidjan, Côte d'Ivoire</li>
            </ul>
            <div className="page-hero__ctas">
              <Link className="btn btn--primary btn--lg" href="/#poles">Découvrir nos pôles <Icon name="arrow-right" /></Link>
              <Link className="btn btn--ghost-light btn--lg" href="/contact/">Nous contacter</Link>
            </div>
          </div>
          <img src={IMG.alpesMark} className="page-hero__mark" alt="" width={200} height={200} fetchPriority="high" />
        </div>
        <ScrollCue />
        <Mountains />
      </section>

      {/* ============ PRÉSENTATION ============ */}
      <section className="section" aria-labelledby="pres-title">
        <div className="container split">
          <div className="reveal">
            <span className="eyebrow">Présentation</span>
            <h2 className="title" id="pres-title">ALPES GROUP, <span>services &amp; solutions multiples</span></h2>
            <p className="lead">ALPES GROUP est un groupe ivoirien basé à Abidjan, qui accompagne particuliers, entreprises et partenaires dans plusieurs secteurs d'activité.</p>
            <p>Entretien, transport, BTP, immobilier, informatique, commerce, agro-pastoral et événementiel : le groupe réunit des savoir-faire complémentaires sous une même bannière. L'entretien est porté par trois pôles phares : <strong>Tapis Clean</strong>, spécialiste du lavage de tapis, moquettes, salons et matelas, <strong>AG Nettoyage</strong>, spécialiste du nettoyage de bureaux, de domiciles et de vitres, et <strong>Fin de chantier</strong>, spécialiste du nettoyage et de la remise en état après travaux.</p>
            <p>Comme les sommets dont il porte le nom, symboles d'élévation et de dépassement, ALPES GROUP place la barre haut : un travail soigné, mené avec méthode, rigueur et détermination.</p>
            <Link className="btn btn--primary" href="/contact/">Nous contacter <Icon name="arrow-right" /></Link>
          </div>
          <div className="about-visual reveal" data-d="1">
            <div className="about-visual__main">
              <img src={IMG.alpesMark} alt="" width={104} height={104} />
              <strong>ALPES <span>GROUP</span></strong>
              <p>« Services &amp; solutions multiples »</p>
              <Mountains front="rgba(255,255,255,.07)" />
            </div>
            <Link className="about-chip about-chip--tapis" href="/tapis-clean/">
              <img src={IMG.tapisCleanLogo} alt="" width={48} height={48} />
              <span><small>Pôle 01</small>Tapis Clean</span>
            </Link>
            <Link className="about-chip about-chip--ag" href="/ag-nettoyage/">
              <img src={IMG.agNettoyageLogo} alt="" width={48} height={48} />
              <span><small>Pôle 02</small>AG Nettoyage</span>
            </Link>
            <Link className="about-chip about-chip--chantier" href="/fin-de-chantier/">
              <img src={IMG.finDeChantierMark} alt="" width={48} height={48} />
              <span><small>Pôle 03</small>Fin de chantier</span>
            </Link>
            <div className="about-stat"><strong>8</strong><span>domaines<br />d'activité</span></div>
          </div>
        </div>
      </section>

      {/* ============ MISSION / VISION / ENGAGEMENT ============ */}
      <section className="section section--snow" aria-labelledby="mission-title">
        <div className="container">
          <div className="section-head section-head--center reveal">
            <span className="eyebrow">Notre raison d'être</span>
            <h2 className="title" id="mission-title">Mission, vision <span>et engagement</span></h2>
          </div>
          <div className="cards">
            <article className="card reveal">
              <span className="card__ico"><Icon name="target" /></span>
              <h3>Notre mission</h3>
              <p>Offrir des services fiables et soignés qui simplifient la vie de nos clients et améliorent le confort, l'hygiène et l'image de leurs lieux de vie et de travail.</p>
            </article>
            <article className="card reveal" data-d="1">
              <span className="card__ico"><Icon name="eye" /></span>
              <h3>Notre vision</h3>
              <p>Bâtir un groupe organisé, dynamique et reconnu, capable de répondre à des besoins variés sous une même bannière.</p>
            </article>
            <article className="card reveal" data-d="2">
              <span className="card__ico"><Icon name="heart" /></span>
              <h3>Notre engagement</h3>
              <p>Écouter, conseiller et tenir parole : délais respectés, travail contrôlé et relation de confiance sur la durée.</p>
            </article>
          </div>
        </div>
      </section>

      {/* ============ ORGANISATION ============ */}
      <section className="section" aria-labelledby="org-title">
        <div className="container">
          <div className="section-head section-head--center reveal">
            <span className="eyebrow">Organisation</span>
            <h2 className="title" id="org-title">Un groupe, <span>des pôles d'expertise</span></h2>
            <p className="lead">Une direction commune pour une même exigence de qualité, et des pôles spécialisés pour une expertise pointue dans chaque métier.</p>
          </div>
          <div className="org reveal">
            <div className="org__top">
              <img src={IMG.alpesMark} alt="" width={60} height={60} />
              <strong>ALPES GROUP</strong>
              <span>Direction générale</span>
            </div>
            <div className="org__branches">
              <span className="org__mid" aria-hidden="true"></span>
              <Link className="org__node org__node--tapis" href="/tapis-clean/">
                <div className="org__node-head">
                  <img src={IMG.tapisCleanLogo} alt="" width={56} height={56} />
                  <div><small>Pôle 01</small><h3>Tapis Clean</h3></div>
                </div>
                <p>Lavage de tapis, nettoyage de moquettes, canapés, salons et matelas, détachage et désodorisation.</p>
                <span className="link-arrow">Découvrir le pôle <Icon name="arrow-right" /></span>
              </Link>
              <Link className="org__node org__node--ag" href="/ag-nettoyage/">
                <div className="org__node-head">
                  <img src={IMG.agNettoyageLogo} alt="" width={56} height={56} />
                  <div><small>Pôle 02</small><h3>AG Nettoyage</h3></div>
                </div>
                <p>Nettoyage de bureaux et de domiciles, vitres, grand ménage, désinfection et contrats d'entretien.</p>
                <span className="link-arrow">Découvrir le pôle <Icon name="arrow-right" /></span>
              </Link>
              <Link className="org__node org__node--chantier" href="/fin-de-chantier/">
                <div className="org__node-head">
                  <img src={IMG.finDeChantierMark} alt="" width={56} height={56} />
                  <div><small>Pôle 03</small><h3>Fin de chantier</h3></div>
                </div>
                <p>Nettoyage après travaux, évacuation des gravats, décapage des sols, vitres et remise en état avant livraison.</p>
                <span className="link-arrow">Découvrir le pôle <Icon name="arrow-right" /></span>
              </Link>
            </div>
            <div className="org__more">
              <span>Autres domaines du groupe :</span>
              <span className="chip"><Icon name="truck" /> Transport</span>
              <span className="chip"><Icon name="hard-hat" /> BTP</span>
              <span className="chip"><Icon name="key" /> Immobilier</span>
              <span className="chip"><Icon name="monitor" /> Informatique</span>
              <span className="chip"><Icon name="store" /> Commerce</span>
              <span className="chip"><Icon name="sprout" /> Agro-pastoral</span>
              <span className="chip"><Icon name="mic" /> Événementiel</span>
            </div>
          </div>
        </div>
      </section>

      {/* ============ VALEURS ============ */}
      <section className="section section--night" id="valeurs" aria-labelledby="valeurs-title">
        <div className="container">
          <div className="section-head section-head--center reveal">
            <span className="eyebrow">Ce qui nous guide</span>
            <h2 className="title" id="valeurs-title">Nos <span>valeurs</span></h2>
            <p className="lead">Six valeurs partagées par toutes nos équipes, sur le terrain comme au bureau.</p>
          </div>
          <div className="cards">
            <article className="card reveal"><span className="card__num" aria-hidden="true">01</span><span className="card__ico"><Icon name="award" /></span><h3>Rigueur</h3><p>Des méthodes précises et un travail bien fait, jusque dans les moindres détails.</p></article>
            <article className="card reveal" data-d="1"><span className="card__num" aria-hidden="true">02</span><span className="card__ico"><Icon name="users" /></span><h3>Respect</h3><p>Des personnes, des lieux, des biens et des engagements pris envers nos clients.</p></article>
            <article className="card reveal" data-d="2"><span className="card__num" aria-hidden="true">03</span><span className="card__ico"><Icon name="shield" /></span><h3>Honnêteté</h3><p>Transparence des devis et sincérité des conseils pour gagner votre confiance.</p></article>
            <article className="card reveal"><span className="card__num" aria-hidden="true">04</span><span className="card__ico"><Icon name="clock" /></span><h3>Ponctualité</h3><p>Des horaires respectés et des délais tenus, parce que votre temps compte.</p></article>
            <article className="card reveal" data-d="1"><span className="card__num" aria-hidden="true">05</span><span className="card__ico"><Icon name="heart" /></span><h3>Esprit d'équipe</h3><p>Collaborer, se soutenir et avancer ensemble au service du client.</p></article>
            <article className="card reveal" data-d="2"><span className="card__num" aria-hidden="true">06</span><span className="card__ico"><Icon name="sparkles" /></span><h3>Sens du service</h3><p>Écoute, disponibilité et conseil pour une expérience simple et agréable.</p></article>
          </div>
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section className="cta" aria-labelledby="cta-title">
        <Bubbles />
        <div className="container cta__in reveal">
          <h2 id="cta-title">Travaillons ensemble</h2>
          <p>Particulier, entreprise ou partenaire : parlez-nous de votre projet, nous vous proposons une solution adaptée.</p>
          <div className="cta__btns">
            <Link className="btn btn--primary btn--lg" href="/contact/">Demander un devis gratuit <Icon name="arrow-right" /></Link>
            <ContactLink type="wa" msg="Bonjour ALPES GROUP, je souhaite un devis." className="btn btn--wa btn--lg"><Icon name="whatsapp" /> WhatsApp</ContactLink>
          </div>
          <p className="cta__quote">« Services &amp; solutions multiples »</p>
        </div>
        <Mountains front="#070f24" />
      </section>
    </main>
  );
}
