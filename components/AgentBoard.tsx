"use client";

import { useEffect, useRef, useState } from "react";
import { AGENTS, type AgentId } from "@/lib/agents";
import type { Dict } from "@/lib/i18n";

type Board = Dict["home"]["board"];
type CardId = keyof Board["cards"];

// Deterministic pseudo-random so server and client render the same SVG.
function rng(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

/** Counts a displayed value up from 0, keeping its prefix/suffix and decimal separator. */
function CountUp({ value, run }: { value: string; run: boolean }) {
  const m = value.match(/^([^\d]*)(\d+(?:[.,]\d+)?)(.*)$/);
  const [shown, setShown] = useState(value);
  useEffect(() => {
    if (!m || !run) return;
    const [, pre, num, post] = m;
    const sep = num.includes(",") ? "," : ".";
    const decimals = num.includes(sep) ? num.split(sep)[1].length : 0;
    const target = parseFloat(num.replace(",", "."));
    const start = performance.now();
    const dur = 1100;
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / dur);
      const e = 1 - Math.pow(1 - p, 3);
      setShown(pre + (target * e).toFixed(decimals).replace(".", sep) + post);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, run]);
  return <>{shown}</>;
}

function Card({ id, board, name, active, run, onHover }: { id: CardId; board: Board; name: string; active: boolean; run: boolean; onHover: (id: AgentId | null) => void }) {
  const a = AGENTS.find((x) => x.id === id)!;
  const c = board.cards[id];
  return (
    <div
      className={`ab-card${active ? " on" : ""}`}
      style={{ ["--c" as string]: a.color }}
      onMouseEnter={() => onHover(id)}
      onMouseLeave={() => onHover(null)}
    >
      <div className="ab-top">
        <div className="ab-title"><span className="ab-badge">{a.n}</span>{name}</div>
        <span className="ab-status">{board.active}</span>
      </div>
      <div className="ab-tiles">
        {c.stats.map(([k, v]) => (
          <div className="ab-tile" key={k}><div className="k">{k}</div><div className="v"><CountUp value={v} run={run} /></div></div>
        ))}
      </div>
      <ul className="ab-list">
        {c.lines.map(([t, v]) => <li key={t}><span>{t}</span><b>{v}</b></li>)}
      </ul>
    </div>
  );
}

function Net({ names, coordinator, active, aria }: { names: Record<string, string>; coordinator: string; active: AgentId; aria: string }) {
  const W = 520, H = 440, cx = W / 2, cy = H / 2, R = 145;
  const rand = rng(42);
  const nodes = AGENTS.map((a, i) => {
    const ang = (-90 + i * 72) * (Math.PI / 180);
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
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={aria}>
      <defs>
        <radialGradient id="ab-glow">
          <stop offset="0" stopColor="#6f9bff" stopOpacity=".35" />
          <stop offset="1" stopColor="#6f9bff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx={cx} cy={cy} r={130} fill="url(#ab-glow)">
        <animate attributeName="r" values="118;138;118" dur="5s" repeatCount="indefinite" />
      </circle>
      {dust.map((d, i) => (
        <line key={`dl${i}`} x1={d.x} y1={d.y} x2={d.parent.x} y2={d.parent.y} className="ab-dustline"
          strokeOpacity={d.parent.id === active ? 0.75 : 0.35} stroke={d.parent.id === active ? d.parent.color : undefined} />
      ))}
      {nodes.map((n) => {
        const on = n.id === active;
        return (
          <g key={`l${n.id}`}>
            <line x1={cx} y1={cy} x2={n.x} y2={n.y} stroke={n.color} strokeOpacity={on ? 1 : 0.6} strokeWidth={on ? 2 : 1.2} strokeDasharray="3 4">
              <animate attributeName="stroke-dashoffset" from="0" to="-28" dur={on ? "1s" : "2.4s"} repeatCount="indefinite" />
            </line>
            <circle r={on ? 3.5 : 2.2} fill={n.color}>
              <animateMotion dur={on ? "1.4s" : "3.2s"} repeatCount="indefinite" path={`M${cx},${cy} L${n.x},${n.y}`} />
            </circle>
          </g>
        );
      })}
      {dust.map((d, i) =>
        d.sq ? (
          <rect key={`d${i}`} x={d.x - d.r} y={d.y - d.r} width={d.r * 2} height={d.r * 2} fill="none" className="ab-sq" />
        ) : (
          <circle key={`d${i}`} cx={d.x} cy={d.y} r={d.r} fill={i % 7 === 0 ? d.parent.color : "#4f5d86"} fillOpacity={i % 7 === 0 ? 0.85 : 0.5}>
            {i % 5 === 0 && <animate attributeName="fill-opacity" values=".2;.9;.2" dur={`${2 + (i % 4)}s`} repeatCount="indefinite" />}
          </circle>
        )
      )}
      {core.map((c, i) => (
        <circle key={`c${i}`} cx={c.x} cy={c.y} r={1.3} fill="#c9d6ff" fillOpacity=".75" />
      ))}
      <circle cx={cx} cy={cy} r={20} className="ab-core" strokeWidth="1.5" />
      <circle cx={cx} cy={cy} r={20} fill="none" stroke="#b9ceff" strokeOpacity=".4">
        <animate attributeName="r" from="20" to="46" dur="3s" repeatCount="indefinite" />
        <animate attributeName="stroke-opacity" from=".5" to="0" dur="3s" repeatCount="indefinite" />
      </circle>
      <text x={cx} y={cy + 4} textAnchor="middle" fontSize="11" className="ab-core-star">★</text>
      <text x={cx} y={cy + 38} textAnchor="middle" fontSize="11" className="ab-core-label">{coordinator}</text>
      {nodes.map((n) => {
        const on = n.id === active;
        return (
          <g key={n.id}>
            {on && (
              <circle cx={n.x} cy={n.y} r={15} fill="none" stroke={n.color}>
                <animate attributeName="r" from="15" to="32" dur="1.6s" repeatCount="indefinite" />
                <animate attributeName="stroke-opacity" from=".8" to="0" dur="1.6s" repeatCount="indefinite" />
              </circle>
            )}
            <circle cx={n.x} cy={n.y} r={on ? 17 : 15} className="ab-node" stroke={n.color} strokeWidth={on ? 2.4 : 1.6} />
            <circle cx={n.x} cy={n.y - 3} r={3.6} fill={n.color} />
            <path d={`M ${n.x - 6} ${n.y + 8} a 6 5 0 0 1 12 0`} fill={n.color} />
            <text x={n.x} y={n.y + 32} textAnchor="middle" fontSize="12" fontWeight={on ? 700 : 400} fill={n.color}>{names[n.id]}</text>
          </g>
        );
      })}
    </svg>
  );
}

export function AgentBoard({ board, names, coordinator }: { board: Board; names: Record<string, string>; coordinator: string }) {
  const order: AgentId[] = ["strategie", "creas", "campagnes", "optimisation", "tunnel"];
  const [idx, setIdx] = useState(0);
  const [hover, setHover] = useState<AgentId | null>(null);
  const [run, setRun] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setRun(true); io.disconnect(); } }, { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (hover) return;
    const t = setInterval(() => setIdx((i) => (i + 1) % order.length), 2600);
    return () => clearInterval(t);
  }, [hover, order.length]);

  const active = hover ?? order[idx];
  const card = (id: CardId) => (
    <Card id={id} board={board} name={names[id]} active={active === id} run={run} onHover={setHover} />
  );

  return (
    <div className="ab" ref={ref}>
      <div className="ab-col">{card("strategie")}{card("creas")}</div>
      <div className="ab-net"><Net names={names} coordinator={coordinator} active={active} aria={board.aria} /></div>
      <div className="ab-col">{card("optimisation")}{card("tunnel")}</div>
    </div>
  );
}
