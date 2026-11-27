"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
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
  const toggleLang = () => {
    setCookie("aa_lang", lang === "fr" ? "en" : "fr");
    router.refresh();
  };
  return (
    <div className="prefs">
      <button className="lang-btn" onClick={toggleLang} aria-label={labels.switchLang} title={labels.switchLang}>
        <span className={lang === "fr" ? "on" : "off"}>FR</span><span className="off">/</span><span className={lang === "en" ? "on" : "off"}>EN</span>
      </button>
      <button className="icon-btn" onClick={toggleTheme} aria-label={th === "dark" ? labels.toLight : labels.toDark} title={th === "dark" ? labels.toLight : labels.toDark}>
        <Icon name={th === "dark" ? "sun" : "moon"} size={18} />
      </button>
    </div>
  );
}
