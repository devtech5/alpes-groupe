// Décors des bannières : montagnes et bulles (rendus côté serveur).

export function Mountains({ front = "#ffffff" }: { front?: string }) {
  return (
    <svg className="mountains" viewBox="0 0 1440 220" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path fill="rgba(255,255,255,.05)" d="M0 220V128L110 76L206 116L340 24L452 100L538 62L670 132L788 32L928 124L1036 66L1148 114L1244 52L1340 98L1440 70V220Z" />
      <path fill="rgba(255,255,255,.09)" d="M0 220V162L150 112L254 152L422 70L558 152L676 100L792 162L942 82L1082 154L1234 94L1340 134L1440 110V220Z" />
      <path fill="rgba(255,255,255,.32)" d="M422 70L368.7 96L388 90L402 99L418 89L436 98L461.8 94ZM942 82L900.8 104L916 99L930 107L946 98L962 105L980.9 102ZM1234 94L1188.4 112L1203 108L1216 115L1232 106L1250 113L1276.4 110Z" />
      <path fill={front} d="M0 220V192L180 160L320 190L520 140L700 196L880 158L1060 192L1250 150L1440 186V220Z" />
    </svg>
  );
}

const BUBBLES: [number, number, number, number][] = [
  [6, 14, 16, -2], [14, 26, 19, -9], [23, 10, 13, -5], [35, 20, 21, -12], [47, 12, 15, -3], [58, 30, 24, -15],
  [66, 16, 17, -7], [74, 22, 20, -1], [83, 12, 14, -10], [91, 28, 23, -6], [29, 8, 12, -14], [52, 18, 18, -11],
];

export function Bubbles() {
  return (
    <div className="bubbles" aria-hidden="true">
      {BUBBLES.map(([x, s, d, delay], i) => (
        <span
          key={i}
          className="bubble"
          style={{ "--x": `${x}%`, "--s": `${s}px`, "--d": `${d}s`, "--delay": `${delay}s` } as React.CSSProperties}
        />
      ))}
    </div>
  );
}
