import type { Metadata } from "next";
import Link from "next/link";
import { Bubbles, Mountains } from "@/components/Decor";
import { JsonLd } from "@/components/JsonLd";
import { pageMeta } from "@/lib/meta";
import { webPage } from "@/lib/schema";
import { SITE } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Mentions légales et conditions d'utilisation | ALPES GROUP",
  description: "Mentions légales, conditions d'utilisation et politique de données personnelles du site d'ALPES GROUP (Abidjan, Côte d'Ivoire).",
  path: "/mentions-legales/",
});

export default function MentionsLegales() {
  return (
    <main id="contenu">
      <JsonLd graph={[webPage("/mentions-legales/", "Mentions légales et conditions d'utilisation")]} />
      <section className="page-hero" aria-labelledby="page-title">
        <Bubbles />
        <div className="container page-hero__in">
          <div>
            <nav aria-label="Fil d'Ariane">
              <ol className="crumbs">
                <li><Link href="/">Accueil</Link></li>
                <li><span aria-current="page">Mentions légales</span></li>
              </ol>
            </nav>
            <h1 id="page-title">Mentions légales et conditions d&apos;utilisation</h1>
            <p>Informations sur l&apos;éditeur du site, son hébergement, ses conditions d&apos;utilisation et le traitement de vos données.</p>
          </div>
        </div>
        <Mountains />
      </section>

      <section className="section">
        <div className="container legal">
          <h2 id="editeur">Éditeur du site</h2>
          <p>
            Le site {SITE.url.replace(/^https?:\/\//, "")} est édité par <strong>{SITE.nom}</strong>, groupe de services et solutions multiples,{" "}
            {SITE.adresse}. Contact : <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
          </p>

          <h2 id="hebergement">Hébergement</h2>
          <p>Hostinger International Ltd., 61 Lordou Vironos Street, 6023 Larnaca, Chypre (hostinger.fr).</p>

          <h2 id="conditions">Conditions d&apos;utilisation</h2>
          <p>
            Ce site présente les services d&apos;{SITE.nom} et de ses pôles Tapis Clean, AG Nettoyage et Fin de chantier. Les descriptions et les prix
            affichés sont donnés à titre indicatif : seul le devis remis au client, après échange ou visite, fait foi. Les demandes envoyées
            depuis le site (formulaire, WhatsApp, e-mail) ne valent pas commande.
          </p>
          <p>
            L&apos;utilisation du site est gratuite. {SITE.nom} s&apos;efforce d&apos;y publier des informations exactes et à jour, sans pouvoir garantir
            l&apos;absence d&apos;erreur ou d&apos;interruption. Les liens vers des sites tiers (Facebook, WhatsApp) relèvent de la responsabilité de ces sites.
          </p>

          <h2 id="propriete">Propriété intellectuelle</h2>
          <p>
            Les textes, logos et illustrations du site appartiennent à {SITE.nom} ou à ses pôles. Toute reproduction sans autorisation est interdite.
            Les moteurs de recherche et les assistants d&apos;IA peuvent indexer et citer le site ; l&apos;utilisation de ses contenus pour
            entraîner des modèles d&apos;IA n&apos;est pas autorisée (voir le fichier robots.txt).
          </p>

          <h2 id="donnees">Données personnelles</h2>
          <p>
            Le site ne stocke aucune donnée personnelle et ne dépose pas de cookie publicitaire. Le formulaire de devis prépare un message que
            vous envoyez vous-même par WhatsApp ou par e-mail : les informations transmises (nom, téléphone, e-mail, détails de la demande)
            servent uniquement à répondre à votre demande. Pour les consulter, les corriger ou les faire supprimer, écrivez à{" "}
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
          </p>

          <p><Link href="/contact/">Nous contacter</Link> · <Link href="/groupe/">À propos d&apos;{SITE.nom}</Link></p>
        </div>
      </section>
    </main>
  );
}
