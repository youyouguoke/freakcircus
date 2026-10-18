import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { KO_FOOTER_NOTE } from "@/i18n/ko";
import { ENDINGS_CONFIRMED, ENDINGS_PLANNED, ENDINGS_TOTAL, DAY2_RELEASE_DATE } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "The Freak Circus의 티켓 테이커 — 캐릭터 가이드 & 루트 상태 | 한국어",
  description:
    "티켓 테이커는 The Freak Circus 입구에서 처음 만나는 신비로운 수호자입니다. 확인된 등장, Day 1–2 정보, 현재 루트 상태를 확인하세요.",
  keywords: [
    "The Freak Circus 티켓 테이커",
    "티켓 테이커 가이드",
    "Freak Circus 캐릭터",
    "수호자",
    "캐릭터 분석",
  ],
  openGraph: {
    title: "The Freak Circus의 티켓 테이커 — 캐릭터 가이드 & 루트 상태",
    description:
      "티켓 테이커는 The Freak Circus 입구에서 처음 만나는 신비로운 수호자입니다. 확인된 등장, Day 1–2 정보, 현재 루트 상태를 확인하세요.",
    type: "article",
    url: "https://freak-circus.com/ko/characters/ticket-taker",
  },
  alternates: { canonical: "https://freak-circus.com/ko/characters/ticket-taker" },
};

const accent = "var(--ticket-taker)";

/* ─── 현장 보고 ─── */
const fieldReports = [
  {
    scene: "커뮤니티가 보고한 목격 사례",
    detail:
      "플레이어들은 서커스 입구와 미러 관련 장면에서 티켓 테이커를 만났다고 보고했습니다. 이것이 전용 루트를 구성하는지, 더 큰 서사 구조의 일부인지는 검증되지 않았습니다.",
    confidence: "△ 미확인",
  },
  {
    scene: "거울 장면",
    detail:
      "커뮤니티 구성원들은 플레이어가 티켓 테이커의 가면을 쓴 자신을 보는 장면을 묘사했습니다. 이것이 확인된 게임 메커니즘인지, 플레이어의 해석인지는 현재 버전에서 검증되지 않았습니다.",
    confidence: "△ 미확인",
  },
];

/* ─── 캐릭터 간 연결 ─── */
const connections = [
  {
    name: "The Doctor",
    href: "/characters/doctor",
    relation: "미확인 연결",
    detail:
      "두 캐릭터 모두 Day 2 콘텐츠에 등장합니다. 더 깊은 서사적 연결이 있는지는 커뮤니티의 검증되지 않은 추측입니다.",
    confidence: "△ 미확인",
  },
  {
    name: "Jester",
    href: "/characters/jester",
    relation: "추측된 연결",
    detail:
      "커뮤니티 구성원들은 두 캐릭터 모두 다른 캐릭터 루트의 가장자리에 나타나기 때문에 티켓 테이커와 제스터 사이의 연결 가능성을 추측해 왔습니다. 동일한 존재인지, 연관된 존재인지, 완전히 별개인지는 검증되지 않았습니다.",
    confidence: "△ 미확인",
  },
  {
    name: "모든 캐릭터",
    href: "/characters",
    relation: "서사적 존재감",
    detail:
      "티켓 테이커는 서커스 서사의 경계에 존재하는 것으로 보입니다. 이것이 모든 캐릭터와의 연결을 구성하는지, 별도의 서사적 기능인지는 검증되지 않았습니다.",
    confidence: "△ 미확인",
  },
];

/* ─── 증거 매트릭스 ─── */
const evidenceRows = [
  {
    fact: `Day 2 업데이트(${DAY2_RELEASE_DATE} 출시)에서 공식적으로 도입됨`,
    status: "✓ 확인됨",
    detail:
      '공식 개발일지 "Almost there!" (2025년 11월): Day 2 업데이트에서 티켓 테이커를 제스터, 더 닥터와 함께 공식적으로 도입. Day 2 출시일은 사이트 사실 정보에 따름. 출처: devlog-almost-there, site-facts. 2026-09-18 확인.',
  },
  {
    fact: 'Day 1 배드 엔딩 "Missing" 장면에 등장함',
    status: "✓ 확인됨",
    detail:
      '같은 개발일지는 플레이어들이 "아마도 기억할" 티켓 테이커를 Missing 배드 엔딩에서 언급; Missing 엔딩은 두 개의 독립적인 공략으로 확인된 Day 1의 유일한 엔딩. 출처: devlog-almost-there, guide-day1-missing. 2026-09-18 확인.',
  },
  {
    fact: "티켓 테이커 전용 루트와 연결된 확정 엔딩 없음",
    status: "✓ 확인됨",
    detail:
      'itch.io 페이지("Current Features")는 v0.2에 정확히 1개의 배드 엔딩을 나열; 사이트의 엔딩 상태는 1개 확정("Missing", Day 1) + 4개 계획. 티켓 테이커 루트 엔딩은 구현되지 않음. 출처: itch-page. 2026-09-18 확인.',
  },
  {
    fact: "서커스 입구와 미러 관련 장면에서 발견됨",
    status: "◐ 커뮤니티",
    detail:
      "이 페이지(현장 보고 섹션)의 플레이어 보고. 현재 게임 버전에서 독립적으로 검증되지 않음; 개발자 언급 없음. 커뮤니티 보고.",
  },
  {
    fact: "제스터 또는 더 닥터와의 동일 정체성 또는 더 깊은 연결",
    status: "🧠 이론",
    detail:
      "이 페이지의 연결 섹션에 기록된 커뮤니티 추측. 어느 쪽에도 공식 성명이 없음.",
  },
  {
    fact: "플레이어 또는 게임 구조에 대한 메타 인식",
    status: "🧠 이론",
    detail:
      "캐릭터의 경계적 위치에 기반한 해석적 추측. 어느 쪽에도 공식 성명이 없음.",
  },
  {
    fact: "티켓 테이커에게 전용 루트가 있는지 여부",
    status: "△ 미확인",
    detail:
      "프로필에는 루트: 미확인으로 표시; 공식 출처 어디에도 v0.2의 전용 루트를 확인하거나 부정하지 않음. 2026-09-18 확인.",
  },
];

/* ─── FAQ ─── */
const faqData = [
  {
    question: "The Freak Circus의 티켓 테이커는 누구인가요?",
    answer:
      "티켓 테이커는 The Freak Circus 서사의 경계에 나타나는 캐릭터입니다. 커뮤니티 구성원들은 서커스 입구와 미러 관련 장면에서 티켓 테이커를 만났다고 보고했습니다. 전용 루트, 특정 엔딩, 더 깊은 서사적 의미가 있는지는 검증되지 않았습니다.",
  },
  {
    question: "티켓 테이커에게 루트가 있나요?",
    answer:
      "티켓 테이커에게 특정 엔딩이 있는 전용 플레이 가능 루트가 있는지는 검증되지 않았습니다. 커뮤니티 구성원들은 숨겨진 메커니즘에 대해 추측하지만 독립적인 검증은 없습니다. 개발자는 티켓 테이커 루트를 확인하지 않았습니다.",
  },
  {
    question: "티켓 테이커는 더 닥터와 연결되어 있나요?",
    answer:
      "두 캐릭터 모두 Day 2 콘텐츠에 등장합니다. 더 깊은 연결이 있는지는 커뮤니티의 검증되지 않은 추측입니다. 공통된 신체적 특징이나 음성 패턴에 대한 주장은 검증되지 않았습니다.",
  },
  {
    question: "티켓 테이커와 제스터는 동일 인물인가요?",
    answer:
      "커뮤니티 논쟁은 계속되고 있습니다. 일부 이론가들은 티켓 테이커와 제스터가 서로 다른 형태의 동일한 존재라고 믿습니다. 다른 이들은 별개의 역할을 가진 별도의 존재라고 주장합니다. 어느 쪽에도 공식 확인은 없습니다.",
  },
  {
    question: "거울 장면이란 무엇인가요?",
    answer:
      "커뮤니티 구성원들은 플레이어가 티켓 테이커의 가면을 쓴 자신을 보는 장면을 묘사했습니다. 이것이 확인된 게임 메커니즘인지, 플레이어의 해석인지는 현재 버전에서 검증되지 않았습니다. 일부 플레이어는 이를 시간 루프 이론과 연결했지만, 이 연결은 추측적입니다.",
  },
  {
    question: "티켓 테이커에게 엔딩이 있나요?",
    answer: `현재 빌드에는 ${ENDINGS_CONFIRMED}개의 확정 엔딩("Missing")이 있습니다. 개발자는 itch.io에 ${ENDINGS_PLANNED}개의 계획된 엔딩을 나열했지만 아직 구현된 것은 없습니다. 그중 티켓 테이커와 특별히 연결된 것이 있는지는 검증되지 않았습니다. 전체 엔딩 목록은 엔딩 아카이브를 참조하세요.`,
  },
  {
    question: "티켓 테이커의 외모는 어떻게 되나요?",
    answer:
      "개발자가 공식적으로 확인한 시각적 묘사는 공개되지 않았습니다. 게임 내 스프라이트는 서커스 입구와 연관된 인물을 보여주지만, 그 이상의 구체적인 세부사항은 검증되지 않았습니다.",
  },
  {
    question: "티켓 테이커의 이야기 속 역할은 무엇인가요?",
    answer:
      "티켓 테이커는 서사에서 경계 또는 문지방(임계) 캐릭터로 작동하는 것으로 보입니다. 이 역할이 더 깊은 의미, 메타 서사적 의미, 또는 다른 캐릭터와의 연결이 있는지는 커뮤니티의 검증되지 않은 추측입니다.",
  },
];

export default function KoTicketTakerPage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      {/* ═══ 히어로 ═══ */}
      <section className="relative min-h-[60vh] flex items-end overflow-hidden">
        <div className="absolute inset-0 z-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/tickettaker-hero-new.webp"
            alt=""
            className="w-full h-full object-cover object-top opacity-45 img-cinematic"
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-void-black via-void-black/60 to-void-black/15" />
          <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-void-black/25" />
          <div className="absolute inset-0 vhs-scanlines opacity-20" />
        </div>
        <div className="relative z-10 max-w-6xl mx-auto w-full px-4 md:px-12 pb-16 pt-32">
          <div className="font-label text-faint-paper text-[0.6rem] mb-4 flex items-center gap-3">
            <span className="inline-block w-8 h-px" style={{ background: accent }} />
            사건 파일 06
          </div>
          <h1
            className="font-archive text-6xl md:text-8xl lg:text-9xl leading-[0.85] mb-2"
            style={{ color: accent }}
          >
            티켓 테이커
          </h1>
          <p className="font-label text-muted-paper text-sm tracking-[0.2em] mb-8">
            관문의 수호자
          </p>
          <div className="flex flex-wrap gap-3 mb-8">
            <span className="font-label text-[0.55rem] px-2.5 py-1 text-status-confirmed border border-status-confirmed/30 bg-status-confirmed/8">
              상태: 활성
            </span>
            <span className="font-label text-[0.55rem] px-2.5 py-1 text-muted-paper border border-dark-border">
              루트: 미확인
            </span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-dark-border max-w-2xl">
            {[
              { label: "역할", value: "수문장" },
              { label: "존재감", value: "경계" },
              { label: "루트", value: "미확인" },
              { label: "의식", value: "★★★★☆" },
            ].map((i) => (
              <div key={i.label} className="bg-void-black p-4">
                <div className="font-label text-[0.5rem] text-faint-paper mb-1">{i.label}</div>
                <div className="text-paper text-sm font-medium">{i.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ 티켓 테이커는 누구인가 ═══ */}
      <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto grid md:grid-cols-5 gap-8 md:gap-12">
          <div className="md:col-span-3">
            <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              대상 분석
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-6">
              티켓 테이커는 누구인가요?
            </h2>
            <div className="archive-card mb-6" style={{ borderLeft: `3px solid ${accent}` }}>
              <div className="font-label text-[0.55rem] mb-2" style={{ color: accent }}>
                빠른 답변
              </div>
              <p className="text-faint-paper text-sm leading-relaxed">
                <strong className="text-paper">티켓 테이커</strong>는 The Freak Circus 서사의
                경계에 나타나는 캐릭터입니다. 커뮤니티 구성원들은 서커스 입구와 미러 관련
                장면에서 티켓 테이커를 만났다고 보고했습니다. 전용 루트, 특정 엔딩, 더 깊은
                서사적 의미가 있는지는 검증되지 않았습니다.
              </p>
            </div>
            <p className="text-faint-paper text-sm leading-relaxed">
              티켓 테이커는 서사의 가장자리에 존재합니다 — 전용 서사 순서 대신 문지방의
              순간에 나타납니다. 커뮤니티 일부는 제스터 또는 더 닥터와의 연결을
              이론화하지만, 이러한 연결은 검증되지 않은 추측으로 남아 있습니다.
            </p>
          </div>
          <div className="md:col-span-2">
            <div className="relative overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/tickettaker-hero-new.webp"
                alt="티켓 테이커의 초상"
                className="w-full object-cover img-cinematic"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-transparent opacity-60" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <div className="font-label text-[0.5rem] text-faint-paper">대상 초상</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ 현장 보고 ═══ */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            현장 보고
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-3">
            커뮤니티가 관찰한 장면들
          </h2>
          <p className="text-faint-paper text-sm mb-8 max-w-2xl">
            티켓 테이커와 관련된 커뮤니티 보고 장면들입니다. 플레이어 보고에서 나온
            것이지만, 현재 게임 버전에서 독립적으로 검증되지는 않았습니다.
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            {fieldReports.map((s) => (
              <div key={s.scene} className="archive-card flex flex-col gap-3" style={{ borderLeft: `3px solid ${accent}` }}>
                <div className="flex items-center justify-between gap-2">
                  <div className="font-label text-[0.6rem] text-paper">{s.scene}</div>
                  <span className="font-label text-[0.5rem] px-2 py-0.5 border text-status-unverified border-status-unverified/30 bg-status-unverified/8">
                    {s.confidence}
                  </span>
                </div>
                <p className="text-faint-paper text-sm leading-relaxed flex-1">{s.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ 캐릭터 프로필 ═══ */}
      <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            대상 프로필
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            캐릭터 프로필
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="archive-card">
              <div className="font-label text-[0.55rem] text-faint-paper mb-4 pb-2 border-b border-dark-border">
                커뮤니티 평가
              </div>
              <div className="space-y-3">
                <div>
                  <div className="font-label text-[0.5rem] text-faint-paper mb-1">서사적 역할</div>
                  <p className="text-faint-paper text-sm">
                    티켓 테이커는 경계 또는 문지방 캐릭터로 작동하는 것으로 보입니다. 이
                    역할이 더 깊은 의미를 갖는지는 검증되지 않았습니다.
                  </p>
                </div>
                <div>
                  <div className="font-label text-[0.5rem] text-faint-paper mb-1">의식</div>
                  <p className="text-faint-paper text-sm">
                    일부 플레이어들은 티켓 테이커의 위치를 플레이어에 대한 메타 인식으로
                    해석하지만, 이는 검증되지 않은 추측으로 남아 있습니다.
                  </p>
                </div>
              </div>
            </div>
            <div className="archive-card">
              <div className="font-label text-[0.55rem] text-faint-paper mb-4 pb-2 border-b border-dark-border">
                분류 데이터
              </div>
              <div className="space-y-4">
                {[
                  { l: "명칭", v: "티켓 테이커" },
                  { l: "분류", v: "서커스 존재" },
                  { l: "역할", v: "수문장" },
                  { l: "확정 엔딩", v: "없음" },
                  { l: "알려진 등장", v: "Day 1 입구, Day 2 콘텐츠" },
                ].map((i) => (
                  <div key={i.l} className="flex items-baseline gap-4">
                    <span className="font-label text-[0.5rem] text-faint-paper w-32 shrink-0">{i.l}</span>
                    <span className="text-paper text-sm">{i.v}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ 캐릭터 간 연결 ═══ */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            관계망 지도
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-3">
            캐릭터 간 연결
          </h2>
          <p className="text-faint-paper text-sm mb-8 max-w-2xl">
            티켓 테이커와 다른 캐릭터들 사이의 추측된 관계입니다. 모든 연결은 커뮤니티의
            검증되지 않은 추측입니다.
          </p>
          <div className="grid md:grid-cols-3 gap-4">
            {connections.map((c) => (
              <Link
                key={c.name}
                href={c.href}
                className="archive-card group hover:border-circus-red/50 transition-colors flex flex-col gap-3"
                style={{ borderLeft: `3px solid ${accent}` }}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="font-label text-[0.65rem] text-paper group-hover:text-circus-red transition-colors">
                    {c.name}
                  </div>
                  <span className="font-label text-[0.5rem] px-2 py-0.5 border text-status-unverified border-status-unverified/30 bg-status-unverified/8">
                    {c.confidence}
                  </span>
                </div>
                <div className="font-label text-[0.55rem] text-faint-paper">{c.relation}</div>
                <p className="text-faint-paper text-sm leading-relaxed flex-1">{c.detail}</p>
                <div className="font-label text-[0.5rem] text-faint-paper group-hover:text-circus-red transition-colors">
                  프로필 보기 (EN) →
                </div>
              </Link>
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
            우리가 진짜로 아는 것은?
          </h2>
          <div className="space-y-3">
            {evidenceRows.map((r) => (
              <details key={r.fact} className="group archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
                <summary className="flex justify-between items-center cursor-pointer font-medium text-paper hover:text-circus-red transition-colors list-none gap-4">
                  <span className="pr-4">{r.fact}</span>
                  <span className="font-label text-[0.5rem] px-2 py-0.5 border text-status-unverified border-status-unverified/30 bg-status-unverified/8 shrink-0">
                    {r.status}
                  </span>
                </summary>
                <div className="mt-4 text-faint-paper text-sm leading-relaxed border-t border-dark-border pt-4">
                  {r.detail}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ 모든 엔딩 ═══ */}
      <section className="bg-void-black py-16 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            엔딩 상태
          </div>
          <h2 className="font-heading text-2xl font-bold text-paper mb-4">모든 엔딩</h2>
          <div className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
            <div className="flex items-center gap-3 mb-3">
              <span className="font-label text-[0.55rem] px-2 py-0.5 border border-status-unverified/30 text-status-unverified bg-status-unverified/8">
                확정된 엔딩 없음
              </span>
            </div>
            <p className="text-faint-paper text-sm leading-relaxed">
              티켓 테이커는 전용 루트와 연결된 확정 엔딩이 없습니다. 티켓 테이커와 특별히
              연결된 엔딩이 있는지는 검증되지 않았습니다.
            </p>
            <p className="text-muted-paper text-xs mt-3">
              The Freak Circus에는 모든 캐릭터를 통틀어 {ENDINGS_TOTAL}개의 문서화된
              엔딩이 있습니다 ({ENDINGS_CONFIRMED}개 확정). 전체 목록은{" "}
              <Link href="/endings" className="text-paper hover:text-circus-red transition-colors underline underline-offset-2">
                엔딩 아카이브 (EN)
              </Link>{" "}
              를 참조하세요.
            </p>
          </div>
        </div>
      </section>

      {/* ═══ 이론 ═══ */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            이론 연결
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            팬 이론
          </h2>
          <div className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
            <p className="text-faint-paper text-sm leading-relaxed mb-4">
              커뮤니티 구성원들은 티켓 테이커의 서사적 역할에 대해 시간 루프, 다른
              캐릭터들과의 동일 정체성, 메타 서사적 의미에 대한 이론을 포함해 추측해
              왔습니다. 이 이론들 중 옳은 것이 있는지는 검증되지 않았습니다.
            </p>
            <p className="text-faint-paper text-sm leading-relaxed">
              전체 커뮤니티 이론 목록은{" "}
              <Link href="/theories" className="text-paper hover:text-circus-red transition-colors underline underline-offset-2">
                이론 허브
              </Link>
              를 참조하세요.
            </p>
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
            {[
              { l: "모든 캐릭터 (KO)", h: "/ko/characters" },
              { l: "더 닥터", h: "/ko/characters/doctor" },
              { l: "제스터", h: "/ko/characters/jester" },
              { l: "모든 이론", h: "/ko/theories" },
              { l: "모든 엔딩", h: "/ko/endings" },
            ].map((lnk) => (
              <Link
                key={lnk.h}
                href={lnk.h}
                className="font-label text-[0.55rem] px-3 py-1.5 border border-dark-border text-faint-paper hover:border-circus-red hover:text-paper transition-colors"
              >
                {lnk.l}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ 여기서 무엇을 할 수 있나요? ═══ */}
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
            {[
              {
                label: "루트 정보 보기",
                href: "/ko/walkthroughs/day-2",
                note: "티켓 테이커가 공식적으로 도입된 Day 2 콘텐츠",
              },
              {
                label: "Day 1 공략",
                href: "/ko/walkthroughs/day-1",
                note: '배드 엔딩 "Missing"의 맥락',
              },
              {
                label: "엔딩 상태 보기",
                href: "/ko/guides/endings",
                note: "전체 게임의 확정 대 계획 엔딩",
              },
              {
                label: "증거 제출하기",
                href: "/ko/contribute",
                note: "이 캐릭터에 대한 주장을 검증하는 데 도움을 주세요",
              },
            ].map((l) => (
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
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            자주 묻는 질문
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            질문 &amp; 답변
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

      {/* ═══ 한국어 푸터 바 ═══ */}
      <section className="bg-void-black px-4 md:px-12 pb-12">
        <div className="max-w-6xl mx-auto border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {KO_FOOTER_NOTE} 2026년 10월 18일 검토.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/ko/" className="text-circus-red hover:opacity-80">
              ← 돌아가기 (KO)
            </Link>
            <Link href="/characters/ticket-taker" className="text-faint-paper hover:text-paper">
              ENGLISH VERSION
            </Link>
          </div>
        </div>
      </section>

      <ContinueExploring lang="ko" />
      <Footer />
    </main>
  );
}
