/**
 * Vietnamese (vi) shared strings — Freak Circus Hub i18n
 *
 * Rules (docs/i18n-plan-v1.md + src/i18n/glossary.md):
 * - Official game name stays "The Freak Circus"; generic references use "Freak Circus".
 * - Character names stay EN: Pierrot / Harlequin / Doctor / Jester / Ticket Taker / Columbina
 *   (no official vi localization); "Missing", Neko Bueno, itch.io are NEVER translated.
 * - Numeric facts come from src/lib/site-facts.ts, never hardcoded here.
 */

export const VI_STATUS_LABELS: Record<string, string> = {
  confirmed: "Đã xác nhận",
  community_reported: "Cộng đồng báo cáo",
  unverified: "Chưa xác minh",
  theory: "Thuyết",
  outdated: "Thông tin cũ",
};

export const VI_LEGEND: { icon: string; label: string; desc: string }[] = [
  { icon: "✓", label: "Đã xác nhận", desc: "Đã kiểm chứng qua thông tin chính thức hoặc dữ liệu trong game." },
  { icon: "◐", label: "Cộng đồng báo cáo", desc: "Dựa trên báo cáo từ cộng đồng. Chưa có xác minh độc lập." },
  { icon: "△", label: "Chưa xác minh", desc: "Bằng chứng hạn chế hoặc mâu thuẫn." },
  { icon: "🧠", label: "Thuyết", desc: "Các cách diễn giải và suy đoán của cộng đồng." },
  { icon: "⏳", label: "Thông tin cũ", desc: "Đúng trong phiên bản trước." },
];

export const VI_FOOTER_NOTE =
  "Trang này sử dụng cùng một bộ dữ kiện đã xác minh với phiên bản tiếng Anh.";
