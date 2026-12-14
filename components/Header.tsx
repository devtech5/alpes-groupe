"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/Icon";
import { IMG } from "@/lib/images";
import { POLES, SITE, pageFromPath, poleFromPath, telHref, type PoleKey } from "@/lib/site";

const POLE_LINKS = [
  { href: "/tapis-clean/", img: IMG.tapisCleanLogo, nom: "Tapis Clean", txt: "Tapis, moquettes, salons et matelas" },
  { href: "/ag-nettoyage/", img: IMG.agNettoyageLogo, nom: "AG Nettoyage", txt: "Bureaux, domiciles, vitres, entretien" },
  { href: "/fin-de-chantier/", img: IMG.finDeChantierMark, nom: "Fin de chantier", txt: "Nettoyage et remise en état après travaux" },
  { href: "/#domaines", img: IMG.alpesMark, nom: "Tous nos domaines", txt: "Transport, BTP, immobilier, informatique…" },
];

export function Header() {
  const pathname = usePathname() || "/";
  const pagePole = poleFromPath(pathname);
  const [fixed, setFixed] = useState(false);
  const [navOpen, setNavOpen] = useState(false);
  const [ddOpen, setDdOpen] = useState(false);
  const dd = useRef<HTMLLIElement>(null);

  // En-tête collant après 150 px de défilement
  useEffect(() => {
    const onScroll = () => setFixed(window.scrollY > 150);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Fermeture des menus : changement de page, clic à l'extérieur, Échap, passage en grand écran
  useEffect(() => { setNavOpen(false); setDdOpen(false); }, [pathname]);
  useEffect(() => {
    const onDoc = (e: MouseEvent) => { if (!dd.current?.contains(e.target as Node)) setDdOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setNavOpen(false); setDdOpen(false); } };
    const onResize = () => { if (window.innerWidth > 1080) setNavOpen(false); };
    document.addEventListener("click", onDoc);
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("click", onDoc);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, []);
  useEffect(() => { document.body.classList.toggle("nav-open", navOpen); }, [navOpen]);

  const page = pageFromPath(pathname);
  const active = page === "" ? "home" : page === "groupe" || page === "contact" ? page : pagePole ? "poles" : "";
  const link = (key: string) => ({
    className: "nav__link" + (active === key ? " is-active" : ""),
    "aria-current": active === key ? ("page" as const) : undefined,
  });
  const closeNav = () => setNavOpen(false);

  // Bandeau du haut : le numéro du pôle sur sa page, sinon les numéros du groupe
  const phones: PoleKey[] = pagePole && POLES[pagePole].telephone ? [pagePole] : [...SITE.contactsGroupe];

  return (
    <>
      <a className="skip" href="#contenu">Aller au contenu</a>
      <div className="site-top">
        <div className="topbar">
          <div className="container topbar__in">
            <div className="topbar__info">
              {phones.map((k) => (
                <a key={k} className="topbar__item" href={telHref(POLES[k].telephone)}>
                  <Icon name="phone" />
                  {phones.length > 1 && <span className="topbar__lbl">{POLES[k].nom}</span>}
                  <span>{POLES[k].telephone}</span>
                </a>
              ))}
              <a className="topbar__item topbar__mail" href={`mailto:${SITE.email}`}>
                <Icon name="mail" />
                <span>{SITE.email}</span>
              </a>
            </div>
            <div className="topbar__social">
              <a className="topbar__item" href={SITE.facebook.groupe} target="_blank" rel="noopener"><Icon name="facebook" />ALPES Group</a>
              <a className="topbar__item" href={SITE.facebook.tapis} target="_blank" rel="noopener"><Icon name="facebook" />Tapis Clean</a>
              <a className="topbar__item" href={SITE.facebook.ag} target="_blank" rel="noopener"><Icon name="facebook" />AG Nettoyage</a>
            </div>
          </div>
        </div>

        <header className={"header" + (fixed ? " is-fixed" : "")}>
          <div className="container header__in">
            <Link className="brand" href="/" aria-label="ALPES GROUP – retour à l'accueil">
              <img src={IMG.alpesMark} alt="" width={46} height={46} />
              <span className="brand__txt"><strong>ALPES</strong><em>GROUP</em></span>
            </Link>

            <nav className={"nav" + (navOpen ? " is-open" : "")} id="nav" aria-label="Navigation principale">
              <ul className="nav__list">
                <li><Link {...link("home")} href="/" onClick={closeNav}>Accueil</Link></li>
                <li><Link {...link("groupe")} href="/groupe/" onClick={closeNav}>Le groupe</Link></li>
                <li className={"nav__dd" + (ddOpen ? " is-open" : "")} ref={dd}>
                  <button
                    className={"nav__link nav__ddbtn" + (active === "poles" ? " is-active" : "")}
                    type="button"
                    aria-expanded={ddOpen}
                    aria-controls="dd-poles"
                    onClick={() => setDdOpen((v) => !v)}
                  >
                    Nos pôles <Icon name="chevron-down" />
                  </button>
                  <div className="dd" id="dd-poles">
                    {POLE_LINKS.map((p) => (
                      <Link key={p.href} className="dd__item" href={p.href} onClick={() => { setDdOpen(false); closeNav(); }}>
                        <img src={p.img} alt="" width={46} height={46} />
                        <span><strong>{p.nom}</strong><small>{p.txt}</small></span>
                      </Link>
                    ))}
                  </div>
                </li>
                <li><Link className="nav__link" href="/#methode" onClick={closeNav}>Notre méthode</Link></li>
                <li><Link {...link("contact")} href="/contact/" onClick={closeNav}>Contact</Link></li>
              </ul>
              <Link className="btn btn--primary nav__cta" href="/contact/" onClick={closeNav}><Icon name="sparkles" /> Demander un devis gratuit</Link>
            </nav>

            <Link className="btn btn--primary header__cta" href="/contact/"><Icon name="sparkles" /> Devis gratuit</Link>
            <button
              className="burger"
              type="button"
              aria-expanded={navOpen}
              aria-controls="nav"
              aria-label={navOpen ? "Fermer le menu" : "Ouvrir le menu"}
              onClick={() => setNavOpen((v) => !v)}
            >
              <span /><span /><span />
            </button>
          </div>
        </header>
        <div className={"backdrop" + (navOpen ? " is-visible" : "")} aria-hidden="true" onClick={closeNav} />
      </div>
    </>
  );
}
