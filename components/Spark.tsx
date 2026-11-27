export function Spark({ i }: { i: number }) {
  const sets = [[8, 12, 10, 16, 14, 20, 24], [6, 9, 8, 13, 15, 14, 21], [10, 11, 14, 13, 17, 19, 22], [22, 20, 18, 19, 15, 13, 11]];
  const s = sets[i % 4];
  const pts = s.map((v, k) => `${k * 16},${40 - v * 1.4}`).join(" ");
  const c = ["#38bdf8", "#8b5cf6", "#4f7dff", "#a77bff"][i % 4];
  return (
    <svg viewBox="0 0 96 40" aria-hidden>
      <polyline points={pts} fill="none" stroke={c} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ filter: `drop-shadow(0 0 4px ${c})` }} />
    </svg>
  );
}
