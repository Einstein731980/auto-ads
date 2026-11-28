import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Doto } from "next/font/google";
import { getLang, getTheme } from "@/lib/prefs";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jet = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jet" });
const doto = Doto({ subsets: ["latin"], weight: ["700", "900"], variable: "--font-doto" });

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  return lang === "en"
    ? { title: "AutoAds · Your ads run by a team of AI agents", description: "Connect your Meta and Google Ads accounts. A team of AI agents launches, manages and optimizes your campaigns, and reports to you every morning." }
    : { title: "AutoAds · Vos pubs pilotées par une équipe d'agents IA", description: "Connectez vos comptes Meta et Google Ads. Une équipe d'agents IA lance, gère et optimise vos campagnes, et vous envoie un rapport chaque matin." };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [lang, theme] = await Promise.all([getLang(), getTheme()]);
  return (
    <html lang={lang} data-theme={theme} className={`${inter.variable} ${jet.variable} ${doto.variable}`}>
      <body>{children}</body>
    </html>
  );
}
