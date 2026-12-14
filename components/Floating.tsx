"use client";

import { useEffect, useState } from "react";
import { ContactLink } from "@/components/ContactLink";
import { Icon } from "@/components/Icon";

/** Bouton WhatsApp flottant + retour en haut de page. */
export function Floating() {
  const [top, setTop] = useState(false);
  useEffect(() => {
    const onScroll = () => setTop(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <>
      <ContactLink
        type="wa"
        className="wa-float"
        msg="Bonjour ALPES GROUP, je souhaite des informations sur vos services."
        aria-label="Discuter avec nous sur WhatsApp"
      >
        <Icon name="whatsapp" />
        <span className="wa-float__tip">Une question ? Écrivez-nous</span>
      </ContactLink>
      <button
        className={"to-top" + (top ? " is-visible" : "")}
        type="button"
        aria-label="Revenir en haut de la page"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <Icon name="arrow-up" />
      </button>
    </>
  );
}
