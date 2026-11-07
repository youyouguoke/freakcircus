import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { KO_FOOTER_NOTE } from "@/i18n/ko";
import {
  CURRENT_VERSION,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  DEVELOPER,
  ITCH_IO_URL,
  RELEASED_DAYS_LABEL,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

const accent = "var(--circus-red)";

export const metadata: Metadata = {
  title: "The Freak Circus 이론 — 연대기 및 숨겨진 로어 분석 | 한국어",
  description:
    "The Freak Circus 이론 완전 가이드. Pierrot의 루프 이론, Doctor의 의식 이론, 연대기 오염, 숨겨진 로어, 기억 글리치, 커뮤니티 조사를 살펴 보세요. 증거와 분석과 함께 설명되는 모든 팬 이론.",
  keywords: [
    "The Freak Circus 이론",
    "The Freak Circus 로어",
    "The Freak Circus 연대기",
    "The Freak Circus 숨겨진 의미",
    "Pierrot 이론",
    "Doctor 이론",
    "연대기 오염",
    "기억 글리치",
    "숨겨진 로어",
    "팬 이론",
    "루프 이론",
    "리플레이 이상 현상",
  ],
  alternates: { canonical: "https://freak-circus.com/ko/theories" },
  openGraph: {
    title: "The Freak Circus 이론 — 연대기 및 숨겨진 로어 분석",
    description:
      "The Freak Circus 이론 완전 가이드. Pierrot의 루프 이론, Doctor의 의식, 연대기 오염, 숨겨진 로어, 커뮤니티 조사.",
    type: "website",
    url: "https://freak-circus.com/ko/theories",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Freak Circus 이론 — 로어 및 팬 이론 가이드 | Freak Circus Hub",
    description:
      "The Freak Circus 이론 완전 가이드. 증거와 분석과 함께 설명되는 모든 팬 이론.",
  },
};

const heroStats = [
  { label: "커뮤니티 이론", value: "6" },
  { label: "부분 확인됨", value: "1" },
  { label: "개발자 확인됨", value: "0" },
];

const evidenceWall = [
  { id: "T_04", title: "Pierrot의 루프", href: "#teorias" },
  { id: "T_11", title: "Doctor는 알고 있나?", href: "#teorias" },
  { id: "T_07", title: "기억 글리치", href: "#teorias" },
  { id: "T_15", title: "모든 엔딩 가이드", href: "/ko/walkthroughs/all-endings-guide" },
  { id: "T_22", title: "가면 이론", href: "#teorias" },
  { id: "T_??", title: "손상됨", href: "#teorias" },
];

const theories = [
  {
    id: "T_01",
    title: "Pierrot와 Harlequin은 거울이다",
    status: "🧠 이론",
    statusClass:
      "text-status-corrupted/80 border border-status-corrupted/25 bg-status-corrupted/8",
    character: "Pierrot / Harlequin",
    desc: "일부 팬들은 Pierrot와 Harlequin이 같은 인격의 두 면을 나타낸다고 추측합니다. 하나는 고통을 납작하게 삼키고, 다른 하나는 겉으로 드러냅니다. 2일차의 콜롬비나 전설이 이를 어느 정도 뒷받침하지만, 여전히 검증되지 않은 추측입니다.",
    tags: ["캐릭터 이론", "미확인"],
  },
  {
    id: "T_02",
    title: "서커스는 루프다",
    status: "🧠 이론",
    statusClass:
      "text-status-corrupted/80 border border-status-corrupted/25 bg-status-corrupted/8",
    character: "모두",
    desc: "일부 플레이어는 게임의 구조(1일차 → 2일차 → 엔딩 → 리플레이)가 서사적 루프를 암시한다고 믿습니다. 게임 메커니즘인지 세계관 안의 현상인지는 알 수 없습니다. 공식 출처는 확인도 부정도 하지 않았습니다.",
    tags: ["메타 이론", "미확인"],
  },
  {
    id: "T_03",
    title: "콜롬비나의 죽음이 모든 것을 견인한다",
    status: "◐ 부분 확인됨",
    statusClass: "text-amber-400 border border-amber-500/30 bg-amber-500/8",
    character: "콜롬비나",
    desc: "2일차에 콜롬비나 전설이 존재하며 Pierrot와 Harlequin의 라이벌 관계를 설명한다는 것이 확인되었습니다. 그러나 그녀의 죽음의 구체적인 세부 사항과 라이벌 관계 이상의 서사적 의미는 독립적으로 검증되지 않았습니다.",
    tags: ["로어 이론", "부분 확인됨"],
  },
  {
    id: "T_04",
    title: "Doctor는 보여주는 것보다 더 많이 안다",
    status: "🧠 이론",
    statusClass:
      "text-status-corrupted/80 border border-status-corrupted/25 bg-status-corrupted/8",
    character: "Doctor",
    desc: "커뮤니티 구성원들은 Doctor가 게임 속 사건에 대한 메타 인식을 갖고 있다고 추측합니다. 이는 2일차 콘텐츠에서의 관찰자 역할에 근거합니다. 구체적인 대화나 게임 데이터가 4차원을 깨는 행동을 검증한 적은 없습니다.",
    tags: ["캐릭터 이론", "미확인"],
  },
  {
    id: "T_05",
    title: "계획된 엔딩들은 하나의 패턴을 이룬다 (미검증 커뮤니티 이론)",
    status: "🧠 이론",
    statusClass:
      "text-status-corrupted/80 border border-status-corrupted/25 bg-status-corrupted/8",
    character: "모두",
    desc: `개발자가 공표한 ${ENDINGS_PLANNED}개의 계획된 엔딩(아직 게임에 없음)을 두고, 일부 팬들은 이것이 서커스에 대한 서로 다른 주제적 응답(수용, 거부, 초월)을 나타낼 수 있다고 추측합니다. 순수한 추측입니다: 공식 출처는 어떤 엔딩의 이름이나 설명도 공개하지 않았습니다.`,
    tags: ["엔딩 이론", "미확인"],
  },
  {
    id: "T_06",
    title: "3일차가 진실을 밝힐 것이다",
    status: "🧠 이론",
    statusClass:
      "text-status-corrupted/80 border border-status-corrupted/25 bg-status-corrupted/8",
    character: "모두",
    desc: "3일차는 계획되었지만 아직 출시되지 않았다는 것이 확인되었습니다. 일부 팬들은 3일차가 1일차와 2일차의 미해결 질문들을 해결해 주기를 기대합니다. 개발자는 스크립트가 완성되었고 프로그래밍이 진행 중이라고 밝혔습니다. 콘텐츠의 구체적인 세부 사항은 공식적으로 공개되지 않았습니다.",
    tags: ["향후 콘텐츠", "미확인"],
  },
];

const relatedEndings = [
  { name: "«Missing» (배드 엔딩)", status: "확인됨", statusClass: "text-status-confirmed" },
  { name: "Pierrot 엔딩", status: "계획됨", statusClass: "text-amber-400" },
  { name: "Harlequin 엔딩", status: "계획됨", statusClass: "text-amber-400" },
  { name: "주인공 엔딩", status: "계획됨", statusClass: "text-amber-400" },
  { name: "모두 함께", status: "계획됨", statusClass: "text-amber-400" },
];

const relatedFiles = [
  { label: "콜롬비나 (KO)", href: "/ko/characters/columbina" },
  { label: "모든 캐릭터 (KO)", href: "/ko/characters" },
  { label: "모든 엔딩 (KO)", href: "/ko/endings" },
  { label: "공략 가이드 (KO)", href: "/ko/walkthroughs" },
  { label: "Pierrot는 루트를 기억한다", href: "/ko/theories/pierrot-remembers-routes" },
  { label: "로어", href: "/ko/lore" },
];

const faqData = [
  {
    question: "개발자가 어떤 이론을 확인했나요?",
    answer: `아니요. 개발자는 커뮤니티 이론 중 어떤 것도 직접 확인하거나 부정하지 않았습니다. 게임은 활발한 개발 중(${CURRENT_VERSION})이며 3일차는 계획되었지만 아직 출시되지 않았습니다.`,
  },
  {
    question: "Pierrot는 이전 플레이를 기억하나요?",
    answer:
      "검증되지 않은 커뮤니티 이론입니다. 일부 플레이어는 여러 번 플레이한 후 Pierrot의 대화가 바뀐다고 보고하지만, 숨겨진 카운터나 기억 메커니즘이 독립적으로 검증된 적은 없습니다. 구체적인 세이브 파일 오프셋에 대한 주장은 확인되지 않았습니다.",
  },
  {
    question: "콜롬비나 전설이란 무엇인가요?",
    answer:
      "콜롬비나 전설이 2일차에 등장한다는 것이 확인되었습니다. 이는 Pierrot와 Harlequin의 라이벌 관계 이면의 이야기를 설명합니다. 콜롬비나는 Harlequin에게 살해당한 사망한 캐릭터입니다. YouTube 플레이 영상으로 검증되었습니다.",
  },
  {
    question: "3일차가 미해결 질문에 답할까요?",
    answer:
      "3일차는 계획되었지만 아직 출시되지 않았다는 것이 확인되었습니다. 개발자는 스크립트가 완성되었고 프로그래밍이 진행 중이라고 밝혔습니다. 콘텐츠의 구체적인 세부 사항은 공식적으로 공개되지 않았습니다. 커뮤니티의 미해결 질문을 해결할지는 알 수 없습니다.",
  },
  {
    question: "엔딩은 몇 개인가요?",
    answer: `현재 빌드에는 확인된 엔딩이 ${ENDINGS_CONFIRMED}개 있습니다: «Missing»(배드 엔딩). 개발자는 itch.io에서 ${ENDINGS_PLANNED}개의 계획된 엔딩(Pierrot 엔딩, Harlequin 엔딩, 주인공 엔딩, 모두 함께)을 나열했지만, 아직 구현된 것은 없습니다. 개발자의 발언: "the script is still a work in progress, so no endings are fully planned yet"(스크립트는 아직 작업 중이므로 어떤 엔딩도 완전히 확정되지 않았습니다).`,
  },
];

export default function KoTheoriesPage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      {/* ═══ 히어로 ═══ */}
      <section className="relative min-h-[55vh] flex items-end overflow-hidden">
        <div className="absolute inset-0 z-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/hero-theories.webp"
            alt=""
            className="w-full h-full object-cover opacity-30 img-cinematic"
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-void-black/60 via-void-black/70 to-void-black" />
          <div className="absolute inset-0 vhs-scanlines opacity-20" />
        </div>
        <div className="relative z-10 max-w-6xl mx-auto w-full px-4 md:px-12 pb-16 pt-32">
          <div>
            <div className="font-label text-faint-paper text-[0.6rem] mb-4 flex items-center gap-3">
              <span className="inline-block w-8 h-px" style={{ background: accent }} />
              커뮤니티 이론
            </div>
            <h1
              className="font-archive text-6xl md:text-8xl leading-[0.85] mb-2"
              style={{ color: accent }}
            >
              이론
            </h1>
            <p className="font-label text-muted-paper text-sm tracking-[0.2em] mb-8">
              팬 추측 및 분석
            </p>
            <p className="text-faint-paper text-sm leading-relaxed max-w-2xl mb-8">
              {DEVELOPER}의 18+ 심리 공포 비주얼 노벨 The Freak Circus에 대한 커뮤니티의
              이론들. 이 이론들 중 확인된 것은 없습니다. 3일차는 계획되었지만 아직
              출시되지 않았습니다.
            </p>
            <div className="grid grid-cols-3 gap-px bg-dark-border max-w-2xl">
              {heroStats.map((item) => (
                <div key={item.label} className="bg-void-black p-4">
                  <div className="font-display text-3xl mb-1" style={{ color: accent }}>
                    {item.value}
                  </div>
                  <div className="font-label text-[0.5rem] text-faint-paper">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ 증거의 벽 ═══ */}
      <section className="bg-void-black py-16 px-4 md:px-12 border-t border-dark-border/50">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            증거의 벽 // 극비
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {evidenceWall.map((t) => (
              <Link
                key={t.id}
                href={t.href}
                className="block bg-archive-black border border-dark-border p-6 hover:border-circus-red transition-colors group"
              >
                <div className="font-label text-xs text-faint-paper mb-2">search</div>
                <div className="font-label text-2xl mb-1" style={{ color: accent }}>
                  {t.id}
                </div>
                <div className="font-heading text-sm font-bold text-paper">{t.title}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ 주요 이론 ═══ */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            주요 이론
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-4">
            콜롬비나의 죽음이 핵심이다
          </h2>
          <div className="font-label text-[0.55rem] px-2 py-0.5 border border-amber-500/30 text-amber-400 bg-amber-500/8 inline-block mb-6">
            ◐ 부분 확인됨
          </div>
          <p className="text-faint-paper text-sm leading-relaxed mb-6">
            검증된 근거가 어느 정도 있는 유일한 이론입니다: 2일차의 콜롬비나 전설이
            Pierrot와 Harlequin의 라이벌 관계를 설명한다는 것이 확인되었습니다. 콜롬비나는
            Harlequin에게 살해당했으며, 이 사건이 게임의 중심 갈등을 견인합니다.
          </p>
          <div className="archive-card">
            <h3 className="font-heading text-lg font-bold text-paper mb-3">우리가 아는 것</h3>
            <ul className="space-y-2 text-faint-paper text-sm">
              <li>• 콜롬비나는 사망한 캐릭터 — 개발자 확인</li>
              <li>• 콜롬비나 전설이 2일차에 등장 — YouTube 플레이 영상으로 확인</li>
              <li>• Pierrot와 Harlequin이 라이벌인 이유를 설명 — 다수 출처로 확인</li>
              <li>• 그녀의 죽음의 구체적인 세부 사항과 더 넓은 의미는 여전히 검증되지 않음</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ═══ 이론 아카이브 ═══ */}
      <section id="teorias" className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            이론 아카이브
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-4">
            커뮤니티의 6가지 이론
          </h2>
          <p className="text-faint-paper text-sm mb-8 max-w-2xl">
            The Freak Circus에 대한 팬 이론들. 개발자가 확인한 것은 하나도 없습니다.
            게임플레이 관찰에 기반한 커뮤니티의 추측입니다.{" "}
            <strong className="text-paper">🧠 이론</strong> 라벨은 커뮤니티의
            해석입니다:
            <strong className="text-paper"> 절대 사실로 취급해서는 안 됩니다</strong>.
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            {theories.map((t) => (
              <div key={t.id} className="archive-card">
                <div className="flex items-center gap-3 mb-3">
                  <span className="font-label text-xs" style={{ color: accent }}>
                    {t.id}
                  </span>
                  <span className={`font-label text-[0.5rem] px-2 py-0.5 ${t.statusClass}`}>
                    {t.status}
                  </span>
                </div>
                <h3 className="font-heading text-lg font-bold text-paper mb-2">{t.title}</h3>
                <div className="font-label text-[0.55rem] text-faint-paper mb-3">
                  대상: {t.character}
                </div>
                <p className="text-faint-paper text-sm leading-relaxed mb-4">{t.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {t.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-label text-[0.5rem] text-faint-paper border border-dark-border px-2 py-0.5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ 이론 간 연결 ═══ */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            연결 지도
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-4">
            이론 간 연결
          </h2>
          <p className="text-faint-paper text-sm mb-8">
            주요 커뮤니티 이론들이 서로 어떻게 연결되는지. 확인됨으로 표시된 곳을 제외하고
            모든 연결은 추측입니다.
          </p>
          <div className="archive-card">
            <div className="space-y-4">
              {[
                { from: "콜롬비나의 죽음", to: "Pierrot–Harlequin 라이벌 관계", relation: "설명함", verified: true },
                { from: "Pierrot–Harlequin 라이벌 관계", to: "다중 엔딩 이론", relation: "암시함", verified: false },
                { from: "2일차 텐트 루트", to: "캐릭터별 특정 엔딩", relation: "뒷받침함", verified: false },
                { from: `${ENDINGS_PLANNED}개의 계획된 엔딩(아직 게임에 없음)`, to: "루트별 엔딩 이론", relation: "함축함", verified: false },
                { from: "계획된 3일차", to: "더 많은 엔딩이 올 것임", relation: "개발자 확인", verified: true },
              ].map((c, i) => (
                <div key={i} className="flex items-center gap-3 text-sm">
                  <span className="text-faint-paper flex-1 text-right">{c.from}</span>
                  <span
                    className={`font-label text-[0.5rem] px-2 py-0.5 shrink-0 ${
                      c.verified
                        ? "text-status-confirmed border border-status-confirmed/30 bg-status-confirmed/8"
                        : "text-amber-400 border border-amber-500/30 bg-amber-500/8"
                    }`}
                  >
                    {c.verified ? "✓ 확인됨" : "◐ 근거 있음"}
                  </span>
                  <span className="text-faint-paper flex-1">{c.to}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ 우리가 실제로 아는 것 ═══ */}
      <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            확인된 사실 게시판
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-4">
            우리가 실제로 아는 것
          </h2>
          <p className="text-faint-paper text-sm mb-8">
            커뮤니티 이론의 토대가 되는 The Freak Circus에 대한 검증된 사실들.
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              { category: "캐릭터", fact: "Pierrot와 Harlequin은 두 주인공 캐릭터입니다(1일차)" },
              { category: "캐릭터", fact: "Jester, Doctor, Ticket Taker가 2일차에 등장합니다" },
              { category: "로어", fact: "콜롬비나는 사망했습니다 — Harlequin에게 살해당함" },
              { category: "로어", fact: "콜롬비나 전설은 Pierrot와 Harlequin의 라이벌 관계를 설명합니다" },
              { category: "엔딩", fact: `확인된 엔딩 ${ENDINGS_CONFIRMED}개: «Missing»(배드 엔딩)` },
              { category: "엔딩", fact: `itch.io에 날열된 계획된 엔딩 ${ENDINGS_PLANNED}개(Pierrot 엔딩, Harlequin 엔딩, 주인공 엔딩, 모두 함께) — 아직 구현되지 않음` },
              { category: "구조", fact: `${RELEASED_DAYS_LABEL} 출시됨, 3일차 계획됨` },
              { category: "구조", fact: `게임은 버전 ${CURRENT_VERSION}, 활발한 개발 중` },
            ].map((item, i) => (
              <div key={i} className="archive-card flex items-start gap-3">
                <span className="font-label text-[0.5rem] text-status-confirmed border border-status-confirmed/30 bg-status-confirmed/8 px-2 py-0.5 uppercase shrink-0">
                  ✓ {item.category}
                </span>
                <span className="text-faint-paper text-sm">{item.fact}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ 미확인 주장 ═══ */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            손상된 아카이브
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-4">
            미확인 주장
          </h2>
          <p className="text-faint-paper text-sm mb-8">
            커뮤니티에 떠돌지만 독립적으로 검증되지 않은 주장들입니다.
            회의적으로 접근하세요.
          </p>
          <div className="space-y-4">
            {[
              {
                claim: "세이브 파일의 숨겨진 메커니즘",
                desc: "일부 플레이어는 게임이 세이브 파일의 숨겨진 카운터를 사용해 플레이 간 데이터를 추적한다고 주장합니다. 구체적인 오프셋(예: 오프셋 0x4A20의 카운터)에 대한 주장은 커뮤니티의 미검증 추측입니다 — 독립적인 검증은 존재하지 않습니다.",
              },
              {
                claim: "4차원을 깨는 대화",
                desc: "캐릭터가 (주인공이 아닌) 플레이어나 이전 플레이를 언급한다는 보고입니다. 잘못 기억된 대화이거나 커뮤니티의 신화일 수 있습니다.",
              },
              {
                claim: "파일에서 채굴한 미사용 콘텐츠",
                desc: "게임의 미사용 파일에 삭제된 엔딩, 숨겨진 루트, 개발자의 메시지가 들어 있다는 주장입니다. 검증된 데이터 채굴 결과는 공개된 적 없습니다.",
              },
              {
                claim: "플레이 간 아키텍처 변화",
                desc: "일부 플레이어는 여러 번 플레이한 후 게임 환경이 바뀐다고 보고합니다. 확인 편향일 수도, 진짜 숨겨진 메커니즘일 수도 있습니다 — 독립적인 검증 없음.",
              },
            ].map((item, i) => (
              <div key={i} className="archive-card border-l-4" style={{ borderLeftColor: "rgba(245,158,11,0.3)" }}>
                <div className="flex items-center gap-3 mb-2 flex-wrap">
                  <h3 className="font-heading text-lg font-bold text-paper">{item.claim}</h3>
                  <span className="font-label text-[0.5rem] px-2 py-0.5 text-faint-paper border border-dark-border">
                    △ 미확인
                  </span>
                </div>
                <p className="text-faint-paper text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ 상징 분석 ═══ */}
      <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            상징적 해석
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-4">
            상징 분석
          </h2>
          <p className="text-faint-paper text-sm mb-8">
            커뮤니티가 식별한 The Freak Circus의 반복되는 상징들. 해석은 추측성입니다(△
            미확인), 서사 장면 자체가 확인된 경우는 제외.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                title: "거울",
                desc: "2일차의 거울 신은 확인된 서사 장면입니다. 커뮤니티 구성원들은 거울을 자기 성찰, 이중 정체성, Pierrot–Harlequin 라이벌 관계로 해석합니다 — 해석은 △ 미확인.",
              },
              {
                title: "분홍색 티켓",
                desc: "분홍색 티켓은 1일차 카페 신에서 등장합니다. 플롯 요소 이상의 의미는 알 수 없습니다. 커뮤니티의 색채 상징에 대한 추측은 검증되지 않았습니다.",
              },
              {
                title: "서커스 텐트",
                desc: "2일차는 텐트 기반 루트를 도입합니다. 각 텐트에는 서로 다른 캐릭터의 콘텐츠가 들어 있는 것으로 보입니다. 텐트에 서사 기능 이상의 상징적 의미가 있는지는 알 수 없습니다.",
              },
              {
                title: "콜롬비나 전설",
                desc: "콜롬비나의 이야기는 게임에서 확인된 가장 상징적으로 풍부한 요소입니다. 그녀가 Harlequin에게 살해당한 사건은 중심 갈등을 견인하며, 잃어버린 순진함의 표현으로 해석되기도 했습니다 — 해석은 △ 미확인.",
              },
            ].map((s, i) => (
              <div key={i} className="archive-card">
                <h3 className="font-heading text-lg font-bold text-paper mb-2">{s.title}</h3>
                <p className="text-faint-paper text-sm">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ 미해결 질문 ═══ */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            미결 사건
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-4">
            미해결 질문
          </h2>
          <p className="text-faint-paper text-sm mb-8">
            커뮤니티가 여전히 조사 중인 The Freak Circus에 대한 미해결 질문들.
          </p>
          <div className="space-y-4">
            {[
              `계획된 ${ENDINGS_PLANNED}개의 엔딩은 무엇인가요?`,
              "게임이 플레이어의 행동을 플레이 간 추적하나요?",
              "3일차는 이야기에 무엇을 더할까요?",
              "모든 루트를 완료해야 하는 \"진정한\" 엔딩이 있나요?",
              "2일차 거울 신의 의미는 무엇인가요?",
              "아직 발견되지 않은 숨겨진 메커니즘이 있나요?",
            ].map((q, i) => (
              <div key={i} className="archive-card p-4 flex items-center gap-3">
                <span className="font-label text-xs text-faint-paper shrink-0">Q{i + 1}</span>
                <span className="text-faint-paper text-sm">{q}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ 확인된 연대기 ═══ */}
      <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            타임라인 // 확인됨
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            확인된 연대기
          </h2>
          <div className="space-y-4">
            {[
              { year: "2024", event: "The Freak Circus 초기 출시 — Pierrot와 Harlequin과 함께 1일차 콘텐츠 공개" },
              { year: "2024-25", event: "2일차 업데이트 — 텐트 루트, 콜롬비나 전설, Jester/Doctor/Ticket Taker 캐릭터 추가" },
              { year: "2025", event: "커뮤니티가 «Missing»을 유일하게 이름이 붙은 엔딩으로 확인" },
              { year: "2025-26", event: `개발자가 itch.io에서 ${ENDINGS_PLANNED}개의 계획된 엔딩을 나열 — 아직 구현된 것 없음` },
              { year: "2026", event: "3일차는 계획되었지만 아직 출시되지 않음 — 개발자는 스크립트 완성과 프로그래밍 진행 중을 밝힘" },
            ].map((e, i) => (
              <div key={i} className="flex items-start gap-4">
                <span className="font-label text-xs shrink-0 w-16" style={{ color: accent }}>
                  {e.year}
                </span>
                <span className="text-faint-paper text-sm">{e.event}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ 커뮤니티 토론 ═══ */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            조사실
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-4">
            커뮤니티 토론
          </h2>
          <p className="text-faint-paper text-sm mb-8">
            The Freak Circus 커뮤니티는 Reddit(r/TheFreakCircus), YouTube, Discord에서
            활발합니다. 주요 토론 주제는 다음과 같습니다:
          </p>
          <div className="space-y-4">
            {[
              {
                topic: `계획된 ${ENDINGS_PLANNED}개의 엔딩은 무엇인가요?`,
                desc: `가장 많이 논의되는 질문입니다. 개발자는 itch.io에서 ${ENDINGS_PLANNED}개의 계획된 엔딩(Pierrot 엔딩, Harlequin 엔딩, 주인공 엔딩, 모두 함께)을 나열했습니다. 현재 빌드에는 구현된 것이 없습니다.`,
              },
              {
                topic: "거울 신의 의미",
                desc: "2일차의 거울 신은 존재한다고 확인되었습니다. 커뮤니티는 그 서사적 의미와 숨겨진 메커니즘이 있는지를 놓고 논쟁합니다.",
              },
              {
                topic: "3일차에 대한 기대",
                desc: "3일차가 계획되었다고 확인되면서, 커뮤니티는 어떤 콘텐츠와 엔딩, 폭로가 있을지 추측합니다.",
              },
              {
                topic: "콜롬비나의 전체 이야기",
                desc: "콜롬비나의 죽음은 확인되었지만, 그녀의 이야기 전체와 서사에 미치는 영향은 여전히 커뮤니티의 조사 대상입니다.",
              },
            ].map((item, i) => (
              <div key={i} className="archive-card">
                <h3 className="font-heading text-lg font-bold text-paper mb-2">{item.topic}</h3>
                <p className="text-faint-paper text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ 관련 엔딩 ═══ */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            관련 엔딩
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            엔딩 상태
          </h2>
          <div className="grid md:grid-cols-2 gap-3">
            {relatedEndings.map((e) => (
              <Link
                key={e.name}
                href="/ko/endings"
                className="archive-card flex items-center justify-between hover:border-circus-red transition-colors"
              >
                <span className="font-heading text-sm font-bold text-paper">{e.name}</span>
                <span className={`font-label text-[0.55rem] ${e.statusClass}`}>{e.status}</span>
              </Link>
            ))}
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

      {/* ═══ 새 조사 제출 ═══ */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            아카이브 신규 항목
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            새 조사 제출하기
          </h2>

          <div className="border border-dark-border bg-void-black p-6 md:p-8">
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="font-label text-[0.55rem] text-faint-paper block mb-2">
                  이론 제목
                </label>
                <input
                  type="text"
                  className="w-full bg-archive-black border border-dark-border p-3 text-paper text-sm focus:border-circus-red focus:outline-none"
                  placeholder="이론 제목을 입력하세요..."
                />
              </div>
              <div>
                <label className="font-label text-[0.55rem] text-faint-paper block mb-2">
                  중심 캐릭터
                </label>
                <input
                  type="text"
                  className="w-full bg-archive-black border border-dark-border p-3 text-paper text-sm focus:border-circus-red focus:outline-none"
                  placeholder="어느 캐릭터인가요?"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="font-label text-[0.55rem] text-faint-paper block mb-2">
                  신뢰 수준
                </label>
                <select className="w-full bg-archive-black border border-dark-border p-3 text-paper text-sm focus:border-circus-red focus:outline-none">
                  <option>커뮤니티에서 받아들임</option>
                  <option>논쟁적</option>
                  <option>미확인</option>
                  <option>손상됨</option>
                </select>
              </div>
              <div>
                <label className="font-label text-[0.55rem] text-faint-paper block mb-2">
                  반복 조건 (해당하는 경우)
                </label>
                <input
                  type="text"
                  className="w-full bg-archive-black border border-dark-border p-3 text-paper text-sm focus:border-circus-red focus:outline-none"
                  placeholder="루프 횟수, 루트 요구사항..."
                />
              </div>
            </div>

            <div className="mb-6">
              <label className="font-label text-[0.55rem] text-faint-paper block mb-2">
                증거 요약
              </label>
              <textarea
                className="w-full bg-archive-black border border-dark-border p-3 text-paper text-sm focus:border-circus-red focus:outline-none h-32 resize-none"
                placeholder="증거와 관찰 내용을 설명하세요..."
              ></textarea>
            </div>

            <button className="px-6 py-3 border border-circus-red text-circus-red hover:bg-circus-red hover:text-void-black transition-colors font-label text-[0.6rem] tracking-widest">
              조사 제출
            </button>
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
            이론 FAQ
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
          <p className="text-dim-paper text-xs mt-6">
            엔딩 및 버전 데이터 출처: itch.io ({ITCH_IO_URL}).
          </p>
        </div>
      </section>

      {/* ═══ 클로징 ═══ */}
      <section className="bg-void-black py-16 px-4 md:px-12 border-t border-dark-border/50">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex flex-wrap gap-3 justify-center mb-4">
            <span className="font-label text-[0.55rem] px-3 py-1 border border-dark-border text-faint-paper">
              BRANCH_09
            </span>
            <span className="font-label text-[0.55rem] px-3 py-1 border border-dark-border text-faint-paper">
              LOOP_FAILED
            </span>
          </div>
          <h2
            className="font-archive text-3xl md:text-5xl mb-4"
            style={{ color: accent }}
          >
            어떤 이론은 설명이 너무 많다
          </h2>
          <p className="text-faint-paper text-sm mb-8 max-w-2xl mx-auto">
            The Freak Circus 아카이브에 묻힌 숨겨진 루트, 리플레이 이상 현상, 심리적
            패턴을 조사하세요.
          </p>
          <Link
            href="/ko/lore"
            className="inline-block px-6 py-3 border border-circus-red font-label text-[0.6rem] tracking-widest hover:bg-circus-red hover:text-void-black transition-colors"
          >
            조사 계속하기 →
          </Link>
        </div>
      </section>

      {/* ═══ 푸터 바 ═══ */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-12">
        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {KO_FOOTER_NOTE} 2026년 10월 18일에 검토됨.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/ko/" className="text-circus-red hover:opacity-80">
              ← /KO/로 돌아가기
            </Link>
            <Link href="/theories" className="text-faint-paper hover:text-paper">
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
