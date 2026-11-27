import { AGENTS } from "@/lib/agents";

function rng(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

// Glowing "live map" of the agents around the coordinator.
export function DashNetwork({ names, coordinator }: { names: Record<string, string>; coordinator: string }) {
  const W = 640, H = 420, cx = 320, cy = 215;
  const rand = rng(7);
  const spots = [
    { x: 150, y: 120 }, { x: 470, y: 95 }, { x: 540, y: 270 }, { x: 330, y: 360 }, { x: 115, y: 300 },
  ];
  const nodes = AGENTS.map((a, i) => ({ ...a, ...spots[i] }));
  const blocks = Array.from({ length: 90 }, () => ({ x: 40 + rand() * 560, y: 30 + rand() * 360, w: 6 + rand() * 18, h: 6 + rand() * 14, o: 0.15 + rand() * 0.35 }));
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={coordinator}>
      <defs>
        <clipPath id="map"><path d="M70 40 C 200 0, 470 10, 590 60 C 640 140, 630 300, 570 370 C 430 425, 210 425, 80 370 C 20 290, 10 120, 70 40 Z" /></clipPath>
        <linearGradient id="mapfill" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#0d1a52" /><stop offset="1" stopColor="#1a0f4a" /></linearGradient>
        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
      </defs>
      <path d="M70 40 C 200 0, 470 10, 590 60 C 640 140, 630 300, 570 370 C 430 425, 210 425, 80 370 C 20 290, 10 120, 70 40 Z" fill="url(#mapfill)" stroke="#4f7dff" strokeOpacity=".6" strokeWidth="1.5" filter="url(#glow)" />
      <g clipPath="url(#map)">
        {Array.from({ length: 16 }, (_, i) => <line key={`v${i}`} x1={i * 42} y1="0" x2={i * 42 - 60} y2={H} stroke="#3b5bd9" strokeOpacity=".18" />)}
        {Array.from({ length: 11 }, (_, i) => <line key={`h${i}`} x1="0" y1={i * 40} x2={W} y2={i * 40 + 30} stroke="#3b5bd9" strokeOpacity=".18" />)}
        {blocks.map((b, i) => <rect key={i} x={b.x} y={b.y} width={b.w} height={b.h} rx="1.5" fill="#5b7cff" fillOpacity={b.o * 0.5} />)}
      </g>
      {nodes.map((n, i) => (
        <g key={`p${n.id}`} filter="url(#glow)">
          <path d={`M${cx} ${cy} Q ${(cx + n.x) / 2 + (i % 2 ? 40 : -40)} ${(cy + n.y) / 2} ${n.x} ${n.y}`} fill="none" stroke={i % 2 ? "#8b5cf6" : "#38bdf8"} strokeWidth="2.2" strokeOpacity=".85" />
          <circle r="3" fill="#fff">
            <animateMotion dur={`${2 + i * 0.4}s`} repeatCount="indefinite" path={`M${cx} ${cy} Q ${(cx + n.x) / 2 + (i % 2 ? 40 : -40)} ${(cy + n.y) / 2} ${n.x} ${n.y}`} />
          </circle>
        </g>
      ))}
      <g filter="url(#glow)">
        <circle cx={cx} cy={cy} r="30" fill="#4f7dff" fillOpacity=".25" stroke="#9fd8ff" strokeWidth="1.5" />
        <circle cx={cx} cy={cy} r="30" fill="none" stroke="#9fd8ff">
          <animate attributeName="r" from="30" to="60" dur="2.6s" repeatCount="indefinite" />
          <animate attributeName="stroke-opacity" from=".7" to="0" dur="2.6s" repeatCount="indefinite" />
        </circle>
        <circle cx={cx} cy={cy} r="17" fill="#fff" />
        <text x={cx} y={cy + 5} textAnchor="middle" fontSize="15" fill="#3b5bd9">★</text>
      </g>
      <text x={cx} y={cy + 52} textAnchor="middle" fontSize="13" fontWeight="600" fill="#cfe0ff">{coordinator}</text>
      {nodes.map((n) => (
        <g key={n.id} filter="url(#glow)">
          <path d={`M${n.x} ${n.y + 26} l-8 -12 a 16 16 0 1 1 16 0 z`} fill={n.color} />
          <circle cx={n.x} cy={n.y} r="16" fill={n.color} />
          <circle cx={n.x} cy={n.y} r="10" fill="#fff" />
          <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="10" fontWeight="700" fill={n.color}>{n.n}</text>
          <circle cx={n.x} cy={n.y + 30} r="4" fill={n.color} fillOpacity=".8" />
          <text x={n.x} y={n.y - 24} textAnchor="middle" fontSize="12" fontWeight="600" fill="#e6ecff">{names[n.id]}</text>
        </g>
      ))}
    </svg>
  );
}
