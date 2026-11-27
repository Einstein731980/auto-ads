"use client";
import { useEffect, useState } from "react";
import { AGENTS } from "@/lib/agents";
import { Icon } from "./Icon";

type Info = { name: string; role: string };
type Props = {
  agents: Record<string, Info>;
  center: string;
  centerSub: string;
  hint: string;
};

const R = 38; // radius in % of the hub box
const COORD = { id: "coordinateur", n: "★", color: "#4f7dff", icon: "brain", skills: ["rapport-matin", "arbitrage", "priorites"] };

export function AgentHub({ agents, center, centerSub, hint }: Props) {
  const list = [COORD, ...AGENTS];
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setActive((a) => (a + 1) % list.length), 3200);
    return () => clearInterval(id);
  }, [paused, list.length]);

  const pos = AGENTS.map((_, i) => {
    const ang = (-90 + i * 72) * (Math.PI / 180);
    return { x: 50 + Math.cos(ang) * R, y: 50 + Math.sin(ang) * R };
  });
  const sel = list[active];
  const info = agents[sel.id];

  return (
    <div className="hub-wrap" onMouseLeave={() => setPaused(false)}>
      <div className="hub">
        <svg className="hub-lines" viewBox="0 0 100 100" aria-hidden>
          <defs>
            <linearGradient id="ringg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#38bdf8" />
              <stop offset=".5" stopColor="#4f7dff" />
              <stop offset="1" stopColor="#8b5cf6" />
            </linearGradient>
            <radialGradient id="halo">
              <stop offset="0" stopColor="#4f7dff" stopOpacity=".35" />
              <stop offset="1" stopColor="#4f7dff" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="50" cy="50" r="48" fill="url(#halo)" />
          <circle cx="50" cy="50" r={R} fill="none" stroke="url(#ringg)" strokeWidth=".5" strokeOpacity=".9" />
          <circle cx="50" cy="50" r={R - 8} fill="none" stroke="#4f7dff" strokeWidth=".25" strokeOpacity=".5" strokeDasharray="1 1.5">
            <animateTransform attributeName="transform" type="rotate" from="0 50 50" to="-360 50 50" dur="60s" repeatCount="indefinite" />
          </circle>
          {pos.map((p, i) => {
            const on = active === i + 1;
            const c = AGENTS[i].color;
            return (
              <g key={i}>
                <line x1="50" y1="50" x2={p.x} y2={p.y} stroke={on ? c : "#4f7dff"} strokeOpacity={on ? 0.95 : 0.35} strokeWidth={on ? 0.6 : 0.3} />
                <circle r={on ? 0.9 : 0.6} fill={on ? c : "#9fd8ff"}>
                  <animateMotion dur={on ? "1.2s" : "2.8s"} repeatCount="indefinite" path={`M50 50 L${p.x} ${p.y}`} />
                </circle>
              </g>
            );
          })}
          {pos.map((_, i) => {
            const ang = (-90 + i * 72 + 36) * (Math.PI / 180);
            return <circle key={`j${i}`} cx={50 + Math.cos(ang) * R} cy={50 + Math.sin(ang) * R} r=".9" fill="#fff" stroke="#4f7dff" strokeWidth=".4" />;
          })}
          {[0, 1, 2].map((k) => (
            <circle key={`o${k}`} r=".8" fill="#38bdf8">
              <animateMotion dur="9s" begin={`${k * 3}s`} repeatCount="indefinite" path={`M50 ${50 - R} A ${R} ${R} 0 1 1 49.99 ${50 - R}`} />
            </circle>
          ))}
        </svg>

        <button
          className={`hub-core ${active === 0 ? "active" : ""}`}
          style={{ border: "none" }}
          onMouseEnter={() => { setPaused(true); setActive(0); }}
          onClick={() => { setPaused(true); setActive(0); }}
          aria-label={agents.coordinateur.name}
        >
          <div>
            <div className="icon"><Icon name="brain" size={26} /></div>
            <div className="big">{center}</div>
            <div className="small">{centerSub}</div>
          </div>
        </button>

        {AGENTS.map((a, i) => (
          <button
            key={a.id}
            className={`hub-node ${active === i + 1 ? "active" : ""}`}
            style={{ left: `${pos[i].x}%`, top: `${pos[i].y}%`, ["--c" as string]: a.color }}
            onMouseEnter={() => { setPaused(true); setActive(i + 1); }}
            onFocus={() => { setPaused(true); setActive(i + 1); }}
            onClick={() => { setPaused(true); setActive(i + 1); }}
          >
            <span className="bubble"><Icon name={a.icon} size={30} /></span>
            <span className="label">{agents[a.id].name}</span>
          </button>
        ))}
      </div>

      <div className="panel glow hub-detail" style={{ ["--c" as string]: sel.color }} aria-live="polite">
        <span className="tag">{sel.n} · {info.name}</span>
        <h3>{info.name}</h3>
        <p>{info.role}</p>
        <div className="skills">{sel.skills.map((s) => <span className="chip" key={s}>{s}</span>)}</div>
        <div className="hub-dots">
          {list.map((a, i) => (
            <button key={a.id} className={i === active ? "on" : ""} style={{ ["--c" as string]: a.color }} aria-label={agents[a.id].name} onClick={() => { setPaused(true); setActive(i); }} />
          ))}
        </div>
        <div className="hub-hint">{hint}</div>
      </div>
    </div>
  );
}
