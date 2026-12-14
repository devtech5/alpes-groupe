"use client";

import { useRef, useState } from "react";
import { Icon } from "@/components/Icon";
import { IMG } from "@/lib/images";

/** Comparateur avant / après (glisser ou flèches du clavier). */
export function BeforeAfter() {
  const box = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const [pos, setPos] = useState(50);

  const fromX = (clientX: number) => {
    const r = box.current!.getBoundingClientRect();
    setPos(Math.max(0, Math.min(100, ((clientX - r.left) / r.width) * 100)));
  };

  return (
    <>
      <div
        ref={box}
        className="ba"
        style={{ "--pos": `${pos}%` } as React.CSSProperties}
        onPointerDown={(e) => {
          dragging.current = true;
          box.current?.setPointerCapture?.(e.pointerId);
          fromX(e.clientX);
        }}
        onPointerMove={(e) => { if (dragging.current) fromX(e.clientX); }}
        onPointerUp={() => { dragging.current = false; }}
        onPointerCancel={() => { dragging.current = false; }}
        onLostPointerCapture={() => { dragging.current = false; }}
      >
        <img src={IMG.tapisMotif} alt="Tapis après lavage : couleurs ravivées et motifs nets" width={800} height={500} loading="lazy" />
        <div className="ba__before" aria-hidden="true">
          <img src={IMG.tapisMotif} alt="" width={800} height={500} loading="lazy" />
          <div className="ba__dirt" />
        </div>
        <span className="ba__label ba__label--before">Avant</span>
        <span className="ba__label ba__label--after">Après</span>
        <input
          className="ba__range"
          type="range"
          min={0}
          max={100}
          value={Math.round(pos)}
          aria-label="Comparer avant et après le lavage"
          onChange={(e) => setPos(+e.target.value)}
        />
        <div className="ba__handle" aria-hidden="true"><span className="ba__knob"><Icon name="chevrons" /></span></div>
      </div>
      <p className="ba-hint"><Icon name="chevrons" /> Faites glisser pour comparer</p>
    </>
  );
}
