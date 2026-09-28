/**
 * Spanish (es) shared strings — Freak Circus Hub i18n
 *
 * Rules (docs/i18n-plan-v1.md + src/i18n/glossary.md):
 * - Character names, "Missing", Neko Bueno are NEVER translated.
 * - Numeric facts come from src/lib/site-facts.ts, never hardcoded here.
 */

export const ES_STATUS_LABELS: Record<string, string> = {
  confirmed: "Verificado",
  community_reported: "Reportado por la comunidad",
  unverified: "Sin verificar",
  theory: "Teoría",
  outdated: "Desactualizado",
};

export const ES_LEGEND: { icon: string; label: string; desc: string }[] = [
  { icon: "✓", label: "Verificado", desc: "Confirmado por fuente oficial o archivos del juego." },
  { icon: "◐", label: "Reportado por la comunidad", desc: "Reportes de jugadores; sin verificación independiente." },
  { icon: "△", label: "Sin verificar", desc: "Existe evidencia limitada o contradictoria." },
  { icon: "🧠", label: "Teoría", desc: "Interpretación o especulación de la comunidad." },
  { icon: "⏳", label: "Desactualizado", desc: "Era cierto en una versión anterior del juego." },
];

export const ES_FOOTER_NOTE =
  "Esta página comparte el mismo registro de hechos verificados que la versión en inglés.";
