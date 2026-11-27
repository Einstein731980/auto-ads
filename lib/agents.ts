export type Agent = {
  id: string;
  n: string;
  name: string;
  role: string;
  color: string;
  skills: string[];
};

export const AGENTS: Agent[] = [
  { id: "strategie", n: "01", name: "Stratégie", role: "Analyse votre offre, vos concurrents et vos clients pour choisir les audiences, les angles et la répartition du budget.", color: "#6f9bff", skills: ["audit-offre", "audiences", "plan-budget"] },
  { id: "creas", n: "02", name: "Créas", role: "Écrit les accroches et les textes d'annonces, prépare les visuels et les scripts vidéo, puis les décline par format.", color: "#f2b45a", skills: ["angle-vers-script", "textes-annonces", "declinaisons"] },
  { id: "campagnes", n: "03", name: "Campagnes", role: "Monte les campagnes Meta et Google : structure, ciblages, budgets, suivi des conversions. Rien ne part sans votre accord.", color: "#6fe0b4", skills: ["lancement-meta", "lancement-google", "controle-avant-envoi"] },
  { id: "optimisation", n: "04", name: "Optimisation", role: "Surveille les chiffres toutes les heures, coupe les annonces qui perdent, renforce celles qui gagnent, dans vos plafonds.", color: "#f27a8a", skills: ["regles-arret", "realloc-budget", "tests-ab"] },
  { id: "tunnel", n: "05", name: "Tunnel", role: "Vérifie la page d'arrivée, le pixel et le parcours jusqu'à l'achat, et propose les corrections qui font perdre des ventes.", color: "#a78bfa", skills: ["audit-landing", "suivi-pixel", "relances"] },
];

export const COORDINATOR = {
  name: "Coordinateur",
  role: "Répartit le travail entre les agents, arbitre les priorités et vous envoie chaque matin un rapport d'une page : ce qui a été fait, ce qui bloque, ce qu'il faut valider.",
};
