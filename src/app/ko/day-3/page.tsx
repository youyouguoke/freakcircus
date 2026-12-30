import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import Day3Subscribe from "@/components/Day3Subscribe";
import { KO_FOOTER_NOTE } from "@/i18n/ko";
import { CURRENT_VERSION, ENDINGS_PLANNED, RELEASED_DAYS_LABEL } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "더 프릭 서커스 3일차 출시 추적기 — 공식 발표 없음 (검증됨) | 한국어",
  description:
    "The Freak Circus 3일차 검증 추적기: 공식 출시일 발표 없음, 공개 빌드 없음. 공식 출처 대비 마지막 검증 — 확인된 업데이트, 루머 반박, 공식 소식 확인처.",
  keywords: [
    "The Freak Circus 3일차 출시일",
    "Freak Circus v0.3",
    "3일차 출시",
    "Freak Circus 업데이트",
    "3일차 확인",
    "Freak Circus 개발",
    "3일차 상태",
    "Freak Circus 로드맵",
  ],
  openGraph: {
    title: "더 프릭 서커스 3일차 출시 추적기 — 공식 발표 없음 (검증됨)",
    description:
      "The Freak Circus 3일차 검증 추적기: 공식 출시일 발표 없음, 공개 빌드 없음. 확인된 업데이트, 루머 반박, 공식 소식 확인처.",
    type: "article",
    url: "https://freak-circus.com/ko/day-3",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "더 프릭 서커스 3일차 출시 추적기 — 공식 발표 없음 (검증됨)",
    description:
      "The Freak Circus 3일차 검증 추적기: 공식 출시일 발표 없음, 공개 빌드 없음. 확인된 업데이트, 루머 반박, 공식 소식 확인처.",
  },
  alternates: {
    canonical: "https://freak-circus.com/ko/day-3",
  },
};

const LAST_VERIFIED = "2026-12-30";

/* 검증 상태 배지: 전 사이트 통일 분류 (src/lib/site-facts 기준) */
const badge = {
  confirmed: "bg-primary/15 text-primary border-primary/40",
  unknown: "bg-surface-container text-on-surface-variant border-outline/30",
  unverified: "bg-blood/10 text-blood border-blood/40",
  theory: "bg-tertiary/10 text-tertiary border-tertiary/40",
} as const;

type BadgeKind = keyof typeof badge;

function StatusBadge({ kind, children }: { kind: BadgeKind; children: React.ReactNode }) {
  return (
    <span className={`font-[JetBrains_Mono] text-[11px] px-2 py-0.5 border whitespace-nowrap ${badge[kind]}`}>
      {children}
    </span>
  );
}

const faqData = [
  {
    q: "더 프릭 서커스 3일차 출시일은 언제인가요?",
    a: "공식 출시일은 아직 발표되지 않았습니다. 개발자는 구체적인 날짜, 베타 테스트 기간, 플레이 가능한 3일차 빌드를 제공한 적이 없습니다.",
  },
  {
    q: "3일차는 확정된 건가요?",
    a: "3일차는 활발히 개발 중입니다 — 개발자의 공식 로드맵과 주간 블로그 업데이트로 확인됩니다. 다만 '개발 중'은 '출시됨' 또는 '날짜 발표'와 같은 의미가 아닙니다.",
  },
  {
    q: "3일차 베타가 있나요?",
    a: "비공개 베타가 진행 중입니다: 개발자는 2026년 10월 29일에 첫 베타 테스트가 시작되었다고 확인했고, 2026년 10월 30일 주간 업데이트에는 베타 각 부분을 수정하는 작업이 설명되어 있습니다. 공개 베타 모집, 테스트 기간, 빌드는 없습니다.",
  },
  {
    q: "지금 3일차를 플레이할 수 있나요?",
    a: `아니요. 공개된 3일차 빌드, 베타, 얼리 액세스는 없습니다. 현재 공개 버전은 ${CURRENT_VERSION}입니다. 3일차 다운로드, APK, 유출 빌드를 제공한다고 주장하는 사이트는 모두 미검증이며 잠재적으로 안전하지 않습니다.`,
  },
  {
    q: "내 세이브가 3일차로 이어지나요?",
    a: "개발자는 세이브 호환성 세부 사항을 확인하지 않았습니다. 일반적인 비주얼 노벨 사례에 비추어 세이브가 이어질 수는 있지만, 보장되지는 않습니다.",
  },
  {
    q: "3일차에는 어떤 콘텐츠가 포함되나요?",
    a: "공식 콘텐츠 목록은 발표되지 않았습니다. 커뮤니티에서는 새 엔딩, 확장된 캐릭터 루트, 티켓 테이커 스토리라인 등을 추측하지만, 이 중 확정된 것은 없습니다.",
  },
  {
    q: "YouTube의 3일차 영상이 진짜인가요?",
    a: "아니요. 마지막 검증 기준으로 공개된 3일차 빌드는 존재하지 않습니다. 3일차 콘텐츠, 유출, 잠금 해제 장면을 보여준다는 YouTube 영상은 조작되었거나, 모드이거나, 추측성 콘텐츠입니다.",
  },
  {
    q: "3일차를 기다리는 동안 무엇을 해야 하나요?",
    a: `현재 ${CURRENT_VERSION} 빌드를 플레이하세요. 현재 빌드에는 확인된 엔딩 1개(Missing)가 있습니다. 개발자는 추가 엔딩 ${ENDINGS_PLANNED}개를 계획 중이지만 아직 구현되지 않았습니다. 설정 아카이브를 읽고, 모든 중요한 선택 전에 세이브하세요.`,
  },
];

/* 릴리스 상태 표: 항목/상태/근거 */
const releaseStatusRows: { item: string; kind: BadgeKind; status: string; note: string }[] = [
  { item: "3일차 출시일", kind: "unknown", status: "발표 없음", note: "개발자가 어떤 시점에도 날짜를 밝힌 적 없음" },
  { item: "플레이 가능한 공개 빌드", kind: "unknown", status: "없음", note: `itch.io는 여전히 ${CURRENT_VERSION}(${RELEASED_DAYS_LABEL})를 제공` },
  { item: "공식 출시 발표", kind: "unknown", status: "없음", note: "공식 채널에 출시 포스트 없음" },
  { item: "개발 진행", kind: "confirmed", status: "Day 3 베타 테스트 중 (2026년 10월부터)", note: "베타 시작 포스트 2026-10-29 + 주간 업데이트 2026-11-27(한 루트의 영상·대사·사운드 연동, 추가 엔딩 1개 완성) + 2026-12-11 프로그래밍 진행(프로그래밍 기준 절반 근접) + 2026-12-19 전체 진행 업데이트(업데이트가 실제로 절반 완료 — 모두 정상 작동, 남은 아트 소량; 배드 엔딩 2개 포함)" },
  { item: "공개 베타", kind: "unknown", status: "불가", note: "비공개 베타만 진행; 모집이나 테스트 기간 발표 없음" },
  { item: "'챕터 3' 사용 가능 여부", kind: "unknown", status: "미확인", note: "'챕터 3'은 커뮤니티가 같은 3일차 업데이트를 부르는 이름" },
];

const officiallyConfirmed = [
  "이 업데이트는 유일한 창작자가 활발히 개발 중입니다(개발자 캐논 명확화 포스트, 2026-10-05).",
  "업데이트 스크립트는 완성되었습니다; 남은 작업은 프로그래밍과 아트입니다(로드맵 + 2026년 중반 이후 주간 업데이트).",
  "비공개 베타가 진행 중입니다: 첫 베타 테스트는 2026-10-29 이전에 시작되었고, 2026-10-30 주간 업데이트는 베타 각 부분의 정확성과 연출 수정에 사용되었습니다(공식 포스트, 2026-10-29 / 2026-10-30).",
  "3일차 베타는 업데이트 예정 콘텐츠의 대략 30–40%를 다룹니다 — 개발자 자신의 범위 추정치이며 일정이 아닙니다(주간 업데이트, 2026-10-16).",
  "개발자는 올해 안에 업데이트를 출시하고 싶어 하지만, 날짜를 약속할 수 없다고 명시했습니다(공식 AMA, 2026-08-28).",
  `현재 공개 빌드는 ${CURRENT_VERSION}이며 확인된 엔딩 1개(Missing)를 포함합니다; 추가 엔딩 ${ENDINGS_PLANNED}개는 계획되었지만 아직 구현되지 않았습니다(공식 FAQ 계획 + 게임 내 검증).`,
  "공식 블로그와 공식 소셜 미디어만 캐논 확인으로 인정되며, 관리자 개인 블로그는 해당하지 않습니다(개발자 성명, 2026-10-05).",
];

/* 잘못된 정보 감시: 주장에 증거를 제시하며 어떤 웹사이트도 지목하지 않음 */
const misinformationWatch = [
  {
    claim: "'3일차 풀 다운로드' 또는 3일차 APK 파일",
    evidence: `공개된 3일차 빌드는 존재하지 않습니다; 유일한 합법 배포처는 공식 itch.io 페이지이며, 여기서는 여전히 ${CURRENT_VERSION}를 제공합니다(${LAST_VERIFIED} 확인). 무단 복제본에는 흔히 애드웨어가 번들되어 있습니다.`,
    verdict: "unverified" as BadgeKind,
    verdictLabel: "거짓 / 안전하지 않음",
  },
  {
    claim: "3일차 유출 플레이 영상 또는 잠금 해제 장면 영상",
    evidence: "공개되거나 유출된 빌드가 없으므로, 3일차로 표시된 영상은 실제 게임에서 나올 수 없습니다. 이 분야에서는 조작, 모드, 추측성 콘텐츠가 흔합니다.",
    verdict: "unverified" as BadgeKind,
    verdictLabel: "실제 게임 플레이 아님",
  },
  {
    claim: "소셜 미디어에 공유된 구체적인 3일차 출시일",
    evidence: "개발자는 정해진 시점이 없으며 날짜를 약속할 수 없다고 밝혔습니다(공식 AMA, 2026-08-28). 공식 채널을 통해 게시되지 않은 구체적인 날짜는 개발자에게서 나온 것이 아닙니다.",
    verdict: "unverified" as BadgeKind,
    verdictLabel: "비공식",
  },
  {
    claim: "상세한 3일차 메커니즘, 수치, 엔딩 공략",
    evidence: "비공개 베타는 업데이트의 약 30–40%만 다룹니다(개발자 추정, 2026-10-16), 대사도 아직 확정 중입니다(2026-10-30). 출시 전에 나오는 완전한 메커니즘 공략은 검증이 아니라 추측입니다.",
    verdict: "theory" as BadgeKind,
    verdictLabel: "추측",
  },
  {
    claim: "'3일차 취소 / 개발 중단됨'",
    evidence: "2026-12-19까지 이어진 주간 개발 업데이트와 진행 중인 비공개 베타와 모순됩니다(공식 포스트).",
    verdict: "unverified" as BadgeKind,
    verdictLabel: "반박됨",
  },
];

const officialSources = [
  {
    name: "공식 itch.io 페이지",
    url: "https://garula.itch.io/the-freak-circus",
    note: "현재 공개 빌드, 파일, 유일한 합법 다운로드처.",
  },
  {
    name: "공식 itch.io devlog",
    url: "https://garula.itch.io/the-freak-circus/devlog",
    note: "출시 포스트와 버전 공지, 개발자 직접 제공.",
  },
  {
    name: "공식 TFC Blog",
    url: "https://freakcircusofhorrors.tumblr.com",
    note: "3일차 주간 개발 업데이트와 개발자 성명. 크리에이터의 공식 Tumblr(@freakcircusofhorrors)에 게시됩니다.",
  },
  {
    name: "개발자 소셜 계정",
    url: null,
    note: "창작자 Tumblr 로드맵과 공식 X 계정. 개발자 발언(2026-10-05)에 따르면 캐논 확인 채널입니다.",
  },
];

const changeLog = [
  {
    date: "2026-12-30",
    change: "소스 확인: 2026-12-23 \"Quick note about Lolja!\"(Lolja가 해외 주문 건별 이메일 확인, 2+1 프로모션+포스터는 2027-01-07까지), 2026-12-25 명절 게시물(팀 명절 인사, 개발 정보 없음), 2026-12-26 창작자 Patreon \"Sorry guys\"(주간 업데이트를 12월 30일 수요일로 연기, \"보여줄 게 많다\" 약속), 2026-12-29 \"Last call before the curtain falls~\"(공식 데스크매트 프로모션 12월 31일 마감) 추가. Patreon sitemap도 확인: 최신 활동은 2026-12-24 \"Echoes of the past - Doctor\" 번외와 2026-12-29 \"Echoes of the Past - vote\" 투표로 개발 포스트 없음. 공식 itch.io는 여전히 v0.2(파일 4개); devlog 변경 없음; 창작자 Bluesky 최신 게시 2026-12-16. 상태 동일: 출시일 없음, 공개 빌드 없음.",
    source: "공식 TFC Blog(2026-12-23, 2026-12-25, 2026-12-29), 창작자 Patreon(2026-12-26), Patreon sitemap, 공식 itch.io 페이지와 devlog",
    reason: "공식 채널에 대한 주간 정기 확인.",
  },
  {
    date: "2026-12-23",
    change: "소스 확인: 공식 블로그 주간 업데이트 2026-12-19(\"More update - Day 3\": 업데이트가 전체적으로 \"실제로 절반 완료\" — 모두 정상 작동, 남은 아트 소량; 배드 엔딩 2개, 새 전환·텍스트 효과; 코드 최소 2,314줄, 새 이미지 30장 이상; 상점 문제 해결 전 AMA 보류), 2026-12-18 Harlequin \"Echoes of the past\" 번외(Patreon 투표 우승작), 2026-12-21 \"Official translators results #2\"(벵골어·한국어·스페인어·터키어 추가 — 공식 번역 언어 17개, 잔여 언어 접수 지속), 2026-12-21 \"Prorrogação!\"(Lolja 굿즈 프로모션 2027-01-07까지 연장)를 추가. 공식 itch.io는 여전히 v0.2(파일 4개) 제공; devlog 변경 없음; 창작자 Bluesky 최신 게시 2026-12-16. 상태 동일: 출시일 없음, 공개 빌드 없음.",
    source: "공식 TFC Blog(2026-12-18, 2026-12-19, 2026-12-21 2건), 창작자 Bluesky(2026-12-16), 공식 itch.io 페이지 및 devlog",
    reason: "공식 채널에 대한 주간 정기 확인.",
  },
  {
    date: "2026-12-16",
    change: "소스 확인: 공식 블로그 2026-11-27 주간 업데이트(한 루트의 영상·대사·사운드가 연동되어 작동; 스크립트에 추가된 엔딩 1개 100% 완성; 다음 루트로 이동; Day 2와 같은 인트로와 이름 입력 작동)와 2026-12-04 포스트(격주 업데이트 재확인, 굿즈 스토어 테스트 중, Harlequin이 Patreon 투표에서 차기 'Echoes of the Past'로 선정, EpicDesk/SnowDay 경품 행사 준비), 2026-12-11 짧은 업데이트(아트보다 대사를 먼저 프로그래밍해 현재는 검은 화면 위주; 프로그래밍 기준으로만 게임 전체의 절반에 근접), 창작자 Bluesky 2026-12-13 데스크매트 경품 행사(6명 당첨, 묵료 참가, 브라질 시간 12월 20일 마감)를 추가. itch.io는 여전히 v0.2 파일 4개를 제공하며 devlog 변경 없음. 상태 동일: 출시일 없음, 공개 빌드 없음.",
    source: "공식 TFC Blog(2026-11-27, 2026-12-04, 2026-12-11), 창작자 Bluesky(2026-12-13), 공식 itch.io 페이지 및 devlog",
    reason: "공식 채널에 대한 주간 정기 확인.",
  },
  {
    date: "2026-11-25",
    change: "출처 확인: 공식 블로그 2026-11-20 속보(업데이트 진전 상당; 굿즈 스토어 결제 연동 문제 테스트 중; 다음 주 그림 포함 상세 업데이트 약속)와 창작자 Bluesky 2026-11-24 복귀(EpicDesk/SnowDay Media 협업 공식 TFC 데스크매트 공개 — 디자인 2종, 12월 31일까지 판매, 2종 구매 시 20% 할인; 매주 금요일 정기 게시 재개) 추가. 상태 동일: 출시일 없음, 공개 빌드 없음.",
    source: "공식 TFC Blog(2026-11-20 속보), 창작자 Bluesky(2026-11-24)",
    reason: "공식 채널 대상 주간 정기 검증.",
  },
  {
    date: "2026-11-18",
    change: "출처 확인: 공식 블로그 일정 항목 추가 — 2026-11-13(통신/정전 지연 공지) 및 2026-11-17(Patreon 캐릭터 투표 외전 Echoes of the Past로 지연 메움; 진척 주간 업데이트 여전히 대기). 상태 동일: 출시일 없음, 공개 빌드 없음.",
    source: "공식 TFC Blog(2026-11-13 공지, 2026-11-17 게시물)",
    reason: "공식 채널 대상 주간 정기 검증.",
  },
  {
    date: "2026-11-07",
    change: "출처 확인: 공식 TFC Blog 2026-11-06 주간 업데이트 추가 — 3일차 베타 테스트 시작, 첫 베타 빌드 문제 수정, 새 Columbina 씬 추가, 강한 흔들림의 새 씬 전환 애니메이션(이후 완화 예정). 상태 동일: 출시일 없음, 공개 빌드 없음.",
    source: "공식 TFC Blog(2026-11-06 주간 업데이트)",
    reason: "공식 채널 대상 주간 정기 검증.",
  },
  {
    date: "2026-11-05",
    change: "페이지를 릴리스 트래커로 재구성: 검증 상태 헤더, 릴리스 상태 표, 최신순 검증된 업데이트, 잘못된 정보 감시, 본 변경 로그.",
    source: "편집(본 사이트)",
    reason: "검증 상태와 업데이트 기록을 명확히 하기 위함; 마지막 출처 확인 이후 새로운 공식 사실 없음.",
  },
  {
    date: "2026-11-04",
    change: "출처 확인; 상태 동일: 출시일 없음, 공개 빌드 없음. 2026-10-29 비공개 베타 성명과 2026-10-30 주간 업데이트 추가.",
    source: "공식 TFC Blog(2026-10-29 포스트, 2026-10-30 주간 업데이트)",
    reason: "공식 채널 대상 주간 정기 검증.",
  },
];

const timelineEvents = [
  {
    date: "2025년 초",
    signal: "공식 itch.io 페이지에 스토리가 게임 내 하루를 더 이어지며 여전히 개발 중이라고 명시",
    source: "공식 itch.io 페이지",
    status: "공식 — 개발 방향 확인",
  },
  {
    date: "2025년 중",
    signal: "커뮤니티 논의가 커짐; 플레이어가 itch.io 댓글과 소셜 플랫폼에서 3일차를 묻기 시작",
    source: "itch.io 댓글, Reddit, Tumblr",
    status: "커뮤니티 관찰 — 출시 신호 아님",
  },
  {
    date: "2025년 말",
    signal: "창작자 관련 노트에 새 업데이트 스크립트 진행 언급",
    source: "창작자 Tumblr",
    status: "진행 신호 — 공개 빌드나 날짜 아님",
  },
  {
    date: "2026년 초",
    signal: "창작자가 새 업데이트 스크립트 완성을 확인; 코드 수정과 사소한 버그 정리 진행 중",
    source: "창작자 Tumblr / 커뮤니티 전언",
    status: "진행 신호 — 소식이 없는 것보다 강하지만 출시일은 아님",
  },
  {
    date: "2026년 중",
    signal: "YouTube 영상과 Shorts에 '3일차 유출' 또는 '잠금 해제 장면' 제목 사용",
    source: "YouTube",
    status: "미검증 커뮤니티 콘텐츠 — 플레이 가능 빌드의 증거가 아님",
  },
  {
    date: "2026-07-08",
    signal: `공식 itch.io 페이지, devlog, 창작자 Tumblr 확인. itch.io에는 여전히 공개 ${CURRENT_VERSION} 파일이 표시됨; 가장 최근 devlog 항목은 중국어 언어 업데이트이며 3일차 출시 공지가 아님`,
    source: "공식 itch.io + devlog + 창작자 Tumblr",
    status: "공식 공개 3일차 빌드 미확인",
  },
  {
    date: "2026-07-10",
    signal: "공식 TFC Blog, 코드 정리 후 다음 업데이트 개발이 진행 중이라고 발표; 첫 주간 3일차 개발 업데이트가 Patreon에 공개",
    source: "공식 TFC Blog",
    status: "개발 진전 확인 — 플레이 가능 빌드 발표 아님",
  },
  {
    date: "2026-07-17",
    signal: "공개 주간 업데이트: 3일차 스크립트는 여전히 초입 부근; 새 스프라이트 여러 장 추가, 배경 2개 업데이트, 긴 카페 장면 진행 중",
    source: "공식 TFC Blog",
    status: "공개 개발 세부 사항 확인 — 플레이 가능 빌드 발표 아님",
  },
  {
    date: "2026-07-24",
    signal: "공개 주간 업데이트: 카페 장면 상당 부분이 이미 프로그래밍됨; 몇 개의 간단한 스프라이트가 더 필요하고 임시 플레이스홀더를 사용할 수 있으며, 해당 스프라이트는 베타 테스트 후에 완성될 수 있음",
    source: "공식 TFC Blog",
    status: "프로그래밍 진전 확인 — 공개 베타나 출시일 아님",
  },
  {
    date: "2026-08-03 확인",
    signal: "창작자 로드맵 체크리스트에서 스크립트 작성, 스크립트 수정, 기존 코드/버그 수정이 완료로 표시; '업데이트 프로그래밍 시작'이 다음 미완료 마일스톤",
    source: "창작자 Tumblr 로드맵",
    status: "마일스톤 체크리스트 확인 — 진전일 뿐, 출시나 날짜 아님",
  },
  {
    date: "2026-08-07",
    signal: "주간 업데이트: 짧은 구간 하나 추가; 대략적인 테스트 빌드로 분기 장면 작동 검증; 흐릿 처리된 분기 경로 지도가 계속 확장 — 선택이 장면을 바꿀 수 있고 때로는 대사 자체를 바꿈; 카페 장면에 여러 변형 존재",
    source: "공식 TFC Blog",
    status: "프로그래밍 진전 확인 — 플레이 가능 빌드 발표 아님",
  },
  {
    date: "2026-08-14",
    signal: "주간 업데이트: 대사 프로그래밍 진전 양호; 다음 단계는 새 에셋 확정 — 최소 신규 일러스트 2점과 배경 변경; 다가올 장면 중 개발자가 가장 좋아하는 장면을 예고하며 스크린샷 공개 약속",
    source: "공식 TFC Blog",
    status: "프로그래밍 진전 확인 — 플레이 가능 빌드 발표 아님",
  },
  {
    date: "2026-08-22",
    signal: "주간 업데이트: 카페 대사 전체를 조정하고 장면을 페이스에 맞게 다듬음; 고장난 선택 분기를 다른 선택에 영향 없이 재구성; 개발자는 아직 '카페에서 가장 흥미로운 부분'에 도달하지 않았다고 언급",
    source: "공식 TFC Blog",
    status: "연출/구조 개선 진전 확인 — 플레이 가능 빌드 발표 아님",
  },
  {
    date: "2026-08-28",
    signal: "AMA 포스트: 개발자는 업데이트의 베타 테스트에 상당한 시간이 소요되고 있으며, 올해 안에 업데이트를 출시하고 싶지만 명시적으로 아무것도 약속할 수 없다고 말함",
    source: "공식 TFC Blog(AMA 2, 파트 24)",
    status: "공식 출시 시기 성명 — 기대일 뿐, 날짜나 보장 아님",
  },
  {
    date: "2026-08-29",
    signal: "주간 업데이트: 개발자가 한 주 내내 상점과 게임 작업에 전념, 초입 부분에서 좋은 진전; 대량의 대사 번역과 설정; 할리퀸, 피에로, 제스터의 신규 스프라이트 확정 및 스크린샷 공유",
    source: "공식 TFC Blog",
    status: "아트/프로그래밍 진전 확인 — 플레이 가능 빌드 발표 아님",
  },
  {
    date: "2026-09-04",
    signal: "블로그 공지: 해당 주 AMA와 주간 업데이트 없음(블로그 팀 공지이며 개발 마일스톤 아님)",
    source: "공식 TFC Blog 공지",
    status: "주기 안내일 뿐 — 양방향 신호 없음",
  },
  {
    date: "2026-09-12",
    signal: "주간 업데이트: 며칠 휴식 후 복귀; 코딩, 조정, 수정에서 좋은 진전; 선택과 분기가 매우 많은 복잡한 구간을 작업 중이라 테스트가 더 오래 걸릴 수 있음; 개발자가 가장 좋아하는 부분 중 하나에 도달(다음 주 스크린샷 약속); 배경과 스프라이트 수정 완료; 닥터 스프라이트 수정은 해당 장면에 도착한 후 계획",
    source: "공식 TFC Blog",
    status: "프로그래밍 진전 확인 — 플레이 가능 빌드 발표 아님",
  },
  {
    date: "2026-09-18",
    signal: "주간 업데이트: 루트 중 하나가 거의 완전히 작동; 시각 버그와 대사 오류 수정; 플레이스홀더 스케치 최소 3-4점 착수, 일부 장면에 변형 여러 개; 개발자는 단일 버그(예: 특정 보스 스프라이트가 나타나지 않음)가 며칠이 걸릴 수 있는 이유를 설명",
    source: "공식 TFC Blog",
    status: "프로그래밍/아트 진전 확인 — 플레이 가능 빌드나 출시일 발표 아님",
  },
  {
    date: "2026-09-25",
    signal: "주간 업데이트: 카페 장면 선택지에 추가 다듬기가 필요해 프로그래밍을 다음 장면으로 진행; 추가 스케치와 새 배경 계획, 배경은 협력자가 담당할 수 있으며 개발자는 스프라이트와 코딩에 집중; 개발자는 베타 테스트 예정 콘텐츠의 거의 절반을 지났다고 말함(자체 추정이며 일정 아님); 또다른 불법 Google Play 업로드로 주간 지연 — 개발자는 공식 유료 Google Play 모바일 출시를 계획 중이며 오픈 시 공지 예정",
    source: "공식 TFC Blog",
    status: "진전 + 베타 범위 성명 확인 — 절반 추정치는 베타나 출시일이 아님",
  },
  {
    date: "2026-10-03",
    signal: "주간 업데이트 대신 개발자 메모: 업무 과다로 이번 주 업데이트 건너뛄; 새 장면에 필요한 신규 아트에도 코딩은 순조롭게 진행; 새 공식 일본·한국 X 계정(@FreakCircusJPKR) 공개; 브라질 팬 관련 준비는 불확실하다고 언급; 새 공식 코믹 공개(개발자가 슬픈 것이라고 설명)",
    source: "공식 TFC Blog('Just a Hi!')",
    status: "주기 안내 + 진전 성명 — 플레이 가능 빌드나 출시일 발표 아님",
  },
  {
    date: "2026-10-05",
    signal: "개발자 성명: 자신이 여전히 TFC의 유일한 창작자이자 개발자임 확인; 캐논 경계 명확화 — 공식 블로그와 공식 소셜 미디어만 캐논 확인으로 인정, 관리자 개인 블로그는 비공식; 서커스 단원은 가족처럼 지낼 뿐 혈연 관계가 아니며, MC가 포함되지 않는 캐릭터 간 커플은 없다고 설명; 지원 이메일 제공(support@garulastudio.com)",
    source: "공식 TFC Blog('Neko here')",
    status: "공식 캐논 명확화 성명 — 유일한 활발 개발자 확인이며 출시 신호 아님",
  },
  {
    date: "2026-10-09",
    signal: "주간 업데이트: 이번 주는 코딩과 상점 작업으로 새 아트 없음(플레이스홀더 사용); '거칠게 먼저' 프로그래밍 방식 설명(장면을 먼저 스케치로 프로그래밍, 아트와 다듬기는 장면 결정 후); 콜롬비나를 잠시 언급하는 매우 짧은 신규 장면 추가 결정; 콜롬비나는 곧 디자인 예정 — 플래시백 장면에 과도한 디테일을 공개하지 않으면서 명확한 실루엣 확보; 브라질 팬 커뮤니티를 위한 준비도 진행",
    source: "공식 TFC Blog('Weekly Quick Update - Day3')",
    status: "프로그래밍/콘텐츠 진전 확인 — 플레이 가능 빌드나 출시일 발표 아님",
  },
  {
    date: "2026-10-16",
    signal: "주간 업데이트(단편): 개발자가 스트레스 구간 후 며칠 휴식으로 건강 회복; 3일차 베타 파트 하나 완료 — 테스트 가능 상태까지 남은 것은 다른 선택 경로 하나와 플레이어 이름 입력 옵션 활성화뿐; 베타는 업데이트의 약 30–40%를 다룸; 피에로 인형 모조품 경고, 공식 스토어는 Gimme Swag 유지",
    source: "공식 TFC Blog('Weekly Update! - Day3')",
    status: "베타 진전 성명 확인 — 베타 파트 하나가 테스트자에게 가까워진 것이며 공개 베타나 출시일 아님",
  },
  {
    date: "2026-10-23",
    signal: "주간 업데이트: 플레이어 이름 입력 버그는 여전히 미해결이나, 해당 부분을 건너뛰는 방식으로 우회; 베타에 포함될 대부분의 콘텐츠가 이미 완성되어 작동; 소량의 조정만 남았으며, 이후 2일차와 3일차의 이전 선택 변수를 추가할 예정; 개발자는 베타 준비(모든 것이 준비되기 전에 선택지를 작동시키는 작업)가 가장 시간이 오래 걸리는 부분 중 하나라고 강조; 분위기 강화를 위한 배경 상호작용 추가",
    source: "공식 TFC Blog('Weekly Update! - Day3')",
    status: "베타 진전 성명 확인 — 베타 콘텐츠 대부분 작동이며 공개 베타나 출시일 아님",
  },
  {
    date: "2026-10-29",
    signal: "개발자 커뮤니티 포스트('Hellu!'): 첫 베타 테스트가 이미 진행 중이며, 개발자는 곧 게임의 나머지 부분으로 넘어갈 수 있을 것이라고 말함 — 업데이트를 향한 또 다른 큰 진전으로 기술; 포스트에는 따돌림 반대 커뮤니티 행동 강령도 포함",
    source: "공식 TFC Blog(창작자 포스트)",
    status: "비공개 베타 성명 확인 — 베타 테스트 진행 중은 공개 베타나 출시일이 아님",
  },
  {
    date: "2026-10-30",
    signal: "주간 업데이트: 이번 주는 베타 각 부분을 수정해 모두 올바르게 작동하고 명확하게 연출되도록 함; 일부 플레이스홀더는 후속 작업까지 유지하지만 베타 기반이 마련되어 개발자는 남은 작업이 훨씬 빨라질 것으로 기대; 일부 캐릭터 대사는 아직 완전히 확정되지 않았으며 바뀔 수 있음",
    source: "공식 TFC Blog('Weekly Update! - Day3')",
    status: "베타 다듬기 성명 확인 — 비공개 베타 진행 중이며 공개 베타나 출시일 아님",
  },
  {
    date: "2026-11-06",
    signal: "주간 업데이트: 3일차 베타 테스트가 시작됨; 개발자가 첫 베타 빌드의 문제를 수정 중; 새 Columbina 씬이 추가됨; 강한 흔들림이 포함된 새 씬 전환 애니메이션이 도입됨(개발자가 이후 완화할 예정이라고 밝힘)",
    source: "공식 TFC Blog('Weekly Update')",
    status: "검증됨 — 공식 출처; 베타 테스트 진행 상황이며 공개 베타나 출시일 아님",
  },
  {
    date: "2026-11-13",
    signal: "블로그 공지(운영팀): 개발자가 통신 문제(정전)를 겪고 있어 이번 주 게시물 — 주간 업데이트 포함 — 이 지연됨",
    source: "공식 TFC Blog 공지",
    status: "일정 안내일 뿐 — 개발 신호 아님",
  },
  {
    date: "2026-11-17",
    signal: "공식 블로그가 정전 지연을 메우기 위해 Patreon 캐릭터 투표 시리즈의 캐릭터 회상 외전(Echoes of the Past)을 게시; 지연된 게시물은 다음 날 공개 예정이라고 안내; 11월 진척 주간 업데이트는 아직 미발표",
    source: "공식 TFC Blog",
    status: "외전 콘텐츠 + 일정 안내 — 진척 주간 업데이트가 아니며 출시 신호도 아님",
  },
  {
    date: "2026-11-20",
    signal: "공식 블로그 'Quick Update!' 속보: 이번 업데이트 진전이 상당함; 굿즈 스토어 결제 연동에 문제가 있어 테스트 중; 브라질 팬 커뮤니티를 위한 메시지 예고; 주말에 'Echoes of the Past' 추가 편 예정; 그림 포함 상세 업데이트는 '다음 주' 약속",
    source: "공식 TFC Blog(Quick Update!)",
    status: "속보／일정 안내 — 상세 주간 업데이트는 여전히 대기 중; 출시 신호 아님",
  },
  {
    date: "2026-11-24",
    signal: "창작자 Bluesky가 약 5개월 만에 게시 재개(3개 연속 게시): EpicDesk 및 SnowDay Media와의 공식 TFC 데스크매트 콜라보 공개 — 디자인 2종, 12월 31일까지 판매, 2종 함께 구매 시 20% 할인; 첫 실물 샘플 수령; 창작자는 매주 금요일 규칙적 게시 재개 예정",
    source: "창작자 Bluesky(@nekoblackcat)",
    status: "공식 굿즈 소식 + SNS 복귀 — Day 3 출시 신호 없음",
  },
  {
    date: "2026-11-27",
    signal: "주간 업데이트(Bluesky 2026-11-28 UTC 미러): 이번 주 루트 하나를 마무리하는 데 집중; 영상·대사·사운드가 마침내 연동되어 작동; 스크립트를 확장해 추가 엔딩 하나가 100% 완성됨; 다음 루트로 이동; Day 2와 같은 인트로와 이름 입력 기능 작동; 업데이트된 루트 맵 미리보기를 곧 공개하겠다고 약속",
    source: "공식 TFC Blog(\"Weekly Update 💚\")",
    status: "루트／엔딩 진행 확인 — 완성된 엔딩 하나가 업데이트 전체 완성, 공개 빌드 또는 출시일을 뜻하지는 않음",
  },
  {
    date: "2026-12-04",
    signal: "공식 블로그 포스트(\"Hello again everyone!\"): 격주 업데이트 일정을 재확인하고 다음 주 새 소식 예고; 굿즈 스토어가 테스트 단계에 들어가 문제를 해결 중; Harlequin이 Patreon 투표에서 이겨 다음 'Echoes of the Past'를 담당; EpicDesk/SnowDay 경품 행사 준비 중",
    source: "공식 TFC Blog",
    status: "업로드 일정＋커뮤니티／굿즈 안내 — Day 3 출시 신호 아님",
  },
  {
    date: "2026-12-11",
    signal: "\"Small update\": 이번 주 차질과 예상보다 바쁜 일정; 아트 작업 전에 대사를 프로그래밍하기 때문에 공개할 이미지 없음(현재는 검은 화면에 대사 위주); 다음 주에는 더 보여줄 것이 생길 예정; \"프로그래밍 면에서는 게임 전체의 절반에 아주 가까워지고 있다\"고 언급; 일요일에 무언가 준비했다고 예고",
    source: "공식 TFC Blog(\"Small update\")",
    status: "프로그래밍 진행 확인 — 절반 추정치는 프로그래밍에만 해당하며 전체 완성도, 공개 빌드 또는 출시일이 아님",
  },
  {
    date: "2026-12-13",
    signal: "창작자 Bluesky(3연속 게시): EpicDesk × SnowDay Media 데스크매트 경품 행사 발표 — 6명의 당첨자가 공식 데스크매트／플레이매트(\"Welcome to the Show\" 또는 \"Double Trouble\") 중 하나 선택; Gleam 통해 묵료 참가, 브라질 시간 12월 20일 오후 11시 59분 마감(12-11 포스트의 일요일 예고에 해당)",
    source: "창작자 Bluesky(@nekoblackcat)",
    status: "공식 굿즈／커뮤니티 활동 — Day 3 진행 또는 출시 신호 아님",
  },
  {
    date: "2026-12-18",
    signal: "공식 블로그에서 Patreon 투표로 선정된 번외 \"Echoes of the past - Harlequin\" 공개(2026-12-05 발표된 투표 우승작), 본편에 영향을 주지 않는 캐릭터 과거 이야기 시리즈 지속",
    source: "공식 TFC Blog",
    status: "번외 콘텐츠 — Day 3 진행이나 출시 신호 아님",
  },
  {
    date: "2026-12-19",
    signal: "주간 업데이트(\"More update - Day 3\"): 개발자가 업데이트 전체적으로 \"실제로 절반을 완료\"했다고 처음 밝힘 — 모든 것이 정상 작동하고 남은 것은 소수의 아트뿐; 이번 업데이트에는 두 개의 배드 엔딩, 새 전환 효과, 새 텍스트 효과 포함; 코드는 이미 최소 2,314줄, 새 이미지 30장 이상; 모든 루트와 선택에 각자의 결과가 있음; 상점 문제 해결 전까지 AMA 계속 보류(전체 절반 완료는 첫 표현 — 12-11의 절반 발언은 프로그래밍만 해당)",
    source: "공식 TFC Blog(\"More update - Day 3\")",
    status: "전체 진행 확인 — 절반 완성은 전체 완성, 공개 빌드, 출시일이 아님",
  },
  {
    date: "2026-12-21",
    signal: "공식 블로그 \"Official translators results #2\" 발표: 벵골어·한국어·스페인어·터키어 4명의 공식 번역자 추가로 공식 번역 언어 총 17개; 나머지 언어 지원 계속 접수(번역자 확대는 Day 3 다국어 업데이트 준비로 보이나 일정 신호는 아님)",
    source: "공식 TFC Blog(mod yucu)",
    status: "공식 팀/커뮤니티 소식 — Day 3 진행이나 출시 신호 아님",
  },
  {
    date: "2026-12-21",
    signal: "공식 블로그 포스트(\"Prorrogação!\"): Lolja 공식 굿즈 프로모션(티셔츠 2장 구매 시 1장 증정 + 포스터)을 2027년 1월 7일까지 연장(굿즈 운영)",
    source: "공식 TFC Blog",
    status: "공식 굿즈 소식 — Day 3 진행이나 출시 신호 아님",
  },
  {
    date: "2026-12-23",
    signal: "공식 블로그 공지(\"Quick note about Lolja!\"): Lolja가 해외 주문을 발송 전 건별로 이메일 확인(이름/배송지/서류); 티셔츠 2장 구매 시 1장 무료 프로모션(코드 GANHECAMISETA)+포스터 사은품은 2027-01-07까지(굿즈 물류)",
    source: "공식 TFC Blog",
    status: "공식 굿즈 소식 — Day 3 진행이나 출시 신호 아님",
  },
  {
    date: "2026-12-25",
    signal: "공식 블로그 명절 게시물(\"As the year draws to a close…\"): 팀의 명절 인사와 커뮤니티 감사 표명; 개발·출시 정보 없음(팀 게시물, mod darth)",
    source: "공식 TFC Blog(mod darth)",
    status: "명절/커뮤니티 게시물 — 개발이나 출시 신호 아님",
  },
  {
    date: "2026-12-26",
    signal: "창작자 Patreon 포스트(\"Sorry guys\"): 주간 업데이트 연기 — 창작자가 일에 치여 당일 준비하지 못해 12월 30일 수요일로 변경, \"보여줄 게 많다\"고 약속(게시 연기이지 게임 업데이트 자체의 연기가 아님)",
    source: "창작자 Patreon(Neko Bueno)",
    status: "게시 일정 관련 안내 — 주간 업데이트는 12-30으로 연기; 출시나 지연 신호 아님",
  },
  {
    date: "2026-12-29",
    signal: "공식 블로그 포스트(\"Last call before the curtain falls~\"): EpicDesk·SnowDay Media와의 공식 데스크매트/플레이매트 프로모션(\"Welcome to the Show\"/\"Double Trouble\" 디자인)이 12월 31일 종료, 이후 해당 디자인은 재판 없다는 최종 안내(굿즈 마감)",
    source: "공식 TFC Blog",
    status: "공식 굿즈 소식 — Day 3 진행이나 출시 신호 아님",
  },
];

export default function KoDay3ReleaseTrackerPage() {
  return (
    <main className="min-h-screen bg-surface">
      <Navigation />

      {/* Hero + 검증 상태 */}
      <section className="bg-surface min-h-[50vh] flex flex-col justify-center pt-8 pb-16 px-4 md:px-16 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-surface" />
        </div>
        <div className="max-w-4xl mx-auto w-full relative z-10">
          <div className="flex flex-wrap gap-3 mb-6">
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">상태 확인</span>
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">팬 유지보수</span>
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-primary/50 text-primary">검증 우선</span>
          </div>
          <h1 className="font-[Creepster] text-4xl md:text-6xl text-primary mb-6">
            3일차 릴리스 트래커
          </h1>
          <p className="text-on-surface-variant text-lg max-w-2xl mb-8">
            더 프릭 서커스 3일차가 나왔나요? 출시일이 있나요? 최신 검증 소식은 무엇인가요? 세 가지 질문, 한 페이지 — 확정된 사실과 커뮤니티 추측을 분리합니다.
          </p>

          {/* 검증 상태 카드 */}
          <div className="bg-surface-container border-2 border-primary/40 p-6 max-w-2xl">
            <div className="flex items-center justify-between gap-3 mb-4 flex-wrap">
              <span className="font-[JetBrains_Mono] text-xs text-primary">검증 상태</span>
              <span className="font-[JetBrains_Mono] text-xs text-on-surface-variant">
                마지막 검증: {LAST_VERIFIED}
              </span>
            </div>
            <p className="text-foreground text-2xl font-bold mb-2">
              공식 발표 없음.
            </p>
            <p className="text-on-surface-variant text-sm mb-4">
              출시일도 공개 베타도 플레이 가능한 3일차 빌드도 없습니다. 현재 공개 버전은 여전히 {CURRENT_VERSION}({RELEASED_DAYS_LABEL})입니다. 비공개 베타가 진행 중입니다.
            </p>
            <p className="text-on-surface-variant text-xs border-t border-outline/20 pt-3">
              우리는 공식 발표를 추적하고 확정 정보와 커뮤니티 추측을 분리합니다. 위 날짜는 공식 출처에 대한 실제 확인을 완료했을 때만 바뀌며, &apos;최신화된 것처럼&apos; 보이기 위해 변경하지 않습니다.
            </p>
          </div>
        </div>
      </section>

      {/* 3일차 알림 구독 */}
      <section className="bg-surface py-12 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-2xl mx-auto">
          <Day3Subscribe />
        </div>
      </section>

      {/* 릴리스 상태 */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">릴리스 상태</h2>
          <p className="text-on-surface-variant text-sm mb-8">
            각 행은 하나의 구체적인 질문에 답합니다. 공식 출처가 뒷받침되지 않는 내용은 모두 <StatusBadge kind="unknown">발표 없음</StatusBadge> 또는 <StatusBadge kind="theory">추측</StatusBadge>으로 표시합니다 — 우리는 빈칸을 추측으로 채우지 않습니다.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-outline/20">
              <thead>
                <tr className="border-b border-outline/20 bg-surface-container/70">
                  <th className="p-4 text-left font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase tracking-wider">항목</th>
                  <th className="p-4 text-left font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase tracking-wider">상태</th>
                  <th className="p-4 text-left font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase tracking-wider">근거</th>
                </tr>
              </thead>
              <tbody>
                {releaseStatusRows.map((row) => (
                  <tr key={row.item} className="border-b border-outline/10">
                    <td className="p-4 text-foreground font-bold">{row.item}</td>
                    <td className="p-4">
                      <StatusBadge kind={row.kind}>{row.status}</StatusBadge>
                    </td>
                    <td className="p-4 text-on-surface-variant text-xs">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 아직 날짜가 없다면? 다음 행동 선택 */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">아직 날짜가 없다면? 다음 중 선택하세요</h2>
          <p className="text-on-surface-variant text-sm mb-8">
            대부분의 방문자는 하나의 답을 찾아옵니다: 3일차는 아직 공식적으로 플레이 가능 상태로 공개되지 않았습니다. 루머 페이지를 더 뒤지지 말고, 목표에 맞는 행동 하나를 고르세요.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            <Link href="/ko/play-online" className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors group">
              <div className="font-[JetBrains_Mono] text-xs text-primary mb-2">지금 플레이</div>
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground group-hover:text-primary transition-colors mb-2">현재 빌드 플레이하기</h3>
              <p className="text-on-surface-variant text-sm">공식 경로로 {CURRENT_VERSION} 빌드({RELEASED_DAYS_LABEL})를 플레이하세요. APK, 미러 사이트, 재업로드된 다운로드는 피하세요.</p>
            </Link>
            <Link href="/ko/endings" className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors group">
              <div className="font-[JetBrains_Mono] text-xs text-primary mb-2">완성</div>
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground group-hover:text-primary transition-colors mb-2">모든 엔딩 해금</h3>
              <p className="text-on-surface-variant text-sm">확인된 엔딩 1개(Missing). 개발자는 추가 엔딩 {ENDINGS_PLANNED}개를 계획 중이지만 아직 구현되지 않았습니다. 모든 중요한 선택 전에 세이브하세요.</p>
            </Link>
            <Link href="/ko/guides/save-resume" className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors group">
              <div className="font-[JetBrains_Mono] text-xs text-primary mb-2">준비</div>
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground group-hover:text-primary transition-colors mb-2">세이브 파일 설정</h3>
              <p className="text-on-surface-variant text-sm">루트마다 별도 세이브를 만드세요. 커뮤니티에서는 플레이어 기록을 추적하는 숨겨진 카운터가 있다고 추측하지만, 이는 미검증입니다.</p>
            </Link>
          </div>
        </div>
      </section>

      {/* 공식으로 확인된 내용 */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">공식으로 확인된 내용</h2>
          <p className="text-on-surface-variant text-sm mb-8">
            공식 출처로 추적 가능한 성명만 담습니다. 각 항목에는 근거가 명시되어 있습니다.
          </p>
          <ul className="space-y-3">
            {officiallyConfirmed.map((fact, i) => (
              <li key={i} className="flex items-start gap-3 bg-surface-container border border-outline/20 p-4">
                <span className="text-primary mt-0.5">✓</span>
                <span className="text-on-surface text-sm leading-relaxed">{fact}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 최신 검증 업데이트(최신순) */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">최신 검증 업데이트</h2>
          <p className="text-on-surface-variant text-sm mb-8">
            최신순 — 새 것이 먼저입니다. 각 항목은 날짜, 신호, 출처, 그리고 어느 정도의 무게를 둘지를 기록합니다.
          </p>
          <div className="relative pl-8 border-l border-outline/20 space-y-8">
            {[...timelineEvents].reverse().map((event, i) => (
              <div key={i} className="relative">
                <div className="absolute -left-[37px] top-1 w-3 h-3 bg-primary rounded-full" />
                <span className="font-[JetBrains_Mono] text-xs text-primary uppercase tracking-widest block mb-1">
                  {event.date}
                </span>
                <h3 className="text-foreground text-sm font-bold mb-1">{event.signal}</h3>
                <div className="flex flex-wrap gap-x-4 gap-y-1">
                  <span className="text-on-surface-variant text-xs">출처: {event.source}</span>
                  <span className="text-on-surface-variant text-xs">상태: {event.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 잘못된 정보 감시 */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">잘못된 정보 감시</h2>
          <p className="text-on-surface-variant text-sm mb-8">
            유통 중인 흔한 주장을 검증 가능한 증거와 대조합니다. 우리는 주장을 다루며, 다른 웹사이트를 지목하지 않습니다.
          </p>
          <div className="space-y-4">
            {misinformationWatch.map((item, i) => (
              <div key={i} className="bg-surface-container border border-outline/20 p-6">
                <div className="flex items-start justify-between gap-3 flex-wrap mb-3">
                  <h3 className="font-[Epilogue] text-foreground font-bold text-sm">{item.claim}</h3>
                  <StatusBadge kind={item.verdict}>{item.verdictLabel}</StatusBadge>
                </div>
                <p className="text-on-surface-variant text-sm leading-relaxed">
                  <span className="font-[JetBrains_Mono] text-xs text-primary block mb-1">증거</span>
                  {item.evidence}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 공식 소식 확인처 */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">공식 소식은 어디서 확인하나요</h2>
          <p className="text-on-surface-variant text-sm mb-8">
            이 채널의 성명만 확인된 것으로 취급합니다. 여기로 추적할 수 없는 주장은 모두 미검증으로 유지됩니다.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {officialSources.map((s) => (
              <div key={s.name} className="bg-surface-container border border-outline/20 p-6">
                <h3 className="font-[Epilogue] text-foreground font-bold mb-2">
                  {s.url ? (
                    <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                      {s.name} ↗
                    </a>
                  ) : (
                    s.name
                  )}
                </h3>
                <p className="text-on-surface-variant text-sm">{s.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 변경 로그 */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">변경 로그</h2>
          <p className="text-on-surface-variant text-sm mb-8">
            이 페이지의 변경 사항, 시기, 이유. 상단의 &apos;마지막 검증&apos; 날짜는 여기에 실제 출처 확인 기록이 있을 때만 바뀝니다.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-outline/20">
              <thead>
                <tr className="border-b border-outline/20 bg-surface-container/70">
                  <th className="p-3 text-left font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase">날짜</th>
                  <th className="p-3 text-left font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase">변경</th>
                  <th className="p-3 text-left font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase">출처</th>
                  <th className="p-3 text-left font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase">이유</th>
                </tr>
              </thead>
              <tbody>
                {[...changeLog].reverse().map((row, i) => (
                  <tr key={i} className="border-b border-outline/10 align-top">
                    <td className="p-3 font-[JetBrains_Mono] text-xs text-primary whitespace-nowrap">{row.date}</td>
                    <td className="p-3 text-on-surface text-xs">{row.change}</td>
                    <td className="p-3 text-on-surface-variant text-xs">{row.source}</td>
                    <td className="p-3 text-on-surface-variant text-xs">{row.reason}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 자주 묻는 질문 */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">자주 묻는 질문</h2>
          <div className="space-y-4">
            {faqData.map((faq, i) => (
              <details key={i} className="bg-surface-container border border-outline/20 p-6 group">
                <summary className="font-[Epilogue] text-lg text-foreground cursor-pointer list-none flex items-center justify-between">
                  {faq.q}
                  <span className="material-symbols-outlined text-on-surface-variant group-open:rotate-180 transition-transform text-xl">expand_more</span>
                </summary>
                <p className="text-on-surface-variant text-sm leading-relaxed mt-4">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 관련 가이드 */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">관련 가이드</h2>
          <div className="flex flex-wrap gap-4">
            <Link href="/ko/walkthroughs/day-2" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">2일차 공략 →</Link>
            <Link href="/ko/endings" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">모든 엔딩 →</Link>
            <Link href="/ko/characters" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">캐릭터 →</Link>
            <Link href="/ko/characters/ticket-taker" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">티켓 테이커 →</Link>
            <Link href="/ko/guides/save-resume" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">세이브 가이드 →</Link>
          </div>
        </div>
      </section>

      {/* 푸터 노트 바 */}
      <section className="py-8 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {KO_FOOTER_NOTE} 2026년 11월 4일에 복검됨.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/ko/" className="text-circus-red hover:opacity-80">
              ← 한국어 홈 (KO)
            </Link>
            <Link
              href="/day-3-release-date"
              className="text-faint-paper hover:text-paper"
            >
              ENGLISH VERSION
            </Link>
          </div>
        </div>
      </section>

      <ContinueExploring lang="ko" />
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "FAQPage",
                mainEntity: faqData.map((f) => ({
                  "@type": "Question",
                  name: f.q,
                  acceptedAnswer: { "@type": "Answer", text: f.a },
                })),
              },
            ],
          }),
        }}
      />

    </main>
  );
}
