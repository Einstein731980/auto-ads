import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Doto } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jet = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jet" });
const doto = Doto({ subsets: ["latin"], weight: ["700", "900"], variable: "--font-doto" });

export const metadata: Metadata = {
  title: "AutoAds · Vos pubs pilotées par une équipe d'agents IA",
  description: "Connectez vos comptes Meta et Google Ads. Une équipe d'agents IA lance, gère et optimise vos campagnes, et vous envoie un rapport chaque matin.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${inter.variable} ${jet.variable} ${doto.variable}`}>
      <body>{children}</body>
    </html>
  );
}
