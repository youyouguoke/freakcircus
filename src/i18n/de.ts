/**
 * German (de) shared strings — Freak Circus Hub i18n
 *
 * Rules (docs/i18n-plan-v1.md + src/i18n/glossary.md):
 * - Character names, "Missing", Neko Bueno are NEVER translated.
 * - Numeric facts come from src/lib/site-facts.ts, never hardcoded here.
 */

export const DE_STATUS_LABELS: Record<string, string> = {
  confirmed: "Bestätigt",
  community_reported: "Community-Bericht",
  unverified: "Unbestätigt",
  theory: "Theorie",
  outdated: "Veraltet",
};

export const DE_LEGEND: { icon: string; label: string; desc: string }[] = [
  { icon: "✓", label: "Bestätigt", desc: "Durch offizielle Quellen oder Spieldateien bestätigt." },
  { icon: "◐", label: "Community-Bericht", desc: "Aus Spielerberichten; nicht unabhängig verifiziert." },
  { icon: "△", label: "Unbestätigt", desc: "Begrenzte oder widersprüchliche Belege." },
  { icon: "🧠", label: "Theorie", desc: "Interpretation oder Spekulation der Community." },
  { icon: "⏳", label: "Veraltet", desc: "Stimmte in einer früheren Version des Spiels." },
];

export const DE_FOOTER_NOTE =
  "Diese Seite nutzt denselben verifizierten Faktensatz wie die englische Version.";
