import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { ContactLink } from "@/components/ContactLink";
import { ScrollCue } from "@/components/ScrollCue";
import { BeforeAfter } from "@/components/BeforeAfter";
import { Bubbles, Mountains } from "@/components/Decor";
import { IMG } from "@/lib/images";
import { SITE } from "@/lib/site";
import { pageMeta } from "@/lib/meta";
import { webPage } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";

const FAQ = [
  { q: "Le devis est-il gratuit ?", a: "Oui. Contactez-nous par téléphone, WhatsApp ou via le formulaire : nous étudions votre besoin et vous transmettons un devis sans engagement." },
  { q: "Intervenez-vous chez les particuliers et les entreprises ?", a: "Oui. Tapis Clean, AG Nettoyage et Fin de chantier accompagnent aussi bien les particuliers (maisons, villas, appartements) que les professionnels (bureaux, commerces, résidences, promoteurs)." },
  { q: "Nettoyez-vous les locaux après des travaux ?", a: "Oui, c'est la mission de notre pôle Fin de chantier : évacuation des gravats, dépoussiérage complet, décapage des sols, nettoyage des vitres et des menuiseries, pour des locaux prêts à être livrés ou habités." },
  { q: "Quels types de tapis pouvez-vous laver ?", a: "Tapis modernes, orientaux, berbères, shaggy, en laine ou synthétiques, moquettes… Chaque pièce est examinée afin de choisir le traitement le plus adapté à ses fibres et à ses couleurs." },
  { q: "Combien coûte le lavage d'un tapis ?", a: "Chez Tapis Clean, le lavage de tapis est proposé à 10\u00a0000\u00a0FCFA, avec le ramassage et la livraison gratuits. Pour les moquettes, salons, matelas ou plusieurs pièces, contactez-nous pour un devis adapté." },
  { q: "Venez-vous chercher le tapis à domicile ?", a: "Oui. Tapis Clean récupère votre tapis chez vous et vous le rapporte propre et sec, gratuitement." },
  { q: "Combien de temps faut-il pour laver un tapis ?", a: "Le délai dépend de la taille, de la matière et de l'état du tapis, ainsi que du temps de séchage nécessaire. Il vous est précisé au moment du devis." },
  { q: "Proposez-vous des contrats d'entretien réguliers ?", a: "Oui. AG Nettoyage propose des formules d'entretien quotidiennes, hebdomadaires ou mensuelles, définies selon vos besoins et vos horaires." },
];

export const metadata: Metadata = pageMeta({
  title: "ALPES GROUP — Services & solutions multiples | Tapis Clean, AG Nettoyage, Fin de chantier",
  description: "ALPES GROUP, groupe ivoirien de services et solutions multiples basé à Abidjan. Pôles phares : TAPIS CLEAN (lavage de tapis, moquettes, salons, matelas), AG NETTOYAGE (bureaux, domiciles, vitres) et FIN DE CHANTIER (nettoyage après travaux). Devis gratuit.",
  path: "/",
});

const JSON_LD = [
  webPage("/", "ALPES GROUP — Services & solutions multiples", { mainEntity: { "@id": `${SITE.url}/#faq` } }),
  {
    "@type": "FAQPage",
    "@id": `${SITE.url}/#faq`,
    inLanguage: "fr",
    mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  },
];

export default function Accueil() {
  return (
    <main id="contenu">
      <JsonLd graph={JSON_LD} />
      {/* ============ HERO ============ */}
      <section className="hero" aria-labelledby="hero-title">
        <Bubbles />
        <div className="container hero__in">
          <div className="hero__content">
            <span className="pill"><Icon name="sparkles" /> Services &amp; solutions multiples</span>
            <h1 id="hero-title">Des services multiples,<br /><span className="grad">portés au sommet.</span></h1>
            <p className="hero__lead">ALPES GROUP est un groupe ivoirien de services et solutions multiples, basé à Abidjan. Ses trois pôles phares, <strong>Tapis Clean</strong>, <strong>AG Nettoyage</strong> et <strong>Fin de chantier</strong>, prennent soin de vos tapis, de vos intérieurs, de vos locaux et de vos chantiers.</p>
            <div className="hero__ctas">
              <a className="btn btn--primary btn--lg" href="#poles">Découvrir nos pôles <Icon name="arrow-right" /></a>
              <Link className="btn btn--ghost-light btn--lg" href="/contact/">Demander un devis gratuit</Link>
            </div>
            <ul className="hero__trust">
              <li><Icon name="check" /> Devis gratuit</li>
              <li><Icon name="check" /> Particuliers &amp; entreprises</li>
              <li><Icon name="check" /> Abidjan, Côte d'Ivoire</li>
            </ul>
          </div>

          <div className="hero__poles">
            <Link className="pole-glass pole-glass--tapis" href="/tapis-clean/">
              <img src={IMG.tapisCleanLogo} alt="" width={62} height={62} />
              <span>
                <span className="pole-glass__num">Pôle 01</span>
                <span className="pole-glass__title">Tapis Clean</span>
                <span className="pole-glass__txt">Lavage de tapis à 10&nbsp;000&nbsp;FCFA, ramassage et livraison gratuits.</span>
              </span>
              <span className="pole-glass__go"><Icon name="arrow-right" /></span>
            </Link>
            <Link className="pole-glass pole-glass--ag" href="/ag-nettoyage/">
              <img src={IMG.agNettoyageLogo} alt="" width={62} height={62} />
              <span>
                <span className="pole-glass__num">Pôle 02</span>
                <span className="pole-glass__title">AG Nettoyage</span>
                <span className="pole-glass__txt">Nettoyage de bureaux, domiciles, vitres et contrats d'entretien.</span>
              </span>
              <span className="pole-glass__go"><Icon name="arrow-right" /></span>
            </Link>
            <Link className="pole-glass pole-glass--chantier" href="/fin-de-chantier/">
              <img src={IMG.finDeChantierMark} alt="" width={62} height={62} />
              <span>
                <span className="pole-glass__num">Pôle 03</span>
                <span className="pole-glass__title">Fin de chantier</span>
                <span className="pole-glass__txt">Nettoyage et remise en état après travaux, prêt à livrer.</span>
              </span>
              <span className="pole-glass__go"><Icon name="arrow-right" /></span>
            </Link>
            <div className="hero__badge">
              <Icon name="shield" />
              <span><strong>Une même exigence</strong><small>Qualité contrôlée à chaque intervention</small></span>
            </div>
          </div>
        </div>
        <ScrollCue />
        <Mountains />
      </section>

      {/* ============ ATOUTS ============ */}
      <section className="features" aria-label="Nos atouts">
        <div className="container">
          <div className="features__grid reveal">
            <div className="feature">
              <span className="feature__ico"><Icon name="clipboard" /></span>
              <div><h2>Devis gratuit</h2><p>Une estimation claire et rapide, sans engagement.</p></div>
            </div>
            <div className="feature">
              <span className="feature__ico"><Icon name="droplet" /></span>
              <div><h2>Produits adaptés</h2><p>Des techniques choisies selon chaque surface et chaque fibre.</p></div>
            </div>
            <div className="feature">
              <span className="feature__ico"><Icon name="users" /></span>
              <div><h2>Équipes formées</h2><p>Un personnel rigoureux, ponctuel et discret.</p></div>
            </div>
            <div className="feature">
              <span className="feature__ico"><Icon name="home" /></span>
              <div><h2>Partout où vous êtes</h2><p>À domicile comme en entreprise, selon vos besoins.</p></div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ QUI SOMMES-NOUS ============ */}
      <section className="section" id="groupe" aria-labelledby="about-title">
        <div className="container split">
          <div className="about-visual reveal">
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

          <div className="reveal" data-d="1">
            <span className="eyebrow">Qui sommes-nous</span>
            <h2 className="title" id="about-title">Un groupe, <span>des solutions multiples</span></h2>
            <p className="lead">ALPES GROUP est un groupe ivoirien basé à Abidjan, actif dans l'entretien, le transport, le BTP, l'immobilier, l'informatique, le commerce, l'agro-pastoral et l'événementiel.</p>
            <p>L'entretien et la propreté sont portés par trois pôles phares : <strong>Tapis Clean</strong>, dédié au lavage professionnel des tapis, moquettes et textiles d'ameublement, <strong>AG Nettoyage</strong>, dédié au nettoyage des bureaux, des domiciles et des locaux professionnels, et <strong>Fin de chantier</strong>, dédié au nettoyage et à la remise en état après travaux. Notre ambition : offrir à chaque client, particulier ou entreprise, un service fiable, soigné et durable.</p>
            <div className="pillars">
              <div className="pillar">
                <span className="pillar__ico"><Icon name="target" /></span>
                <div><h3>Notre mission</h3><p>Rendre à vos espaces et à vos textiles leur éclat, en toute confiance.</p></div>
              </div>
              <div className="pillar">
                <span className="pillar__ico"><Icon name="clipboard" /></span>
                <div><h3>Notre méthode</h3><p>Diagnostic, intervention soignée et contrôle qualité à chaque étape.</p></div>
              </div>
              <div className="pillar">
                <span className="pillar__ico"><Icon name="mountain" /></span>
                <div><h3>Notre ambition</h3><p>Devenir une référence dans chacun de nos métiers, au sommet de l'exigence.</p></div>
              </div>
            </div>
            <Link className="btn btn--dark" href="/groupe/">Découvrir le groupe <Icon name="arrow-right" /></Link>
          </div>
        </div>
      </section>

      {/* ============ NOS PÔLES ============ */}
      <section className="section section--night" id="poles" aria-labelledby="poles-title">
        <div className="container">
          <div className="section-head section-head--center reveal">
            <span className="eyebrow">Nos pôles phares</span>
            <h2 className="title" id="poles-title">Trois pôles, <span>une seule exigence</span></h2>
            <p className="lead">Au cœur du domaine Entretien, chaque pôle a son savoir-faire et ses équipes dédiées, et tous partagent la même culture du travail bien fait.</p>
          </div>

          <div className="poles">
            <article className="pole-card pole-card--tapis reveal">
              <span className="pole-card__num" aria-hidden="true">01</span>
              <div className="pole-card__head">
                <img src={IMG.tapisCleanLogo} alt="" width={76} height={76} />
                <div>
                  <h3>Tapis Clean</h3>
                  <p className="pole-card__tag">L'expert du lavage de tapis</p>
                </div>
              </div>
              <p>Lavage en profondeur, détachage et désodorisation de vos tapis, moquettes, canapés et matelas, pour un résultat sain, frais et éclatant.</p>
              <ul className="checklist">
                <li><Icon name="check" /> Lavage de tapis (tous types)</li>
                <li><Icon name="check" /> Nettoyage de moquettes</li>
                <li><Icon name="check" /> Canapés, fauteuils &amp; salons</li>
                <li><Icon name="check" /> Matelas &amp; literie</li>
                <li><Icon name="check" /> Détachage &amp; désodorisation</li>
                <li><Icon name="check" /> Ramassage &amp; livraison gratuits</li>
              </ul>
              <div className="pole-card__foot">
                <Link className="btn btn--tapis" href="/tapis-clean/">Découvrir le pôle <Icon name="arrow-right" /></Link>
                <a href={SITE.facebook.tapis} className="link-fb" target="_blank" rel="noopener"><Icon name="facebook" /> Page Facebook</a>
              </div>
            </article>

            <article className="pole-card pole-card--ag reveal" data-d="1">
              <span className="pole-card__num" aria-hidden="true">02</span>
              <div className="pole-card__head">
                <img src={IMG.agNettoyageLogo} alt="" width={76} height={76} />
                <div>
                  <h3>AG Nettoyage</h3>
                  <p className="pole-card__tag">Le nettoyage sur mesure</p>
                </div>
              </div>
              <p>Entretien régulier ou intervention ponctuelle : nous prenons en charge la propreté de vos bureaux, logements et commerces.</p>
              <ul className="checklist">
                <li><Icon name="check" /> Bureaux &amp; locaux professionnels</li>
                <li><Icon name="check" /> Domiciles, villas &amp; appartements</li>
                <li><Icon name="check" /> Vitres &amp; surfaces vitrées</li>
                <li><Icon name="check" /> Grand ménage &amp; remise en état</li>
                <li><Icon name="check" /> Contrats d'entretien réguliers</li>
              </ul>
              <div className="pole-card__foot">
                <Link className="btn btn--ag" href="/ag-nettoyage/">Découvrir le pôle <Icon name="arrow-right" /></Link>
                <a href={SITE.facebook.ag} className="link-fb" target="_blank" rel="noopener"><Icon name="facebook" /> Page Facebook</a>
              </div>
            </article>

            <article className="pole-card pole-card--chantier reveal" data-d="2">
              <span className="pole-card__num" aria-hidden="true">03</span>
              <div className="pole-card__head">
                <img src={IMG.finDeChantierMark} alt="" width={76} height={76} />
                <div>
                  <h3>Fin de chantier</h3>
                  <p className="pole-card__tag">Des lieux prêts à livrer</p>
                </div>
              </div>
              <p>Après construction ou rénovation, nous éliminons poussières, gravats et traces de travaux pour livrer des locaux propres et prêts à vivre.</p>
              <ul className="checklist">
                <li><Icon name="check" /> Nettoyage de fin de chantier</li>
                <li><Icon name="check" /> Évacuation des gravats &amp; déchets</li>
                <li><Icon name="check" /> Décapage &amp; nettoyage des sols</li>
                <li><Icon name="check" /> Vitres, menuiseries &amp; traces de peinture</li>
                <li><Icon name="check" /> Remise en état avant livraison</li>
                <li><Icon name="check" /> Promoteurs, entreprises &amp; particuliers</li>
              </ul>
              <div className="pole-card__foot">
                <Link className="btn btn--chantier" href="/fin-de-chantier/">Découvrir le pôle <Icon name="arrow-right" /></Link>
                <a href={SITE.facebook.groupe} className="link-fb" target="_blank" rel="noopener"><Icon name="facebook" /> Page du groupe</a>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ============ VALEURS (bandeau) ============ */}
      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">
          <span className="marquee__item">Rigueur <Icon name="sparkles" /> Propreté <Icon name="sparkles" /> Ponctualité <Icon name="sparkles" /> Respect <Icon name="sparkles" /> Confiance <Icon name="sparkles" /> Discrétion <Icon name="sparkles" /> Satisfaction client <Icon name="sparkles" /> Services &amp; solutions multiples <Icon name="sparkles" /></span>
          <span className="marquee__item">Rigueur <Icon name="sparkles" /> Propreté <Icon name="sparkles" /> Ponctualité <Icon name="sparkles" /> Respect <Icon name="sparkles" /> Confiance <Icon name="sparkles" /> Discrétion <Icon name="sparkles" /> Satisfaction client <Icon name="sparkles" /> Services &amp; solutions multiples <Icon name="sparkles" /></span>
        </div>
      </div>

      {/* ============ DOMAINES D'ACTIVITÉ ============ */}
      <section className="section" id="domaines" aria-labelledby="domaines-title">
        <div className="container">
          <div className="section-head section-head--center reveal">
            <span className="eyebrow">Nos domaines d'activité</span>
            <h2 className="title" id="domaines-title">Services &amp; solutions <span>multiples</span></h2>
            <p className="lead">Au-delà de l'entretien, ALPES GROUP accompagne particuliers, entreprises et partenaires dans plusieurs secteurs d'activité.</p>
          </div>
          <div className="domains">
            <article className="domain domain--main reveal">
              <span className="domain__tag">Pôles phares</span>
              <span className="domain__ico"><Icon name="sparkles" /></span>
              <h3>Entretien</h3>
              <p>Lavage de tapis, nettoyage de bureaux et de domiciles, remise en état après travaux : porté par nos trois pôles spécialisés.</p>
              <div className="domain__links">
                <Link href="/tapis-clean/"><img src={IMG.tapisCleanLogo} alt="" width={28} height={28} /> Tapis Clean</Link>
                <Link href="/ag-nettoyage/"><img src={IMG.agNettoyageLogo} alt="" width={28} height={28} /> AG Nettoyage</Link>
                <Link href="/fin-de-chantier/"><img src={IMG.finDeChantierMark} alt="" width={28} height={28} /> Fin de chantier</Link>
              </div>
            </article>
            <article className="domain reveal" data-d="1">
              <span className="domain__ico"><Icon name="truck" /></span>
              <h3>Transport</h3>
              <p>Transport et logistique.</p>
            </article>
            <article className="domain reveal" data-d="2">
              <span className="domain__ico"><Icon name="hard-hat" /></span>
              <h3>BTP</h3>
              <p>Bâtiment et travaux publics.</p>
            </article>
            <article className="domain reveal">
              <span className="domain__ico"><Icon name="key" /></span>
              <h3>Immobilier</h3>
              <p>Services immobiliers.</p>
            </article>
            <article className="domain reveal" data-d="1">
              <span className="domain__ico"><Icon name="monitor" /></span>
              <h3>Informatique</h3>
              <p>Solutions informatiques.</p>
            </article>
            <article className="domain reveal" data-d="2">
              <span className="domain__ico"><Icon name="store" /></span>
              <h3>Commerce</h3>
              <p>Commerce et distribution.</p>
            </article>
            <article className="domain reveal" data-d="3">
              <span className="domain__ico"><Icon name="sprout" /></span>
              <h3>Agro-pastoral</h3>
              <p>Agriculture et élevage.</p>
            </article>
            <article className="domain reveal" data-d="4">
              <span className="domain__ico"><Icon name="mic" /></span>
              <h3>Événementiel</h3>
              <p>Organisation d'événements.</p>
            </article>
            <Link className="domain domain--cta reveal" data-d="4" href="/contact/?pole=autre">
              <span className="domain__ico"><Icon name="send" /></span>
              <h3>Un projet&nbsp;?</h3>
              <p>Décrivez-nous votre besoin, nous vous orientons vers la bonne équipe.</p>
              <span className="domain__go">Nous contacter <Icon name="arrow-right" /></span>
            </Link>
          </div>
        </div>
      </section>

      {/* ============ MÉTHODE ============ */}
      <section className="section section--snow" id="methode" aria-labelledby="methode-title">
        <div className="container">
          <div className="section-head section-head--center reveal">
            <span className="eyebrow">Notre méthode</span>
            <h2 className="title" id="methode-title">Un service simple, <span>une qualité maîtrisée</span></h2>
            <p className="lead">De votre premier message au contrôle final, chaque étape est pensée pour vous faire gagner du temps et vous garantir un résultat irréprochable.</p>
          </div>
          <ol className="steps">
            <li className="step reveal">
              <span className="step__ico"><Icon name="message" /><span className="step__num">1</span></span>
              <h3>Vous nous contactez</h3>
              <p>Par téléphone, WhatsApp ou via le formulaire : décrivez votre besoin en quelques mots.</p>
            </li>
            <li className="step reveal" data-d="1">
              <span className="step__ico"><Icon name="search" /><span className="step__num">2</span></span>
              <h3>Diagnostic &amp; devis</h3>
              <p>Nous évaluons la surface, les matières et leur état pour vous proposer un devis clair.</p>
            </li>
            <li className="step reveal" data-d="2">
              <span className="step__ico"><Icon name="sparkles" /><span className="step__num">3</span></span>
              <h3>Intervention</h3>
              <p>Nos équipes interviennent avec le matériel et les produits adaptés, à la date convenue.</p>
            </li>
            <li className="step reveal" data-d="3">
              <span className="step__ico"><Icon name="shield" /><span className="step__num">4</span></span>
              <h3>Contrôle qualité</h3>
              <p>Nous vérifions le résultat avec vous et restons disponibles pour le suivi.</p>
            </li>
          </ol>
        </div>
      </section>

      {/* ============ AVANT / APRÈS ============ */}
      <section className="section theme-tapis" aria-labelledby="resultats-title">
        <div className="container split">
          <div className="reveal">
            <BeforeAfter />
          </div>
          <div className="reveal" data-d="1">
            <span className="eyebrow">Avant / après</span>
            <h2 className="title" id="resultats-title">La différence <span>se voit</span></h2>
            <p className="lead">Poussière incrustée, taches, odeurs, couleurs ternies : nos procédés de lavage redonnent vie à vos tapis et à vos textiles.</p>
            <ul className="checklist checklist--one">
              <li><Icon name="check" /> Élimination en profondeur de la poussière et des acariens</li>
              <li><Icon name="check" /> Traitement ciblé des taches tenaces</li>
              <li><Icon name="check" /> Couleurs ravivées, fibres respectées</li>
              <li><Icon name="check" /> Odeurs neutralisées, textiles frais</li>
            </ul>
            <Link className="btn btn--tapis" href="/tapis-clean/">Découvrir Tapis Clean <Icon name="arrow-right" /></Link>
          </div>
        </div>
      </section>

      {/* ============ POURQUOI NOUS ============ */}
      <section className="section section--snow" aria-labelledby="why-title">
        <div className="container">
          <div className="section-head section-head--center reveal">
            <span className="eyebrow">Pourquoi ALPES GROUP</span>
            <h2 className="title" id="why-title">Ce qui fait <span>notre différence</span></h2>
          </div>
          <div className="cards">
            <article className="card reveal">
              <span className="card__ico"><Icon name="award" /></span>
              <h3>L'exigence de qualité</h3>
              <p>Chaque intervention suit un protocole précis et se termine par un contrôle final.</p>
            </article>
            <article className="card reveal" data-d="1">
              <span className="card__ico"><Icon name="clock" /></span>
              <h3>Ponctualité &amp; réactivité</h3>
              <p>Nous respectons les horaires convenus et répondons rapidement à vos demandes.</p>
            </article>
            <article className="card reveal" data-d="2">
              <span className="card__ico"><Icon name="shield" /></span>
              <h3>Confiance &amp; discrétion</h3>
              <p>Un personnel sérieux, respectueux de vos lieux de vie et de travail.</p>
            </article>
            <article className="card reveal">
              <span className="card__ico"><Icon name="leaf" /></span>
              <h3>Produits adaptés</h3>
              <p>Des produits et des techniques choisis pour respecter les matières et votre santé.</p>
            </article>
            <article className="card reveal" data-d="1">
              <span className="card__ico"><Icon name="clipboard" /></span>
              <h3>Devis transparents</h3>
              <p>Des prix clairs, établis après diagnostic, sans mauvaise surprise.</p>
            </article>
            <article className="card reveal" data-d="2">
              <span className="card__ico"><Icon name="heart" /></span>
              <h3>Satisfaction client</h3>
              <p>Votre satisfaction guide notre travail, de la prise de contact jusqu'au suivi.</p>
            </article>
          </div>
        </div>
      </section>

      {/* ============ FACEBOOK ============ */}
      <section className="section section--tight" aria-labelledby="fb-title">
        <div className="container">
          <div className="fb-band reveal">
            <div>
              <span className="eyebrow">Nos réalisations en direct</span>
              <h2 id="fb-title">Suivez nos interventions sur Facebook</h2>
              <p>Photos avant / après, chantiers du moment, conseils d'entretien et offres : retrouvez l'actualité du groupe et de ses pôles sur leurs pages officielles.</p>
            </div>
            <div className="fb-band__links">
              <a href={SITE.facebook.groupe} className="fb-link" target="_blank" rel="noopener">
                <img src={IMG.alpesMark} alt="" width={50} height={50} />
                <span><strong>ALPES Group</strong><small>Page officielle du groupe</small></span>
                <Icon name="facebook" />
              </a>
              <a href={SITE.facebook.tapis} className="fb-link" target="_blank" rel="noopener">
                <img src={IMG.tapisCleanLogo} alt="" width={50} height={50} />
                <span><strong>Tapis Clean</strong><small>Lavage de tapis &amp; salons</small></span>
                <Icon name="facebook" />
              </a>
              <a href={SITE.facebook.ag} className="fb-link" target="_blank" rel="noopener">
                <img src={IMG.agNettoyageLogo} alt="" width={50} height={50} />
                <span><strong>AG Nettoyage</strong><small>Nettoyage professionnel</small></span>
                <Icon name="facebook" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <section className="section section--snow" aria-labelledby="faq-title">
        <div className="container">
          <div className="section-head section-head--center reveal">
            <span className="eyebrow">Questions fréquentes</span>
            <h2 className="title" id="faq-title">Vous vous <span>posez la question ?</span></h2>
          </div>
          <div className="faq reveal">
            {FAQ.map((f, i) => (
              <details key={f.q} open={i === 0}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section className="cta" aria-labelledby="cta-title">
        <Bubbles />
        <div className="container cta__in reveal">
          <h2 id="cta-title">Un besoin, un projet ? Parlons-en.</h2>
          <p>Tapis, salon, bureaux, domicile, fin de chantier ou tout autre projet : décrivez-nous votre besoin, nous revenons vers vous rapidement avec une solution adaptée.</p>
          <div className="cta__btns">
            <Link className="btn btn--primary btn--lg" href="/contact/">Demander un devis gratuit <Icon name="arrow-right" /></Link>
            <ContactLink type="wa" msg="Bonjour ALPES GROUP, je souhaite un devis." className="btn btn--wa btn--lg"><Icon name="whatsapp" /> WhatsApp</ContactLink>
            <ContactLink type="tel" className="btn btn--ghost-light btn--lg"><Icon name="phone" /> Appeler</ContactLink>
          </div>
          <p className="cta__quote">« Services &amp; solutions multiples »</p>
        </div>
        <Mountains front="#070f24" />
      </section>
    </main>
  );
}
