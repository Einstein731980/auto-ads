import Link from "next/link";
import { redirect } from "next/navigation";
import { Brand } from "@/components/Logo";
import { Prefs } from "@/components/Prefs";
import { DashNetwork } from "@/components/DashNetwork";
import { Icon } from "@/components/Icon";
import { Spark } from "@/components/Spark";
import { AGENTS } from "@/lib/agents";
import { currentUser } from "@/lib/session";
import { getDict, getTheme } from "@/lib/prefs";
import { fmt } from "@/lib/i18n";

export const dynamic = "force-dynamic";
export async function generateMetadata() {
  const { t } = await getDict();
  return { title: `${t.dash.title} · AutoAds` };
}

const COLORS: Record<string, string> = { coordinateur: "#4f7dff", ...Object.fromEntries(AGENTS.map((a) => [a.id, a.color])) };
const ICONS: Record<string, string> = { coordinateur: "brain", ...Object.fromEntries(AGENTS.map((a) => [a.id, a.icon])) };

export default async function Espace() {
  const user = await currentUser();
  if (!user) redirect("/connexion");
  if (!user.business) redirect("/espace/demarrage");
  const [{ lang, t }, theme] = await Promise.all([getDict(), getTheme()]);
  const d = t.dash;
  const b = user.business;
  const first = user.name.split(" ")[0];
  const budget = Number(b.monthlyBudget) || 0;
  const names = Object.fromEntries(Object.entries(t.agents).map(([k, v]) => [k, v.name]));
  const sideIcons = ["grid", "megaphone", "image", "users", "file", "gear"];
  const kpiVals = [budget ? String(Math.round(budget / 30)) : "46", "18", lang === "fr" ? "3,4" : "3.4", lang === "fr" ? "2,55" : "2.55"];
  const alertColor: Record<string, string> = { warn: "var(--warn)", blue: "var(--accent)", crit: "var(--crit)", muted: "var(--dim)" };
  const alertIcon: Record<string, string> = { warn: "check", blue: "spark", crit: "alert", muted: "key" };

  return (
    <div className="app">
      <aside className="panel side">
        <Link href="/"><Brand /></Link>
        {d.side.map((s, i) => (
          <div key={s} className={`side-item ${i === 0 ? "on" : ""}`} aria-disabled={i !== 0}>
            <Icon name={sideIcons[i]} size={18} /><span className="lbl">{s}</span>{i > 0 && <span className="soon">{d.soon}</span>}
          </div>
        ))}
        <div className="side-foot">
          <div className="side-brief">
            <b>{b.name}</b>
            {b.goal}<br />
            {budget ? fmt(d.ceiling, { budget: budget.toLocaleString(lang === "fr" ? "fr-BE" : "en-GB") }) : null}<br />
            {fmt(d.reportAt, { time: b.reportTime })}
          </div>
          <Link href="/espace/demarrage" className="btn">{d.editBrief}</Link>
          <form action="/api/auth/logout" method="post"><button className="btn" type="submit" style={{ width: "100%" }}>{t.nav.logout}</button></form>
        </div>
      </aside>

      <main className="main">
        <div className="topbar">
          <div>
            <h1>{fmt(d.hello, { name: first })}</h1>
            <p>{fmt(d.sub, { company: b.name })}</p>
          </div>
          <div className="top-right">
            <Prefs lang={lang} theme={theme} labels={t.nav} />
            <span className="icon-btn" aria-hidden><Icon name="bell" size={18} /></span>
            <div className="avatar"><i>{first.charAt(0).toUpperCase()}</i><div>{user.name}<small>{user.email}</small></div></div>
          </div>
        </div>

        <div className="demo-banner"><b>{d.demo.split(".")[0]}.</b>{d.demo.slice(d.demo.indexOf(".") + 1)}</div>

        <div className="kpis">
          {d.kpis.map(([k, unit, delta], i) => (
            <div className="panel kpi" key={k}>
              <span className="k">{k}</span>
              <span className="v">{kpiVals[i]}{unit && <small style={{ fontSize: 16, marginLeft: 4 }}>{unit}</small>}</span>
              <Spark i={i} />
              <span className="d" style={i === 3 ? { color: "var(--good)" } : undefined}>{delta}</span>
            </div>
          ))}
        </div>

        <div className="dgrid">
          <section className="panel pad">
            <div className="ph"><h2>{d.plan}</h2><span className="mono">{new Intl.DateTimeFormat(lang === "fr" ? "fr-BE" : "en-GB", { day: "numeric", month: "long", timeZone: "Europe/Brussels" }).format(new Date())}</span></div>
            <div className="sched">
              {d.planItems.map(([time, what, who]) => (
                <div className="sched-item" key={what} style={{ ["--c" as string]: COLORS[who] }}>
                  <span className="ag"><Icon name={ICONS[who]} size={16} /></span>
                  <div><div className="t">{time}</div><div className="w">{what}</div><div className="who">{names[who]}</div></div>
                </div>
              ))}
            </div>
            <div className="morning">
              <b>{d.morning} · {b.reportTime}</b>
              <div className="lbl" style={{ color: "var(--good)" }}>● {d.done}</div>
              {d.mDone.map((x) => <div className="r" key={x}>{x}</div>)}
              <div className="lbl" style={{ color: "var(--warn)" }}>● {d.stuck}</div>
              {d.mStuck.map((x) => <div className="r" key={x}>{x}</div>)}
              <div className="lbl" style={{ color: "var(--accent)" }}>● {d.you}</div>
              {d.mYou.map((x, i) => <div className="r" key={x}>{i + 1}. {x}</div>)}
            </div>
          </section>

          <section className="panel glow net-panel">
            <div className="ph"><div><h2>{d.netTitle}</h2><span className="muted" style={{ fontSize: 13 }}>{d.netSub}</span></div></div>
            <div className="net"><DashNetwork names={names} coordinator={t.agents.coordinateur.name} /></div>
            <div className="popover">
              <b>{d.pop[0]}</b>
              <span className="st">● {d.pop[1]}</span>
              <div className="muted" style={{ marginTop: 4 }}>{d.pop[2]}</div>
            </div>
            <div className="net-tools">
              <span className="on"><Icon name="nodes" size={18} /></span>
              <span><Icon name="layers" size={18} /></span>
              <span><Icon name="chart" size={18} /></span>
              <span><Icon name="gear" size={18} /></span>
            </div>
          </section>

          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <section className="panel pad">
              <div className="ph"><h2>{d.perf}</h2><span className="mono">{d.week}</span></div>
              <div className="ringbox"><Ring pct={62} label={d.ring} /></div>
              {d.bars.map(([k, v], i) => (
                <div className="pbar" key={k}>
                  <div className="row"><span className="muted">{k}</span><b>{v}</b></div>
                  <div className="track"><div className="fill" style={{ width: `${[70, 86, 87][i]}%` }} /></div>
                </div>
              ))}
            </section>
            <section className="panel pad">
              <div className="ph"><h2>{d.alerts}</h2></div>
              <div className="alerts">
                {d.alertItems.map(([what, state, kind], i) => (
                  <div className="alert-item" key={what}>
                    <span className="dot" style={{ background: alertColor[kind] }}><Icon name={alertIcon[kind]} size={15} /></span>
                    <div className="txt">{what}<small>{state}</small></div>
                    {i < 2 && <button className="approve" disabled title={d.approveHint}>{d.approve}</button>}
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>

        <section className="panel analytics">
          <div className="ph"><h2>{d.analytics}</h2></div>
          <div className="an-grid">
            <div className="an-card">
              <h3>{d.donutT}</h3>
              <div className="donut-row">
                <Donut parts={d.donut.map(([, v]) => Number(v))} center={budget ? `${budget.toLocaleString(lang === "fr" ? "fr-BE" : "en-GB")} €` : "—"} sub={d.donutCenter} />
                <ul className="legend">
                  {d.donut.map(([k, v], i) => <li key={String(k)}><i style={{ background: DONUT[i] }} /><span>{k}</span><span>{v} %</span></li>)}
                </ul>
              </div>
            </div>
            <div className="an-card chart">
              <h3>{d.lineT}</h3>
              <Line days={d.days} />
            </div>
            <div className="an-card">
              <h3>{d.topT}</h3>
              {d.top.map(([k, v]) => (
                <div className="hbar" key={String(k)}>
                  <div className="row"><span>{k}</span><span>{v} %</span></div>
                  <div className="track"><div className="fill" style={{ width: `${Number(v) * 2}%` }} /></div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

const DONUT = ["#38bdf8", "#4f7dff", "#8b5cf6", "#f5b453"];

function Ring({ pct, label }: { pct: number; label: string }) {
  const r = 62, c = 2 * Math.PI * r;
  return (
    <svg width="170" height="170" viewBox="0 0 170 170" role="img" aria-label={`${label} ${pct}%`}>
      <defs><linearGradient id="rg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#38bdf8" /><stop offset="1" stopColor="#4f7dff" /></linearGradient></defs>
      <circle cx="85" cy="85" r={r} fill="none" stroke="var(--border)" strokeWidth="10" />
      <circle cx="85" cy="85" r={r} fill="none" stroke="url(#rg)" strokeWidth="10" strokeLinecap="round" strokeDasharray={`${(c * pct) / 100} ${c}`} transform="rotate(-90 85 85)" style={{ filter: "drop-shadow(0 0 6px #4f7dff)" }} />
      <text x="85" y="88" textAnchor="middle" fontSize="34" fontWeight="700" fill="var(--text)">{pct}%</text>
      <text x="85" y="110" textAnchor="middle" fontSize="12" fill="var(--muted)">{label}</text>
    </svg>
  );
}

function Donut({ parts, center, sub }: { parts: number[]; center: string; sub: string }) {
  const r = 48, c = 2 * Math.PI * r;
  let acc = 0;
  return (
    <svg width="130" height="130" viewBox="0 0 130 130" style={{ flex: "0 0 auto" }}>
      <circle cx="65" cy="65" r={r} fill="none" stroke="var(--border)" strokeWidth="14" />
      {parts.map((p, i) => {
        const len = (c * p) / 100;
        const el = <circle key={i} cx="65" cy="65" r={r} fill="none" stroke={DONUT[i]} strokeWidth="14" strokeDasharray={`${len - 2} ${c}`} strokeDashoffset={-acc} transform="rotate(-90 65 65)" />;
        acc += len;
        return el;
      })}
      <text x="65" y="66" textAnchor="middle" fontSize="17" fontWeight="700" fill="var(--text)">{center}</text>
      <text x="65" y="83" textAnchor="middle" fontSize="10" fill="var(--muted)">{sub}</text>
    </svg>
  );
}

function Line({ days }: { days: string[] }) {
  const vals = [9, 12, 11, 15, 14, 17, 18];
  const W = 360, H = 170, x0 = 30, y0 = 14, w = W - x0 - 12, h = H - y0 - 28, max = 20;
  const pts = vals.map((v, i) => [x0 + (i * w) / 6, y0 + h - (v / max) * h]);
  const line = pts.map((p) => p.join(",")).join(" ");
  const area = `M${x0},${y0 + h} L${line.replace(/ /g, " L")} L${x0 + w},${y0 + h} Z`;
  return (
    <svg viewBox={`0 0 ${W} ${H}`}>
      <defs><linearGradient id="la" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4f7dff" stopOpacity=".45" /><stop offset="1" stopColor="#4f7dff" stopOpacity="0" /></linearGradient></defs>
      {[0, 5, 10, 15, 20].map((g) => (
        <g key={g}><line x1={x0} x2={x0 + w} y1={y0 + h - (g / max) * h} y2={y0 + h - (g / max) * h} stroke="var(--border)" /><text x={x0 - 8} y={y0 + h - (g / max) * h + 4} textAnchor="end" fontSize="10" fill="var(--dim)">{g}</text></g>
      ))}
      <path d={area} fill="url(#la)" />
      <polyline points={line} fill="none" stroke="#4f7dff" strokeWidth="2.5" style={{ filter: "drop-shadow(0 0 5px #4f7dff)" }} />
      {pts.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i === 6 ? 5 : 3.5} fill={i === 6 ? "#38bdf8" : "#fff"} stroke="#4f7dff" strokeWidth="2" />)}
      <text x={pts[6][0] - 4} y={pts[6][1] - 10} textAnchor="end" fontSize="11" fontWeight="700" fill="var(--text)">18</text>
      {days.map((dd, i) => <text key={dd} x={x0 + (i * w) / 6} y={H - 6} textAnchor="middle" fontSize="10" fill="var(--dim)">{dd}</text>)}
    </svg>
  );
}
