/**
 * Japanese (ja) shared strings — Freak Circus Hub i18n
 *
 * Rules (docs/i18n-plan-v1.md + src/i18n/glossary.md):
 * - Official game name stays "The Freak Circus"; generic references use ザ・フリーク・サーカス.
 * - Character names are katakana transliterations (ピエロ etc.);
 *   "Missing", Neko Bueno, itch.io are NEVER translated.
 * - Numeric facts come from src/lib/site-facts.ts, never hardcoded here.
 */

export const JA_STATUS_LABELS: Record<string, string> = {
  confirmed: "確認済み",
  community_reported: "コミュニティ報告",
  unverified: "未確認",
  theory: "理論",
  outdated: "旧版情報",
};

export const JA_LEGEND: { icon: string; label: string; desc: string }[] = [
  { icon: "✓", label: "確認済み", desc: "公式情報またはゲームデータで確認。" },
  { icon: "◐", label: "コミュニティ報告", desc: "プレイヤー報告に基づく。独立検証なし。" },
  { icon: "△", label: "未確認", desc: "証拠が限定的または矛盾している。" },
  { icon: "🧠", label: "理論", desc: "コミュニティの解釈・憶測。" },
  { icon: "⏳", label: "旧版情報", desc: "以前のバージョンでは正しかった。" },
];

export const JA_FOOTER_NOTE =
  "このページは英語版と同じ検証済みの事実セットを使用しています。";
