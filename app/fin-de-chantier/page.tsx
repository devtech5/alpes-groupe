import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { ContactLink } from "@/components/ContactLink";
import { ScrollCue } from "@/components/ScrollCue";
import { Bubbles, Mountains } from "@/components/Decor";
import { IMG } from "@/lib/images";
import { SITE } from "@/lib/site";
import { pageMeta } from "@/lib/meta";

export const metadata: Metadata = pageMeta({
  title: "Fin de chantier — Nettoyage et remise en état après travaux | ALPES GROUP",
  description: "Fin de chantier, pôle d'ALPES GROUP à Abidjan : évacuation des gravats, dépoussiérage, décapage des sols, vitres et remise en état avant livraison, pour promoteurs, entreprises et particuliers. Devis gratuit.",
  path: "/fin-de-chantier/",
});

export default function FinDeChantierPage() {
  return (
    <main id="contenu" className="theme-chantier">
      {/* ============ EN-TÊTE DE PAGE ============ */}
      <section className="page-hero" aria-labelledby="page-title">
        <Bubbles />
        <div className="container page-hero__in">
          <div>
            <nav aria-label="Fil d'Ariane">
              <ol className="crumbs">
                <li><Link href="/">Accueil</Link></li>
                <li><Link href="/#poles">Nos pôles</Link></li>
                <li><span aria-current="page">Fin de chantier</span></li>
              </ol>
            </nav>
            <h1 id="page-title">Fin de chantier <span>Pôle 03 · Nettoyage et remise en état après travaux</span></h1>
            <p>Construction, rénovation ou aménagement : nous éliminons gravats, poussières et traces de travaux pour vous remettre des locaux propres, sains et prêts à être livrés.</p>
            <ul className="perks">
              <li><Icon name="hard-hat" /> Après travaux &amp; rénovation</li>
              <li><Icon name="sparkles" /> Locaux prêts à livrer</li>
              <li><Icon name="check" /> Devis gratuit</li>
            </ul>
            <div className="page-hero__ctas">
              <Link className="btn btn--chantier btn--lg" href="/contact/?pole=fin-de-chantier">Demander un devis <Icon name="arrow-right" /></Link>
              <ContactLink type="wa" pole="fin-de-chantier" msg="Bonjour ALPES GROUP, je souhaite un devis pour un nettoyage de fin de chantier." className="btn btn--ghost-light btn--lg"><Icon name="whatsapp" /> WhatsApp</ContactLink>
            </div>
          </div>
          <img src={IMG.finDeChantierMark} className="page-hero__mark" alt="" width={200} height={200} fetchPriority="high" />
        </div>
        <ScrollCue />
        <Mountains />
      </section>

      {/* ============ INTRODUCTION ============ */}
      <section className="section" aria-labelledby="intro-title">
        <div className="container split">
          <div className="reveal">
            <span className="eyebrow">Le pôle Fin de chantier</span>
            <h2 className="title" id="intro-title">Des lieux propres, <span>prêts à être livrés</span></h2>
            <p className="lead">La fin des travaux laisse derrière elle poussière fine, gravats, traces de ciment, de colle et de peinture. Notre pôle s'occupe de tout, pour que vous n'ayez plus qu'à remettre les clés.</p>
            <p>Fin de chantier intervient après la construction, la rénovation ou l'aménagement de logements, de bureaux et de commerces. Nos équipes disposent du matériel et des produits adaptés aux résidus de chantier, et travaillent en coordination avec vous et les autres corps de métier pour respecter vos délais de livraison.</p>
            <ul className="checklist">
              <li><Icon name="check" /> Intervention planifiée selon vos délais</li>
              <li><Icon name="check" /> Équipes équipées pour les grands volumes</li>
              <li><Icon name="check" /> Produits adaptés à chaque matériau</li>
              <li><Icon name="check" /> Contrôle final avant réception</li>
            </ul>
            <Link className="btn btn--chantier" href="/contact/?pole=fin-de-chantier">Obtenir mon devis gratuit <Icon name="arrow-right" /></Link>
          </div>
          <div className="mosaic reveal" data-d="1" aria-hidden="true">
            <div className="mosaic__item"><Icon name="trash" /><strong>Gravats</strong><span>Évacuation des déchets et des résidus</span></div>
            <div className="mosaic__item"><Icon name="layers" /><strong>Sols</strong><span>Ciment, colle, peinture, laitance</span></div>
            <div className="mosaic__item"><Icon name="window" /><strong>Vitres</strong><span>Films, étiquettes, traces de joint</span></div>
            <div className="mosaic__item"><Icon name="key" /><strong>Livraison</strong><span>Des locaux prêts pour la remise des clés</span></div>
          </div>
        </div>
      </section>

      {/* ============ PRESTATIONS ============ */}
      <section className="section section--snow" aria-labelledby="services-title">
        <div className="container">
          <div className="section-head section-head--center reveal">
            <span className="eyebrow">Nos prestations</span>
            <h2 className="title" id="services-title">Du gros nettoyage <span>aux dernières finitions</span></h2>
            <p className="lead">Une prise en charge complète de vos espaces, du sol au plafond, après le passage des corps de métier.</p>
          </div>
          <div className="cards">
            <article className="card reveal">
              <span className="card__ico"><Icon name="trash" /></span>
              <h3>Évacuation des gravats &amp; déchets</h3>
              <p>Ramassage des chutes, emballages et résidus de travaux, tri et évacuation pour libérer les lieux.</p>
            </article>
            <article className="card reveal" data-d="1">
              <span className="card__ico"><Icon name="wind" /></span>
              <h3>Dépoussiérage complet</h3>
              <p>Murs, plafonds, plinthes, prises, interrupteurs, gaines et rebords : la poussière fine est éliminée partout.</p>
            </article>
            <article className="card reveal" data-d="2">
              <span className="card__ico"><Icon name="layers" /></span>
              <h3>Décapage &amp; nettoyage des sols</h3>
              <p>Carrelage, marbre, béton ou parquet : retrait des traces de ciment, de colle, de plâtre et de peinture.</p>
            </article>
            <article className="card reveal">
              <span className="card__ico"><Icon name="window" /></span>
              <h3>Vitres &amp; menuiseries</h3>
              <p>Retrait des films de protection et des étiquettes, nettoyage des vitres, cadres, portes et placards.</p>
            </article>
            <article className="card reveal" data-d="1">
              <span className="card__ico"><Icon name="droplet" /></span>
              <h3>Sanitaires &amp; cuisines</h3>
              <p>Détartrage, dégraissage et désinfection des équipements avant leur première mise en service.</p>
            </article>
            <article className="card reveal" data-d="2">
              <span className="card__ico"><Icon name="key" /></span>
              <h3>Remise en état avant livraison</h3>
              <p>Un dernier passage soigné juste avant la réception ou l'emménagement, pour une première impression impeccable.</p>
            </article>
          </div>
        </div>
      </section>

      {/* ============ PHASES ============ */}
      <section className="section" id="phases" aria-labelledby="phases-title">
        <div className="container">
          <div className="section-head section-head--center reveal">
            <span className="eyebrow">Selon l'avancement</span>
            <h2 className="title" id="phases-title">Une intervention <span>à chaque étape</span></h2>
            <p className="lead">Nous intervenons sur une seule phase ou sur l'ensemble du chantier. Chaque intervention fait l'objet d'un devis établi après visite.</p>
          </div>
          <div className="plans">
            <article className="plan reveal">
              <span className="plan__tag">Phase 1</span>
              <h3>Gros nettoyage</h3>
              <p>À la fin du gros œuvre, pour dégager le chantier et faciliter le travail des autres corps de métier.</p>
              <ul className="checklist checklist--one">
                <li><Icon name="check" /> Évacuation des gravats et des chutes</li>
                <li><Icon name="check" /> Balayage et aspiration des surfaces</li>
                <li><Icon name="check" /> Retrait des grosses salissures</li>
              </ul>
              <Link className="btn btn--outline" href="/contact/?pole=fin-de-chantier">Demander un devis</Link>
            </article>
            <article className="plan plan--featured reveal" data-d="1">
              <span className="plan__tag">Phase 2</span>
              <h3>Nettoyage de finition</h3>
              <p>Une fois les travaux terminés, pour retirer toutes les traces laissées par le chantier.</p>
              <ul className="checklist checklist--one">
                <li><Icon name="check" /> Dépoussiérage du sol au plafond</li>
                <li><Icon name="check" /> Décapage des sols et des plinthes</li>
                <li><Icon name="check" /> Vitres, menuiseries et sanitaires</li>
              </ul>
              <Link className="btn btn--chantier" href="/contact/?pole=fin-de-chantier">Demander un devis</Link>
            </article>
            <article className="plan reveal" data-d="2">
              <span className="plan__tag">Phase 3</span>
              <h3>Nettoyage de livraison</h3>
              <p>Juste avant la remise des clés, pour des locaux prêts à être habités ou exploités.</p>
              <ul className="checklist checklist--one">
                <li><Icon name="check" /> Dernier dépoussiérage</li>
                <li><Icon name="check" /> Désinfection des points de contact</li>
                <li><Icon name="check" /> Contrôle final avec vous</li>
              </ul>
              <Link className="btn btn--outline" href="/contact/?pole=fin-de-chantier">Demander un devis</Link>
            </article>
          </div>
        </div>
      </section>

      {/* ============ POUR QUI ============ */}
      <section className="section section--snow" aria-labelledby="clients-title">
        <div className="container">
          <div className="section-head section-head--split reveal">
            <div>
              <span className="eyebrow">Pour qui ?</span>
              <h2 className="title" id="clients-title">Aux côtés de ceux <span>qui bâtissent</span></h2>
            </div>
            <Link className="btn btn--outline" href="/contact/?pole=fin-de-chantier">Parler de mon chantier <Icon name="arrow-right" /></Link>
          </div>
          <div className="tiles">
            <div className="tile reveal"><Icon name="building" /> Promoteurs immobiliers</div>
            <div className="tile reveal" data-d="1"><Icon name="hard-hat" /> Entreprises du BTP</div>
            <div className="tile reveal" data-d="2"><Icon name="clipboard" /> Architectes &amp; maîtres d'œuvre</div>
            <div className="tile reveal"><Icon name="home" /> Particuliers après rénovation</div>
            <div className="tile reveal" data-d="1"><Icon name="store" /> Commerces avant ouverture</div>
            <div className="tile reveal" data-d="2"><Icon name="briefcase" /> Bureaux &amp; aménagements</div>
          </div>
        </div>
      </section>

      {/* ============ MÉTHODE ============ */}
      <section className="section" aria-labelledby="methode-title">
        <div className="container">
          <div className="section-head section-head--center reveal">
            <span className="eyebrow">Notre démarche</span>
            <h2 className="title" id="methode-title">De la visite <span>à la remise des clés</span></h2>
          </div>
          <ol className="steps">
            <li className="step reveal">
              <span className="step__ico"><Icon name="search" /><span className="step__num">1</span></span>
              <h3>Visite du chantier</h3>
              <p>État des lieux : surfaces, matériaux, nature des résidus et délais de livraison.</p>
            </li>
            <li className="step reveal" data-d="1">
              <span className="step__ico"><Icon name="clipboard" /><span className="step__num">2</span></span>
              <h3>Devis détaillé</h3>
              <p>Prestations, phases, moyens humains et matériels, planning et tarif.</p>
            </li>
            <li className="step reveal" data-d="2">
              <span className="step__ico"><Icon name="hard-hat" /><span className="step__num">3</span></span>
              <h3>Intervention</h3>
              <p>Nos équipes interviennent en coordination avec vous et les autres corps de métier.</p>
            </li>
            <li className="step reveal" data-d="3">
              <span className="step__ico"><Icon name="shield" /><span className="step__num">4</span></span>
              <h3>Contrôle &amp; réception</h3>
              <p>Visite finale ensemble avant la livraison, et reprise des points si nécessaire.</p>
            </li>
          </ol>
        </div>
      </section>

      {/* ============ AUTRES PÔLES ============ */}
      <section className="section section--tight section--snow" aria-labelledby="fb-title">
        <div className="container">
          <div className="fb-band reveal">
            <div>
              <span className="eyebrow">Après la livraison</span>
              <h2 id="fb-title">Et pour l'entretien au quotidien ?</h2>
              <p>Une fois vos locaux livrés, nos autres pôles prennent le relais : entretien régulier avec AG Nettoyage, lavage des tapis et moquettes avec Tapis Clean. Suivez aussi l'actualité du groupe sur Facebook.</p>
            </div>
            <div className="fb-band__links">
              <Link className="fb-link" href="/ag-nettoyage/">
                <img src={IMG.agNettoyageLogo} alt="" width={50} height={50} />
                <span><strong>AG Nettoyage</strong><small>Entretien de bureaux et de domiciles</small></span>
                <Icon name="arrow-right" />
              </Link>
              <Link className="fb-link" href="/tapis-clean/">
                <img src={IMG.tapisCleanLogo} alt="" width={50} height={50} />
                <span><strong>Tapis Clean</strong><small>Tapis, moquettes, salons et matelas</small></span>
                <Icon name="arrow-right" />
              </Link>
              <a href={SITE.facebook.groupe} className="fb-link" target="_blank" rel="noopener">
                <img src={IMG.alpesMark} alt="" width={50} height={50} />
                <span><strong>ALPES Group</strong><small>Page Facebook du groupe</small></span>
                <Icon name="facebook" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section className="cta" aria-labelledby="cta-title">
        <Bubbles />
        <div className="container cta__in reveal">
          <h2 id="cta-title">Vos travaux sont terminés&nbsp;? On s'occupe du reste.</h2>
          <p>Logement, bureaux, commerce ou programme immobilier : décrivez-nous votre chantier, nous organisons rapidement une visite et vous transmettons un devis.</p>
          <div className="cta__btns">
            <Link className="btn btn--chantier btn--lg" href="/contact/?pole=fin-de-chantier">Demander un devis <Icon name="arrow-right" /></Link>
            <ContactLink type="wa" pole="fin-de-chantier" msg="Bonjour ALPES GROUP, je souhaite un devis pour un nettoyage de fin de chantier." className="btn btn--wa btn--lg"><Icon name="whatsapp" /> WhatsApp</ContactLink>
          </div>
          <p className="cta__quote">Fin de chantier, un pôle ALPES GROUP</p>
        </div>
        <Mountains front="#070f24" />
      </section>
    </main>
  );
}
