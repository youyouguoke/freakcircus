import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { KO_FOOTER_NOTE } from "@/i18n/ko";
import {
  HARLEQUIN_HEIGHT,
  HARLEQUIN_EYES,
  HARLEQUIN_GENDER,
  HARLEQUIN_DESCRIPTION,
  HARLEQUIN_ARCHETYPE,
  BIRTHDAY_STATUS_LABEL,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

const accent = "var(--harlequin)";

export const metadata: Metadata = {
  title: "The Freak Circus 할리퀸 — «Missing» 엔딩과 캐릭터 가이드 | 한국어",
  description:
    "할리퀸은 The Freak Circus의 두 주요 캐릭터 중 하나로, 확인된 «Missing» 엔딩과 연결된 루트를 가지고 있습니다. 검증된 사실, 1일차–2일차 등장 정보, 루트 정보를 확인하세요.",
  keywords: [
    "The Freak Circus Harlequin",
    "할리퀸",
    "할리퀸 루트 가이드",
    "할리퀸 캐릭터",
    "프릭 서커스 캐릭터",
    "Missing 엔딩",
  ],
  alternates: { canonical: "https://freak-circus.com/ko/characters/harlequin" },
};

const profile = {
  role: "아티스트",
  status: "활동 중",
  route: "진행 가능",
  firstEncounter: "1일차",
  endings: "1개 확인됨 (Missing) + 1개 예정",
};

const stats = [
  { label: "키", value: HARLEQUIN_HEIGHT },
  { label: "눈", value: HARLEQUIN_EYES },
  { label: "엔딩", value: profile.endings },
  { label: "성별", value: HARLEQUIN_GENDER },
  { label: "아키타입", value: HARLEQUIN_ARCHETYPE === "Seductive Rival" ? "매혹적인 라이벌" : HARLEQUIN_ARCHETYPE },
  { label: "생일", value: BIRTHDAY_STATUS_LABEL === "Not officially disclosed" ? "공식 미공개" : BIRTHDAY_STATUS_LABEL },
];

const endings = [
  {
    name: "Missing (배드 엔딩)",
    type: "확인됨",
    desc: "이름이 확인된 유일한 엔딩. 할리퀸 루트와 연결됩니다. 대부분의 플레이어가 첫 플레이에서 이 엔딩에 도달합니다.",
  },
  {
    name: "할리퀸 엔딩 (예정)",
    type: "예정",
    desc: "개발자가 itch.io의 «What is planned?»에 목록으로 올린 엔딩. 현재 빌드에는 아직 구현되지 않았습니다.",
  },
];

const verifiedFacts = [
  {
    title: "할리퀸은 두 주요 캐릭터 중 한 명입니다",
    desc: "1일차에 피에로와 함께 첫 등장. 게임의 두 주요 캐릭터 루트 중 하나입니다.",
  },
  {
    title: "«Missing» 엔딩은 할리퀸과 연결됩니다",
    desc: "공식 소스나 위키 어디에서도 이름이 확인된 유일한 엔딩입니다. 커뮤니티 보고와 YouTube 게임플레이가 이를 뒷받침합니다.",
  },
  {
    title: "할리퀸이 콜롬비나를 죽였습니다",
    desc: "할리퀸은 콜롬비나(피에로의 옛 파트너)를 독살하고 잡아먹었습니다. 이 사건이 피에로-할리퀸 라이벌 관계를 촉발하는 중심 사건입니다.",
  },
  {
    title: "2일차에 텐트 콘텐츠가 존재합니다",
    desc: "할리퀸은 2일차에 텐트에서 씬을 가지고 있습니다. 구체적인 트리거와 대화 분기는 아직 확인되지 않았습니다.",
  },
];

const unverifiedReports = [
  {
    title: "반복 플레이에서의 «You again» 대사",
    desc: "일부 플레이어는 반복 플레이에서 할리퀸이 «You again»이라고 말한다고 보고합니다. 실제 게임 대사인지 커뮤니티의 창작인지 확인되지 않았습니다.",
  },
  {
    title: "공격적 vs 코믹한 선택지 시스템",
    desc: "커뮤니티 멤버는 장난스러운 톤과 공격적인 톤 사이를 오가는 대화 선택지를 묘사합니다. 선택지가 서로 다른 결과로 이어지는지는 확인되지 않았습니다.",
  },
  {
    title: "복수의 엔딩 루트",
    desc: "할리퀸 루트가 현재 빌드에서 (확인된 «Missing» 외에) 여러 엔딩을 가지고 있는지는 알 수 없습니다.",
  },
];

const evidenceRows = [
  {
    fact: "두 주요 캐릭터 중 한 명, 프로토타입 v0.2의 1일차부터 등장",
    status: "✓ 확인됨",
    detail:
      "itch.io 공식 페이지는 1일차 콘텐츠를 포함한 프로토타입 v0.2를 목록에 올려 두고 있으며, 할리퀸은 1일차부터 피에로와 함께 등장합니다. 출처: itch-page. 2026-09-18 검토.",
  },
  {
    fact: "2일차에 텐트 씬 보유",
    status: "✓ 확인됨",
    detail:
      "2일차는 2025-12-03에 공식 출시되었으며, 이 페이지는 2일차 할리퀸의 텐트 콘텐츠를 기록합니다. 2026-09-18 검토.",
  },
  {
    fact: "콜롬비나 살해 (독살 후 잡아먹음), 피에로와의 라이벌 관계의 기원",
    status: "◐ 근거 있음",
    detail:
      "2일차(2025-12-03 출시)에 등장하는 콜롬비나 전설을 통해 게임 내에서 제시됩니다. 게임 자체 외에 개발자의 별도 언급은 없습니다. 2026-09-18 검토.",
  },
  {
    fact: "할리퀸의 예정된 엔딩이 itch.io에 목록으로 올라와 있음",
    status: "✓ 확인됨",
    detail:
      "itch.io의 «What is planned?» 섹션에 할리퀸 엔딩이 목록에 올라와 있으며, 현재 빌드에는 아직 구현되지 않았습니다. 출처: itch-page. 2026-09-18 검토.",
  },
  {
    fact: "남성, 187cm, 독녹색 눈",
    status: "◐ 근거 있음",
    detail:
      "이 페이지에 인용된 신체적 디테일 (성별은 VNDB 기록 기준, 개발자 공식 소스 아님). 커뮤니티 보고이며 공식 자료에 대한 독립 검증은 이루어지지 않았습니다.",
  },
  {
    fact: "«Missing» 엔딩이 할리퀸 루트와 연결됨",
    status: "△ 커뮤니티 보고",
    detail:
      "이 사이트의 가이드 페이지는 해당 연결을 커뮤니티 관찰로 기술하며, 이 연결을 확인하는 공식 소스는 없습니다. 출처: 이 사이트의 가이드/커뮤니티 보고.",
  },
  {
    fact: "반복 인식 — 반복 플레이에서의 «You again» 대사와 가변 대화",
    status: "△ 미확인",
    detail:
      "플레이어 보고만 존재하며, 해당 대사가 실제 게임 콘텐츠인지 커뮤니티의 창작인지 확인되지 않았습니다. 커뮤니티 보고.",
  },
];

const personalityTraits = [
  {
    title: "혼돈의 에너지",
    text: "할리퀸의 대화는 경쾌한 코미디와 진짜 위협 사이를 예측 불가능하게 오갑니다. 플레이어는 어느 모습과 마주하고 있는지 절대 확신할 수 없습니다.",
  },
  {
    title: "매혹적인 라이벌",
    text: "«모든 상호작용을 위험한 시험으로 바꾸는 카리스마 넘치는 라이벌»로 묘사됩니다. 피에로와 함께 플레이어의 관심을 두고 경쟁합니다.",
  },
  {
    title: "콜롬비나 전설이 원동력",
    text: "2일차의 콜롬비나 전설은 할리퀸이 콜롬비나를 죽였다는(독살하고 잡아먹었다는) 사실을 드러냅니다. 이 사건이 피에로-할리퀸 라이벌 관계의 기원입니다.",
  },
  {
    title: "남성 캐릭터",
    text: "할리퀸은 남성입니다 (VNDB 확인). «매혹적인 라이벌»이라는 묘사 때문에 커뮤니티 일부는 처음에 반대로 추정했습니다.",
  },
];

const theories = [
  {
    title: "할리퀸은 이전 플레이를 기억한다",
    status: "미확인",
    desc: "일부 플레이어는 반복 플레이에서 대화가 바뀐다고 보고합니다. 할리퀸에게 피에로에게 보고된 것과 유사한 «반복 인식»이 있는지는 확인되지 않았습니다.",
  },
  {
    title: "콜롬비나의 죽음이 모든 것을 촉발한다",
    status: "부분 확인됨",
    desc: "콜롬비나 전설이 2일차에 등장한다는 사실은 확인되었습니다. 할리퀸이 콜롬비나를 죽였고, 이것이 피에로와의 중심 라이벌 관계를 설명합니다. 이는 게임 서사 구조에 대한 가장 근거가 탄탄한 이론입니다.",
  },
];

const faqData = [
  {
    question: "The Freak Circus의 할리퀸은 어떤 캐릭터인가요?",
    answer:
      "할리퀸은 The Freak Circus의 두 주요 캐릭터 중 하나로, 1일차에 피에로의 매혹적인 라이벌로 첫 등장합니다. 조종적이고 집착적인 성격으로 묘사되며, 플레이어 캐릭터와 함께 욕망의 삼각 관계를 만듭니다.",
  },
  {
    question: "할리퀸과 연결된 엔딩은 무엇인가요?",
    answer:
      "확인된 배드 엔딩 «Missing»이 할리퀸 루트와 연결되어 있습니다. 이는 공식 소스 어디에서도 이름이 확인된 유일한 엔딩입니다. 개발자는 할리퀸용 계획된 엔딩도 공표했지만, 이름이나 조건 등 세부 사항은 공개되지 않았습니다.",
  },
  {
    question: "할리퀸과 로맨스가 가능한가요?",
    answer:
      "할리퀸은 The Freak Circus의 주요 캐릭터 루트 중 하나입니다. 게임은 플레이어의 선택에 따라 갈라지는 경로를 가지고 있으며, 할리퀸 루트는 피에로 루트와 나란한 주요 스토리 경로 중 하나입니다.",
  },
  {
    question: "거울 씬(The Mirror Scene)은 무엇인가요?",
    answer:
      "거울 씬은 2일차 스토리의 핵심 순간으로, 여러 YouTube 게임플레이로 확인됩니다. 피에로와 할리퀸의 라이벌 관계가 얽힌 서사의 전환점으로 보입니다.",
  },
  {
    question: "할리퀸과 피에로의 관계는 무엇인가요?",
    answer:
      "할리퀸과 피에로는 라이벌입니다. 2일차의 콜롬비나 전설이 둘 사이의 적대감 이면의 이야기를 드러냅니다. 이 라이벌 관계는 게임 플롯의 중심 요소입니다.",
  },
];

const relatedLinks = [
  { l: "피에로 캐릭터", h: "/ko/characters/pierrot" },
  { l: "콜롬비나 (사망)", h: "/ko/characters/columbina" },
  { l: "모든 엔딩", h: "/ko/endings" },
  { l: "이론", h: "/ko/theories" },
  { l: "할리퀸 루트 가이드", h: "/ko/walkthroughs/harlequin-true-route" },
];

const decisionLinks = [
  { label: "루트 정보 보기", href: "/ko/walkthroughs/harlequin-true-route", note: "할리퀸 루트 커뮤니티 워크스루와 «Missing» 엔딩의 맥락" },
  { label: "엔딩 상태 보기", href: "/ko/guides/endings", note: "전체 게임의 확인됨 vs 예정 엔딩" },
  { label: "관련 워크스루", href: "/ko/walkthroughs/day-1", note: "배드 엔딩 «Missing»로 이어지는 1일차 선택지" },
  { label: "증거 제출하기", href: "/ko/contribute", note: "이 캐릭터에 대한 주장 검증을 도와주세요" },
];

export default function KoHarlequinPage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <article>
        {/* ═══ HERO ═══ */}
        <section className="relative min-h-[60vh] flex items-end overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              src="/harlequin-hero-new.webp"
              alt=""
              className="w-full h-full object-cover object-top opacity-45 img-cinematic animate-breathe"
              aria-hidden="true"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-void-black via-void-black/60 to-void-black/15" />
            <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-void-black/25" />
            <div className="absolute inset-0 vhs-scanlines opacity-20" />
          </div>
          <div className="relative z-10 max-w-6xl mx-auto w-full px-4 md:px-12 pb-16 pt-32">
            <div className="font-label text-faint-paper text-[0.6rem] mb-4 flex items-center gap-3">
              <span className="inline-block w-8 h-px" style={{ background: accent }} /> EXPEDIENTE 02
            </div>
            <h1
              className="font-archive text-6xl md:text-8xl lg:text-9xl leading-[0.85] mb-2"
              style={{ color: accent }}
            >
              HARLEQUIN
            </h1>
            <p className="font-label text-muted-paper text-sm tracking-[0.2em] mb-8">{profile.role}</p>
            <div className="flex flex-wrap gap-3 mb-8">
              <span className="font-label text-[0.55rem] px-2.5 py-1 text-status-confirmed border border-status-confirmed/30 bg-status-confirmed/8">
                상태: {profile.status}
              </span>
              <span className="font-label text-[0.55rem] px-2.5 py-1 text-status-confirmed border border-status-confirmed/30 bg-status-confirmed/8">
                루트: {profile.route}
              </span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-px bg-dark-border max-w-3xl">
              {stats.map((item) => (
                <div key={item.label} className="bg-void-black p-4">
                  <div className="font-label text-[0.5rem] text-faint-paper mb-1">{item.label}</div>
                  <div className="text-paper text-sm font-medium">{item.value}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ WHO IS ═══ */}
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
                할리퀸은 어떤 캐릭터인가요?
              </h2>
              <div className="archive-card mb-6" style={{ borderLeft: `3px solid ${accent}` }}>
                <div className="font-label text-[0.55rem] mb-2" style={{ color: accent }}>
                  빠른 답변
                </div>
                <p className="text-faint-paper text-sm leading-relaxed">
                  <strong className="text-paper">할리퀸</strong>은 키 {HARLEQUIN_HEIGHT}에
                  독녹색 눈을 가지고 있습니다. 피에로의 매혹적인 라이벌이자 확인된 배드 엔딩
                  «Missing»과 연결된 캐릭터입니다. 할리퀸은 콜롬비나를 죽였으며(독살하고 잡아먹음),
                  이 사건이 피에로-할리퀸 라이벌 관계를 촉발하는 중심 사건입니다.
                </p>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed mb-4">
                할리퀸은 The Freak Circus의 두 주요 캐릭터 중 하나로, 1일차에 첫 등장합니다.{" "}
                {HARLEQUIN_DESCRIPTION} 2일차의 콜롬비나 전설이 피에로와의 갈등 이면의
                이야기를 드러냅니다.
              </p>
              <p className="text-faint-paper text-sm leading-relaxed">
                확인된 엔딩 «Missing»은 할리퀸 루트와 연결되어 있습니다. 개발자는 itch.io에
                할리퀸의 예정된 엔딩도 목록으로 올려 두었지만, 아직 구현되지 않았습니다.
              </p>
            </div>
            <div className="md:col-span-2">
              <div className="relative overflow-hidden">
                <img
                  src="/harlequin-hero-new.webp"
                  alt="할리퀸 초상"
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

        {/* ═══ VERIFIED FACTS ═══ */}
        <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              검증된 사실
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              우리가 아는 것
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {verifiedFacts.map((fact, i) => (
                <div key={i} className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
                  <div className="font-label text-[0.55rem] mb-2 text-status-confirmed">
                    ✓ 확인됨
                  </div>
                  <h3 className="font-heading text-base font-bold text-paper mb-2">{fact.title}</h3>
                  <p className="text-faint-paper text-sm leading-relaxed">{fact.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ UNVERIFIED ═══ */}
        <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              미검증 보고
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              커뮤니티 보고
            </h2>
            <div className="glass-card p-6 border-l-4 border-l-yellow-500 mb-6">
              <p className="text-on-surface/60 text-sm">
                아래 내용은 커뮤니티 멤버의 보고이며, 독립적으로 검증되지
                않았습니다.
              </p>
            </div>
            <div className="space-y-4">
              {unverifiedReports.map((r, i) => (
                <div
                  key={i}
                  className="archive-card"
                  style={{ borderLeft: "3px solid var(--status-unverified)" }}
                >
                  <div className="font-label text-[0.55rem] mb-2 text-status-unverified">
                    △ 미확인
                  </div>
                  <h3 className="font-heading text-base font-bold text-paper mb-2">{r.title}</h3>
                  <p className="text-faint-paper text-sm leading-relaxed">{r.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ EVIDENCE MATRIX ═══ */}
        <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              증거 매트릭스
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              실제로 아는 것은 무엇인가요?
            </h2>
            <div className="space-y-4">
              {evidenceRows.map((row, i) => (
                <div key={i} className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
                  <div
                    className={`font-label text-[0.55rem] mb-2 ${
                      row.status.startsWith("✓")
                        ? "text-status-confirmed"
                        : row.status.startsWith("◐")
                          ? "text-status-likely"
                          : "text-status-unverified"
                    }`}
                  >
                    {row.status}
                  </div>
                  <h3 className="font-heading text-base font-bold text-paper mb-2">{row.fact}</h3>
                  <p className="text-faint-paper text-sm leading-relaxed">{row.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ ENDINGS ═══ */}
        <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              엔딩 카탈로그
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              할리퀸 루트의 엔딩
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {endings.map((e, i) => (
                <div
                  key={i}
                  className="archive-card"
                  style={{
                    borderLeft: `3px solid ${
                      e.type === "확인됨" ? "var(--status-confirmed)" : "var(--status-likely)"
                    }`,
                  }}
                >
                  <span
                    className="font-label text-[0.5rem] px-2 py-0.5 mb-3 inline-block"
                    style={{
                      color:
                        e.type === "확인됨" ? "var(--status-confirmed)" : "var(--status-likely)",
                      border: `1px solid ${
                        e.type === "확인됨"
                          ? "rgba(76,175,110,0.3)"
                          : "rgba(196,154,60,0.3)"
                      }`,
                      background:
                        e.type === "확인됨"
                          ? "rgba(76,175,110,0.08)"
                          : "rgba(196,154,60,0.08)",
                    }}
                  >
                    {e.type}
                  </span>
                  <h3 className="font-archive text-lg text-paper mb-2">{e.name}</h3>
                  <p className="text-faint-paper text-sm leading-relaxed">{e.desc}</p>
                </div>
              ))}
            </div>
            <p className="text-dim-paper text-xs mt-6">
              출처: itch.io (garula.itch.io/the-freak-circus) — «Current Features» 및 «What is
              planned?»
            </p>
          </div>
        </section>

        {/* ═══ PERSONALITY ═══ */}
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

        {/* ═══ THEORIES ═══ */}
        <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              커뮤니티 이론
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              관련 이론
            </h2>
            <div className="space-y-4">
              {theories.map((t, i) => (
                <div key={i} className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-heading text-lg font-bold text-paper">{t.title}</h3>
                    <span
                      className={`font-label text-[0.5rem] px-2 py-0.5 ${
                        t.status === "부분 확인됨"
                          ? "text-amber-400 border border-amber-500/30 bg-amber-500/8"
                          : "text-status-unverified border border-status-unverified/30 bg-status-unverified/8"
                      }`}
                    >
                      {t.status}
                    </span>
                  </div>
                  <p className="text-faint-paper text-sm leading-relaxed">{t.desc}</p>
                </div>
              ))}
            </div>
            <div className="mt-6">
              <Link
                href="/theories"
                className="font-label text-[0.55rem] text-primary hover:underline"
              >
                모든 이론 보기 (EN) →
              </Link>
            </div>
          </div>
        </section>

        {/* ═══ RELATED ═══ */}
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

        {/* ═══ LINKS DE DECISÃO ═══ */}
        <section className="bg-void-black py-16 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div className="font-label text-[0.6rem] mb-3 items-center gap-3 flex" style={{ color: accent }}>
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
      </article>

      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-12">
        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {KO_FOOTER_NOTE} 2026년 10월 18일 검토.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/ko/" className="text-circus-red hover:opacity-80">
              ← /KO/로 돌아가기
            </Link>
            <Link href="/characters/harlequin" className="text-faint-paper hover:text-paper">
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
