"use client";
import { useState } from "react";
import type { Business } from "@/lib/users";
import { fmt, type Dict } from "@/lib/i18n";

type Props = { initial?: Business; firstName: string; t: Dict["onb"]; errSave: string };

export function Onboarding({ initial, firstName, t, errSave }: Props) {
  const EMPTY: Business = { name: "", website: "", sector: "", offer: "", audience: "", countries: t.countriesDefault, goal: t.goals[0], monthlyBudget: "", tone: "", reportTime: "07:00" };
  const [step, setStep] = useState(0);
  const [b, setB] = useState<Business>(initial ?? EMPTY);
  const [conn, setConn] = useState({ meta: true, google: true });
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const set = (k: keyof Business) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setB({ ...b, [k]: e.target.value });

  async function finish() {
    setSaving(true);
    setError(null);
    const res = await fetch("/api/onboarding", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ ...b, connections: conn }) });
    const json = await res.json().catch(() => ({}));
    if (!res.ok) { setError(json.error ?? errSave); setSaving(false); return; }
    window.location.href = json.next ?? "/espace";
  }

  const goals = t.goals.includes(b.goal) ? t.goals : [b.goal, ...t.goals];

  return (
    <div className="panel glow onb">
      <div className="eyebrow">{fmt(t.step, { n: step + 1 })}</div>
      <h1>{t.titles[step]}</h1>
      <p className="muted">{fmt(t.subs[step], { name: firstName })}</p>
      <div className="progress">{[0, 1, 2].map((i) => <span key={i} className={i <= step ? "on" : ""} />)}</div>
      {error && <div className="error">{error}</div>}

      {step === 0 && (
        <>
          <div className="grid2">
            <div className="field"><label>{t.company}</label><input value={b.name} onChange={set("name")} /></div>
            <div className="field"><label>{t.website}</label><input value={b.website} onChange={set("website")} placeholder="https://" /></div>
          </div>
          <div className="field"><label>{t.sector}</label><input value={b.sector} onChange={set("sector")} placeholder={t.sectorPh} /></div>
          <div className="field"><label>{t.offer}</label><textarea value={b.offer} onChange={set("offer")} placeholder={t.offerPh} /></div>
          <div className="field"><label>{t.tone}</label><input value={b.tone} onChange={set("tone")} placeholder={t.tonePh} /></div>
        </>
      )}

      {step === 1 && (
        <>
          <div className="field"><label>{t.audience}</label><textarea value={b.audience} onChange={set("audience")} placeholder={t.audiencePh} /></div>
          <div className="grid2">
            <div className="field"><label>{t.countries}</label><input value={b.countries} onChange={set("countries")} /></div>
            <div className="field"><label>{t.goal}</label>
              <select value={b.goal} onChange={set("goal")}>{goals.map((g) => <option key={g}>{g}</option>)}</select>
            </div>
            <div className="field"><label>{t.budget}</label><input type="number" min="0" value={b.monthlyBudget} onChange={set("monthlyBudget")} placeholder={t.budgetPh} /><span className="hint">{t.budgetHint}</span></div>
            <div className="field"><label>{t.reportTime}</label><input type="time" value={b.reportTime} onChange={set("reportTime")} /></div>
          </div>
        </>
      )}

      {step === 2 && (
        <>
          <div className="connect">
            <div><h3>{t.metaT}</h3><p>{t.metaD}</p></div>
            <label className="toggle"><input type="checkbox" checked={conn.meta} onChange={(e) => setConn({ ...conn, meta: e.target.checked })} /> {t.want}</label>
          </div>
          <div className="connect">
            <div><h3>{t.googleT}</h3><p>{t.googleD}</p></div>
            <label className="toggle"><input type="checkbox" checked={conn.google} onChange={(e) => setConn({ ...conn, google: e.target.checked })} /> {t.want}</label>
          </div>
          <p className="muted" style={{ fontSize: 13 }}>{t.note}</p>
        </>
      )}

      <div className="row-end">
        <button className="btn" onClick={() => setStep(step - 1)} disabled={step === 0 || saving}>{t.back}</button>
        {step < 2 ? (
          <button className="btn btn-primary" data-testid="next" onClick={() => setStep(step + 1)} disabled={step === 0 ? !(b.name.trim() && b.offer.trim()) : !b.goal.trim()}>{t.next}</button>
        ) : (
          <button className="btn btn-primary" data-testid="finish" onClick={finish} disabled={saving}>{saving ? t.saving : t.finish}</button>
        )}
      </div>
    </div>
  );
}
