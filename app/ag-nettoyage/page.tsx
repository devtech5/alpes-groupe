import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { ContactLink } from "@/components/ContactLink";
import { ScrollCue } from "@/components/ScrollCue";
import { Bubbles, Mountains } from "@/components/Decor";
import { IMG } from "@/lib/images";
import { POLES, SITE } from "@/lib/site";
import { pageMeta } from "@/lib/meta";

export const metadata: Metadata = pageMeta({
  title: "AG Nettoyage — Nettoyage professionnel de bureaux et domiciles | ALPES GROUP",
  description: "AG Nettoyage, pôle d'ALPES GROUP : nettoyage de bureaux, domiciles, villas, commerces et vitres, en intervention ponctuelle ou en contrat d'entretien régulier. Devis gratuit.",
  path: "/ag-nettoyage/",
});

export default function AgNettoyagePage() {
  return (
    <main id="contenu" className="theme-ag">
      {/* ============ EN-TÊTE DE PAGE ============ */}
      <section className="page-hero" aria-labelledby="page-title">
        <Bubbles />
        <div className="container page-hero__in">
          <div>
            <nav aria-label="Fil d'Ariane">
              <ol className="crumbs">
                <li><Link href="/">Accueil</Link></li>
                <li><Link href="/#poles">Nos pôles</Link></li>
                <li><span aria-current="page">AG Nettoyage</span></li>
              </ol>
            </nav>
            <h1 id="page-title">AG Nettoyage <span>Pôle 02 · Nettoyage professionnel sur mesure</span></h1>
            <p>Le nettoyage professionnel pour les entreprises et les particuliers : bureaux, domiciles, commerces et vitres, en intervention ponctuelle ou en contrat régulier.</p>
            <ul className="perks">
              <li><Icon name="map-pin" /> Basé à Bingerville, Abidjan</li>
              <li><Icon name="sparkles" /> Rapide · Propre · Impeccable</li>
              <li><Icon name="phone" /> <ContactLink type="tel" pole="ag-nettoyage"><span>{POLES["ag-nettoyage"].telephone}</span></ContactLink></li>
            </ul>
            <div className="page-hero__ctas">
              <Link className="btn btn--ag btn--lg" href="/contact/?pole=ag-nettoyage">Demander un devis <Icon name="arrow-right" /></Link>
              <a href={SITE.facebook.ag} className="btn btn--ghost-light btn--lg" target="_blank" rel="noopener"><Icon name="facebook" /> Page Facebook</a>
            </div>
          </div>
          <img src={IMG.agNettoyageLogo} className="page-hero__mark" alt="" width={200} height={200} fetchPriority="high" />
        </div>
        <ScrollCue />
        <Mountains />
      </section>

      {/* ============ INTRODUCTION ============ */}
      <section className="section" aria-labelledby="intro-title">
        <div className="container split">
          <div className="reveal">
            <span className="eyebrow">Le pôle AG Nettoyage</span>
            <h2 className="title" id="intro-title">Des espaces propres, <span>sains et accueillants</span></h2>
            <p className="lead">Un environnement propre valorise votre image, protège la santé de vos occupants et améliore le bien-être au quotidien.</p>
            <p>AG Nettoyage prend en charge l'entretien de vos espaces, ponctuellement ou dans le cadre d'un contrat régulier. Nous adaptons nos interventions à vos horaires et à vos contraintes, avec un personnel formé et des produits adaptés à chaque surface.</p>
            <ul className="checklist">
              <li><Icon name="check" /> Intervention ponctuelle ou régulière</li>
              <li><Icon name="check" /> Horaires adaptés à votre activité</li>
              <li><Icon name="check" /> Personnel formé et encadré</li>
              <li><Icon name="check" /> Matériel et produits professionnels</li>
            </ul>
            <Link className="btn btn--ag" href="/contact/?pole=ag-nettoyage">Obtenir mon devis gratuit <Icon name="arrow-right" /></Link>
          </div>
          <div className="mosaic reveal" data-d="1" aria-hidden="true">
            <div className="mosaic__item"><Icon name="briefcase" /><strong>Bureaux</strong><span>Postes de travail, sols, sanitaires</span></div>
            <div className="mosaic__item"><Icon name="home" /><strong>Domiciles</strong><span>Villas, maisons, appartements</span></div>
            <div className="mosaic__item"><Icon name="window" /><strong>Vitres</strong><span>Baies vitrées, façades, miroirs</span></div>
            <div className="mosaic__item"><Icon name="store" /><strong>Commerces</strong><span>Boutiques, agences, restaurants</span></div>
          </div>
        </div>
      </section>

      {/* ============ PRESTATIONS ============ */}
      <section className="section section--snow" aria-labelledby="services-title">
        <div className="container">
          <div className="section-head section-head--center reveal">
            <span className="eyebrow">Nos prestations</span>
            <h2 className="title" id="services-title">Un nettoyage <span>complet et professionnel</span></h2>
            <p className="lead">Des prestations pensées pour chaque type d'espace et chaque niveau d'exigence.</p>
          </div>
          <div className="cards">
            <article className="card reveal">
              <span className="card__ico"><Icon name="briefcase" /></span>
              <h3>Bureaux &amp; locaux professionnels</h3>
              <p>Entretien des postes de travail, sols, sanitaires, espaces communs et salles de réunion.</p>
            </article>
            <article className="card reveal" data-d="1">
              <span className="card__ico"><Icon name="home" /></span>
              <h3>Domiciles, villas &amp; appartements</h3>
              <p>Ménage complet, entretien courant ou grand nettoyage de votre logement.</p>
            </article>
            <article className="card reveal" data-d="2">
              <span className="card__ico"><Icon name="repeat" /></span>
              <h3>Contrats d'entretien</h3>
              <p>Des passages planifiés, quotidiens, hebdomadaires ou mensuels, avec une équipe dédiée à votre site.</p>
            </article>
            <article className="card reveal">
              <span className="card__ico"><Icon name="window" /></span>
              <h3>Vitres &amp; surfaces vitrées</h3>
              <p>Vitres, baies vitrées, miroirs et parois nettoyés pour une transparence sans traces.</p>
            </article>
            <article className="card reveal" data-d="1">
              <span className="card__ico"><Icon name="sparkles" /></span>
              <h3>Grand ménage &amp; remise en état</h3>
              <p>Nettoyage en profondeur avant un emménagement, après un déménagement ou un événement.</p>
            </article>
            <article className="card reveal" data-d="2">
              <span className="card__ico"><Icon name="spray" /></span>
              <h3>Désinfection des surfaces</h3>
              <p>Traitement des points de contact et des sanitaires pour un environnement plus sain.</p>
            </article>
          </div>
        </div>
      </section>

      {/* ============ POUR QUI ============ */}
      <section className="section" aria-labelledby="clients-title">
        <div className="container">
          <div className="section-head section-head--split reveal">
            <div>
              <span className="eyebrow">Pour qui ?</span>
              <h2 className="title" id="clients-title">Des solutions pour <span>chaque type d'espace</span></h2>
            </div>
            <Link className="btn btn--outline" href="/contact/?pole=ag-nettoyage">Parler de mon besoin <Icon name="arrow-right" /></Link>
          </div>
          <div className="tiles">
            <div className="tile reveal"><Icon name="briefcase" /> Entreprises &amp; bureaux</div>
            <div className="tile reveal" data-d="1"><Icon name="home" /> Particuliers</div>
            <div className="tile reveal" data-d="2"><Icon name="store" /> Commerces &amp; restaurants</div>
            <div className="tile reveal"><Icon name="building" /> Résidences &amp; immeubles</div>
            <div className="tile reveal" data-d="1"><Icon name="school" /> Écoles &amp; centres de formation</div>
            <div className="tile reveal" data-d="2"><Icon name="users" /> Associations &amp; lieux d'accueil</div>
          </div>
        </div>
      </section>

      {/* ============ FORMULES ============ */}
      <section className="section section--snow" id="formules" aria-labelledby="formules-title">
        <div className="container">
          <div className="section-head section-head--center reveal">
            <span className="eyebrow">Nos formules</span>
            <h2 className="title" id="formules-title">Une formule <span>adaptée à votre rythme</span></h2>
            <p className="lead">Chaque formule fait l'objet d'un devis personnalisé, établi après échange ou visite.</p>
          </div>
          <div className="plans">
            <article className="plan reveal">
              <span className="plan__tag">Formule</span>
              <h3>Ponctuelle</h3>
              <p>Pour un besoin précis : grand ménage, emménagement, avant ou après un événement.</p>
              <ul className="checklist checklist--one">
                <li><Icon name="check" /> Intervention à la date de votre choix</li>
                <li><Icon name="check" /> Devis établi après diagnostic</li>
                <li><Icon name="check" /> Remise en état complète</li>
              </ul>
              <Link className="btn btn--outline" href="/contact/?pole=ag-nettoyage">Demander un devis</Link>
            </article>
            <article className="plan plan--featured reveal" data-d="1">
              <span className="plan__badge">Recommandée</span>
              <span className="plan__tag">Formule</span>
              <h3>Régulière</h3>
              <p>Un entretien planifié pour des espaces toujours propres, sans y penser.</p>
              <ul className="checklist checklist--one">
                <li><Icon name="check" /> Passages quotidiens, hebdomadaires ou mensuels</li>
                <li><Icon name="check" /> Équipe dédiée à votre site</li>
                <li><Icon name="check" /> Planning adapté à vos horaires</li>
              </ul>
              <Link className="btn btn--ag" href="/contact/?pole=ag-nettoyage">Demander un devis</Link>
            </article>
            <article className="plan reveal" data-d="2">
              <span className="plan__tag">Formule</span>
              <h3>Sur mesure</h3>
              <p>Pour les entreprises et les sites aux besoins spécifiques.</p>
              <ul className="checklist checklist--one">
                <li><Icon name="check" /> Cahier des charges personnalisé</li>
                <li><Icon name="check" /> Prestations combinées avec nos autres pôles</li>
                <li><Icon name="check" /> Un interlocuteur unique</li>
              </ul>
              <Link className="btn btn--outline" href="/contact/?pole=plusieurs">Demander un devis</Link>
            </article>
          </div>
        </div>
      </section>

      {/* ============ MÉTHODE ============ */}
      <section className="section" aria-labelledby="methode-title">
        <div className="container">
          <div className="section-head section-head--center reveal">
            <span className="eyebrow">Notre démarche</span>
            <h2 className="title" id="methode-title">De la visite <span>au suivi qualité</span></h2>
          </div>
          <ol className="steps">
            <li className="step reveal">
              <span className="step__ico"><Icon name="calendar" /><span className="step__num">1</span></span>
              <h3>Visite &amp; écoute</h3>
              <p>Nous découvrons vos locaux, vos contraintes et vos attentes.</p>
            </li>
            <li className="step reveal" data-d="1">
              <span className="step__ico"><Icon name="clipboard" /><span className="step__num">2</span></span>
              <h3>Proposition sur mesure</h3>
              <p>Un devis détaillé : prestations, fréquence, horaires et tarif.</p>
            </li>
            <li className="step reveal" data-d="2">
              <span className="step__ico"><Icon name="sparkles" /><span className="step__num">3</span></span>
              <h3>Intervention</h3>
              <p>Nos équipes interviennent selon le planning défini ensemble.</p>
            </li>
            <li className="step reveal" data-d="3">
              <span className="step__ico"><Icon name="repeat" /><span className="step__num">4</span></span>
              <h3>Suivi qualité</h3>
              <p>Contrôles réguliers et ajustements pour une qualité constante.</p>
            </li>
          </ol>
        </div>
      </section>

      {/* ============ FACEBOOK ============ */}
      <section className="section section--tight section--snow" aria-labelledby="fb-title">
        <div className="container">
          <div className="fb-band reveal">
            <div>
              <span className="eyebrow">AG Nettoyage sur Facebook</span>
              <h2 id="fb-title">Nos interventions au quotidien</h2>
              <p>Interventions réalisées, conseils et actualités : suivez la page officielle d'AG Nettoyage.</p>
            </div>
            <div className="fb-band__links">
              <a href={SITE.facebook.ag} className="fb-link" target="_blank" rel="noopener">
                <img src={IMG.agNettoyageLogo} alt="" width={50} height={50} />
                <span><strong>AG Nettoyage</strong><small>Voir la page Facebook</small></span>
                <Icon name="facebook" />
              </a>
              <Link className="fb-link" href="/tapis-clean/">
                <img src={IMG.tapisCleanLogo} alt="" width={50} height={50} />
                <span><strong>Découvrir aussi Tapis Clean</strong><small>Lavage de tapis, moquettes et salons</small></span>
                <Icon name="arrow-right" />
              </Link>
              <Link className="fb-link" href="/fin-de-chantier/">
                <img src={IMG.finDeChantierMark} alt="" width={50} height={50} />
                <span><strong>Travaux terminés ?</strong><small>Découvrez notre pôle Fin de chantier</small></span>
                <Icon name="arrow-right" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section className="cta" aria-labelledby="cta-title">
        <Bubbles />
        <div className="container cta__in reveal">
          <h2 id="cta-title">Confiez-nous la propreté de vos espaces</h2>
          <p>Bureaux, domicile ou commerce : décrivez-nous votre besoin, nous vous proposons rapidement une formule adaptée.</p>
          <div className="cta__btns">
            <Link className="btn btn--ag btn--lg" href="/contact/?pole=ag-nettoyage">Demander un devis <Icon name="arrow-right" /></Link>
            <ContactLink type="wa" pole="ag-nettoyage" msg="Bonjour AG Nettoyage, je souhaite un devis de nettoyage." className="btn btn--wa btn--lg"><Icon name="whatsapp" /> WhatsApp</ContactLink>
          </div>
          <p className="cta__quote">AG Nettoyage, un pôle ALPES GROUP</p>
        </div>
        <Mountains front="#070f24" />
      </section>
    </main>
  );
}
