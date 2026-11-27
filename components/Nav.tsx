import Link from "next/link";
import { Brand } from "./Logo";
import { Prefs } from "./Prefs";
import { getDict, getTheme } from "@/lib/prefs";

export async function Nav({ authed = false }: { authed?: boolean }) {
  const { lang, t } = await getDict();
  const theme = await getTheme();
  return (
    <header className="nav">
      <div className="wrap">
        <Link href="/"><Brand /></Link>
        <nav className="nav-links">
          {authed ? (
            <>
              <Link href="/espace" className="muted hide-sm">{t.nav.mySpace}</Link>
              <form action="/api/auth/logout" method="post">
                <button className="btn" type="submit">{t.nav.logout}</button>
              </form>
            </>
          ) : (
            <>
              <a href="/#fonctionnement" className="muted hide-sm">{t.nav.how}</a>
              <a href="/#agents" className="muted hide-sm">{t.nav.agents}</a>
              <Link href="/connexion" className="muted hide-sm">{t.nav.login}</Link>
              <Link href="/inscription" className="btn btn-primary">{t.nav.signup}</Link>
            </>
          )}
          <Prefs lang={lang} theme={theme} labels={t.nav} />
        </nav>
      </div>
    </header>
  );
}
