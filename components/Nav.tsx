import Link from "next/link";
import { Brand } from "./Logo";

export function Nav({ authed = false }: { authed?: boolean }) {
  return (
    <header className="nav">
      <div className="wrap">
        <Link href="/"><Brand /></Link>
        <nav className="nav-links">
          {authed ? (
            <>
              <Link href="/espace" className="muted">Mon espace</Link>
              <form action="/api/auth/logout" method="post">
                <button className="btn" type="submit">Se déconnecter</button>
              </form>
            </>
          ) : (
            <>
              <a href="/#fonctionnement" className="muted hide-sm">Fonctionnement</a>
              <a href="/#agents" className="muted hide-sm">Les agents</a>
              <Link href="/connexion" className="muted">Connexion</Link>
              <Link href="/inscription" className="btn btn-primary">Créer mon compte</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
