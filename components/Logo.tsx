export function LogoMark({ size = 26 }: { size?: number }) {
  return (
    <svg className="brand-mark" width={size} height={size} viewBox="0 0 32 32" aria-hidden>
      <defs>
        <linearGradient id="lg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#b9ceff" />
          <stop offset="1" stopColor="#4f74e8" />
        </linearGradient>
      </defs>
      <circle cx="16" cy="16" r="4.5" fill="url(#lg)" />
      {[0, 72, 144, 216, 288].map((a) => {
        const r = (a - 90) * (Math.PI / 180);
        const x = 16 + Math.cos(r) * 11;
        const y = 16 + Math.sin(r) * 11;
        return (
          <g key={a}>
            <line x1="16" y1="16" x2={x} y2={y} stroke="#6f9bff" strokeOpacity=".55" strokeWidth="1.2" />
            <circle cx={x} cy={y} r="2.6" fill="#e8ebf2" />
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
      <span className="brand-name">AutoAds</span>
    </span>
  );
}
