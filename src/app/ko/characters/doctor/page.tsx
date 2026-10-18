import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { KO_FOOTER_NOTE } from "@/i18n/ko";
import { ENDINGS_CONFIRMED, ENDINGS_PLANNED } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

const accent = "var(--doctor)";

const koEndingsSentence = `현재 버전에는 확인된 엔딩이 ${ENDINGS_CONFIRMED}개 있습니다 («Missing»). 개발자는 itch.io에서 계획된 엔딩 ${ENDINGS_PLANNED}개를 공개했지만, 아직 구현된 것은 없습니다.`;

export const metadata: Metadata = {
  title: "The Doctor - The Freak Circus — 캐릭터 가이드 & 루트 상태",
  description:
    "The Doctor는 The Freak Circus의 서커스 의사로, Day 2 콘텐츠에 등장합니다. 알려진 등장 정보, 캐릭터 정보, 그리고 현재 루트와 엔딩 상태를 확인하세요.",
  keywords: [
    "The Freak Circus Doctor",
    "The Doctor 캐릭터",
    "Freak Circus 캐릭터",
    "Day 2 캐릭터",
    "The Doctor 가이드",
  ],
  alternates: { canonical: "https://freak-circus.com/ko/characters/doctor" },
};

const statGrid = [
  { label: "역할", value: "서커스 의사" },
  { label: "상태", value: "활성" },
  { label: "엔딩", value: "확인된 것 없음" },
  { label: "인지도", value: "★★★★★" },
];

const classificationRows = [
  { l: "지정", v: "The Doctor" },
  { l: "분류", v: "서커스 존재" },
  { l: "역할", v: "서커스 의사" },
  { l: "확인된 엔딩", v: "없음" },
  { l: "알려진 등장", v: "Day 1 «Missing» 엔딩; Day 2 텐트 루트" },
];

const evidenceRows = [
  {
    fact: "서커스 의사; 실질적으로 Day 2 텐트 콘텐츠에서 첫 소개",
    status: "확인됨",
    detail:
      "공식 개발일지 «Almost there!» (2025년 11월): Day 2 업데이트가 «the Doctor를 소개할 것»이라고 명시. 출처: devlog-almost-there. 2026-09-18 확인.",
  },
  {
    fact: "Day 1 «Missing» 배드 엔딩 장면에 등장",
    status: "뒷받침됨",
    detail:
      "개발일지에서 «Missing 배드 엔딩에서 기억한다»는 플레이어 언급; Missing 엔딩은 두 개의 독립적인 Day 1 가이드에 따류이 Day 2 이전입니다. 2026-09-18 확인.",
  },
  {
    fact: "닥터 전용 루트와 연결된 확인된 엔딩 없음",
    status: "확인됨",
    detail:
      "itch.io «Current Features»에는 배드 엔딩 정확히 1개가 목록되어 있으며, 닥터 루트 엔딩은 v0.2에 구현되어 있지 않습니다. 2026-09-18 확인.",
  },
  {
    fact: "비정상적인 대화 패턴 / 예지 가능성",
    status: "커뮤니티",
    detail:
      "Day 2 플레이 스루에서 플레이어들의 보고. 독립적 검증 없음; 개발자 공식 언급 없음.",
  },
  {
    fact: "플레이어 또는 게임 구조에 대한 메타 인식",
    status: "이론",
    detail: "해석적 추측. 공식 입장은 어떤 방향으로도 없습니다.",
  },
  {
    fact: "닥터와 연결된 숨겨진 파일 또는 아이템",
    status: "미확인",
    detail:
      "커뮤니티 회원들이 추측; 특정 위치나 콘텐츠의 재현 가능한 증거 없음.",
  },
];

const hiddenTriggers = [
  {
    title: "커뮤니티가 관찰한 행동",
    desc: "플레이어들은 Day 2 콘텐츠에서 닥터의 비정상적인 대화 패턴을 보고했습니다. 이러한 관찰이 의도된 디자인인지, 플레이어의 해석인지는 검증되지 않았습니다.",
  },
  {
    title: "보고된 숨겨진 콘텐츠",
    desc: "커뮤니티 회원들은 닥터와 연결된 숨겨진 파일이나 아이템에 대해 추측하고 있습니다. 특정 위치나 콘텐츠에 대한 독립적 검증은 존재하지 않습니다.",
  },
];

const personalityTraits = [
  {
    title: "임상적 태도",
    text: "닥터는 상호작용에서 거리감 있고 임상적으로 자신을 드러냅니다. 그것이 더 깊은 자의식을 숨기고 있는지, 아니면 단지 캐릭터의 원형인지는 검증되지 않았습니다.",
  },
  {
    title: "관찰자 역할",
    text: "커뮤니티 회원들은 닥터가 다른 캐릭터와 사건들을 관찰하는 것처럼 보인다고 지적했습니다. 그것이 메타 인식인지, 표준적 서사 기능인지는 검증되지 않았습니다.",
  },
  {
    title: "Ticket Taker와의 연결",
    text: "두 캐릭터 모두 Day 2 텐트 콘텐츠에 등장합니다. 더 깊은 서사적 연결이 있는지는 커뮤니티의 미검증 추측입니다.",
  },
];

const relatedLinks = [
  { l: "모든 캐릭터", h: "/ko/characters" },
  { l: "Ticket Taker", h: "/ko/characters/ticket-taker" },
  { l: "모든 이론", h: "/ko/theories" },
  { l: "모든 엔딩", h: "/ko/endings" },
];

const decisionLinks = [
  {
    label: "루트 정보 보기 (EN)",
    href: "/walkthroughs/day-2",
    note: "닥터가 등장하는 Day 2 텐트 루트",
  },
  {
    label: "엔딩 상태 보기 (EN)",
    href: "/guides/endings",
    note: "전체 게임에서 확인된 엔딩 대 계획된 엔딩",
  },
  {
    label: "Day 1 가이드 (EN)",
    href: "/walkthroughs/day-1",
    note: "«Missing» 배드 엔딩의 맥락",
  },
  {
    label: "증거 제출하기 (EN)",
    href: "/contribute",
    note: "이 캐릭터에 대한 주장 검증을 도와주세요",
  },
];

const faqData = [
  {
    question: "The Freak Circus의 닥터는 누구인가요?",
    answer:
      "닥터는 Day 2에서 소개된 서커스 의사입니다. Ticket Taker와 함께 텐트에서 호러 장면에 등장합니다. 그의 행동은 임상적이고 거리감 있습니다.",
  },
  {
    question: "닥터에게 루트가 있나요?",
    answer:
      "닥터는 Day 2 텐트 루트에 등장합니다. 그에게 전용 플레이 가능 루트와 특정 엔딩이 있는지는 검증되지 않았습니다. 커뮤니티 회원들이 숨겨진 메커니즘에 대해 추측하고 있지만, 독립적 검증은 없습니다.",
  },
  {
    question: "닥터는 Ticket Taker와 연결되어 있나요?",
    answer:
      "두 캐릭터 모두 Day 2 텐트 루트에 등장합니다. 둘 사이에 더 깊은 연결이 있는지는 커뮤니티의 미검증 추측입니다.",
  },
  {
    question: "닥터에게 엔딩이 있나요?",
    answer: `${koEndingsSentence} 닥터와 연결된 것이 있는지는 검증되지 않았습니다.`,
  },
  {
    question: "닥터는 이야기에서 어떤 역할을 하나요?",
    answer:
      "닥터는 Day 2 업데이트에서 추가된 세 캐릭터 중 한 명입니다. Jester와 Ticket Taker와 함께 텐트 콘텐츠에 등장합니다.",
  },
];

export default function KoDoctorPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <article>
        <section className="relative min-h-[60vh] flex items-end overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              src="/doctor-hero-new.webp"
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
                기록 03
              </div>
              <h1
                className="font-archive text-6xl md:text-8xl lg:text-9xl leading-[0.85] mb-2"
                style={{ color: accent }}
              >
                THE DOCTOR
              </h1>
              <p className="font-label text-muted-paper text-sm tracking-[0.2em] mb-8">
                의사
              </p>
              <div className="flex flex-wrap gap-3 mb-8">
                <span className="font-label text-[0.55rem] px-2.5 py-1 text-status-confirmed border border-status-confirmed/30 bg-status-confirmed/8">
                  상태: 활성
                </span>
                <span className="font-label text-[0.55rem] px-2.5 py-1 text-muted-paper border border-dark-border">
                  첫 등장: Day 1 («Missing» 엔딩 장면); Day 2 (텐트 루트)
                </span>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-dark-border max-w-2xl">
              {statGrid.map((i) => (
                <div key={i.label} className="bg-void-black p-4">
                  <div className="font-label text-[0.5rem] text-faint-paper mb-1">{i.label}</div>
                  <div className="text-paper text-sm font-medium">{i.value}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto grid md:grid-cols-5 gap-8 md:gap-12">
            <div className="md:col-span-3">
              <div
                className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
                style={{ color: accent }}
              >
                <span className="inline-block w-6 h-px" style={{ background: accent }} />
                대상 분석
              </div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-6">
                닥터는 누구인가요?
              </h2>
              <div className="archive-card mb-6" style={{ borderLeft: `3px solid ${accent}` }}>
                <div className="font-label text-[0.55rem] mb-2" style={{ color: accent }}>
                  간단한 답변
                </div>
                <p className="text-faint-paper text-sm leading-relaxed">
                  <strong className="text-paper">닥터</strong>는 Day 2 텐트 콘텐츠에 등장하는
                  서커스 의사입니다. 임상적이고 거리감 있게 자신을 드러냅니다. 더 깊은 서사적
                  의미나 메타 인식이 있는지는 커뮤니티의 미검증 추측입니다.
                </p>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed">
                커뮤니티의 보고에 따라 닥터는 사건이 일어나기 전에 이를 언급하는 것일 수 있습니다.
                그것이 의도된 디자인인지, 플레이어의 해석인지는 여전히 검증되지 않았습니다.
              </p>
            </div>
            <div className="md:col-span-2">
              <div className="relative overflow-hidden">
                <img
                  src="/doctor-hero-new.webp"
                  alt="닥터의 초상"
                  className="w-full object-cover img-cinematic"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <div className="font-label text-[0.5rem] text-faint-paper">
                    대상 초상
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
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
                    <div className="font-label text-[0.5rem] text-faint-paper mb-1">
                      위협 수준
                    </div>
                    <p className="text-faint-paper text-sm">
                      닥터의 위협 수준은 명확하지 않습니다 — 그의 임상적 태도가 일부 플레이어를
                      불안하게 하지만, 그것이 위험을 의미하는지는 검증되지 않았습니다.
                    </p>
                  </div>
                  <div>
                    <div className="font-label text-[0.5rem] text-faint-paper mb-1">인지도</div>
                    <p className="text-faint-paper text-sm">
                      일부 플레이어는 닥터의 대화를 메타 인식으로 해석하지만, 이는 여전히
                      미검증 추측으로 남아 있습니다.
                    </p>
                  </div>
                </div>
              </div>
              <div className="archive-card">
                <div className="font-label text-[0.55rem] text-faint-paper mb-4 pb-2 border-b border-dark-border">
                  분류 데이터
                </div>
                <div className="space-y-4">
                  {classificationRows.map((i) => (
                    <div key={i.l} className="flex items-baseline gap-4">
                      <span className="font-label text-[0.5rem] text-faint-paper w-32 shrink-0">
                        {i.l}
                      </span>
                      <span className="text-paper text-sm">{i.v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              증거 매트릭스
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              실제로 알고 있는 것은 무엇인가요?
            </h2>
            <div className="archive-card">
              <div className="font-label text-[0.55rem] text-faint-paper mb-4 pb-2 border-b border-dark-border">
                사실 / 상태 — 행을 클릭하면 이유를 확인할 수 있습니다
              </div>
              <div className="divide-y divide-dark-border/50">
                {evidenceRows.map((r, i) => (
                  <details key={r.fact} className="group">
                    <summary className="w-full flex items-center justify-between gap-4 py-3 text-left group cursor-pointer list-none">
                      <span className="text-paper/90 text-sm leading-relaxed group-hover:text-paper">
                        {r.fact}
                      </span>
                      <span className="flex items-center gap-3 shrink-0">
                        <span
                          className={`font-label text-[0.55rem] px-2 py-0.5 border whitespace-nowrap ${evidenceStatusStyle(r.status)}`}
                        >
                          {r.status}
                        </span>
                        <span className="font-label text-[0.55rem] text-faint-paper group-open:hidden shrink-0">
                          [+]
                        </span>
                        <span
                          className="font-label text-[0.55rem] hidden group-open:inline shrink-0"
                          style={{ color: accent }}
                        >
                          [−]
                        </span>
                      </span>
                    </summary>
                    <div className="pb-4 pl-1">
                      <p
                        className="text-faint-paper text-xs leading-relaxed border-l-2 pl-3"
                        style={{ borderColor: `${accent}55` }}
                      >
                        {r.detail}
                      </p>
                    </div>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              숨겨진 메커니즘
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              숨겨진 대화 트리거
            </h2>
            <div className="space-y-4">
              {hiddenTriggers.map((t, i) => (
                <div key={i} className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
                  <span
                    className="font-label text-[0.5rem] px-2 py-0.5 mb-3 inline-block"
                    style={{ color: accent, border: `1px solid ${accent}33`, background: `${accent}0D` }}
                  >
                    증거 {String(i + 1).padStart(3, "0")}
                  </span>
                  <h3 className="font-heading text-lg font-bold text-paper mb-2">{t.title}</h3>
                  <p className="text-faint-paper text-sm leading-relaxed">{t.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              엔딩 목록
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              닥터 루트의 엔딩
            </h2>
            <div className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
              <div className="flex items-center gap-3 mb-3">
                <span className="font-label text-[0.55rem] px-2 py-0.5 border border-status-unverified/30 text-status-unverified bg-status-unverified/8">
                  확인된 엔딩 없음
                </span>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed">
                닥터에게 전용 루트와 연결된 확인된 엔딩은 없습니다. 닥터와 특별히 연결된
                엔딩이 있는지는 검증되지 않았습니다.
              </p>
              <p className="text-muted-paper text-xs mt-3">{koEndingsSentence}</p>
            </div>
          </div>
        </section>

        <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              행동 분석
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              성격 분석
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {personalityTraits.map((t, i) => (
                <div key={i} className="archive-card">
                  <h3 className="font-heading text-base font-bold text-paper mb-2">{t.title}</h3>
                  <p className="text-faint-paper text-sm leading-relaxed">{t.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              이론 연결
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              팬 이론
            </h2>
            <div className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
              <p className="text-faint-paper text-sm leading-relaxed mb-4">
                커뮤니티 회원들은 닥터의 서사적 역할에 대해 추측하고 있으며, 메타 인식과
                서커스의 본질과의 연결에 대한 이론을 포함합니다. 이러한 이론 중 무엇이
                맞는지는 검증되지 않았습니다.
              </p>
              <p className="text-faint-paper text-sm leading-relaxed">
                커뮤니티 이론 전체 목록은{" "}
                <Link
                  href="/theories"
                  className="text-paper hover:text-circus-red transition-colors underline underline-offset-2"
                >
                  이론 허브 (EN)
                </Link>
                를 참조하세요.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-void-black py-16 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div className="font-label text-[0.6rem] mb-4" style={{ color: accent }}>
              관련 파일
            </div>
            <div className="flex flex-wrap gap-2">
              {relatedLinks.map((lnk) => (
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

        <section className="bg-void-black py-16 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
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

        <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-4xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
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

        <section className="max-w-6xl mx-auto px-4 md:px-12 pb-12">
          <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
            <p className="text-faint-paper text-xs leading-relaxed">
              {KO_FOOTER_NOTE} 2026년 9월 28일에 검토됨.
            </p>
            <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
              <Link href="/ko/characters" className="text-circus-red hover:opacity-80">
                ← /KO/CHARACTERS로 돌아가기
              </Link>
              <Link href="/characters/doctor" className="text-faint-paper hover:text-paper">
                ENGLISH VERSION
              </Link>
            </div>
          </div>
        </section>
      </article>
      <ContinueExploring lang="ko" />
      <Footer />
    </main>
  );
}

function evidenceStatusStyle(status: string): string {
  switch (status) {
    case "확인됨":
      return "text-status-confirmed border-status-confirmed/30 bg-status-confirmed/8";
    case "뒷받침됨":
      return "text-status-likely border-status-likely/30 bg-status-likely/8";
    case "커뮤니티":
    case "미확인":
      return "text-status-unverified border-status-unverified/30 bg-status-unverified/8";
    case "이론":
      return "text-status-corrupted/80 border-status-corrupted/25 bg-status-corrupted/8";
    default:
      return "text-faint-paper border-dark-border bg-dark-border/20";
  }
}
