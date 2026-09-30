/**
 * Simplified Chinese (zh) shared strings — Freak Circus Hub i18n
 *
 * Rules (docs/i18n-plan-v1.md + src/i18n/glossary.md):
 * - Character names, "Missing", Neko Bueno are NEVER translated.
 * - Numeric facts come from src/lib/site-facts.ts, never hardcoded here.
 */

export const ZH_STATUS_LABELS: Record<string, string> = {
  confirmed: "已确认",
  community_reported: "社区报告",
  unverified: "未证实",
  theory: "推测",
  outdated: "已过时",
};

export const ZH_LEGEND: { icon: string; label: string; desc: string }[] = [
  { icon: "✓", label: "已确认", desc: "由官方来源或游戏文件确认。" },
  { icon: "◐", label: "社区报告", desc: "来自玩家报告；未经独立核实。" },
  { icon: "△", label: "未证实", desc: "证据有限或存在矛盾。" },
  { icon: "🧠", label: "推测", desc: "社区的解读或猜想。" },
  { icon: "⏳", label: "已过时", desc: "在游戏旧版本中属实。" },
];

export const ZH_FOOTER_NOTE =
  "本页面与英文版使用同一份经核实的事实记录。";
