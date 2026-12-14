import Link from "next/link";
import { ContactLink } from "@/components/ContactLink";
import { Icon } from "@/components/Icon";
import { IMG } from "@/lib/images";
import { POLES, SITE, telHref } from "@/lib/site";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__about">
            <Link className="brand" href="/" aria-label="ALPES GROUP – accueil">
              <img src={IMG.alpesMark} alt="" width={46} height={46} loading="lazy" />
              <span className="brand__txt"><strong>ALPES</strong><em>GROUP</em></span>
            </Link>
            <p>
              Groupe ivoirien de services et solutions multiples. Pôles phares : <strong>Tapis Clean</strong> pour le lavage de tapis,{" "}
              <strong>AG Nettoyage</strong> pour le nettoyage professionnel et <strong>Fin de chantier</strong> pour la remise en état après travaux.
            </p>
            <p className="footer__slogan">« Services &amp; solutions multiples »</p>
            <div className="socials">
              <a href={SITE.facebook.groupe} target="_blank" rel="noopener" aria-label="Facebook d'ALPES Group"><Icon name="facebook" /></a>
              <a href={SITE.facebook.tapis} target="_blank" rel="noopener" aria-label="Facebook de Tapis Clean"><Icon name="facebook" /></a>
              <a href={SITE.facebook.ag} target="_blank" rel="noopener" aria-label="Facebook d'AG Nettoyage"><Icon name="facebook" /></a>
              <ContactLink type="wa" className="socials__wa" aria-label="Nous écrire sur WhatsApp"><Icon name="whatsapp" /></ContactLink>
            </div>
          </div>

          <nav aria-label="Le groupe">
            <h2>Le groupe</h2>
            <ul className="footer__links">
              <li><Link href="/">Accueil</Link></li>
              <li><Link href="/groupe/">À propos (qui sommes-nous)</Link></li>
              <li><Link href="/#domaines">Nos domaines d&apos;activité</Link></li>
              <li><Link href="/groupe/#valeurs">Nos valeurs</Link></li>
              <li><Link href="/#methode">Notre méthode</Link></li>
              <li><Link href="/contact/">Contact</Link></li>
            </ul>
          </nav>

          <nav aria-label="Nos pôles">
            <h2>Nos pôles</h2>
            <ul className="footer__links">
              <li><Link href="/tapis-clean/">Tapis Clean</Link></li>
              <li><Link href="/ag-nettoyage/">AG Nettoyage</Link></li>
              <li><Link href="/fin-de-chantier/">Fin de chantier</Link></li>
              <li><Link href="/ag-nettoyage/#formules">Contrats d&apos;entretien</Link></li>
              <li><Link href="/contact/">Demander un devis</Link></li>
            </ul>
          </nav>

          <div>
            <h2>Nous joindre</h2>
            <ul className="footer__contact">
              {SITE.contactsGroupe.map((k) => (
                <li key={k}>
                  <Icon name="phone" />
                  <span><small>{POLES[k].nom}</small><a href={telHref(POLES[k].telephone)}>{POLES[k].telephone}</a></span>
                </li>
              ))}
              <li><Icon name="whatsapp" /><ContactLink type="wa">Écrire sur WhatsApp</ContactLink></li>
              <li><Icon name="mail" /><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
              <li><Icon name="map-pin" /><span>{SITE.adresse}</span></li>
              <li><Icon name="clock" /><span>{SITE.horaires}</span></li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p>© {new Date().getFullYear()} ALPES GROUP · Abidjan, Côte d&apos;Ivoire. Tous droits réservés.</p>
          <p>
            <Link href="/groupe/">À propos</Link> · <Link href="/mentions-legales/">Mentions légales</Link> · <Link href="/mentions-legales/#conditions">Conditions d&apos;utilisation</Link> · <Link href="/contact/">Contact</Link>
          </p>
          <p>
            <Link href="/tapis-clean/">Tapis Clean</Link> · <Link href="/ag-nettoyage/">AG Nettoyage</Link> · <Link href="/fin-de-chantier/">Fin de chantier</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
