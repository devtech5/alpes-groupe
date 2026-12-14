"use client";

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { usePathname } from "next/navigation";
import { POLES, groupNumbers, numberPole, poleFromPath, telHref, waHref, type PoleKey } from "@/lib/site";
import { POLE_LOGO } from "@/lib/images";

type Props = {
  type: "tel" | "wa";
  /** Pôle visé ; par défaut celui de la page. */
  pole?: PoleKey;
  /** Message pré-rempli (WhatsApp). */
  msg?: string;
  className?: string;
  children: ReactNode;
  "aria-label"?: string;
};

/**
 * Lien « Appeler » ou « WhatsApp ».
 * Si un numéro s'applique (pôle précisé ou page d'un pôle), c'est un lien direct.
 * Sinon (pages du groupe, Fin de chantier), un petit menu propose les numéros du groupe.
 */
export function ContactLink({ type, pole, msg, className, children, ...rest }: Props) {
  const pathname = usePathname();
  const target = numberPole(type, pole || poleFromPath(pathname));
  const anchor = useRef<HTMLAnchorElement>(null);
  const [open, setOpen] = useState(false);
  const wa = type === "wa" ? { target: "_blank", rel: "noopener" } : {};

  if (target) {
    const p = POLES[target];
    const href = type === "tel" ? telHref(p.telephone) : waHref(p.whatsapp, msg);
    return (
      <a ref={anchor} className={className} href={href} {...wa} {...rest}>
        {children}
      </a>
    );
  }

  const first = groupNumbers(type, msg)[0];
  return (
    <>
      <a
        ref={anchor}
        className={className}
        href={first?.href}
        {...wa}
        {...rest}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={(e) => {
          e.preventDefault();
          setOpen((v) => !v);
        }}
      >
        {children}
      </a>
      {open && <Picker type={type} msg={msg} anchor={anchor} onClose={(focus) => { setOpen(false); if (focus) anchor.current?.focus(); }} />}
    </>
  );
}

function Picker({
  type,
  msg,
  anchor,
  onClose,
}: {
  type: "tel" | "wa";
  msg?: string;
  anchor: React.RefObject<HTMLAnchorElement | null>;
  onClose: (restoreFocus: boolean) => void;
}) {
  const box = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ top: number; left: number } | null>(null);

  // Position sous l'élément cliqué (ou au-dessus s'il n'y a pas la place)
  useLayoutEffect(() => {
    const a = anchor.current, el = box.current;
    if (!a || !el) return;
    const r = a.getBoundingClientRect();
    const w = el.offsetWidth, h = el.offsetHeight;
    const below = window.innerHeight - r.bottom > h + 16;
    setPos({
      top: below ? r.bottom + 8 : Math.max(8, r.top - h - 8),
      left: Math.min(Math.max(8, r.left + r.width / 2 - w / 2), window.innerWidth - w - 8),
    });
    el.querySelector("a")?.focus();
  }, [anchor]);

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      const t = e.target as Node;
      if (!box.current?.contains(t) && !anchor.current?.contains(t)) onClose(false);
    };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(true); };
    const onMove = () => onClose(false);
    document.addEventListener("click", onDoc);
    document.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onMove, { passive: true });
    window.addEventListener("resize", onMove);
    return () => {
      document.removeEventListener("click", onDoc);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onMove);
      window.removeEventListener("resize", onMove);
    };
  }, [anchor, onClose]);

  return createPortal(
    <div
      ref={box}
      className="picker"
      role="dialog"
      aria-label={type === "tel" ? "Choisir le numéro à appeler" : "Choisir le numéro WhatsApp"}
      style={pos ? { top: pos.top, left: pos.left } : { visibility: "hidden", top: 0, left: 0 }}
    >
      <p className="picker__title">{type === "tel" ? "Appeler :" : "Écrire sur WhatsApp à :"}</p>
      {groupNumbers(type, msg).map((o) => (
        <a
          key={o.key}
          className="picker__opt"
          href={o.href}
          {...(type === "wa" ? { target: "_blank", rel: "noopener" } : {})}
          onClick={() => onClose(false)}
        >
          <img src={POLE_LOGO[o.key]} alt="" width={36} height={36} />
          <span>
            <strong>{o.nom}</strong>
            <small>{o.numero}</small>
          </span>
        </a>
      ))}
    </div>,
    document.body,
  );
}
