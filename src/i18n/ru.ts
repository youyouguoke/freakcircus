/**
 * Russian (ru) shared strings — Freak Circus Hub i18n
 *
 * Rules (docs/i18n-plan-v1.md + src/i18n/glossary.md):
 * - Character names, "Missing", Neko Bueno are NEVER translated.
 * - Numeric facts come from src/lib/site-facts.ts, never hardcoded here.
 */

export const RU_STATUS_LABELS: Record<string, string> = {
  confirmed: "Подтверждено",
  community_reported: "Сообщество сообщает",
  unverified: "Не проверено",
  theory: "Теория",
  outdated: "Устарело",
};

export const RU_LEGEND: { icon: string; label: string; desc: string }[] = [
  { icon: "✓", label: "Подтверждено", desc: "Подтверждено официальным источником или файлами игры." },
  { icon: "◐", label: "Сообщество сообщает", desc: "Сообщения игроков; независимой проверки нет." },
  { icon: "△", label: "Не проверено", desc: "Есть ограниченные или противоречивые данные." },
  { icon: "🧠", label: "Теория", desc: "Интерпретация или предположение сообщества." },
  { icon: "⏳", label: "Устарело", desc: "Было верно в старой версии игры." },
];

export const RU_FOOTER_NOTE =
  "Эта страница использует тот же реестр проверенных фактов, что и английская версия.";
