/**
 * Portuguese-BR (pt) shared strings — Freak Circus Hub i18n
 *
 * Rules (docs/i18n-plan-v1.md + src/i18n/glossary.md):
 * - Character names, "Missing", Neko Bueno are NEVER translated.
 * - Numeric facts come from src/lib/site-facts.ts, never hardcoded here.
 */

export const PT_STATUS_LABELS: Record<string, string> = {
  confirmed: "Confirmado",
  community_reported: "Relatado pela comunidade",
  unverified: "Não verificado",
  theory: "Teoria",
  outdated: "Desatualizado",
};

export const PT_LEGEND: { icon: string; label: string; desc: string }[] = [
  { icon: "✓", label: "Confirmado", desc: "Confirmado por fonte oficial ou pelos arquivos do jogo." },
  { icon: "◐", label: "Relatado pela comunidade", desc: "Relatos de jogadores; sem verificação independente." },
  { icon: "△", label: "Não verificado", desc: "Há evidência limitada ou contraditória." },
  { icon: "🧠", label: "Teoria", desc: "Interpretação ou especulação da comunidade." },
  { icon: "⏳", label: "Desatualizado", desc: "Era verdade em uma versão anterior do jogo." },
];

export const PT_FOOTER_NOTE =
  "Esta página usa o mesmo registro de fatos verificados da versão em inglês.";
