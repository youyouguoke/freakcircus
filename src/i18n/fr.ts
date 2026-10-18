/**
 * French (fr) shared strings — Freak Circus Hub i18n
 *
 * Rules (docs/i18n-plan-v1.md + src/i18n/glossary.md):
 * - Official game name stays "The Freak Circus"; generic references use le Freak Circus.
 * - Character names: Pierrot / Arlequin / le Docteur / le Bouffon / le Preneur de billets / Colombine;
 *   « Missing », Neko Bueno, itch.io are NEVER translated.
 * - Numeric facts come from src/lib/site-facts.ts, never hardcoded here.
 */

export const FR_STATUS_LABELS: Record<string, string> = {
  confirmed: "Confirmé",
  community_reported: "Rapport communautaire",
  unverified: "Non confirmé",
  theory: "Théorie",
  outdated: "Informations obsolètes",
};

export const FR_LEGEND: { icon: string; label: string; desc: string }[] = [
  { icon: "✓", label: "Confirmé", desc: "Vérifié via les informations officielles ou les données du jeu." },
  { icon: "◐", label: "Rapport communautaire", desc: "Basé sur des rapports de joueurs. Aucune vérification indépendante." },
  { icon: "△", label: "Non confirmé", desc: "Preuves limitées ou contradictoires." },
  { icon: "🧠", label: "Théorie", desc: "Interprétations et spéculations de la communauté." },
  { icon: "⏳", label: "Informations obsolètes", desc: "Exact dans une version précédente." },
];

export const FR_FOOTER_NOTE =
  "Cette page utilise le même ensemble de faits vérifiés que la version anglaise.";
