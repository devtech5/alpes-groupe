"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Icon } from "@/components/Icon";
import { IMG } from "@/lib/images";
import { POLES, SITE, groupNumbers, numberPole, waHref, type PoleKey } from "@/lib/site";

const SERVICES: Record<string, string[]> = {
  "Tapis Clean": [
    "Lavage de tapis",
    "Nettoyage de moquette",
    "Nettoyage de canapé / salon",
    "Nettoyage de matelas",
    "Détachage / désodorisation",
    "Autre demande",
  ],
  "AG Nettoyage": [
    "Nettoyage de bureaux",
    "Nettoyage de domicile / villa",
    "Nettoyage de vitres",
    "Grand ménage / remise en état",
    "Contrat d'entretien régulier",
    "Autre demande",
  ],
  "Fin de chantier": [
    "Nettoyage de fin de chantier",
    "Évacuation des gravats et déchets",
    "Décapage et nettoyage des sols",
    "Vitres et menuiseries (traces de peinture, ciment)",
    "Remise en état avant livraison",
    "Nettoyage après rénovation",
    "Autre demande",
  ],
  "Autre domaine": ["Transport", "BTP", "Immobilier", "Informatique", "Commerce", "Agro-pastoral", "Événementiel"],
};

const CHOICES = [
  { value: "Tapis Clean", mod: "tapis", imgs: [IMG.tapisCleanLogo] },
  { value: "AG Nettoyage", mod: "ag", imgs: [IMG.agNettoyageLogo] },
  { value: "Fin de chantier", mod: "chantier", imgs: [IMG.finDeChantierMark] },
  { value: "Plusieurs pôles", mod: "", imgs: [IMG.tapisCleanLogo, IMG.agNettoyageLogo, IMG.finDeChantierMark] },
  { value: "Autre domaine", mod: "", imgs: [IMG.alpesMark] },
];

// Pré-sélection via l'URL : /contact/?pole=tapis-clean | ag-nettoyage | fin-de-chantier | plusieurs | autre
const FROM_URL: Record<string, string> = {
  "tapis-clean": "Tapis Clean",
  "ag-nettoyage": "AG Nettoyage",
  "fin-de-chantier": "Fin de chantier",
  plusieurs: "Plusieurs pôles",
  "les-deux": "Plusieurs pôles",
  autre: "Autre domaine",
};

const POLE_KEYS: Record<string, PoleKey> = {
  "Tapis Clean": "tapis-clean",
  "AG Nettoyage": "ag-nettoyage",
  "Fin de chantier": "fin-de-chantier",
};

/** Envoi déclenché par un agent IA (WebMCP déclaratif). */
type AgentSubmitEvent = SubmitEvent & { agentInvoked?: boolean; respondWith?: (p: Promise<unknown>) => void };

type Status = { text: string; error?: boolean; links?: { href: string; label: string }[] };
type Field = "nom" | "tel" | "email" | "pole";

const digits = (s: string) => s.replace(/\D/g, "");

export function DevisForm() {
  const form = useRef<HTMLFormElement>(null);
  const [pole, setPole] = useState("");
  const [service, setService] = useState("");
  const [invalid, setInvalid] = useState<Partial<Record<Field, boolean>>>({});
  const [status, setStatus] = useState<Status | null>(null);

  useEffect(() => {
    const pre = FROM_URL[new URLSearchParams(window.location.search).get("pole") || ""];
    if (pre) setPole(pre);
  }, []);

  const groups = pole === "Plusieurs pôles" ? ["Tapis Clean", "AG Nettoyage", "Fin de chantier"] : SERVICES[pole] ? [pole] : [];
  const clear = (f: Field) => setInvalid((v) => (v[f] ? { ...v, [f]: false } : v));
  const cls = (base: string, f: Field) => base + (invalid[f] ? " is-invalid" : "");

  function values() {
    const fd = new FormData(form.current!);
    const v = (k: string) => String(fd.get(k) || "").trim();
    return { nom: v("nom"), tel: v("telephone"), email: v("email"), lieu: v("lieu"), date: v("date"), message: v("message") };
  }

  function validate(v: ReturnType<typeof values>) {
    const bad: Partial<Record<Field, boolean>> = {
      nom: v.nom.length < 2,
      tel: digits(v.tel).length < 8,
      email: v.email !== "" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email),
      pole: !pole,
    };
    setInvalid(bad);
    const first = (["nom", "tel", "email", "pole"] as Field[]).find((k) => bad[k]);
    if (first) {
      const id = { nom: "f-nom", tel: "f-tel", email: "f-email", pole: "field-pole" }[first];
      const el = document.getElementById(id);
      (el?.matches("input") ? el : el?.querySelector("input"))?.focus();
      return false;
    }
    return true;
  }

  function message(v: ReturnType<typeof values>) {
    const greet = POLE_KEYS[pole] && pole !== "Fin de chantier" ? pole : "ALPES GROUP";
    const lines = [`Bonjour ${greet}, je souhaite obtenir un devis.`, "", `• Nom : ${v.nom}`, `• Téléphone : ${v.tel}`];
    if (v.email) lines.push(`• E-mail : ${v.email}`);
    lines.push(`• Pôle / domaine : ${pole}`);
    if (service) lines.push(`• Prestation : ${service}`);
    if (v.lieu) lines.push(`• Lieu d'intervention : ${v.lieu}`);
    if (v.date) lines.push(`• Date souhaitée : ${v.date}`);
    if (v.message) lines.push("", `Message : ${v.message}`);
    return lines.join("\n");
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const v = values();
    if (!validate(v)) {
      setStatus({ text: "Merci de compléter les champs obligatoires signalés en rouge.", error: true });
      return;
    }
    const native = e.nativeEvent as AgentSubmitEvent;
    const submitter = native.submitter as HTMLButtonElement | null;
    const msg = message(v);

    // Envoi par un agent (WebMCP) : on renvoie le message et les liens, sans ouvrir de fenêtre.
    if (native.agentInvoked && native.respondWith) {
      const target = numberPole("wa", POLE_KEYS[pole]);
      const whatsapp = target ? [waHref(POLES[target].whatsapp, msg)] : groupNumbers("wa", msg).map((o) => o.href);
      const email = `mailto:${SITE.email}?subject=${encodeURIComponent("Demande de devis – " + pole)}&body=${encodeURIComponent(msg)}`;
      native.respondWith(Promise.resolve({ message: msg, whatsapp, email, note: "Ouvrir un lien et appuyer sur « Envoyer » pour transmettre la demande." }));
      setStatus({ text: "Votre demande est prête. Ouvrez WhatsApp ou votre messagerie pour l'envoyer :", links: whatsapp.map((href) => ({ href, label: "WhatsApp" })).concat([{ href: email, label: "E-mail" }]) });
      return;
    }

    if (submitter?.value === "email") {
      const mail = `mailto:${SITE.email}?subject=${encodeURIComponent("Demande de devis – " + pole)}&body=${encodeURIComponent(msg)}`;
      try { window.location.href = mail; } catch { /* le lien ci-dessous prend le relais */ }
      setStatus({
        text: `Votre demande est prête dans votre messagerie : il ne vous reste plus qu'à l'envoyer à ${SITE.email}. Rien ne s'ouvre ?`,
        links: [{ href: mail, label: "Ouvrir ma messagerie" }],
      });
      return;
    }

    const target = numberPole("wa", POLE_KEYS[pole]);
    if (!target) {
      setStatus({
        text: "Votre demande est prête. Choisissez le numéro WhatsApp auquel l'envoyer :",
        links: groupNumbers("wa", msg).map((o) => ({ href: o.href, label: `${o.nom} (${o.numero})` })),
      });
      return;
    }
    const url = waHref(POLES[target].whatsapp, msg);
    try { window.open(url, "_blank", "noopener"); } catch { /* idem */ }
    setStatus({
      text: "Votre demande est prête dans WhatsApp : il ne vous reste plus qu'à l'envoyer. Rien ne s'ouvre ?",
      links: [{ href: url, label: "Ouvrir WhatsApp" }],
    });
  }

  return (
    <form
      id="devis-form"
      ref={form}
      noValidate
      onSubmit={onSubmit}
      toolname="request_quote"
      tooldescription="Prépare une demande de devis gratuit auprès d'ALPES GROUP (Tapis Clean, AG Nettoyage, Fin de chantier) et l'ouvre dans WhatsApp ou dans la messagerie e-mail, où la personne confirme l'envoi."
    >
      <div className="form-grid">
        <div className={cls("field", "nom")}>
          <label htmlFor="f-nom">Nom complet <span className="req">*</span></label>
          <input id="f-nom" name="nom" toolparamdescription="Nom complet du demandeur" type="text" autoComplete="name" required placeholder="Votre nom et prénom" onInput={() => clear("nom")} />
          <span className="field__err">Merci d&apos;indiquer votre nom.</span>
        </div>
        <div className={cls("field", "tel")}>
          <label htmlFor="f-tel">Téléphone <span className="req">*</span></label>
          <input id="f-tel" name="telephone" toolparamdescription="Numéro de téléphone, format international (+225…)" type="tel" autoComplete="tel" required placeholder="+225 …" onInput={() => clear("tel")} />
          <span className="field__err">Merci d&apos;indiquer un numéro valide.</span>
        </div>
        <div className={cls("field field--full", "email")}>
          <label htmlFor="f-email">E-mail</label>
          <input id="f-email" name="email" toolparamdescription="Adresse e-mail (facultative)" type="email" autoComplete="email" placeholder="vous@exemple.com" onInput={() => clear("email")} />
          <span className="field__err">Cette adresse e-mail ne semble pas valide.</span>
        </div>

        <fieldset className={cls("field field--full", "pole")} id="field-pole">
          <legend>Pôle ou domaine concerné <span className="req">*</span></legend>
          <div className="choice">
            {CHOICES.map((c) => (
              <label key={c.value} className={"choice__opt" + (c.mod ? ` choice__opt--${c.mod}` : "")}>
                <input
                  type="radio"
                  name="pole"
                  toolparamdescription="Pôle concerné : Tapis Clean, AG Nettoyage, Fin de chantier, Plusieurs pôles ou Autre domaine"
                  value={c.value}
                  checked={pole === c.value}
                  onChange={() => { setPole(c.value); setService(""); clear("pole"); }}
                />
                <span>
                  {c.imgs.length > 1 ? (
                    <span className="choice__dual">
                      {c.imgs.map((src) => <img key={src} src={src} alt="" width={26} height={26} />)}
                    </span>
                  ) : (
                    <img src={c.imgs[0]} alt="" width={34} height={34} />
                  )}{" "}
                  {c.value}
                </span>
              </label>
            ))}
          </div>
          <span className="field__err">Merci de choisir un pôle ou un domaine.</span>
        </fieldset>

        <div className="field">
          <label htmlFor="f-service">Prestation souhaitée</label>
          <select id="f-service" name="service" toolparamdescription="Prestation souhaitée (dépend du pôle choisi)" disabled={!groups.length} value={service} onChange={(e) => setService(e.target.value)}>
            <option value="">
              {pole ? (pole === "Autre domaine" ? "Choisissez un domaine" : "Choisissez une prestation") : "Choisissez d'abord un pôle"}
            </option>
            {groups.length > 1
              ? groups.map((g) => (
                  <optgroup key={g} label={g}>
                    {SERVICES[g].map((s) => <option key={s} value={`${g} : ${s}`}>{s}</option>)}
                  </optgroup>
                ))
              : groups.flatMap((g) => SERVICES[g].map((s) => <option key={s} value={s}>{s}</option>))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="f-date">Date souhaitée</label>
          <input id="f-date" name="date" toolparamdescription="Date souhaitée" type="date" />
        </div>
        <div className="field field--full">
          <label htmlFor="f-lieu">Lieu d&apos;intervention</label>
          <input id="f-lieu" name="lieu" toolparamdescription="Lieu d'intervention : commune, quartier" type="text" autoComplete="address-level2" placeholder="Commune, quartier" />
        </div>
        <div className="field field--full">
          <label htmlFor="f-message">Votre message</label>
          <textarea id="f-message" name="message" toolparamdescription="Détails du besoin : dimensions, surface, fréquence, horaires" placeholder="Dimensions du tapis, surface à nettoyer, fréquence souhaitée, contraintes d'horaires…" />
        </div>
      </div>

      <div className="form-actions">
        <button className="btn btn--wa btn--lg" type="submit" name="via" value="whatsapp"><Icon name="whatsapp" /> Envoyer par WhatsApp</button>
        <button className="btn btn--outline btn--lg" type="submit" name="via" value="email"><Icon name="mail" /> Envoyer par e-mail</button>
      </div>
      <p className={"form-status" + (status ? " is-visible" : "") + (status?.error ? " is-error" : "")} role="status" aria-live="polite">
        {status?.text}
        {status?.links?.map((l) => (
          <span key={l.href}>
            {" "}
            <a className="form-status__link" href={l.href} target="_blank" rel="noopener">{l.label}</a>
          </span>
        ))}
      </p>
      <p className="form-note">Vos informations servent uniquement à répondre à votre demande.</p>
    </form>
  );
}
