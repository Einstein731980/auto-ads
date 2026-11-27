"use client";
import { useState } from "react";
import Link from "next/link";

export function AuthForm({ mode }: { mode: "signup" | "login" }) {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const res = await fetch(`/api/auth/${mode}`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(data),
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok) {
      setError(json.error ?? "Une erreur est survenue.");
      setLoading(false);
      return;
    }
    window.location.href = json.next ?? "/espace";
  }

  const signup = mode === "signup";
  return (
    <div className="card">
      <h1>{signup ? "Créer votre compte" : "Content de vous revoir"}</h1>
      <p className="sub">{signup ? "Votre équipe d'agents vous attend de l'autre côté." : "Connectez-vous à votre espace."}</p>
      {error && <div className="error">{error}</div>}
      <form onSubmit={onSubmit}>
        {signup && (
          <div className="field">
            <label htmlFor="name">Prénom et nom</label>
            <input id="name" name="name" autoComplete="name" required />
          </div>
        )}
        <div className="field">
          <label htmlFor="email">E-mail</label>
          <input id="email" name="email" type="email" autoComplete="email" required />
        </div>
        <div className="field">
          <label htmlFor="password">Mot de passe</label>
          <input id="password" name="password" type="password" minLength={signup ? 8 : undefined} autoComplete={signup ? "new-password" : "current-password"} required />
          {signup && <span className="hint">8 caractères minimum.</span>}
        </div>
        <button className="btn btn-primary" style={{ width: "100%", marginTop: 6 }} disabled={loading}>
          {loading ? "Un instant…" : signup ? "Créer mon compte" : "Se connecter"}
        </button>
      </form>
      <div className="switch">
        {signup ? <>Déjà un compte ? <Link href="/connexion">Se connecter</Link></> : <>Pas encore de compte ? <Link href="/inscription">Créer un compte</Link></>}
      </div>
    </div>
  );
}
