export function LogoMark({ size = 30 }: { size?: number }) {
  return (
    <svg className="brand-mark" width={size} height={size} viewBox="0 0 32 32" aria-hidden>
      <defs>
        <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#38bdf8" />
          <stop offset=".5" stopColor="#4f7dff" />
          <stop offset="1" stopColor="#8b5cf6" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="30" height="30" rx="9" fill="url(#lg)" />
      <circle cx="16" cy="16" r="3.6" fill="#fff" />
      {[0, 72, 144, 216, 288].map((a) => {
        const r = (a - 90) * (Math.PI / 180);
        const x = 16 + Math.cos(r) * 9;
        const y = 16 + Math.sin(r) * 9;
        return (
          <g key={a}>
            <line x1="16" y1="16" x2={x} y2={y} stroke="#fff" strokeOpacity=".6" strokeWidth="1.2" />
            <circle cx={x} cy={y} r="2" fill="#fff" />
          </g>
        );
      })}
    </svg>
  );
}

export function Brand() {
  return (
    <span className="brand">
      <LogoMark />
      <span className="brand-name">Auto<b>Ads</b></span>
    </span>
  );
}
