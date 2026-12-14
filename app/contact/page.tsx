import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { ContactLink } from "@/components/ContactLink";
import { ScrollCue } from "@/components/ScrollCue";
import { DevisForm } from "@/components/DevisForm";
import { Bubbles, Mountains } from "@/components/Decor";
import { IMG } from "@/lib/images";
import { POLES, SITE } from "@/lib/site";
import { pageMeta } from "@/lib/meta";
import { webPage } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = pageMeta({
  title: "Contact & devis gratuit | ALPES GROUP",
  description: "Contactez ALPES GROUP pour un devis gratuit : lavage de tapis avec Tapis Clean, nettoyage professionnel avec AG Nettoyage, nettoyage après travaux avec Fin de chantier. Téléphone, WhatsApp, e-mail.",
  path: "/contact/",
});

export default function ContactPage() {
  return (
    <main id="contenu">
      <JsonLd graph={[webPage("/contact/", "Contact et devis gratuit — ALPES GROUP")]} />
      {/* ============ EN-TÊTE DE PAGE ============ */}
      <section className="page-hero" aria-labelledby="page-title">
        <Bubbles />
        <div className="container page-hero__in">
          <div>
            <nav aria-label="Fil d'Ariane">
              <ol className="crumbs">
                <li><Link href="/">Accueil</Link></li>
                <li><span aria-current="page">Contact</span></li>
              </ol>
            </nav>
            <h1 id="page-title">Contactez-nous</h1>
            <p>Une question, un devis, un rendez-vous ? Écrivez-nous ou appelez-nous : nous vous répondons rapidement.</p>
            <ul className="perks">
              <li><Icon name="clock" /> Ouvert 7j/7</li>
              <li><Icon name="check" /> Devis gratuit</li>
              <li><Icon name="mail" /> <a href={`mailto:${SITE.email}`}><span>{SITE.email}</span></a></li>
            </ul>
            <div className="page-hero__ctas">
              <a className="btn btn--primary btn--lg" href="#form-title">Demander un devis <Icon name="arrow-right" /></a>
              <ContactLink type="wa" msg="Bonjour ALPES GROUP, je souhaite vous contacter." className="btn btn--ghost-light btn--lg"><Icon name="whatsapp" /> WhatsApp</ContactLink>
            </div>
          </div>
          <img src={IMG.alpesMark} className="page-hero__mark" alt="" width={200} height={200} fetchPriority="high" />
        </div>
        <ScrollCue />
        <Mountains />
      </section>

      {/* ============ FORMULAIRE & COORDONNÉES ============ */}
      <section className="section" aria-labelledby="form-title">
        <div className="container contact">
          <div className="form-card reveal">
            <span className="eyebrow">Devis gratuit</span>
            <h2 id="form-title">Décrivez-nous votre besoin</h2>
            <p className="muted">Remplissez ce formulaire : votre demande nous est transmise directement par WhatsApp ou par e-mail, au choix. Les champs marqués <span className="req">*</span> sont obligatoires.</p>

            <DevisForm />
          </div>

          <aside className="info-cards" aria-label="Nos coordonnées">
            <div className="info-card info-card--wa reveal">
              <span className="info-card__ico"><Icon name="whatsapp" /></span>
              <div>
                <h3>WhatsApp</h3>
                <p>Le moyen le plus rapide : envoyez-nous une photo de votre tapis ou de vos locaux.</p>
                <div className="info-card__btns">
                  <ContactLink type="wa" pole="tapis-clean" msg="Bonjour Tapis Clean, je souhaite un devis." className="btn btn--wa btn--sm"><Icon name="whatsapp" /> Tapis Clean</ContactLink>
                  <ContactLink type="wa" pole="ag-nettoyage" msg="Bonjour AG Nettoyage, je souhaite un devis." className="btn btn--wa btn--sm"><Icon name="whatsapp" /> AG Nettoyage</ContactLink>
                </div>
              </div>
            </div>
            <div className="info-card reveal" data-d="1">
              <span className="info-card__ico"><Icon name="phone" /></span>
              <div>
                <h3>Téléphone</h3>
                <dl className="info-card__list">
                  <div><dt>Tapis Clean</dt><dd><ContactLink type="tel" pole="tapis-clean"><span>{POLES["tapis-clean"].telephone}</span></ContactLink></dd></div>
                  <div><dt>AG Nettoyage</dt><dd><ContactLink type="tel" pole="ag-nettoyage"><span>{POLES["ag-nettoyage"].telephone}</span></ContactLink></dd></div>
                </dl>
              </div>
            </div>
            <div className="info-card reveal" data-d="2">
              <span className="info-card__ico"><Icon name="mail" /></span>
              <div>
                <h3>E-mail</h3>
                <p><a href={`mailto:${SITE.email}`}><span>{SITE.email}</span></a></p>
              </div>
            </div>
            <div className="info-card reveal" data-d="3">
              <span className="info-card__ico"><Icon name="map-pin" /></span>
              <div>
                <h3>Adresse</h3>
                <dl className="info-card__list">
                  <div><dt>Le groupe</dt><dd>Abidjan, Côte d'Ivoire</dd></div>
                  <div><dt>AG Nettoyage</dt><dd>Bingerville, Abidjan</dd></div>
                </dl>
              </div>
            </div>
            <div className="info-card reveal" data-d="4">
              <span className="info-card__ico"><Icon name="clock" /></span>
              <div>
                <h3>Horaires</h3>
                <p>Ouvert 7j/7</p>
              </div>
            </div>
            <div className="info-card reveal" data-d="5">
              <span className="info-card__ico"><Icon name="facebook" /></span>
              <div>
                <h3>Facebook &amp; Messenger</h3>
                <div className="info-card__links">
                  <a href={SITE.facebook.groupe} target="_blank" rel="noopener"><Icon name="facebook" /> ALPES Group</a>
                  <a href={SITE.facebook.tapis} target="_blank" rel="noopener"><Icon name="facebook" /> Tapis Clean</a>
                  <a href={SITE.facebook.ag} target="_blank" rel="noopener"><Icon name="facebook" /> AG Nettoyage</a>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* ============ NOS PÔLES ============ */}
      <section className="section section--night" aria-labelledby="poles-title">
        <div className="container">
          <div className="section-head section-head--center reveal">
            <span className="eyebrow">Nos pôles</span>
            <h2 className="title" id="poles-title">Quel pôle <span>pour votre besoin ?</span></h2>
          </div>
          <div className="poles">
            <article className="pole-card pole-card--tapis reveal">
              <span className="pole-card__num" aria-hidden="true">01</span>
              <div className="pole-card__head">
                <img src={IMG.tapisCleanLogo} alt="" width={76} height={76} />
                <div><h3>Tapis Clean</h3><p className="pole-card__tag">Tapis, moquettes, salons, matelas</p></div>
              </div>
              <p>Pour redonner éclat et hygiène à vos textiles : lavage en profondeur, détachage, désodorisation.</p>
              <div className="pole-card__foot">
                <Link className="btn btn--tapis" href="/tapis-clean/">Découvrir Tapis Clean <Icon name="arrow-right" /></Link>
              </div>
            </article>
            <article className="pole-card pole-card--ag reveal" data-d="1">
              <span className="pole-card__num" aria-hidden="true">02</span>
              <div className="pole-card__head">
                <img src={IMG.agNettoyageLogo} alt="" width={76} height={76} />
                <div><h3>AG Nettoyage</h3><p className="pole-card__tag">Bureaux, domiciles, vitres</p></div>
              </div>
              <p>Pour l'entretien de vos espaces de vie et de travail, en intervention ponctuelle ou en contrat régulier.</p>
              <div className="pole-card__foot">
                <Link className="btn btn--ag" href="/ag-nettoyage/">Découvrir AG Nettoyage <Icon name="arrow-right" /></Link>
              </div>
            </article>
            <article className="pole-card pole-card--chantier reveal" data-d="2">
              <span className="pole-card__num" aria-hidden="true">03</span>
              <div className="pole-card__head">
                <img src={IMG.finDeChantierMark} alt="" width={76} height={76} />
                <div><h3>Fin de chantier</h3><p className="pole-card__tag">Nettoyage après travaux</p></div>
              </div>
              <p>Pour livrer des locaux propres après construction ou rénovation : gravats, poussières, sols, vitres et finitions.</p>
              <div className="pole-card__foot">
                <Link className="btn btn--chantier" href="/fin-de-chantier/">Découvrir Fin de chantier <Icon name="arrow-right" /></Link>
              </div>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}
