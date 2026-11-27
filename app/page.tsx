import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Network } from "@/components/Network";
import { AGENTS, COORDINATOR } from "@/lib/agents";
import { currentUser } from "@/lib/session";

export default async function Home() {
  const user = await currentUser();
  return (
    <>
      <Nav authed={!!user} />
      <main>
        <section className="hero wrap">
          <div className="eyebrow">Meta Ads · Google Ads · Pilotage par IA</div>
          <h1>
            Vos campagnes publicitaires,<br />
            <span className="accent">gérées par une équipe d&apos;agents.</span>
          </h1>
          <p className="lead">
            Créez votre compte, décrivez votre activité et connectez vos comptes publicitaires.
            Cinq agents spécialisés lancent, surveillent et optimisent vos pubs. Un coordinateur
            vous envoie un rapport chaque matin.
          </p>
          <div className="hero-ctas">
            <Link href={user ? "/espace" : "/inscription"} className="btn btn-primary btn-lg">
              {user ? "Ouvrir mon espace" : "Créer mon compte gratuitement"}
            </Link>
            <a href="#fonctionnement" className="btn btn-lg">Voir comment ça marche</a>
          </div>
          <div className="hero-meta">
            <span><b>5</b> agents spécialisés</span>
            <span><b>1</b> coordinateur</span>
            <span><b>7h00</b> rapport quotidien</span>
            <span><b>0 €</b> dépensé sans votre accord</span>
          </div>
        </section>

        <section className="wrap" style={{ marginTop: 20 }}>
          <div className="preview-frame">
            <div className="board preview-board">
              <div className="col">
                <MiniAgent n="01" name="Stratégie" color="#6f9bff" stats={[["Audiences", "12"], ["Angles", "8"], ["Budget/j", "40€"]]} lines={[["Similaires acheteurs 1 %", "91"], ["Visiteurs du site", "88"]]} />
                <MiniAgent n="02" name="Créas" color="#f2b45a" stats={[["Idées", "18"], ["Brouillons", "9"], ["Validées", "6"]]} lines={[["Vidéo 9:16", "CTR 2,8 %"], ["Carrousel", "CTR 2,1 %"]]} />
              </div>
              <div className="network-card center-col"><Network compact /></div>
              <div className="col">
                <MiniAgent n="04" name="Optimisation" color="#f27a8a" stats={[["Annonces", "24"], ["Coupées", "6"], ["ROAS", "3.4"]]} lines={[["Pause : image 1:1", "−12 €/j"], ["Hausse : vidéo 9:16", "+20 %"]]} />
                <MiniAgent n="05" name="Tunnel" color="#a78bfa" stats={[["Visites", "1,2k"], ["Panier", "6,1%"], ["Achat", "2,3%"]]} lines={[["Pixel page merci", "à corriger"], ["Vitesse mobile", "OK"]]} />
              </div>
            </div>
          </div>
          <p className="demo-tag" style={{ marginTop: 10 }}>aperçu de l&apos;espace client · données de démonstration</p>
        </section>

        <section id="fonctionnement" className="section wrap">
          <div className="eyebrow">Fonctionnement</div>
          <h2>Trois étapes, ensuite les agents prennent le relais.</h2>
          <p className="sub">Vous ne donnez jamais vos mots de passe. Les comptes publicitaires se connectent par les accès officiels de Meta et Google, et vous pouvez les retirer à tout moment.</p>
          <div className="steps">
            <div className="step"><div className="n">01</div><h3>Créez votre compte</h3><p>Un e-mail et un mot de passe. Votre espace est prêt en dix secondes.</p></div>
            <div className="step"><div className="n">02</div><h3>Briefez votre équipe</h3><p>Votre offre, vos clients, vos pays, votre objectif et votre budget mensuel maximum. Puis connectez Meta et Google.</p></div>
            <div className="step"><div className="n">03</div><h3>Les agents travaillent</h3><p>Ils préparent les annonces, lancent après votre feu vert, optimisent chaque jour et vous rendent compte chaque matin.</p></div>
          </div>
        </section>

        <section id="agents" className="section wrap">
          <div className="eyebrow">L&apos;équipe</div>
          <h2>Chaque agent a un seul métier.</h2>
          <p className="sub">Ils partagent les mêmes données et se passent le travail. Au-dessus d&apos;eux, le coordinateur arbitre et vous tient informé.</p>
          <div className="agents-list">
            <div className="agent-mini coord">
              <span className="badge" style={{ background: "#b9ceff" }}>★</span>
              <div><h3>{COORDINATOR.name}</h3><p>{COORDINATOR.role}</p></div>
            </div>
            {AGENTS.map((a) => (
              <div className="agent-mini" key={a.id}>
                <span className="badge" style={{ background: a.color }}>{a.n}</span>
                <div><h3>{a.name}</h3><p>{a.role}</p></div>
              </div>
            ))}
          </div>
        </section>

        <section className="section wrap">
          <div className="eyebrow">Vous gardez la main</div>
          <h2>Rien ne part sans vous.</h2>
          <p className="sub">Les agents proposent, vous validez. Les règles sont écrites noir sur blanc et modifiables.</p>
          <div className="trust">
            <div className="item"><h3>Plafond de budget</h3><p>Vous fixez un montant mensuel maximum. Aucun agent ne peut le dépasser.</p></div>
            <div className="item"><h3>Validation des lancements</h3><p>Chaque nouvelle campagne et chaque hausse de budget passe par « À valider » dans votre espace.</p></div>
            <div className="item"><h3>Accès officiels</h3><p>Connexion via les accès sécurisés de Meta et Google. Vous révoquez l&apos;accès en un clic.</p></div>
            <div className="item"><h3>Rapport chaque matin</h3><p>Une page : ce qui a été fait, les résultats, ce qui bloque et ce qui attend votre décision.</p></div>
          </div>
        </section>

        <section className="section wrap">
          <div className="cta-band">
            <h2 style={{ marginTop: 0 }}>Prêt à confier vos pubs à l&apos;équipe ?</h2>
            <p className="muted" style={{ marginBottom: 24 }}>Création du compte gratuite. Aucune carte demandée.</p>
            <Link href={user ? "/espace" : "/inscription"} className="btn btn-primary btn-lg">
              {user ? "Ouvrir mon espace" : "Créer mon compte"}
            </Link>
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="wrap">
          <span>© {new Date().getFullYear()} AutoAds</span>
          <span>Version de prévisualisation</span>
        </div>
      </footer>
    </>
  );
}

function MiniAgent({ n, name, color, stats, lines }: { n: string; name: string; color: string; stats: [string, string][]; lines: [string, string][] }) {
  return (
    <div className="agent">
      <div className="agent-top">
        <div className="agent-title"><span className="badge" style={{ background: color }}>{n}</span>{name}</div>
        <span className="status">actif</span>
      </div>
      <div className="tiles">
        {stats.map(([k, v]) => (
          <div className="tile" key={k}><div className="k">{k}</div><div className="v">{v}</div></div>
        ))}
      </div>
      <ul className="list">
        {lines.map(([t, v]) => <li key={t}><span className="muted">{t}</span><span className="score">{v}</span></li>)}
      </ul>
    </div>
  );
}
