"use client";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Icon } from "./Icon";

function setCookie(k: string, v: string) {
  document.cookie = `${k}=${v}; path=/; max-age=31536000; samesite=lax`;
}

export function Prefs({ lang, theme, labels }: { lang: "fr" | "en"; theme: "dark" | "light"; labels: { toLight: string; toDark: string; switchLang: string } }) {
  const router = useRouter();
  const [th, setTh] = useState(theme);
  const toggleTheme = () => {
    const next = th === "dark" ? "light" : "dark";
    setTh(next);
    document.documentElement.dataset.theme = next;
    setCookie("aa_theme", next);
  };
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("mousedown", close); document.removeEventListener("keydown", esc); };
  }, [open]);
  const pick = (l: "fr" | "en") => {
    setOpen(false);
    if (l === lang) return;
    setCookie("aa_lang", l);
    router.refresh();
  };
  const LANGS: ["fr" | "en", string][] = [["fr", "Français"], ["en", "English"]];
  return (
    <div className="prefs">
      <div className="lang-dd" ref={box}>
        <button className="lang-btn" onClick={() => setOpen(!open)} aria-haspopup="listbox" aria-expanded={open} aria-label={labels.switchLang} title={labels.switchLang} data-testid="lang-toggle">
          <span className="on">{lang.toUpperCase()}</span>
          <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true" className={open ? "chev up" : "chev"}><path d="M2 3.5 5 6.5 8 3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
        {open && (
          <ul className="lang-menu" role="listbox">
            {LANGS.map(([code, name]) => (
              <li key={code}>
                <button role="option" aria-selected={code === lang} className={code === lang ? "sel" : ""} onClick={() => pick(code)} data-testid={`lang-${code}`}>
                  <b>{code.toUpperCase()}</b><span>{name}</span>{code === lang && <i>✓</i>}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
      <button className="icon-btn" onClick={toggleTheme} aria-label={th === "dark" ? labels.toLight : labels.toDark} title={th === "dark" ? labels.toLight : labels.toDark}>
        <Icon name={th === "dark" ? "sun" : "moon"} size={18} />
      </button>
    </div>
  );
}
