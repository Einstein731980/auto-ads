"use client";
import { useState } from "react";
import Link from "next/link";
import type { Dict } from "@/lib/i18n";

export function AuthForm({ mode, t }: { mode: "signup" | "login"; t: Dict["auth"] }) {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const res = await fetch(`/api/auth/${mode}`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(data) });
    const json = await res.json().catch(() => ({}));
    if (!res.ok) { setError(json.error ?? t.error); setLoading(false); return; }
    window.location.href = json.next ?? "/espace";
  }

  const signup = mode === "signup";
  return (
    <div className="panel glow card">
      <h1>{signup ? t.signupTitle : t.loginTitle}</h1>
      <p className="sub">{signup ? t.signupSub : t.loginSub}</p>
      {error && <div className="error">{error}</div>}
      <form onSubmit={onSubmit}>
        {signup && (
          <div className="field"><label htmlFor="name">{t.name}</label><input id="name" name="name" autoComplete="name" required /></div>
        )}
        <div className="field"><label htmlFor="email">{t.email}</label><input id="email" name="email" type="email" autoComplete="email" required /></div>
        <div className="field">
          <label htmlFor="password">{t.password}</label>
          <input id="password" name="password" type="password" minLength={signup ? 8 : undefined} autoComplete={signup ? "new-password" : "current-password"} required />
          {signup && <span className="hint">{t.pwHint}</span>}
        </div>
        <button className="btn btn-primary" style={{ width: "100%", marginTop: 6 }} disabled={loading} data-testid="submit">
          {loading ? t.wait : signup ? t.signupBtn : t.loginBtn}
        </button>
      </form>
      <div className="switch">
        {signup ? <>{t.have} <Link href="/connexion">{t.haveLink}</Link></> : <>{t.no} <Link href="/inscription">{t.noLink}</Link></>}
      </div>
    </div>
  );
}
