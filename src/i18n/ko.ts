/**
 * Korean (ko) shared strings — Freak Circus Hub i18n
 *
 * Rules (docs/i18n-plan-v1.md + src/i18n/glossary.md):
 * - Official game name stays "The Freak Circus"; generic references use 더 프릭 서커스.
 * - Character names: 피에로 / 할리퀸 / 닥터 / 제스터 / 티켓 테이커 / 콜롬비나;
 *   "Missing", Neko Bueno, itch.io are NEVER translated.
 * - Numeric facts come from src/lib/site-facts.ts, never hardcoded here.
 */

export const KO_STATUS_LABELS: Record<string, string> = {
  confirmed: "확인됨",
  community_reported: "커뮤니티 보고",
  unverified: "미확인",
  theory: "이론",
  outdated: "구버전 정보",
};

export const KO_LEGEND: { icon: string; label: string; desc: string }[] = [
  { icon: "✓", label: "확인됨", desc: "공식 정보 또는 게임 데이터로 확인." },
  { icon: "◐", label: "커뮤니티 보고", desc: "플레이어 보고 기반. 독립 검증 없음." },
  { icon: "△", label: "미확인", desc: "증거가 제한적이거나 모순됨." },
  { icon: "🧠", label: "이론", desc: "커뮤니티의 해석·추측." },
  { icon: "⏳", label: "구버전 정보", desc: "이전 버전에서는 정확했음." },
];

export const KO_FOOTER_NOTE =
  "이 페이지는 영어판과 동일한 검증된 사실 세트를 사용합니다.";
