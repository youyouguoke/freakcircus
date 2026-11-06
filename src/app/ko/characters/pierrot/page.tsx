import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { KO_FOOTER_NOTE } from "@/i18n/ko";
import {
  PIERROT_HEIGHT,
  PIERROT_EYES,
  PIERROT_ARCHETYPE,
  PLAYTIME_LABEL,
  CURRENT_VERSION,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  ITCH_IO_URL,
  BIRTHDAY_STATUS_LABEL,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

const accent = "var(--pierrot)";

export const metadata: Metadata = {
  title: "The Freak Circus의 피에로 — 캐릭터 및 루트 가이드 | 한국어",
  description:
    "피에로는 The Freak Circus의 두 주인공 중 한 명입니다. 1일차–2일차 루트, 확인된 사실, 엔딩 상태, 할리퀸과의 라이벌 관계 뒤에 숨겨진 이야기를 다룹니다.",
  keywords: [
    "The Freak Circus Pierrot",
    "피에로",
    "피에로 캐릭터",
    "피에로 루트 가이드",
    "무성 얀데레",
    "198cm",
  ],
  alternates: { canonical: "https://freak-circus.com/ko/characters/pierrot" },
  openGraph: {
    title: "The Freak Circus의 피에로 — 캐릭터 및 루트 가이드",
    description:
      "피에로는 The Freak Circus의 두 주인공 중 한 명입니다. 1일차–2일차 루트, 확인된 사실, 엔딩 상태, 할리퀸과의 라이벌 관계 뒤에 숨겨진 이야기를 다룹니다.",
    type: "website",
    url: "https://freak-circus.com/ko/characters/pierrot",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "피에로 — 캐릭터 프로필 및 루트 가이드 | Freak Circus Hub",
    description:
      "The Freak Circus의 피에로 프로필. 198cm, 금색 눈, 무성 얀데레. 두 주요 루트 중 하나.",
  },
};

const charNavItems = [
  { label: "프로필", href: "#profile" },
  { label: "루트", href: "#route" },
  { label: "엔딩", href: "#endings" },
  { label: "성격", href: "#personality" },
  { label: "이론", href: "#theories" },
  { label: "FAQ", href: "#faq" },
];

const heroStats = [
  { label: "신장", value: PIERROT_HEIGHT },
  { label: "눈", value: PIERROT_EYES === "Golden" ? "금색" : PIERROT_EYES },
  { label: "엔딩", value: "확인됨 0개 (예정 1개)" },
  { label: "아키타입", value: PIERROT_ARCHETYPE === "Silent Yandere" ? "무성 얀데레" : PIERROT_ARCHETYPE },
  { label: "생일", value: BIRTHDAY_STATUS_LABEL === "Not officially disclosed" ? "공식 미공개" : BIRTHDAY_STATUS_LABEL },
];

const personalityTraits = [
  {
    title: "조용하고 관찰적인 성격",
    text: "피에로의 기본 상태는 침묵 속 관찰입니다. 그는 참여하기보다 지켜보고, 말은 짧게 끊어 말하며, 플레이어의 선택에 대한 감정적 반응은 늦게 나타납니다. \"quiet, watchful, and deeply possessive\"(조용하고, 경계하며, 깊이 집착하는)로 묘사됩니다.",
  },
  {
    title: "소유욕적인 애착",
    text: "플레이어가 다른 캐릭터와 상호작용하면 피에로의 대사가 달라집니다. 그는 플레이어가 없었던 시간을 언급하고, 충성심을 의심하며, 후반 씬에서는 다른 관계 때문에 플레이어와 직접 대면하기도 합니다.",
  },
  {
    title: "얀데레적 경향",
    text: "커뮤니티 분석은 전형적인 얀데레 패턴을 지적합니다: 집착적인 행동을 가리는 초기의 부드러움, 그리고 통제적으로 변하는 감정적 의존. 이는 공식 레이블이 아니라 커뮤니티의 해석입니다.",
  },
  {
    title: "콜롬비나의 전설이 원동력",
    text: "2일차의 콜롬비나 전설은 피에로의 행동에 맥락을 줍니다. MC가 콜롬비나(할리퀸에게 살해당함)와 닮았기 때문에, 피에로는 자신의 집착을 MC에게 옮겼습니다.",
  },
];

const evidenceRows: { fact: string; status: string; statusClass: string; detail: string }[] = [
  {
    fact: "피에로는 (할리퀸과 함께) 두 주요 루트 중 하나이며, 1일차에 등장",
    status: "✓ 확인됨",
    statusClass: "text-status-confirmed border-status-confirmed/30 bg-status-confirmed/8",
    detail:
      "두 개의 독립적인 1일차 공략이 1일차 피에로/할리퀸 콘텐츠를 통과합니다. 출처: guide-day1-missing. 2026-09-18 검토.",
  },
  {
    fact: "2일차의 콜롬비나 전설이 할리퀸과의 라이벌 관계를 설명 (콜롬비나는 할리퀸에게 살해당함)",
    status: "◐ 커뮤니티",
    statusClass: "text-status-likely border-status-likely/30 bg-status-likely/8",
    detail:
      "2일차 텐트 콘텐츠는 공식 개발일지로 확인됨 (2025-12-03 공개된 2일차 업데이트, 출처: devlog-almost-there); 전설 서사는 이 페이지와 커뮤니티 공략에 기록되어 있으며 공식 출처에서 직접 인용되지 않았습니다. 2026-09-18 검토.",
  },
  {
    fact: `현재 빌드에는 확인된 엔딩 ${ENDINGS_CONFIRMED}개(「Missing」)와 예정된 엔딩 ${ENDINGS_PLANNED}개가 있으며, 피에로 전용 엔딩은 예정되어 있지만 구현되지 않음`,
    status: "✓ 확인됨",
    statusClass: "text-status-confirmed border-status-confirmed/30 bg-status-confirmed/8",
    detail: `itch.io 공식 페이지: ${CURRENT_VERSION}가 현재 기능에 나쁜 엔딩 1개와 예정된 엔딩 4개를 나열; 피에로의 엔딩은 \"What is planned?\"에 등장. 출처: itch-page. site-facts의 ENDINGS_STATUS_SENTENCE와 일치. 2026-09-18 검토.`,
  },
  {
    fact: `유일하게 확인된 엔딩 「Missing」(1일차)는 피에로가 아닌 할리퀸 루트와 연관됨`,
    status: "◐ 커뮤니티",
    statusClass: "text-status-likely border-status-likely/30 bg-status-likely/8",
    detail:
      "두 개의 독립적인 1일차 공략이 「Missing」 엔딩이 1일차 선택에 의해 트리거되고 2일차에는 엔딩이 없음을 확인. 출처: guide-day1-missing. 2026-09-18 검토.",
  },
  {
    fact: "피에로의 대사는 반복 플레이 사이에 달라질 수 있음 (리플레이 기억 행동)",
    status: "◐ 커뮤니티",
    statusClass: "text-status-unverified border-status-unverified/30 bg-status-unverified/8",
    detail: "커뮤니티 보고만 있음 — 독립 검증도, 개발자의 답변도 없음.",
  },
  {
    fact: "숨겨진 카운터나 세이브 파일 메커니즘이 피에로의 행동을 제어",
    status: "🧠 이론",
    statusClass: "text-status-corrupted/80 border-status-corrupted/25 bg-status-corrupted/8",
    detail: "재현 가능한 증거도, 공식 입장도 없는 해석적 추측 (예: 구체적인 메모리 오프셋).",
  },
];

const communityTips = [
  "중요한 대화 선택 전에 저장하세요 — 일부 선택은 특정 루트에 갇히게 할 수 있습니다",
  "맥락을 이해하려면 2일차의 콜롬비나 전설에 주의하세요",
  "1일차가 피에로 vs 할리퀸의 역학을 세우니 신중히 선택하세요",
  "여러 번 플레이하면 서로 다른 대사 변형이 나타날 수 있습니다 (미검증)",
];

const theories = [
  {
    title: "피에로는 이전 플레이를 기억한다",
    status: "△ 미확인",
    statusClass: "text-status-unverified border border-status-unverified/30 bg-status-unverified/8",
    desc: "일부 플레이어는 피에로의 대사가 반복 플레이 후 달라진다고 보고합니다. 구체적인 세이브 파일 메커니즘(예: 오프셋 0x4A20의 숨겨진 카운터)에 대한 주장은 커뮤니티의 미검증 추측입니다. 전체 논의는 /theories (EN)를 참조하세요.",
  },
  {
    title: "콜롬비나의 죽음이 모든 것을 움직인다",
    status: "◐ 커뮤니티",
    statusClass: "text-amber-400 border border-amber-500/30 bg-amber-500/8",
    desc: "2일차에 콜롬비나의 전설이 등장하는 것은 확인됩니다. 이는 피에로와 할리퀸의 라이벌 관계를 설명합니다: 할리퀸이 피에로의 옛 파트너 콜롬비나를 죽이고 잡아먹었습니다. 이 이야기의 중심 사건이자 원동력입니다.",
  },
];

const relatedFiles = [
  { label: "할리퀸 캐릭터", href: "/ko/characters/harlequin" },
  { label: "콜롬비나 (사망)", href: "/ko/characters/columbina" },
  { label: "모든 엔딩", href: "/ko/endings" },
  { label: "이론", href: "/ko/theories" },
  { label: "피에로 루트 공략", href: "/ko/walkthroughs/pierrot-main-route" },
];

const decisionLinks = [
  { label: "루트 정보 보기", href: "/ko/walkthroughs/pierrot-main-route", note: "피에로 루트의 단계별 공략" },
  { label: "엔딩 상태 보기", href: "/ko/guides/endings", note: "전체 게임의 확인된 엔딩 vs 예정된 엔딩" },
  { label: "관련 공략", href: "/ko/walkthroughs/day-2", note: "콜롬비나 전설이 등장하는 2일차 텐트 루트" },
  { label: "캐릭터 가이드", href: "/ko/characters", note: "주요 캐릭터 5명을 한국어로" },
];

const faqData = [
  {
    question: "The Freak Circus의 피에로는 누구인가요?",
    answer:
      "피에로는 신장 198cm에 금색 눈을 가진, 무성 얀데레로 묘사되는 공연자입니다. 플레이어가 전단지를 돌리던 그를 공격자로부터 구해준 뒤 MC에게 집착하게 됩니다.",
  },
  {
    question: "피에로와 할리퀸 사이에 무슨 일이 있었나요?",
    answer:
      "피에로는 할리퀸을 5번 찔렀습니다. 할리퀸은 콜롬비나(피에로의 옛 파트너)를 죽이고 잡아먹었습니다. MC가 콜롬비나와 닮았기 때문에 피에로는 그/그녀에게 집착하게 되었습니다.",
  },
  {
    question: "피에로는 이전 플레이를 기억하나요?",
    answer:
      "일부 플레이어는 피에로의 대사가 반복 플레이 후 이전 선택을 언급하는 듯 달라진다고 보고합니다. 그러나 이는 독립적으로 검증되지 않았으며, 구체적인 세이브 파일 메커니즘(숨겨진 카운터 등)에 대한 주장은 커뮤니티의 미검증 추측입니다.",
  },
  {
    question: "피에로에게 확인된 엔딩이 있나요?",
    answer:
      "없습니다. 현재 빌드에서 유일하게 확인된 엔딩은 「Missing」(할리퀸 루트와 연관)입니다. 개발자는 itch.io에 피에로의 예정 엔딩을 올렸지만 아직 구현되지 않았습니다.",
  },
  {
    question: "피에로는 얀데레인가요?",
    answer:
      "커뮤니티 분석은 피에로가 얀데레적 경향을 보인다고 제안합니다 — 플레이어가 다른 캐릭터와 상호작용할 때 강해지는 소유욕적이고 보호적이며 감정적으로 의존적인 행동. 이는 공식 레이블이 아니라 커뮤니티의 해석입니다.",
  },
];

export default function KoPierrotPage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      {/* 앵커 낵비게이션 (정적) */}
      <nav className="max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-32">
        <div className="flex flex-wrap gap-2 border-b border-dark-border pb-4">
          {charNavItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-label text-[0.55rem] tracking-widest px-3 py-1.5 border border-dark-border text-faint-paper hover:border-circus-red hover:text-paper transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>

      {/* ═══ HERO ═══ */}
      <section className="relative min-h-[60vh] flex items-end overflow-hidden">
        <div className="absolute inset-0 z-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/pierrot-hero.webp"
            alt=""
            className="w-full h-full object-cover object-top opacity-45 img-cinematic animate-breathe"
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-void-black via-void-black/60 to-void-black/15" />
          <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-void-black/25" />
          <div className="absolute inset-0 vhs-scanlines opacity-20" />
        </div>
        <div className="relative z-10 max-w-6xl mx-auto w-full px-4 md:px-12 pb-16 pt-32">
          <div>
            <div className="font-label text-faint-paper text-[0.6rem] mb-4 flex items-center gap-3">
              <span className="inline-block w-8 h-px" style={{ background: accent }} />
              기록 01
            </div>
            <h1
              className="font-archive text-6xl md:text-8xl lg:text-9xl leading-[0.85] mb-2"
              style={{ color: accent }}
            >
              피에로
            </h1>
            <p className="font-label text-muted-paper text-sm tracking-[0.2em] mb-8">광대</p>
            <div className="flex flex-wrap gap-3 mb-8">
              <span className="font-label text-[0.55rem] px-2.5 py-1 text-status-confirmed border border-status-confirmed/30 bg-status-confirmed/8">
                상태: 활성
              </span>
              <span className="font-label text-[0.55rem] px-2.5 py-1 text-status-confirmed border border-status-confirmed/30 bg-status-confirmed/8">
                루트: 이용 가능
              </span>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-px bg-dark-border max-w-3xl">
            {heroStats.map((item) => (
              <div key={item.label} className="bg-void-black p-4">
                <div className="font-label text-[0.5rem] text-faint-paper mb-1">{item.label}</div>
                <div className="text-paper text-sm font-medium">{item.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ 피에로는 누구인가? ═══ */}
      <section id="profile" className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-5 gap-8 md:gap-12">
            <div className="md:col-span-3">
              <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
                <span className="inline-block w-6 h-px" style={{ background: accent }} />
                대상 분석
              </div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-6">
                피에로는 누구인가?
              </h2>
              <div className="archive-card mb-6" style={{ borderLeft: `3px solid ${accent}` }}>
                <div className="font-label text-[0.55rem] mb-2" style={{ color: accent }}>
                  빠른 답변
                </div>
                <p className="text-faint-paper text-sm leading-relaxed">
                  <strong className="text-paper">피에로</strong>는 신장 {PIERROT_HEIGHT}에 금색 눈을
                  가진, 무성 얀데레로 묘사되는 공연자입니다. 플레이어가 공격자로부터 그를
                  구해준 뒤 MC에게 집착합니다. 그의 옛 파트너 콜롬비나는 할리퀸에게 살해당했습니다
                  (독살당하고 잡아먹힘). 개발자는 피에로 전용 엔딩을 예정했지만 아직 구현되지
                  않았습니다.
                </p>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed mb-4">
                피에로는 The Freak Circus의 두 주인공 중 하나로, 1일차에 등장합니다. 그는 조용하고,
                관찰적이며, 깊이 집착하는 성격으로 묘사됩니다. 2일차의 콜롬비나 전설이 할리퀸과의
                라이벌 관계 뒤에 숨겨진 이야기를 드러냅니다.
              </p>
              <p className="text-faint-paper text-sm leading-relaxed">
                커뮤니티 일부는 피에로의 대사가 플레이마다 달라질 수 있어, 리플레이 기억
                행동일 가능성을 제기합니다. 그러나 숨겨진 카운터 같은 구체적 메커니즘은 여전히
                커뮤니티의 미검증 추측입니다.
              </p>
            </div>
            <div className="md:col-span-2">
              <div className="relative overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/pierrot-hero.webp" alt="피에로의 초상" className="w-full object-cover img-cinematic" />
                <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <div className="font-label text-[0.5rem] text-faint-paper">대상의 초상</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ 루트 요약 ═══ */}
      <section id="route" className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            루트 데이터
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-6">
            피에로의 루트
          </h2>
          <div className="space-y-4 max-w-3xl">
            <div className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
              <div className="font-label text-[0.55rem] mb-2" style={{ color: accent }}>
                ✓ 확인됨
              </div>
              <ul className="space-y-2 text-faint-paper text-sm">
                <li>• 피에로는 (할리퀸과 함께) 두 주요 루트 중 하나</li>
                <li>• 1일차에 등장; 이야기는 2일차 텐트 루트에서 심화</li>
                <li>• 2일차의 콜롬비나 전설이 할리퀸과의 라이벌 관계를 설명</li>
                <li>• 커뮤니티 플레이어는 양일 합산 약 {PLAYTIME_LABEL}을 보고</li>
              </ul>
            </div>
            <div className="archive-card" style={{ borderLeft: "3px solid var(--status-unverified)" }}>
              <div className="font-label text-[0.55rem] mb-2 text-status-unverified">
                ? 미확인
              </div>
              <ul className="space-y-2 text-faint-paper text-sm">
                <li>• 피에로에게 현재 빌드에서 복수의 엔딩 경로가 있는지 알려지지 않음</li>
                <li>• 구체적인 대화 트리거와 씬 번호는 독립적으로 확인되지 않음</li>
                <li>• 「리플레이 기억 대화」가 존재하는지는 커뮤니티 논쟁 중</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ 엔딩 ═══ */}
      <section id="endings" className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            엔딩 상태
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            피에로의 엔딩
          </h2>

          <div className="archive-card mb-6" style={{ borderLeft: `3px solid ${accent}` }}>
            <div className="font-label text-[0.55rem] px-2 py-0.5 border border-amber-500/30 text-amber-400 bg-amber-500/8 inline-block mb-3">
              예정됨 — 게임에 없음
            </div>
            <h3 className="font-archive text-lg text-paper mb-2">피에로의 엔딩</h3>
            <p className="text-faint-paper text-sm leading-relaxed">
              개발자는 itch.io 공식 페이지의 \&quot;What is planned?\&quot;에 피에로의 예정 엔딩을
              올렸습니다. 이 엔딩은 현재 빌드({CURRENT_VERSION})에 <strong>아직 구현되지
              않았습니다</strong>. 개발자는 또한 다음과 같이 말합니다: \&quot;the script is still a work
              in progress, so no endings are fully planned yet\&quot; (스크립트는 아직 작업
              중이므로 어떤 엔딩도 아직 완전히 정해지지 않았습니다).
            </p>
            <p className="text-dim-paper text-xs mt-3">출처: itch.io ({ITCH_IO_URL})</p>
          </div>

          <div className="archive-card" style={{ borderLeft: "3px solid var(--status-unverified)" }}>
            <div className="font-label text-[0.55rem] mb-2 text-status-unverified">참고</div>
            <p className="text-faint-paper text-sm leading-relaxed">
              현재 빌드에 존재하는 유일한 확인된 엔딩은 「Missing」(나쁜 엔딩)이며,
              피에로가 아닌 <strong>할리퀸</strong> 루트와 연관됩니다. 피에로 루트에 현재 빌드에서
              엔딩이 있는지는 확인되지 않았습니다.
            </p>
          </div>
        </div>
      </section>

      {/* ═══ 성격 ═══ */}
      <section id="personality" className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            행동 분석
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            성격 분석
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {personalityTraits.map((trait, i) => (
              <div key={i} className="archive-card">
                <h3 className="font-heading text-base font-bold text-paper mb-2">{trait.title}</h3>
                <p className="text-faint-paper text-sm leading-relaxed">{trait.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ 증거 매트릭스 ═══ */}
      <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            증거 매트릭스
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            우리가 진짜로 아는 것
          </h2>
          <div className="archive-card">
            <div className="font-label text-[0.55rem] text-faint-paper mb-4 pb-2 border-b border-dark-border">
              사실 / 상태 — 이유를 볼 때는 행을 클릭하세요
            </div>
            <div className="divide-y divide-dark-border/50">
              {evidenceRows.map((row) => (
                <details key={row.fact} className="group">
                  <summary className="w-full flex items-center justify-between gap-4 py-3 text-left cursor-pointer list-none group">
                    <span className="text-paper/90 text-sm leading-relaxed group-hover:text-paper">
                      {row.fact}
                    </span>
                    <span className="flex items-center gap-3 shrink-0">
                      <span className={`font-label text-[0.55rem] px-2 py-0.5 border whitespace-nowrap ${row.statusClass}`}>
                        {row.status}
                      </span>
                      <span className="text-faint-paper text-xs group-open:hidden">+</span>
                      <span className="text-faint-paper text-xs hidden group-open:inline">−</span>
                    </span>
                  </summary>
                  <div className="pb-4 pl-1">
                    <p
                      className="text-faint-paper text-xs leading-relaxed border-l-2 pl-3"
                      style={{ borderColor: `${accent}55` }}
                    >
                      {row.detail}
                    </p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ 커뮤니티 팁 ═══ */}
      <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            커뮤니티 팁
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-6">
            피에로 루트 플레이하기
          </h2>
          <div className="grid md:grid-cols-2 gap-3 max-w-3xl">
            {communityTips.map((step, i) => (
              <div key={i} className="archive-card flex items-start gap-3 py-3 px-4">
                <span className="font-label text-[0.5rem] shrink-0 mt-0.5" style={{ color: accent }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-faint-paper text-sm">{step}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ 이론 ═══ */}
      <section id="theories" className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            커뮤니티 이론
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            관련 이론
          </h2>
          <div className="space-y-4">
            {theories.map((t, i) => (
              <div key={i} className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
                <div className="flex items-center justify-between mb-3 gap-4">
                  <h3 className="font-heading text-lg font-bold text-paper">{t.title}</h3>
                  <span className={`font-label text-[0.5rem] px-2 py-0.5 shrink-0 ${t.statusClass}`}>
                    {t.status}
                  </span>
                </div>
                <p className="text-faint-paper text-sm leading-relaxed">{t.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-6">
            <Link href="/theories" className="font-label text-[0.55rem] text-primary hover:underline">
              모든 이론 보기 (EN) →
            </Link>
          </div>
        </div>
      </section>

      {/* ═══ 관련 파일 ═══ */}
      <section className="bg-void-black py-16 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-4" style={{ color: accent }}>
            관련 파일
          </div>
          <div className="flex flex-wrap gap-2">
            {relatedFiles.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-label text-[0.55rem] px-3 py-1.5 border border-dark-border text-faint-paper hover:border-circus-red hover:text-paper transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ 결정 링크 ═══ */}
      <section className="bg-void-black py-16 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            여기서 무엇을 할 수 있나요?
          </div>
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-paper mb-6">
            조사를 계속하세요
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {decisionLinks.map((l) => (
              <Link key={l.href + l.label} href={l.href} className="group block">
                <div className="archive-card h-full transition-all duration-300 group-hover:border-circus-red/40">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-heading text-base text-paper group-hover:text-circus-red transition-colors">
                      {l.label}
                    </span>
                    <span className="text-circus-red text-sm">→</span>
                  </div>
                  {l.note && (
                    <p className="text-faint-paper text-xs mt-2 leading-relaxed">{l.note}</p>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ FAQ ═══ */}
      <section id="faq" className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            자주 묻는 질문
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            질문과 답변
          </h2>
          <div className="space-y-3">
            {faqData.map((f, i) => (
              <details key={i} className="group archive-card">
                <summary className="flex justify-between items-center cursor-pointer font-medium text-paper hover:text-circus-red transition-colors list-none">
                  <span className="pr-4">{f.question}</span>
                  <span className="font-label text-[0.55rem] text-faint-paper group-open:hidden shrink-0">
                    [+]
                  </span>
                  <span
                    className="font-label text-[0.55rem] hidden group-open:inline shrink-0"
                    style={{ color: accent }}
                  >
                    [−]
                  </span>
                </summary>
                <div className="mt-4 text-faint-paper text-sm leading-relaxed border-t border-dark-border pt-4">
                  {f.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ 푸터 바 ═══ */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-12">
        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {KO_FOOTER_NOTE} 2026년 10월 18일 검토 완료.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/ko/" className="text-circus-red hover:opacity-80">
              ← 한국어 홈 /KO/ 으로 돌아가기
            </Link>
            <Link href="/characters/pierrot" className="text-faint-paper hover:text-paper">
              ENGLISH VERSION →
            </Link>
          </div>
        </div>
      </section>

      <ContinueExploring lang="ko" />
      <Footer />
    </main>
  );
}
