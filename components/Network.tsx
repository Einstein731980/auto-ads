import { AGENTS } from "@/lib/agents";

// Deterministic pseudo-random so server and client render the same SVG.
function rng(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

export function Network({ compact = false }: { compact?: boolean }) {
  const W = 520, H = 440, cx = W / 2, cy = H / 2;
  const R = compact ? 140 : 150;
  const rand = rng(42);
  const nodes = AGENTS.map((a, i) => {
    const ang = (-90 + i * (360 / AGENTS.length)) * (Math.PI / 180);
    return { ...a, x: cx + Math.cos(ang) * R, y: cy + Math.sin(ang) * R };
  });
  const dust = Array.from({ length: 70 }, () => {
    const ang = rand() * Math.PI * 2;
    const d = 40 + rand() * 190;
    const parent = nodes[Math.floor(rand() * nodes.length)];
    return { x: cx + Math.cos(ang) * d, y: cy + Math.sin(ang) * d * 0.9, r: 1.5 + rand() * 3.5, parent, sq: rand() > 0.6 };
  });
  const core = Array.from({ length: 36 }, () => {
    const ang = rand() * Math.PI * 2;
    const d = 6 + rand() * 30;
    return { x: cx + Math.cos(ang) * d, y: cy + Math.sin(ang) * d };
  });

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Réseau des agents autour du coordinateur">
      <defs>
        <radialGradient id="glow">
          <stop offset="0" stopColor="#6f9bff" stopOpacity=".35" />
          <stop offset="1" stopColor="#6f9bff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx={cx} cy={cy} r={120} fill="url(#glow)" />
      {dust.map((d, i) => (
        <line key={`dl${i}`} x1={d.x} y1={d.y} x2={d.parent.x} y2={d.parent.y} stroke="#3a4560" strokeOpacity=".45" strokeWidth=".6" />
      ))}
      {nodes.map((n) => (
        <line key={`l${n.id}`} x1={cx} y1={cy} x2={n.x} y2={n.y} stroke={n.color} strokeOpacity=".7" strokeWidth="1.2" strokeDasharray="3 4">
          <animate attributeName="stroke-dashoffset" from="0" to="-28" dur="2.4s" repeatCount="indefinite" />
        </line>
      ))}
      {dust.map((d, i) =>
        d.sq ? (
          <rect key={`d${i}`} x={d.x - d.r} y={d.y - d.r} width={d.r * 2} height={d.r * 2} fill="none" stroke="#4a5672" strokeWidth=".8" />
        ) : (
          <circle key={`d${i}`} cx={d.x} cy={d.y} r={d.r} fill={i % 7 === 0 ? d.parent.color : "#4f5d86"} fillOpacity={i % 7 === 0 ? 0.8 : 0.55} />
        )
      )}
      {core.map((c, i) => (
        <circle key={`c${i}`} cx={c.x} cy={c.y} r={1.3} fill="#c9d6ff" fillOpacity=".75" />
      ))}
      <circle cx={cx} cy={cy} r={20} fill="#10131a" stroke="#b9ceff" strokeWidth="1.5" />
      <circle cx={cx} cy={cy} r={20} fill="none" stroke="#b9ceff" strokeOpacity=".4">
        <animate attributeName="r" from="20" to="44" dur="3s" repeatCount="indefinite" />
        <animate attributeName="stroke-opacity" from=".5" to="0" dur="3s" repeatCount="indefinite" />
      </circle>
      <text x={cx} y={cy + 4} textAnchor="middle" fontSize="11" fill="#e8ebf2" fontFamily="var(--font-mono)">★</text>
      <text x={cx} y={cy + 38} textAnchor="middle" fontSize="11" fill="#b9ceff" fontFamily="var(--font-mono)">Coordinateur</text>
      {nodes.map((n) => (
        <g key={n.id}>
          <circle cx={n.x} cy={n.y} r={15} fill="#10131a" stroke={n.color} strokeWidth="1.6" />
          <circle cx={n.x} cy={n.y - 3} r={3.6} fill={n.color} />
          <path d={`M ${n.x - 6} ${n.y + 8} a 6 5 0 0 1 12 0`} fill={n.color} />
          <text x={n.x} y={n.y + 30} textAnchor="middle" fontSize="12" fill={n.color} fontFamily="var(--font-sans)">{n.name}</text>
        </g>
      ))}
    </svg>
  );
}
