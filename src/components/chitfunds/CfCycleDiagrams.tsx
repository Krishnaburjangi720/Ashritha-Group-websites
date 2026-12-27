const SEATS_20 = Array.from({ length: 20 }, (_, i) => {
  const angle = (i * Math.PI) / 10 - Math.PI / 2;
  const cx = 105 + 86 * Math.cos(angle);
  const cy = 105 + 86 * Math.sin(angle);
  const x1 = 105 + 70 * Math.cos(angle);
  const y1 = 105 + 70 * Math.sin(angle);
  const x2 = 105 + 52 * Math.cos(angle);
  const y2 = 105 + 52 * Math.sin(angle);
  return { cx, cy, x1, y1, x2, y2 };
});

export function CycleStageSvg({ stageIndex }: { stageIndex: number }) {
  if (stageIndex === 0) {
    return (
      <svg viewBox="0 0 210 210" aria-hidden="true">
        {SEATS_20.map((s, i) => (
          <g key={i}>
            <circle
              cx={s.cx.toFixed(1)}
              cy={s.cy.toFixed(1)}
              r="8.5"
              fill="#B68C47"
              stroke="#132C46"
              strokeWidth="1.5"
            />
            <line
              x1={s.x1.toFixed(1)}
              y1={s.y1.toFixed(1)}
              x2={s.x2.toFixed(1)}
              y2={s.y2.toFixed(1)}
              stroke="#132C46"
              strokeWidth="1.5"
            />
          </g>
        ))}
        <circle cx="105" cy="105" r="36" fill="#132C46" stroke="#132C46" strokeWidth="1.5" />
      </svg>
    );
  }

  if (stageIndex === 1) {
    return (
      <svg viewBox="0 0 210 210" aria-hidden="true">
        {SEATS_20.map((s, i) => (
          <circle
            key={i}
            cx={s.cx.toFixed(1)}
            cy={s.cy.toFixed(1)}
            r={i === 6 ? '12' : '8.5'}
            fill={i === 6 ? '#132C46' : 'none'}
            stroke="#132C46"
            strokeWidth="1.5"
          />
        ))}
        <circle
          cx="105"
          cy="105"
          r="36"
          fill="none"
          stroke="#132C46"
          strokeWidth="1.5"
          strokeDasharray="3 5"
        />
      </svg>
    );
  }

  if (stageIndex === 2) {
    return (
      <svg viewBox="0 0 210 210" aria-hidden="true">
        {SEATS_20.map((s, i) => (
          <circle
            key={i}
            cx={s.cx.toFixed(1)}
            cy={s.cy.toFixed(1)}
            r={i === 6 ? '12' : '8.5'}
            fill={i === 6 ? '#132C46' : 'none'}
            stroke="#132C46"
            strokeWidth="1.5"
          />
        ))}
        <path d="M143 117.4L169.7 126" stroke="#00695F" strokeWidth="5" />
        <circle cx="105" cy="105" r="36" fill="#00695F" stroke="#132C46" strokeWidth="1.5" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 210 210" aria-hidden="true">
      {SEATS_20.map((s, i) => (
        <circle
          key={i}
          cx={s.cx.toFixed(1)}
          cy={s.cy.toFixed(1)}
          r="8.5"
          fill={i === 6 || i === 13 ? '#132C46' : '#B68C47'}
          stroke="#132C46"
          strokeWidth="1.5"
        />
      ))}
      <circle cx="105" cy="105" r="36" fill="none" stroke="#132C46" strokeWidth="1.5" />
      <path
        d="M89 105a16 16 0 1 1 5 11.5M89 121v-9h9"
        fill="none"
        stroke="#132C46"
        strokeWidth="2"
      />
    </svg>
  );
}

export function SubscriberDiagramSvg() {
  return (
    <svg viewBox="0 0 430 170" aria-hidden="true">
      <circle cx="85" cy="58" r="34" fill="#132C46" />
      <path d="M22 164c0-40 26-62 63-62s63 22 63 62z" fill="#132C46" />
      <path d="M168 85h70" stroke="#132C46" strokeWidth="2" strokeDasharray="3 6" />
      <rect x="258" y="22" width="150" height="126" fill="#FAF8F2" stroke="#132C46" strokeWidth="2" />
      <path d="M278 52h110M278 72h110M278 92h70" stroke="#132C46" strokeWidth="2" />
      <path d="M320 128c12-20 18 10 28-4s14 2 36-4" fill="none" stroke="#00695F" strokeWidth="3" />
    </svg>
  );
}

export function TicketDiagramSvg() {
  return (
    <svg viewBox="0 0 430 170" aria-hidden="true">
      <g fill="#00695F">
        <path d="M20 30h390v36a19 19 0 0 0 0 38v36H20v-36a19 19 0 0 0 0-38z" />
      </g>
      <path d="M300 34v102" stroke="#FAF8F2" strokeWidth="2" strokeDasharray="5 7" />
      <text x="54" y="101" fontFamily="Playfair Display, serif" fontSize="44" fill="#FAF8F2">
        Seat 7
      </text>
      <text x="324" y="98" fontFamily="Inter, sans-serif" fontWeight="600" fontSize="22" fill="#ecd3a2">
        of 20
      </text>
    </svg>
  );
}
