import { cookies, headers } from "next/headers";
import { DICT, type Lang } from "./i18n";

export type Theme = "dark" | "light";

export async function getLang(): Promise<Lang> {
  const c = (await cookies()).get("aa_lang")?.value;
  if (c === "fr" || c === "en") return c;
  const al = (await headers()).get("accept-language") ?? "";
  return al.toLowerCase().startsWith("en") ? "en" : "fr";
}

export async function getTheme(): Promise<Theme> {
  return (await cookies()).get("aa_theme")?.value === "light" ? "light" : "dark";
}

export async function getDict() {
  const lang = await getLang();
  return { lang, t: DICT[lang] };
}
