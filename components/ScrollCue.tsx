"use client";

import { useRef } from "react";

/** Bouton « Défiler » en bas des bannières : amène à la section suivante. */
export function ScrollCue() {
  const ref = useRef<HTMLButtonElement>(null);
  return (
    <button
      ref={ref}
      type="button"
      className="scroll-cue"
      aria-label="Faire défiler vers le contenu"
      onClick={() => ref.current?.closest("section")?.nextElementSibling?.scrollIntoView({ behavior: "smooth" })}
    >
      <span className="scroll-cue__mouse" aria-hidden="true" />
      <span className="scroll-cue__txt" aria-hidden="true">Défiler</span>
    </button>
  );
}
