"use client";
import { useState } from "react";
import type { Business } from "@/lib/users";

type Props = { initial?: Business; firstName: string };

const EMPTY: Business = { name: "", website: "", sector: "", offer: "", audience: "", countries: "Belgique, France", goal: "Ventes en ligne", monthlyBudget: "", tone: "", reportTime: "07:00" };

export function Onboarding({ initial, firstName }: Props) {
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
    if (!res.ok) { setError(json.error ?? "Erreur à l'enregistrement."); setSaving(false); return; }
    window.location.href = json.next ?? "/espace";
  }

  const canNext0 = b.name.trim() && b.offer.trim();
  const canNext1 = b.goal.trim();

  return (
    <div className="onb">
      <div className="eyebrow">Démarrage · étape {step + 1} sur 3</div>
      <h1>{["Parlez-nous de votre activité", "Vos clients et votre objectif", "Connectez vos comptes publicitaires"][step]}</h1>
      <p className="muted">{[`Bienvenue ${firstName}. Ces informations servent de brief à toute l'équipe d'agents.`, "Les agents s'en servent pour choisir les audiences, les messages et la répartition du budget.", "Les connexions passent par les accès officiels de Meta et Google. Vous ne donnez jamais de mot de passe."][step]}</p>
      <div className="progress">{[0, 1, 2].map((i) => <span key={i} className={i <= step ? "on" : ""} />)}</div>
      {error && <div className="error">{error}</div>}

      {step === 0 && (
        <>
          <div className="grid2">
            <div className="field"><label>Nom de l&apos;entreprise *</label><input value={b.name} onChange={set("name")} /></div>
            <div className="field"><label>Site web</label><input value={b.website} onChange={set("website")} placeholder="https://" /></div>
          </div>
          <div className="field"><label>Secteur</label><input value={b.sector} onChange={set("sector")} placeholder="ex. e-commerce mode, coaching, restaurant…" /></div>
          <div className="field"><label>Ce que vous vendez *</label><textarea value={b.offer} onChange={set("offer")} placeholder="Produit ou service, prix, ce qui vous distingue." /></div>
          <div className="field"><label>Ton de marque</label><input value={b.tone} onChange={set("tone")} placeholder="ex. direct et chaleureux, premium, humoristique…" /></div>
        </>
      )}

      {step === 1 && (
        <>
          <div className="field"><label>Client idéal</label><textarea value={b.audience} onChange={set("audience")} placeholder="Âge, situation, problème qu'il veut régler, ce qui le fait acheter." /></div>
          <div className="grid2">
            <div className="field"><label>Pays ciblés</label><input value={b.countries} onChange={set("countries")} /></div>
            <div className="field"><label>Objectif principal *</label>
              <select value={b.goal} onChange={set("goal")}>
                <option>Ventes en ligne</option><option>Prospects (formulaires, appels)</option><option>Rendez-vous</option><option>Trafic en magasin</option><option>Notoriété</option>
              </select>
            </div>
            <div className="field"><label>Budget pub mensuel maximum (€)</label><input type="number" min="0" value={b.monthlyBudget} onChange={set("monthlyBudget")} placeholder="ex. 1500" /><span className="hint">Plafond que les agents ne dépasseront jamais.</span></div>
            <div className="field"><label>Heure du rapport quotidien</label><input type="time" value={b.reportTime} onChange={set("reportTime")} /></div>
          </div>
        </>
      )}

      {step === 2 && (
        <>
          <div className="connect">
            <div><h3>Meta Ads (Facebook et Instagram)</h3><p>Connexion officielle Meta. Disponible dès que la validation de l&apos;application par Meta est terminée.</p></div>
            <label className="toggle"><input type="checkbox" checked={conn.meta} onChange={(e) => setConn({ ...conn, meta: e.target.checked })} /> Je veux connecter</label>
          </div>
          <div className="connect">
            <div><h3>Google Ads</h3><p>Connexion officielle Google. Disponible dès que l&apos;accès développeur Google Ads est accordé.</p></div>
            <label className="toggle"><input type="checkbox" checked={conn.google} onChange={(e) => setConn({ ...conn, google: e.target.checked })} /> Je veux connecter</label>
          </div>
          <p className="muted" style={{ fontSize: 13 }}>Pendant la phase de prévisualisation, nous notons votre demande et vous prévenons dès que la connexion est ouverte. Votre espace fonctionne déjà avec des données de démonstration.</p>
        </>
      )}

      <div className="row-end">
        <button className="btn" onClick={() => setStep(step - 1)} disabled={step === 0 || saving}>Retour</button>
        {step < 2 ? (
          <button className="btn btn-primary" onClick={() => setStep(step + 1)} disabled={step === 0 ? !canNext0 : !canNext1}>Continuer</button>
        ) : (
          <button className="btn btn-primary" onClick={finish} disabled={saving}>{saving ? "Enregistrement…" : "Ouvrir mon espace"}</button>
        )}
      </div>
    </div>
  );
}
