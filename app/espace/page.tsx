import { redirect } from "next/navigation";
import { Nav } from "@/components/Nav";
import { Network } from "@/components/Network";
import { AGENTS } from "@/lib/agents";
import { currentUser } from "@/lib/session";

export const metadata = { title: "Mon espace · AutoAds" };
export const dynamic = "force-dynamic";

const A = Object.fromEntries(AGENTS.map((a) => [a.id, a]));

export default async function Espace() {
  const user = await currentUser();
  if (!user) redirect("/connexion");
  if (!user.business) redirect("/espace/demarrage");
  const b = user.business;
  const today = new Intl.DateTimeFormat("fr-BE", { weekday: "long", day: "numeric", month: "long", timeZone: "Europe/Brussels" }).format(new Date());
  const budget = Number(b.monthlyBudget) || 0;
  const connLabel = (s: string) => (s === "connected" ? <span className="pill ok">connecté</span> : s === "pending" ? <span className="pill warn">en attente</span> : <span className="pill">non connecté</span>);

  return (
    <>
      <Nav authed />
      <main className="dash">
        <div className="dash-head">
          <div className="kicker">AutoAds · espace de {b.name} · {today}</div>
          <h1>Le cerveau pub</h1>
          <div className="stats">
            <span><b>5</b> agents</span><span><b>1</b> coordinateur</span><span><b>15</b> tâches écrites</span>
            <span><b>{budget ? `${budget.toLocaleString("fr-BE")} €` : "—"}</b> plafond mensuel</span><span><b>{b.reportTime}</b> rapport</span>
          </div>
        </div>
        <div className="demo-banner"><b>Données de démonstration.</b> Les chiffres deviennent réels dès que vos comptes Meta et Google sont connectés. Aucune pub n&apos;est lancée pour l&apos;instant.</div>

        <div className="board">
          <div className="col">
            <AgentCard id="strategie" tiles={[["Audiences", "12"], ["Angles", "8"], ["Concurrents", "14"]]} skills>
              <div className="inner">
                <div className="inner-head">Audiences retenues <span className="mono">score · aujourd&apos;hui</span></div>
                <ul className="list">
                  <li>Intérêt : {b.sector || "votre secteur"}<span className="score">91</span></li>
                  <li>Visiteurs du site, 30 jours<span className="score">88</span></li>
                  <li>Similaires aux acheteurs 1 %<span className="score">82</span></li>
                  <li className="muted">Large, 25 à 54 ans<span className="score" style={{ color: "var(--dim)" }}>47</span></li>
                </ul>
              </div>
            </AgentCard>
            <AgentCard id="campagnes" tiles={[["Campagnes", "3"], ["Ensembles", "9"], ["Annonces", "24"]]} skills>
              <div className="inner" style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 12, alignItems: "center" }}>
                <div>
                  <div className="inner-head">Avant lancement <span className="mono">chaque fois</span></div>
                  {[["Brief validé", true], ["Pixel vérifié", true], ["Annonces relues", true], ["Budget sous le plafond", true], ["Votre feu vert", false]].map(([t, d]) => (
                    <div key={String(t)} className={`check ${d ? "done" : ""}`} style={{ marginBottom: 6 }}><span className="box" />{t}</div>
                  ))}
                </div>
                <Ring pct={80} />
              </div>
            </AgentCard>
          </div>

          <div className="col center-col">
            <div className="network-card"><Network /></div>
            <div className="coord-card">
              <div className="agent-top" style={{ marginBottom: 10 }}>
                <div className="agent-title"><span className="badge" style={{ background: "#b9ceff" }}>★</span>Coordinateur</div>
                <span className="pill blue">rapport {b.reportTime}</span>
              </div>
              <div style={{ fontSize: 14, lineHeight: 1.6 }}>
                Cette semaine : le brief de {b.name} est prêt, 12 audiences et 8 angles sont classés, 9 annonces attendent leur relecture.
                Prochaine étape : votre feu vert sur la campagne de test, puis connexion de Meta et Google.
              </div>
            </div>
          </div>

          <div className="col">
            <AgentCard id="creas" tiles={[["Idées", "18"], ["Brouillons", "9"], ["Validées", "6"]]} skills>
              <div className="idea"><span className="mono">ANGLE DU JOUR</span><div>{b.offer ? `« ${b.offer.split(/[.!?\n]/)[0].slice(0, 70)} »` : "« Le problème que vous réglez en une phrase »"}</div></div>
              <div className="adcards">
                {[["Vidéo 9:16", "#3d5fd6", "2,8 %"], ["Carrousel", "#b07a2a", "2,1 %"], ["Image 1:1", "#2f8a6a", "1,4 %"]].map(([t, c, ctr]) => (
                  <div className="adcard" key={t}><div className="thumb" style={{ background: `linear-gradient(135deg, ${c}, #151922)` }} /><div>{t}</div><div className="ctr">CTR {ctr}</div></div>
                ))}
              </div>
            </AgentCard>
            <AgentCard id="optimisation" tiles={[["Dépense/j", budget ? `${Math.round(budget / 30)}€` : "40€"], ["ROAS", "3.4"], ["Coupées", "6"]]} skills>
              <div className="inner">
                <div className="inner-head">Résultats, 14 jours <span className="mono">dépense · ventes</span></div>
                <div className="bars">
                  {[30, 42, 38, 55, 48, 60, 52, 66, 58, 72, 64, 78, 70, 84].map((h, i) => <span key={i} className={i % 2 ? "" : "b"} style={{ height: `${h}%` }} />)}
                </div>
              </div>
            </AgentCard>
          </div>
        </div>

        <div className="wide-row">
          <AgentCard id="tunnel" tiles={[["Visites", "1,2k"], ["Panier", "6,1%"], ["Achat", "2,3%"]]} skills>
            <div className="inner">
              <div className="inner-head">Parcours client <span className="mono">7 jours</span></div>
              <div className="funnel">
                {[["Clic sur l'annonce", "100 %", 100], ["Page vue", "84 %", 86], ["Ajout panier", "6,1 %", 58], ["Achat", "2,3 %", 36]].map(([t, v, w]) => (
                  <div key={String(t)} style={{ width: `${w}%` }}><span>{t}</span><span>{v}</span></div>
                ))}
              </div>
            </div>
          </AgentCard>
          <div className="agent" style={{ justifyContent: "center" }}>
            <div className="phone">
              <div className="notch" />
              <div className="date">{today}</div>
              <div className="clock">{b.reportTime}</div>
              <div style={{ fontWeight: 600, fontSize: 13, marginBottom: 6 }}>Rapport du matin</div>
              <div className="label" style={{ color: "var(--mint)" }}>● FAIT</div>
              <div className="row">6 annonces perdantes coupées</div>
              <div className="row">Budget déplacé vers la vidéo 9:16</div>
              <div className="label" style={{ color: "var(--amber)" }}>● BLOQUÉ</div>
              <div className="row">Pixel absent sur la page merci</div>
              <div className="label" style={{ color: "var(--blue)" }}>● À VOUS</div>
              <div className="row">1. Valider la campagne de test</div>
              <div className="row">2. Connecter Meta Ads</div>
            </div>
          </div>
          <div className="agent">
            <div className="editor">
              <div className="bar"><i /><i /><i /> taches / optimisation / regles-arret.md</div>
              <pre>
<span className="h"># Règles d&apos;arrêt</span>{"\n"}
<span className="c">Quand :</span> toutes les heures{"\n"}
1. Lire les résultats des annonces actives.{"\n"}
2. Si une annonce a dépensé 2x le coût cible{"\n"}   sans vente, la mettre en pause.{"\n"}
3. Si le ROAS dépasse 3 sur 3 jours,{"\n"}   proposer +20 % de budget.{"\n"}
4. Ne jamais dépasser {budget ? `${budget} €` : "le plafond"} par mois.{"\n"}
5. Tout changement va dans le rapport.
              </pre>
              <div className="foot">texte simple · 9 lignes · modifiable par vous</div>
            </div>
          </div>
        </div>

        <div className="bottom">
          <div className="agent">
            <div className="inner-head">Activité en direct <span className="mono">aujourd&apos;hui</span></div>
            <ul className="list feed">
              {[["07:00", "Rapport du matin envoyé"], ["06:42", "6 annonces mises en pause"], ["06:10", "Résultats d'hier importés"], ["Hier", "9 brouillons d'annonces écrits"], ["Hier", "Brief de " + b.name + " analysé"]].map(([t, s], i) => (
                <li key={i}><span className="t">{t}</span>{s}</li>
              ))}
            </ul>
          </div>
          <div className="agent">
            <div className="inner-head">À valider <span className="mono">2 en attente</span></div>
            <ul className="list">
              <li>Campagne de test, 15 €/jour<button className="approve" disabled title="Disponible après connexion des comptes">Valider</button></li>
              <li>9 textes d&apos;annonces<button className="approve" disabled title="Disponible après connexion des comptes">Relire</button></li>
              <li className="muted">Le reste est géré par l&apos;équipe.</li>
            </ul>
          </div>
          <div className="agent">
            <div className="inner-head">Outils connectés <span className="mono">{[user.connections.meta, user.connections.google].filter((s) => s === "connected").length} sur 4</span></div>
            <ul className="list tools">
              <li><span className="mono">meta</span>Facebook et Instagram Ads {connLabel(user.connections.meta)}</li>
              <li><span className="mono">google</span>Google Ads {connLabel(user.connections.google)}</li>
              <li><span className="mono">site</span>{b.website || "Votre site"} {b.website ? <span className="pill">déclaré</span> : <span className="pill">à ajouter</span>}</li>
              <li><span className="mono">e-mail</span>Rapport à {user.email} <span className="pill ok">actif</span></li>
            </ul>
          </div>
        </div>
        <p style={{ textAlign: "center", marginTop: 26 }}><a className="btn" href="/espace/demarrage">Modifier mon brief</a></p>
      </main>
    </>
  );
}

function AgentCard({ id, tiles, skills, children }: { id: string; tiles: [string, string][]; skills?: boolean; children?: React.ReactNode }) {
  const a = A[id];
  return (
    <div className="agent">
      <div className="agent-top">
        <div className="agent-title"><span className="badge" style={{ background: a.color }}>{a.n}</span>{a.name}</div>
        <span className="status">actif</span>
      </div>
      <div className="tiles">{tiles.map(([k, v]) => <div className="tile" key={k}><div className="k">{k}</div><div className="v">{v}</div></div>)}</div>
      <div className="demo-tag">données de démo</div>
      {children}
      {skills && <div className="chips" style={{ ["--chip" as string]: a.color }}>{a.skills.map((s) => <span className="chip" key={s}>{s}</span>)}</div>}
    </div>
  );
}

function Ring({ pct }: { pct: number }) {
  const r = 40, c = 2 * Math.PI * r;
  return (
    <svg className="ring" viewBox="0 0 96 96">
      <circle cx="48" cy="48" r={r} fill="none" stroke="#262c39" strokeWidth="7" />
      <circle cx="48" cy="48" r={r} fill="none" stroke="#6fe0b4" strokeWidth="7" strokeLinecap="round" strokeDasharray={`${(c * pct) / 100} ${c}`} transform="rotate(-90 48 48)" />
      <text x="48" y="55" textAnchor="middle" fontSize="22" fill="#e8ebf2" fontFamily="var(--font-doto)" fontWeight="900">{pct}%</text>
    </svg>
  );
}
