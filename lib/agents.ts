export type AgentId = "strategie" | "creas" | "campagnes" | "optimisation" | "tunnel";

export type Agent = { id: AgentId; n: string; color: string; icon: string; skills: string[] };

export const AGENTS: Agent[] = [
  { id: "strategie", n: "01", color: "#5b8cff", icon: "target", skills: ["audit-offre", "audiences", "plan-budget"] },
  { id: "creas", n: "02", color: "#f5b453", icon: "spark", skills: ["angle-vers-script", "textes-annonces", "declinaisons"] },
  { id: "campagnes", n: "03", color: "#34d8a4", icon: "rocket", skills: ["lancement-meta", "lancement-google", "controle-avant-envoi"] },
  { id: "optimisation", n: "04", color: "#f2708a", icon: "chart", skills: ["regles-arret", "realloc-budget", "tests-ab"] },
  { id: "tunnel", n: "05", color: "#a77bff", icon: "funnel", skills: ["audit-landing", "suivi-pixel", "relances"] },
];
