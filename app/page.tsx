import Link from "next/link";
import { Nav } from "@/components/Nav";
import { AgentHub } from "@/components/AgentHub";
import { AgentBoard } from "@/components/AgentBoard";
import { Icon } from "@/components/Icon";
import { currentUser } from "@/lib/session";
import { getDict } from "@/lib/prefs";

export default async function Home() {
  const [user, { t }] = await Promise.all([currentUser(), getDict()]);
  const h = t.home;
  const names = Object.fromEntries(Object.entries(t.agents).map(([k, v]) => [k, v.name]));
  const benefitIcons = ["target", "clock", "coin", "rocket", "trophy"];
  const trustIcons = ["shield", "check", "key", "mail"];

  return (
    <>
      <Nav authed={!!user} />
      <main>
        <section className="hero wrap">
          <div className="eyebrow">{h.eyebrow}</div>
          <h1>{h.h1a}<br /><span className="h-accent">{h.h1b}</span></h1>
          <p className="lead">{h.lead}</p>
          <div className="hero-ctas">
            <Link href={user ? "/espace" : "/inscription"} className="btn btn-primary btn-lg">{user ? h.ctaOpen : h.ctaSignup}</Link>
            <a href="#fonctionnement" className="btn btn-lg">{h.ctaHow}</a>
          </div>
          <div className="hero-meta">{h.meta.map(([b, s]) => <span key={s}><b>{b}</b>{s}</span>)}</div>
        </section>

        <section className="wrap">
          <div className="panel glow preview">
            <AgentBoard board={h.board} names={names} coordinator={t.agents.coordinateur.name} />
          </div>
          <p className="preview-tag">{h.previewTag}</p>
        </section>

        <section id="fonctionnement" className="section wrap">
          <div className="eyebrow">{h.how.eyebrow}</div>
          <h2>{h.how.title}</h2>
          <p className="sub">{h.how.sub}</p>
          <div className="steps">
            {h.how.steps.map(([title, d], i) => (
              <div className="panel step" key={title}><div className="n">0{i + 1}</div><h3>{title}</h3><p>{d}</p></div>
            ))}
          </div>
        </section>

        <section id="agents" className="section wrap">
          <div className="center">
            <div className="eyebrow">{h.team.eyebrow}</div>
            <h2>{h.team.title}</h2>
            <p className="sub">{h.team.sub}</p>
          </div>
          <AgentHub agents={t.agents} center={h.team.center} centerSub={h.team.centerSub} hint={h.team.hint} />
          <div className="panel benefits">
            {h.benefits.map(([b, s], i) => (
              <div className="benefit" key={b}><span className="ic"><Icon name={benefitIcons[i]} size={30} stroke={1.6} /></span><b>{b}</b><span>{s}</span></div>
            ))}
          </div>
        </section>

        <section className="section wrap">
          <div className="eyebrow">{h.trust.eyebrow}</div>
          <h2>{h.trust.title}</h2>
          <p className="sub">{h.trust.sub}</p>
          <div className="trust">
            {h.trust.items.map(([title, d], i) => (
              <div className="panel item" key={title}><span className="ic"><Icon name={trustIcons[i]} /></span><div><h3>{title}</h3><p>{d}</p></div></div>
            ))}
          </div>
        </section>

        <section className="section wrap">
          <div className="panel glow cta-band">
            <h2 style={{ marginTop: 0 }}>{h.cta.title}</h2>
            <p className="muted" style={{ marginBottom: 24 }}>{h.cta.sub}</p>
            <Link href={user ? "/espace" : "/inscription"} className="btn btn-primary btn-lg">{user ? h.ctaOpen : h.cta.btn}</Link>
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="wrap"><span>© {new Date().getFullYear()} AutoAds</span><span>{h.footer}</span></div>
      </footer>
    </>
  );
}
