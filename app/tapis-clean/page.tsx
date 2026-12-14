import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { ContactLink } from "@/components/ContactLink";
import { ScrollCue } from "@/components/ScrollCue";
import { BeforeAfter } from "@/components/BeforeAfter";
import { Bubbles, Mountains } from "@/components/Decor";
import { IMG } from "@/lib/images";
import { POLES, SITE } from "@/lib/site";
import { pageMeta } from "@/lib/meta";

export const metadata: Metadata = pageMeta({
  title: "Tapis Clean — Lavage professionnel de tapis, moquettes et salons | ALPES GROUP",
  description: "Tapis Clean, pôle d'ALPES GROUP : lavage en profondeur de tapis, moquettes, canapés, salons et matelas. Détachage, désodorisation, séchage soigné. Devis gratuit.",
  path: "/tapis-clean/",
});

export default function TapisCleanPage() {
  return (
    <main id="contenu" className="theme-tapis">
      {/* ============ EN-TÊTE DE PAGE ============ */}
      <section className="page-hero" aria-labelledby="page-title">
        <Bubbles />
        <div className="container page-hero__in">
          <div>
            <nav aria-label="Fil d'Ariane">
              <ol className="crumbs">
                <li><Link href="/">Accueil</Link></li>
                <li><Link href="/#poles">Nos pôles</Link></li>
                <li><span aria-current="page">Tapis Clean</span></li>
              </ol>
            </nav>
            <h1 id="page-title">Tapis Clean <span>Pôle 01 · Lavage professionnel de tapis et textiles</span></h1>
            <p>Le spécialiste du lavage de tapis, moquettes, salons et matelas. Nous redonnons fraîcheur, hygiène et éclat à vos textiles, avec des méthodes adaptées à chaque matière.</p>
            <ul className="perks">
              <li><Icon name="tag" /> Lavage à 10&nbsp;000&nbsp;FCFA</li>
              <li><Icon name="truck" /> Ramassage &amp; livraison gratuits</li>
              <li><Icon name="phone" /> <ContactLink type="tel" pole="tapis-clean"><span>{POLES["tapis-clean"].telephone}</span></ContactLink></li>
            </ul>
            <div className="page-hero__ctas">
              <Link className="btn btn--tapis btn--lg" href="/contact/?pole=tapis-clean">Demander un devis <Icon name="arrow-right" /></Link>
              <a href={SITE.facebook.tapis} className="btn btn--ghost-light btn--lg" target="_blank" rel="noopener"><Icon name="facebook" /> Page Facebook</a>
            </div>
          </div>
          <img src={IMG.tapisCleanLogo} className="page-hero__mark" alt="" width={200} height={200} fetchPriority="high" />
        </div>
        <ScrollCue />
        <Mountains />
      </section>

      {/* ============ INTRODUCTION ============ */}
      <section className="section" aria-labelledby="intro-title">
        <div className="container split">
          <div className="reveal">
            <span className="eyebrow">Le pôle Tapis Clean</span>
            <h2 className="title" id="intro-title">Des tapis propres, <span>sains et éclatants</span></h2>
            <p className="lead">Un tapis ou un salon accumule au quotidien poussière, acariens, taches et odeurs, souvent invisibles à l'œil nu.</p>
            <p>Un simple aspirateur ne suffit pas : Tapis Clean réalise un lavage en profondeur qui assainit les fibres tout en respectant les matières et les couleurs. Chaque pièce est examinée avant traitement afin de choisir la méthode la plus adaptée : laine, soie, fibres synthétiques, velours ou tissus d'ameublement.</p>
            <ul className="checklist">
              <li><Icon name="check" /> Diagnostic avant chaque lavage</li>
              <li><Icon name="check" /> Produits adaptés aux fibres</li>
              <li><Icon name="check" /> Séchage assuré, même par temps de pluie</li>
              <li><Icon name="check" /> Ramassage &amp; livraison gratuits</li>
              <li><Icon name="check" /> Particuliers &amp; professionnels</li>
              <li><Icon name="check" /> Rapide, propre, impeccable</li>
            </ul>
            <Link className="btn btn--tapis" href="/contact/?pole=tapis-clean">Obtenir mon devis gratuit <Icon name="arrow-right" /></Link>
          </div>
          <div className="reveal" data-d="1">
            <BeforeAfter />
          </div>
        </div>
      </section>

      {/* ============ PRESTATIONS ============ */}
      <section className="section section--snow" aria-labelledby="services-title">
        <div className="container">
          <div className="section-head section-head--center reveal">
            <span className="eyebrow">Nos prestations</span>
            <h2 className="title" id="services-title">Ce que nous <span>nettoyons</span></h2>
            <p className="lead">Du tapis de salon au matelas, en passant par la moquette de vos bureaux : une solution pour chaque textile.</p>
          </div>
          <div className="cards">
            <article className="card reveal">
              <span className="card__ico"><Icon name="rug" /></span>
              <h3>Lavage de tapis</h3>
              <p>Tapis modernes, orientaux, berbères, shaggy, en laine ou synthétiques : lavage complet en profondeur.</p>
            </article>
            <article className="card reveal" data-d="1">
              <span className="card__ico"><Icon name="layers" /></span>
              <h3>Nettoyage de moquettes</h3>
              <p>Shampouinage et extraction pour des moquettes assainies, à domicile comme dans vos bureaux.</p>
            </article>
            <article className="card reveal" data-d="2">
              <span className="card__ico"><Icon name="sofa" /></span>
              <h3>Canapés, fauteuils &amp; salons</h3>
              <p>Nettoyage des tissus d'ameublement, des assises et des coussins, pour un salon comme neuf.</p>
            </article>
            <article className="card reveal">
              <span className="card__ico"><Icon name="bed" /></span>
              <h3>Matelas &amp; literie</h3>
              <p>Assainissement des matelas contre les acariens, les taches et les odeurs, pour un sommeil plus sain.</p>
            </article>
            <article className="card reveal" data-d="1">
              <span className="card__ico"><Icon name="droplet" /></span>
              <h3>Détachage ciblé</h3>
              <p>Traitement spécifique des taches tenaces : café, boissons, boue, graisse, traces d'animaux…</p>
            </article>
            <article className="card reveal" data-d="2">
              <span className="card__ico"><Icon name="wind" /></span>
              <h3>Désodorisation &amp; finition</h3>
              <p>Neutralisation des odeurs et finition soignée pour des textiles frais et agréables.</p>
            </article>
          </div>
        </div>
      </section>

      {/* ============ TYPES DE TAPIS ============ */}
      <section className="section" aria-labelledby="types-title">
        <div className="container split">
          <div className="reveal">
            <span className="eyebrow">Toutes matières</span>
            <h2 className="title" id="types-title">Chaque tapis mérite <span>le bon traitement</span></h2>
            <p className="lead">Fibres naturelles ou synthétiques, poils ras ou longs, pièces de valeur ou tapis du quotidien : nous adaptons nos produits et nos gestes à chaque cas.</p>
            <div className="note-box">
              <Icon name="info" />
              <div>
                <strong>Le saviez-vous ?</strong>
                <p>Un tapis retient une grande quantité de poussière, d'allergènes et de bactéries. Un lavage professionnel régulier préserve sa durée de vie et améliore la qualité de l'air de votre intérieur.</p>
              </div>
            </div>
          </div>
          <div className="chips reveal" data-d="1">
            <span className="chip"><Icon name="check" /> Tapis orientaux &amp; persans</span>
            <span className="chip"><Icon name="check" /> Tapis berbères</span>
            <span className="chip"><Icon name="check" /> Tapis shaggy</span>
            <span className="chip"><Icon name="check" /> Tapis en laine</span>
            <span className="chip"><Icon name="check" /> Tapis synthétiques</span>
            <span className="chip"><Icon name="check" /> Tapis en coton</span>
            <span className="chip"><Icon name="check" /> Tapis de prière</span>
            <span className="chip"><Icon name="check" /> Tapis d'enfants</span>
            <span className="chip"><Icon name="check" /> Tapis d'entrée</span>
            <span className="chip"><Icon name="check" /> Moquettes</span>
            <span className="chip"><Icon name="check" /> Canapés en tissu</span>
            <span className="chip"><Icon name="check" /> Fauteuils &amp; chaises</span>
            <span className="chip"><Icon name="check" /> Matelas</span>
            <span className="chip"><Icon name="check" /> Coussins</span>
          </div>
        </div>
      </section>

      {/* ============ PROCÉDÉ ============ */}
      <section className="section section--snow" aria-labelledby="process-title">
        <div className="container">
          <div className="section-head section-head--center reveal">
            <span className="eyebrow">Notre procédé</span>
            <h2 className="title" id="process-title">6 étapes pour <span>un résultat impeccable</span></h2>
          </div>
          <ol className="steps steps--6">
            <li className="step reveal">
              <span className="step__ico"><Icon name="truck" /><span className="step__num">1</span></span>
              <div><h3>Ramassage gratuit</h3><p>Nous récupérons gratuitement votre tapis chez vous, ou intervenons sur place selon la prestation.</p></div>
            </li>
            <li className="step reveal" data-d="1">
              <span className="step__ico"><Icon name="search" /><span className="step__num">2</span></span>
              <div><h3>Diagnostic</h3><p>Analyse des fibres, des couleurs et des taches pour définir le traitement adapté.</p></div>
            </li>
            <li className="step reveal" data-d="2">
              <span className="step__ico"><Icon name="wind" /><span className="step__num">3</span></span>
              <div><h3>Dépoussiérage</h3><p>Élimination de la poussière incrustée et des particules logées au cœur des fibres.</p></div>
            </li>
            <li className="step reveal">
              <span className="step__ico"><Icon name="droplet" /><span className="step__num">4</span></span>
              <div><h3>Lavage en profondeur</h3><p>Shampouinage, détachage et rinçage avec des produits adaptés à chaque matière.</p></div>
            </li>
            <li className="step reveal" data-d="1">
              <span className="step__ico"><Icon name="sun" /><span className="step__num">5</span></span>
              <div><h3>Séchage contrôlé</h3><p>Un séchage complet, assuré même par temps de pluie, pour éviter odeurs et humidité résiduelle.</p></div>
            </li>
            <li className="step reveal" data-d="2">
              <span className="step__ico"><Icon name="shield" /><span className="step__num">6</span></span>
              <div><h3>Contrôle &amp; livraison</h3><p>Vérification finale, puis livraison gratuite : votre tapis vous revient propre, frais et éclatant.</p></div>
            </li>
          </ol>
        </div>
      </section>

      {/* ============ FACEBOOK ============ */}
      <section className="section section--tight" aria-labelledby="fb-title">
        <div className="container">
          <div className="fb-band reveal">
            <div>
              <span className="eyebrow">Tapis Clean sur Facebook</span>
              <h2 id="fb-title">Nos avant / après en images</h2>
              <p>Découvrez nos dernières réalisations, nos conseils d'entretien et nos offres du moment sur la page officielle de Tapis Clean.</p>
            </div>
            <div className="fb-band__links">
              <a href={SITE.facebook.tapis} className="fb-link" target="_blank" rel="noopener">
                <img src={IMG.tapisCleanLogo} alt="" width={50} height={50} />
                <span><strong>Tapis Clean</strong><small>Voir la page Facebook</small></span>
                <Icon name="facebook" />
              </a>
              <Link className="fb-link" href="/ag-nettoyage/">
                <img src={IMG.agNettoyageLogo} alt="" width={50} height={50} />
                <span><strong>Découvrir aussi AG Nettoyage</strong><small>Nettoyage de bureaux et de domiciles</small></span>
                <Icon name="arrow-right" />
              </Link>
              <Link className="fb-link" href="/fin-de-chantier/">
                <img src={IMG.finDeChantierMark} alt="" width={50} height={50} />
                <span><strong>Et après travaux ?</strong><small>Découvrez notre pôle Fin de chantier</small></span>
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
          <h2 id="cta-title">Votre tapis mérite une seconde jeunesse</h2>
          <p>Envoyez-nous une photo de votre tapis, de votre salon ou de votre matelas : nous vous répondons rapidement avec un devis adapté.</p>
          <div className="cta__btns">
            <Link className="btn btn--tapis btn--lg" href="/contact/?pole=tapis-clean">Demander un devis <Icon name="arrow-right" /></Link>
            <ContactLink type="wa" pole="tapis-clean" msg="Bonjour Tapis Clean, je souhaite un devis pour le lavage de mon tapis." className="btn btn--wa btn--lg"><Icon name="whatsapp" /> Envoyer une photo</ContactLink>
          </div>
          <p className="cta__quote">Tapis Clean, un pôle ALPES GROUP</p>
        </div>
        <Mountains front="#070f24" />
      </section>
    </main>
  );
}
