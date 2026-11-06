import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { KO_FOOTER_NOTE } from "@/i18n/ko";
import {
  ENDINGS_CONFIRMED,
  ENDINGS_BAD,
  ENDINGS_PLANNED,
  ENDINGS_TOTAL,
  PLANNED_ENDINGS_LIST,
  CURRENT_VERSION,
} from "@/lib/site-facts";

export const dynamic = "force-static";

const endingsFaqData = [
  {
    question: "The Freak Circus의 결말은 몇 개인가요?",
    answer: `현재 버전에는 ${ENDINGS_TOTAL}개의 확인된 결말이 있습니다: ${ENDINGS_BAD}개의 배드 엔딩(«Missing»). 개발자는 ${ENDINGS_PLANNED}개의 추가 결말(${PLANNED_ENDINGS_LIST.join(", ")})를 계획했다고 밝혔지만, 아직 구현되지 않았습니다. 개발자는 "the script is still a work in progress, so no endings are fully planned yet."(스크립트는 아직 작업 중이므로 어떤 결말도 완전히 확정되지 않았다)고 밝혔습니다.`,
  },
  {
    question: "The Freak Circus의 진정한 엔딩(True Ending)은 무엇인가요?",
    answer:
      "어떤 결말도 보편적으로 진정한 엔딩으로 인정받지 못하고 있습니다. 개발자는 공식적인 캐논 결말을 확인하지 않았습니다.",
  },
  {
    question: "확인된 배드 엔딩은 무엇인가요?",
    answer:
      "«Missing»이 현재 버전에 존재하는 유일하게 확인된 결말입니다. 배드 엔딩입니다. 해금 조건 확인됨: 1일차 오프닝 대결에서 «Do nothing»(아무것도 하지 않기) 선택.",
  },
  {
    question: "계획된 결말들이 데모에 있나요?",
    answer: `${ENDINGS_PLANNED}개의 계획된 결말(Pierrot's, Harlequin's, Protagonist's, "All together")은 itch.io 공식 페이지의 "What is planned?" 섹션에 나열되어 있지만, 현재 버전 ${CURRENT_VERSION}에는 아직 구현되어 있지 않습니다.`,
  },
  {
    question: "앞으로 결말이 더 추가되나요?",
    answer:
      '네. 개발자는 구체적인 계획된 결말 4개와 Day 3 콘텐츠를 공개했습니다. 하지만 개발자는 또한 다음과 같이 경고합니다: "the script is still a work in progress, so no endings are fully planned yet."(스크립트는 아직 작업 중이므로 어떤 결말도 완전히 확정되지 않았다).',
  },
];

const endingsJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "FAQPage",
      mainEntity: endingsFaqData.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
  ],
};

export const metadata: Metadata = {
  title: "The Freak Circus 결말 — 모든 결말, 루트, 조건 가이드 | 한국어",
  description:
    "한국어 The Freak Circus 결말 가이드: 확인된 결말 1개(배드 엔딩 «Missing»)와 개발자가 계획했지만 아직 구현되지 않은 결말 4개. 루트 분석, 커뮤니티 발견, 타임라인 포함.",
  keywords: [
    "The Freak Circus 결말",
    "The Freak Circus 결말 가이드",
    "The Freak Circus Missing 결말",
    "The Freak Circus 엔딩",
    "The Freak Circus 루트",
    "진정한 엔딩",
    "결말 해금 방법",
    "Pierrot 결말",
    "Harlequin 결말",
    "히든 엔딩",
  ],
  alternates: { canonical: "https://freak-circus.com/ko/endings" },
};

const tocSections = [
  { name: "확인된 결말", href: "#confirmed" },
  { name: "계획된 결말(미구현)", href: "#planned" },
  { name: "결말 분석", href: "#explained" },
];

const discoveries = [
  {
    title: "«Missing» 결말로 확인",
    desc: "커뮤니티는 «Missing»이 게임 내 이름이 붙은 유일한 결말임을 확인했습니다.",
    tags: ["✓ 확인됨", "배드 엔딩"],
    source: "YouTube 플레이 영상",
  },
  {
    title: "확인 1개 + 계획 4개",
    desc: '현재 버전에는 확인된 배드 엔딩 1개(«Missing»)가 있습니다. 개발자는 추가 결말 4개(Pierrot\'s, Harlequin\'s, Protagonist\'s, All together)를 계획하고 있지만, "the script is still a work in progress, so no endings are fully planned yet."라고 밝혔습니다.',
    tags: ["✓ 확인됨", "개발자 공식 발표"],
    source: "itch.io",
  },
  {
    title: "거울의 전당 씬(Day 2)",
    desc: "여러 YouTube 플레이 영상이 Day 2에 거울의 전당 씬(Mirror Scene)이 포함되어 있음을 확인하며, 이는 스토리의 핵심 순간으로 보입니다.",
    tags: ["◐ 커뮤니티", "Day 2"],
    source: "YouTube (24만+ 조회수)",
  },
  {
    title: "Columbina는 사망",
    desc: "커뮤니티 소스에 따라 Columbina는 플레이 가능한 루트가 아니라 사망한 캐릭터(Harlequin에 의해 살해)로 확인됩니다.",
    tags: ["◐ 근거 있음", "배경 설정"],
    source: "YouTube 플레이 영상",
  },
];

const timelineEvents = [
  { date: "2024", event: "The Freak Circus 출시 — Day 1 콘텐츠 공개" },
  { date: "2024–25", event: "Day 2 업데이트 — 텐트 루트, 새 캐릭터(Jester, The Doctor, Ticket Taker) 및 Columbina의 이야기" },
  { date: "2025", event: "커뮤니티가 «Missing»을 배드 엔딩의 이름으로 확인" },
  { date: "2025–26", event: "개발자가 itch.io에 계획된 결말 4개 공개(Pierrot's, Harlequin's, Protagonist's, All together)" },
  { date: "2026", event: "Day 3는 계획되어 있지만 아직 공개되지 않음" },
];

const routeConfirmed = [
  <>«<strong>Missing</strong>» — 배드 엔딩, Harlequin 루트 관련</>,
  <>개발자가 공개한 <strong>계획된 결말 4개</strong>(아직 미구현)</>,
  <>주요 루트는 <strong>Pierrot와 Harlequin</strong></>,
  <><strong>Day 1</strong>은 주요 캐릭터 소개를 마무리합니다</>,
  <><strong>Day 2</strong>에는 텐트 루트와 Columbina의 이야기가 포함됩니다</>,
];

const routeUnverified = [
  <>각 루트에 어떤 구체적 결말이 대응하는지</>,
  <>100% 완료도를 요구하는 «진정한 엔딩»이 있는지</>,
  <>각 결말의 정확한 선택 조합</>,
  <>The Doctor와 Jester에게 고유의 결말이 있는지</>,
  <>Day 3가 결말 구조에 무엇을 추가할지</>,
];

const guides = [
  { name: "모든 결말 해금 가이드", href: "/ko/walkthroughs/all-endings-guide" },
  { name: `${ENDINGS_TOTAL}개의 결말 한눈에 보기`, href: "/ko/endings" },
  { name: "Day 1 워크스루", href: "/ko/walkthroughs/pierrot-main-route" },
  { name: "Day 2 워크스루", href: "/ko/walkthroughs/day-2" },
  { name: "세이브·데이터 가이드", href: "/ko/guides/save-resume" },
];

const exploreItems = [
  { label: "캐릭터", href: "/ko/characters/", icon: "🎭", description: "서커스의 각 아티스트를 만나보세요" },
  { label: "한국어 가이드", href: "/ko/guides/", icon: "🧭", description: "필요한 가이드를 찾으세요" },
  { label: "다운로드", href: "/ko/download/", icon: "⬇️", description: "itch.io에서 공식 데모 다운로드" },
  { label: "Day 3 상태", href: "/ko/day-3", icon: "📅", description: "Day 3의 공식 진행 상황과 스크립트" },
  { label: "워크스루", href: "/ko/walkthroughs", icon: "🎮", description: "날짜별, 선택별 가이드" },
];

export default function KoEndingsPage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(endingsJsonLd) }} />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-12">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            확인된 결말 {ENDINGS_CONFIRMED}개 + 계획 {ENDINGS_PLANNED}개
          </p>
          <h1 className="font-archive text-4xl md:text-6xl leading-[0.9] mb-4">
            결말 가이드
          </h1>
          <h2 className="font-label text-faint-paper text-sm tracking-widest mb-6 uppercase">
            The Freak Circus Endings — What We Know So Far
          </h2>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed">
            Neko Bueno의 The Freak Circus에는 현재 확인된 결말이 {ENDINGS_CONFIRMED}개 있습니다:
            «Missing»(배드 엔딩). 개발자는 {ENDINGS_PLANNED}개의 추가 결말
            (Pierrot&apos;s, Harlequin&apos;s, Protagonist&apos;s, &quot;All together&quot;)을
            계획했지만, 아직 구현된 것은 없습니다. 개발자는
            &quot;the script is still a work in progress, so no endings are fully planned yet.&quot;
            (스크립트는 아직 작업 중이므로 어떤 결말도 완전히 확정되지 않았다)고 밝혔습니다.
          </p>
        </div>
      </section>

      {/* Unverified banner */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-4">
        <div className="border border-circus-red/40 p-4">
          <p className="text-faint-paper text-xs leading-relaxed">
            <span className="text-circus-red font-label tracking-widest">⚠ 미검증 콘텐츠 다수 · 높은 리스크</span>
            <span className="mx-2">—</span>
            «Missing»을 제외하고 인터넷에 떠도는 결말 이름은 공식 확인되지 않았습니다. 이 페이지는 검증된 정보와 추측을 엄격히 구분합니다.
          </p>
        </div>
      </section>

      {/* Step-by-step guides banner */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-8">
        <div className="flex flex-wrap gap-4">
          <Link href="/ko/walkthroughs/all-endings-guide" className="flex-1 min-w-[260px] border border-dark-border p-5 hover:border-circus-red/60 transition-colors group">
            <div className="font-label text-[0.6rem] tracking-widest text-circus-red mb-1">단계별 가이드</div>
            <div className="font-archive text-lg text-paper group-hover:text-circus-red transition-colors">모든 결말 해금 가이드</div>
            <p className="text-faint-paper text-sm mt-1">각 결말의 상세한 단계별 워크스루</p>
          </Link>
          <Link href="/ko/guides/save-resume" className="flex-1 min-w-[260px] border border-dark-border p-5 hover:border-circus-red/60 transition-colors group">
            <div className="font-label text-[0.6rem] tracking-widest text-circus-red mb-1">필수</div>
            <div className="font-archive text-lg text-paper group-hover:text-circus-red transition-colors">세이브·데이터 가이드</div>
            <p className="text-faint-paper text-sm mt-1">핵심 세이브 포인트, 숨은 변수, 멀티 플레이 전략</p>
          </Link>
        </div>
      </section>

      {/* Table of contents */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-8">
        <h2 className="font-label text-xs tracking-widest text-faint-paper mb-4">이 페이지에서</h2>
        <div className="flex flex-wrap gap-3">
          {tocSections.map((s) => (
            <Link key={s.name} href={s.href} className="font-label text-[0.6rem] tracking-widest text-circus-red hover:opacity-80 px-3 py-1 border border-dark-border transition-colors">
              {s.name}
            </Link>
          ))}
        </div>
      </section>

      {/* Confirmed ending comparison table */}
      <section id="confirmed" className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-4">확인된 결말</h2>
        <p className="text-faint-paper text-sm mb-8">
          현재로서는 {ENDINGS_CONFIRMED}개의 결말만 여러 독립 소스에서 검증되었습니다.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-dark-border">
                <th className="text-left p-3 text-paper">결말</th>
                <th className="text-left p-3 text-paper">유형</th>
                <th className="text-left p-3 text-paper">조건</th>
                <th className="text-left p-3 text-paper">출처</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-dark-border">
                <td className="p-3 text-paper font-bold">Missing</td>
                <td className="p-3">
                  <span className="font-label text-[0.6rem] tracking-widest px-2 py-1 border border-circus-red text-circus-red">배드 엔딩</span>
                </td>
                <td className="p-3 text-faint-paper text-xs">
                  Harlequin 루트 관련. 플레이어 캐릭터가 사라집니다. 해금 조건 확인됨: 1일차 오프닝 대결에서 «Do nothing»(아무것도 하지 않기) 선택(공식 데브로그 «Almost there!» + 두 개의 독립적인 커뮤니티 워크스루).
                </td>
                <td className="p-3 text-faint-paper text-xs">YouTube</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="mt-6 border border-dark-border p-4">
          <p className="text-faint-paper text-xs leading-relaxed">
            <strong className="text-paper">참고:</strong> 개발자는 itch.io에 계획된 결말 4개
            (Pierrot&apos;s, Harlequin&apos;s, Protagonist&apos;s, All together)를 공개했지만, 현재 버전에는 구현되어 있지 않습니다.
            개발자는 &quot;the script is still a work in progress, so no endings are fully planned yet.&quot;라고 밝혔습니다.
            «Missing» 외에 인터넷에 등장하는 결말 이름은 전부 검증되지 않은 추측입니다.
          </p>
        </div>
      </section>

      {/* Ending archive grid */}
      <section id="archive" className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <div className="font-label text-[0.6rem] tracking-widest text-faint-paper mb-8">
          // 결말 아카이브 — 확인 {ENDINGS_TOTAL}개
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          <div className="border border-dark-border p-6 hover:border-circus-red/60 transition-colors">
            <div className="font-label text-[0.6rem] tracking-widest text-circus-red mb-2">확인된 결말</div>
            <h3 className="font-archive text-lg text-paper mb-2">Missing</h3>
            <div className="font-label text-[0.6rem] tracking-widest text-faint-paper mb-3">배드 엔딩</div>
            <p className="text-faint-paper text-sm mb-4">
              플레이어 캐릭터가 사라지고 다시 발견되지 않습니다. Harlequin 루트와 관련. 해금 조건 확인됨: 1일차 오프닝 대결에서 «Do nothing»(아무것도 하지 않기) 선택.
            </p>
            <div className="border-t border-dark-border pt-4">
              <div className="font-label text-[0.6rem] tracking-widest text-circus-red mb-1">출처</div>
              <p className="text-faint-paper text-xs">YouTube 플레이 영상(2026년 5월에 검증)</p>
            </div>
          </div>
        </div>

        <div id="planned" className="border border-dark-border p-6">
          <div className="font-label text-[0.6rem] tracking-widest text-circus-red mb-2">⚠ 계획된 결말 {ENDINGS_PLANNED}개 — 아직 미구현</div>
          <p className="text-faint-paper text-sm leading-relaxed">
            개발자는 itch.io에 계획된 결말 4개를 공개했습니다: <strong>Pierrot&apos;s ending</strong>, <strong>Harlequin&apos;s ending</strong>,
            <strong> Protagonist&apos;s ending</strong>, <strong>&quot;All together&quot;</strong>(프로타고니스트와 Pierrot, Harlequin이 동시에 함께하는 결말).
            하지만 개발자는 또한 &quot;the script is still a work in progress, so no endings are fully planned yet.&quot;라고 경고했습니다.
            <strong>이 결말들 중 어느 것도 현재 버전 {CURRENT_VERSION}에 존재하지 않습니다.</strong>
          </p>
          <p className="text-faint-paper text-xs mt-3">
            캐릭터별 상태: Pierrot — 확인 0개(계획 1개); Harlequin — 확인 1개(«Missing») + 계획 1개; Protagonist — 확인 0개(계획 1개); «All together» — 계획됨.
          </p>
          <p className="text-faint-paper text-xs mt-3">
            출처: itch.io(garula.itch.io/the-freak-circus) — &quot;What is planned?&quot; 섹션
          </p>
        </div>
      </section>

      {/* Ending analysis */}
      <section id="explained" className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-4">결말 분석</h2>
        <p className="text-faint-paper text-sm mb-8 max-w-2xl">
          현재 버전은 «Missing» 결말 하나만 확인했고, 아직 구현되지 않은 계획된 결말 4개가 있습니다.
        </p>

        <div className="space-y-6 mb-12">
          <div className="border border-dark-border p-6">
            <div className="flex items-center gap-3 mb-3">
              <h3 className="font-archive text-lg text-paper">Missing(배드 엔딩)</h3>
              <span className="font-label text-[0.55rem] tracking-widest text-green-500">✓ 확인됨</span>
            </div>
            <div className="font-label text-[0.6rem] tracking-widest text-faint-paper mb-3">
              관련 캐릭터: Harlequin
            </div>
            <p className="text-faint-paper text-sm mb-3">
              현재 버전에 존재하는 유일한 확인된 결말입니다. 해금 조건은 확인됨: 1일차 오프닝 대결에서 «Do nothing»(아무것도 하지 않기) 선택. 커뮤니티 보고는 이를 Harlequin 스토리의 어두운 결말로 설명합니다 — 이후의 구체적인 스토리 전개는 커뮤니티 보고에 기반하며 한 줄씩 검증되지 않았습니다.
            </p>
            <p className="text-faint-paper text-xs italic">
              대부분의 플레이어가 첫 플레이에서 Harlequin 루트를 통해 마주치는 결말입니다.
            </p>
          </div>
        </div>

        <div className="border border-dark-border p-6">
          <div className="font-label text-[0.6rem] tracking-widest text-circus-red mb-3">⚠ 계획된 결말 — 게임에 아직 나타나지 않음</div>
          <p className="text-faint-paper text-sm mb-4">
            개발자는 itch.io 공식 페이지의 &quot;What is planned?&quot; 섹션에 계획된 결말 4개를 공개했습니다.
            개발자는 또한 &quot;the script is still a work in progress, so no endings are fully planned yet.&quot;라고 경고했습니다.
          </p>
          <ul className="space-y-2">
            {PLANNED_ENDINGS_LIST.map((name) => (
              <li key={name} className="flex items-center gap-3 text-faint-paper text-sm">
                <span className="font-label text-[0.55rem] tracking-widest text-circus-red">계획됨</span>
                {name}
              </li>
            ))}
          </ul>
          <p className="text-faint-paper text-xs mt-4">
            출처: itch.io(garula.itch.io/the-freak-circus) — &quot;What is planned?&quot; 섹션
          </p>
        </div>
      </section>

      {/* Route graph */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-4">결말 루트에 대해 아는 것</h2>
        <p className="text-faint-paper text-sm mb-8">
          루트와 결말의 정확한 대응은 아직 완전히 검증되지 않았습니다. 커뮤니티 소스가 확인하는 내용은 다음과 같습니다:
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="border border-dark-border p-6">
            <h3 className="font-archive text-lg text-green-500 mb-3">✓ 확인됨</h3>
            <ul className="space-y-3 text-faint-paper text-sm">
              {routeConfirmed.map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-dark-border p-6">
            <h3 className="font-archive text-lg text-yellow-500 mb-3">△ 미검증</h3>
            <ul className="space-y-3 text-faint-paper text-sm">
              {routeUnverified.map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-yellow-500 mt-1">?</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 border border-dark-border border-l-circus-red p-6">
          <h3 className="font-archive text-lg text-paper mb-2">루트 맵이 없는 이유</h3>
          <p className="text-faint-paper text-sm leading-relaxed">
            많은 비주얼 노벨과 달리 The Freak Circus의 완전한 루트 트리는 공개적으로 문서화된 적이 없습니다.
            게임은 여전히 활발히 개발 중이며(현재 버전 {CURRENT_VERSION}),
            Day 3는 아직 공개되지 않았습니다. 커뮤니티 멤버들이 부분적인 발견을 공유했지만, 완성된 «루트 → 결말» 표는 독립적으로 검증되지 않았습니다.
          </p>
        </div>
      </section>

      {/* Community discoveries */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-8">커뮤니티 발견</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {discoveries.map((d, i) => (
            <div key={i} className="border border-dark-border p-6">
              <h3 className="font-archive text-lg text-paper mb-2">{d.title}</h3>
              <p className="text-faint-paper text-sm mb-3">{d.desc}</p>
              <div className="flex items-center justify-between">
                <div className="flex gap-2">
                  {d.tags.map((tag) => (
                    <span key={tag} className="font-label text-[0.55rem] tracking-widest text-green-500 border border-dark-border px-2 py-0.5">
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="font-label text-[0.55rem] text-faint-paper">{d.source}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-8">타임라인</h2>
        <div className="space-y-4">
          {timelineEvents.map((e, i) => (
            <div key={i} className="flex items-start gap-4">
              <span className="font-label text-xs text-circus-red shrink-0 w-20">{e.date}</span>
              <span className="text-faint-paper text-sm">{e.event}</span>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-4xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-8">결말에 대한 자주 묻는 질문</h2>
        <div className="space-y-4">
          {endingsFaqData.map((faq, i) => (
            <details key={i} className="border border-dark-border p-6 group">
              <summary className="font-archive text-lg text-paper cursor-pointer list-none flex items-center justify-between">
                {faq.question}
                <span className="text-circus-red text-sm group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="text-faint-paper text-sm leading-relaxed mt-3">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Popular guides */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-4">결말 가이드</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {guides.map((guide, i) => (
            <Link key={i} href={guide.href} className="border border-dark-border p-4 hover:border-circus-red/60 transition-colors">
              <div className="font-label text-[0.6rem] tracking-widest text-circus-red mb-1">가이드</div>
              <div className="text-paper text-sm font-medium">{guide.name}</div>
            </Link>
          ))}
        </div>
      </section>

      {/* Archive index */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <div className="mb-8">
          <div className="font-label text-[0.6rem] tracking-widest text-circus-red mb-3 flex items-center gap-3">
            <span className="inline-block w-6 h-px bg-circus-red" />
            전체 목차
          </div>
          <h2 className="font-archive text-2xl md:text-3xl text-paper">아카이브 목차</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h3 className="font-archive text-sm text-paper mb-4 pb-2 border-b border-dark-border">캐릭터</h3>
            <ul className="space-y-2">
              <li><Link href="/ko/characters/pierrot" className="text-faint-paper text-sm hover:text-paper transition-colors">Pierrot</Link></li>
              <li><Link href="/ko/characters/harlequin" className="text-faint-paper text-sm hover:text-paper transition-colors">Harlequin</Link></li>
              <li><Link href="/ko/characters/doctor" className="text-faint-paper text-sm hover:text-paper transition-colors">The Doctor</Link></li>
              <li><Link href="/ko/characters/jester" className="text-faint-paper text-sm hover:text-paper transition-colors">Jester</Link></li>
              <li><Link href="/ko/characters/ticket-taker" className="text-faint-paper text-sm hover:text-paper transition-colors">Ticket Taker</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-archive text-sm text-paper mb-4 pb-2 border-b border-dark-border">결말</h3>
            <ul className="space-y-2">
              <li><Link href="/ko/endings" className="text-faint-paper text-sm hover:text-paper transition-colors">«Missing»(확인됨)</Link></li>
              <li><Link href="/ko/endings" className="text-faint-paper text-sm hover:text-paper transition-colors">모든 결말 개요</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-archive text-sm text-paper mb-4 pb-2 border-b border-dark-border">LORE</h3>
            <ul className="space-y-2">
              <li><Link href="/ko/lore/mirror-hall" className="text-faint-paper text-sm hover:text-paper transition-colors">거울의 전당</Link></li>
              <li><Link href="/ko/lore" className="text-faint-paper text-sm hover:text-paper transition-colors">로어 개요</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-archive text-sm text-paper mb-4 pb-2 border-b border-dark-border">이론</h3>
            <ul className="space-y-2">
              <li><Link href="/ko/theories/pierrot-remembers-routes" className="text-faint-paper text-sm hover:text-paper transition-colors">Pierrot는 기억한다</Link></li>
              <li><Link href="/ko/theories" className="text-faint-paper text-sm hover:text-paper transition-colors">모든 이론</Link></li>
            </ul>
          </div>
        </div>
      </section>

      {/* Continue exploring */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-6">계속 탐험하기</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {exploreItems.map((item) => (
            <Link key={item.href} href={item.href} className="border border-dark-border p-6 hover:border-circus-red/60 transition-colors group">
              <div className="flex items-start gap-3">
                <span className="text-2xl">{item.icon}</span>
                <div>
                  <h3 className="font-archive text-base text-paper group-hover:text-circus-red transition-colors">{item.label}</h3>
                  <p className="text-faint-paper text-sm mt-1">{item.description}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Footer bar */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-12">
        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {KO_FOOTER_NOTE} 2026년 10월 12일에 검토됨.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/ko/" className="text-circus-red hover:opacity-80">
              ← 한국어 홈으로 돌아가기 /KO/
            </Link>
            <Link href="/endings" className="text-faint-paper hover:text-paper">
              ENGLISH VERSION →
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
