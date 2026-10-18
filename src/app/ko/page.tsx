import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { KO_LEGEND, KO_FOOTER_NOTE } from "@/i18n/ko";
import {
  CURRENT_VERSION,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  HARLEQUIN_HEIGHT,
  ITCH_IO_URL,
  PLAYTIME_LABEL,
  PLAYTIME_VALUE,
  PIERROT_HEIGHT,
  RELEASED_DAYS_LABEL,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "The Freak Circus 한국어 가이드 — 캐릭터, 다운로드, 공략",
  description:
    "The Freak Circus(영화가 아니라 게임입니다)의 한국어 가이드: 작품 소개, Windows / macOS / Linux / Android 다운로드 방법, 캐릭터, 엔딩, 3일차의 실제 개발 현황. 팬 제작, 공식 소스 기반.",
  keywords: [
    "The Freak Circus 한국어",
    "The Freak Circus 가이드",
    "The Freak Circus 다운로드",
    "The Freak Circus 3일차",
    "The Freak Circus 공략",
    "호러 비주얼 노벨",
  ],
  openGraph: {
    title: "The Freak Circus 한국어 가이드 — 캐릭터, 다운로드, 공략",
    description:
      "The Freak Circus 한국어 가이드: 공식 다운로드, 캐릭터, 엔딩, 3일차 개발 현황. 팬 제작, 공식 소스 기반.",
    type: "website",
    url: "https://freak-circus.com/ko",
    siteName: "Freak Circus Hub",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "The Freak Circus — 한국어 가이드" }],
  },
  alternates: { canonical: "https://freak-circus.com/ko" },
};

const taskCards = [
  {
    title: "다운로드 & 플레이",
    desc: "Windows, macOS, Linux, Android(공식 APK). itch.io에서만 다운로드 — 제3자 미러는 없습니다.",
    href: "/ko/download/",
    cta: "다운로드로 이동",
  },
  {
    title: "가이드",
    desc: "1일차와 2일차 공략, 엔딩, 세이브 작동 방식.",
    href: "/ko/guides/",
    cta: "가이드 보기",
  },
  {
    title: "캐릭터",
    desc: "피에로, 할리퀸, 닥터, 제스터, 티켓 테이커, 콜롬비나 — 확인된 사실과 이론을 구분해서 소개합니다.",
    href: "/ko/characters/",
    cta: "캐릭터 보기",
  },
  {
    title: "3일차",
    desc: "언제 나오나요? 공식 발표에 근거한 실제 개발 현황 — 루머 없음.",
    href: "/ko/day-3/",
    cta: "3일차 현황",
  },
];

const spoilerQuestions = [
  "어떤 게임인가요?",
  "처음에 어떤 루트로 시작하나요?",
  "한 번 플레이에 얼마나 걸리나요?",
  "무료인가요?",
  "어떤 걸 기대할 수 있나요 (스포일러 없이)",
];

const latestUpdates = [
  {
    date: "2026년 9월",
    tag: "굿즈",
    tagColor: "var(--status-info, #60a5fa)",
    title: "공식 굿즈 — 피에로 인형과 파트너십",
    desc: "Garula가 The Freak Circus의 공식 굿즈를 발표했습니다. 기간 한정 피에로 인형을 포함하며, itch.io 페이지를 통해 구매할 수 있습니다.",
    href: "https://garula.itch.io/the-freak-circus/devlog/1585532/official-merch-plush-and-partnership",
    source: "itch.io 개발자 블로그",
  },
  {
    date: "2026년 8월",
    tag: "업데이트",
    tagColor: "var(--status-confirmed)",
    title: "사이트 전체의 콘텐츠 검증 완료",
    desc: "캐릭터, 이론, 로어, 엔딩 페이지를 itch.io의 공식 데이터와 대조했습니다. 창작된 콘텐츠는 제거되었습니다. 모든 페이지가 이제 일관되고 검증된 정보를 사용합니다.",
    href: "/ko/endings/",
    source: "사이트 업데이트",
  },
];

const popularPages = [
  {
    num: "01",
    title: "피에로 캐릭터 가이드",
    desc: "우울한 광대 피에로의 완전 해설 — 두 주요 루트 중 하나.",
    href: "/ko/characters/pierrot/",
    tag: "캐릭터",
  },
  {
    num: "02",
    title: "할리퀸 캐릭터 가이드",
    desc: "피에로의 라이벌이자 매혹의 광대. 확인된 배드 엔딩 «Missing»이 존재하는 루트.",
    href: "/ko/characters/harlequin/",
    tag: "캐릭터",
  },
  {
    num: "03",
    title: "«Missing» 엔딩 가이드",
    desc: "현재 빌드에서 유일하게 확인된 엔딩. 발동 조건과 스토리 상세.",
    href: "/ko/endings/",
    tag: "엔딩",
  },
  {
    num: "04",
    title: "1일차 공략",
    desc: "커뮤니티 제작 1일차 공략 — 자기소개, 카페 씬, 첫 만남.",
    href: "/ko/walkthroughs/day-1/",
    tag: "공략",
  },
  {
    num: "05",
    title: "콜롬비나 — 고인이 된 로어 캐릭터",
    desc: "플레이 불가. 할리퀸에게 살해당함. 그녀의 이야기는 2일차의 콜롬비나 전설로 전해집니다.",
    href: "/ko/characters/columbina/",
    tag: "로어",
  },
  {
    num: "06",
    title: "커뮤니티 이론",
    desc: "리플레이에 반응하는 대사, 루프 이론, 동기에 대한 팬 분석. 대부분은 여전히 미검증.",
    href: "/ko/theories/",
    tag: "이론",
  },
];

const endingsList = [
  {
    name: "Missing",
    type: "배드 엔딩",
    desc: "현재 빌드에서 유일하게 확인된 엔딩. 플레이어 캐릭터가 사라지고 다시 발견되지 않습니다. 할리퀸 루트와 연관.",
    href: "/ko/endings/",
  },
];

const plannedEndings = [
  "피에로의 엔딩",
  "할리퀸의 엔딩",
  "주인공의 엔딩",
  "전원 함께 (주인공과 피에로 & 할리퀸)",
];

const cast = [
  {
    name: "피에로",
    role: "광대",
    caseFile: "01",
    image: "/Pierrot.jpg",
    accent: "var(--pierrot)",
    status: "등장",
    desc: `${PIERROT_HEIGHT}, 황금빛 눈. 조용하고 소유욕 강한 얀데레. 대부분의 플레이어가 처음으로 진행하는 루트. 계획된 엔딩이 하나 존재하지만 아직 미구현.`,
    href: "/ko/characters/pierrot/",
  },
  {
    name: "할리퀸",
    role: "예술가",
    caseFile: "02",
    image: "/Harlequin.jpg",
    accent: "var(--harlequin)",
    status: "등장",
    desc: `${HARLEQUIN_HEIGHT}, 맹독 같은 초록 눈. 피에로의 라이벌이자 매혹의 광대. 콜롬비나를 살해. 확인된 배드 엔딩 «Missing»이 존재하는 루트.`,
    href: "/ko/characters/harlequin/",
  },
  {
    name: "닥터",
    role: "의사",
    caseFile: "03",
    image: "/Doctor.jpg",
    accent: "var(--doctor)",
    status: "불명",
    desc: "2일차 캐릭터. 서커스의 의사로, 진료 기록을 보유. 고유 루트나 엔딩이 있는지는 △ 미확인.",
    href: "/ko/characters/doctor/",
  },
  {
    name: "제스터",
    role: "장난꾸러기",
    caseFile: "04",
    image: "/Jester2.png",
    accent: "var(--jester)",
    status: "불명",
    desc: "2일차 캐릭터. 서사의 가장자리에서 활동 — 관찰하고, 논평하고, 이중적인 의미의 대사를 남김.",
    href: "/ko/characters/jester/",
  },
  {
    name: "티켓 테이커",
    role: "문지기",
    caseFile: "05",
    image: "/tickettaker.jpg",
    accent: "var(--ticket-taker)",
    status: "등장",
    desc: "1일차에서 플레이어가 가장 먼저 마주치는 캐릭터. 서커스의 경계에 서 있는 수수께끼의 문지기.",
    href: "/ko/characters/ticket-taker/",
  },
];

const relationships = [
  {
    from: "피에로",
    to: "할리퀸",
    label: "라이벌",
    desc: "콜롬비나 전설이 적대의 기원을 밝힘: 할리퀸이 피에로의 옛 파트너 콜롬비나를 살해. 이것이 이야기의 중심 갈등.",
    source: "2일차 콜롬비나 전설 (검증됨)",
    href: "/ko/characters/",
  },
];

const aboutCards = [
  {
    title: "The Freak Circus란?",
    content:
      "The Freak Circus는 Neko Bueno가 제작한 18+ 심리 호러 비주얼 노벨. 카페 직원이 순회 서커스 — Circus of Horrors — 로 끌려 들어가, 그곳에서 집착과 라이벌 관계, 생존이 맞물립니다. 이 게임은 전통적인 점프 스케어를 쓰지 않습니다. 침묵과 반복, 그리고 '캐릭터들이 알아서는 안 되는 것을 알고 있다'는 점증하는 불안감으로 공포를 쌓아 올립니다.",
    extra: "이 팬 아카이브는 여러 소스로 검증된 정보를 모아, 확인된 사실과 추측을 구분해 제시합니다.",
  },
  {
    title: "왜 이 게임이 통할까요?",
    content:
      "대부분의 호러 비주얼 노벨과 달리 The Freak Circus는 반복과 침묵으로 심리적 긴장을 만들어 갑니다. 커뮤니티에서는 게임이 플레이 스루 사이에 플레이어의 행동을 추적하는지가 논쟁 중 — 여러 번 플레이한 뒤 대사가 바뀐다는 보고가 있지만, 이는 △ 미확인입니다.",
    extra: "🧠 이론 — 게임이 정말 '이전 선택을 기억'하는지, 아니면 플레이어의 체감인지는 커뮤니티에서 가장 활발한 논쟁 중 하나입니다.",
  },
  {
    title: "엔딩은 몇 개인가요?",
    content: `현재 빌드(${CURRENT_VERSION})에는 확인된 엔딩이 ${ENDINGS_CONFIRMED}개 있습니다: «Missing»(배드 엔딩). 개발자는 itch.io에서 ${ENDINGS_PLANNED}개의 엔딩을 계획 중이라고 명시했지만, 아직 구현된 것은 없습니다.`,
    link: { label: "모든 엔딩 보기", href: "/ko/endings/" },
  },
  {
    title: "어디서 플레이하나요",
    content: `공식 다운로드처는 itch.io(${ITCH_IO_URL})입니다. 커뮤니티 플레이어들은 ${RELEASED_DAYS_LABEL} 합산 ${PLAYTIME_LABEL}을 보고합니다. 심리 호러로 분류되어 18+ 등급.`,
    link: { label: "다운로드 / 플레이", href: "/ko/download/" },
  },
];

const theories = [
  {
    id: "T_03",
    title: "콜롬비나의 죽음이 모든 것을 움직인다",
    status: "◐ 부분 검증됨",
    desc: "콜롬비나 전설은 2일차에서 확인되며, 피에로와 할리퀸의 라이벌 관계를 설명합니다. 콜롬비나는 할리퀸에게 살해당했습니다 — 이 이야기의 중심 사건입니다.",
    href: "/ko/theories/",
  },
  {
    id: "T_05",
    title: "피에로는 이전 플레이를 기억한다",
    status: "△ 미확인",
    desc: "일부 플레이어들은 여러 번 플레이한 뒤 피에로의 대사가 바뀐다고 보고합니다. 특정 세이브 메커니즘(예: 숨겨진 카운터)에 대한 주장은 커뮤니티의 미확인 추측입니다.",
    href: "/ko/theories/pierrot-remembers-routes/",
  },
  {
    id: "T_06",
    title: "서커스는 루프다",
    status: "🧠 이론",
    desc: "서커스 전체가 반복 루프로 작동하며, 캐릭터들이 사이클 사이에 기억의 조각을 간직하고 있다는 이론입니다. 공식 확인은 없습니다.",
    href: "/ko/theories/",
  },
];

const archiveIndex = [
  {
    title: "캐릭터",
    items: [
      { name: "피에로", href: "/ko/characters/pierrot/" },
      { name: "할리퀸", href: "/ko/characters/harlequin/" },
      { name: "닥터", href: "/ko/characters/doctor/" },
      { name: "제스터", href: "/ko/characters/jester/" },
      { name: "티켓 테이커", href: "/ko/characters/ticket-taker/" },
    ],
  },
  {
    title: "엔딩",
    items: [
      { name: "«Missing» (확인됨)", href: "/ko/endings/" },
      { name: "엔딩 개요", href: "/ko/guides/endings/" },
    ],
  },
  {
    title: "로어",
    items: [
      { name: "로어 아카이브", href: "/ko/lore/" },
      { name: "거울의 전당", href: "/ko/lore/mirror-hall/" },
    ],
  },
  {
    title: "이론",
    items: [
      { name: "피에로는 루트를 기억한다", href: "/ko/theories/pierrot-remembers-routes/" },
      { name: "모든 이론", href: "/ko/theories/" },
    ],
  },
];

const faqs = [
  {
    q: "The Freak Circus는 영화인가요?",
    a: "아니요. 게임입니다: Neko Bueno가 개발한 18+ 심리 호러 비주얼 노벨. '영화'를 찾고 있다면, 찾으시는 것은 itch.io의 공식 게임입니다.",
  },
  {
    q: "어디서 다운로드하나요?",
    a: `공식 itch.io 페이지(${ITCH_IO_URL})에서만 다운로드하세요. APK나 인스톨러를 제공하는 다른 모든 사이트는 비공식 미러 — 구버전이나 변조된 버전일 수 있습니다.`,
  },
  {
    q: "3일차는 언제 나오나요?",
    a: "공식 일정은 없습니다. 2026년 8월 28일 AMA에서 개발자는 '올해 안에' 업데이트를 낼 수 있기를 희망한다고 밝혔지만, 이는 확약이 아닌 목표로 표현된 것입니다. 공식 블로그 주간 업데이트(2026년 9월 18일)에서는 한 루트가 거의 완전히 작동 중이라고 밝혔습니다.",
  },
];

export default function KoLanding() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-void-black via-void-black to-void-black" />
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-16">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            비공식 가이드 · 팬 제작 · 공식 소스: ITCH.IO
          </p>
          <h1 className="font-archive text-5xl md:text-7xl leading-[0.9] mb-4">
            THE FREAK CIRCUS
            <span className="block text-circus-red text-2xl md:text-4xl mt-3">한국어 가이드</span>
          </h1>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed mb-6">
            The Freak Circus는 <strong className="text-paper">Neko Bueno</strong>가 개발한 18+ 심리 호러
            비주얼 노벨입니다. 영화도 드라마도 아니라, itch.io에서 배포되는 게임입니다. 현재 버전은{" "}
            <strong className="text-paper">{CURRENT_VERSION}</strong>로, 1일차와 2일차가 포함되어 있습니다.
            3일차는 아직 출시되지 않았습니다.
          </p>
          <div className="flex flex-wrap gap-2 mb-10">
            {[`✓ ${CURRENT_VERSION}`, "✓ 1일차 + 2일차", `◐ 약 ${PLAYTIME_VALUE} (커뮤니티 보고)`, "18+ · 무료"].map(
              (chip) => (
                <span
                  key={chip}
                  className="text-[0.65rem] font-label tracking-widest border border-dark-border text-faint-paper px-3 py-1.5"
                >
                  {chip}
                </span>
              )
            )}
          </div>
          <div className="flex flex-wrap gap-4">
            <Link href="/ko/download/" className="btn-archive btn-archive--filled">
              게임 다운로드
            </Link>
            <Link href="/ko/guides/" className="btn-archive btn-archive--ghost">
              가이드 보기
            </Link>
          </div>
        </div>
      </section>

      {/* SpoilerFreeGuide — order #2 */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-14">
        <div className="border border-dark-border bg-archive-black p-6 md:p-10">
          <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-12">
            <div className="flex-1">
              <p className="font-label text-[0.6rem] text-circus-red mb-4">신규 플레이어를 위한 브리핑</p>
              <h2 className="font-archive text-2xl md:text-3xl mb-4">스포일러 없이 시작하기</h2>
              <p className="text-faint-paper text-sm mb-6 leading-relaxed">
                The Freak Circus가 처음이신가요? 이 퀵스타트 가이드는 게임이 무엇인지, 어떤 루트를 먼저
                진행할지, 얼마나 걸리는지, 무엇을 기대할 수 있는지를 스토리 세부나 엔딩 조건을 전혀
                밝히지 않고 안내합니다.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/ko/characters/pierrot/" className="btn-archive btn-archive--filled">
                  피에로부터 시작하기
                </Link>
                <Link href="/ko/characters/" className="btn-archive btn-archive--ghost">
                  캐릭터 만나보기
                </Link>
              </div>
              <p className="text-dim-paper text-xs mt-4">
                주의: 이 아카이브의 나머지 부분에는 완전한 스포일러가 포함되어 있습니다. 더 탐험하기 전에
                최소 한 개의 루트를 완료하세요.
              </p>
            </div>
            <div className="md:w-56 shrink-0">
              <div className="space-y-2.5">
                {spoilerQuestions.map((q) => (
                  <div key={q} className="flex items-center gap-2.5">
                    <span className="text-circus-red text-xs">▸</span>
                    <span className="text-faint-paper text-sm">{q}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LatestDiscoveries — order #3 */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-14">
        <h2 className="font-archive text-2xl md:text-3xl mb-8">
          <span className="font-label text-[0.6rem] text-circus-red block mb-3">최근 업데이트</span>
          최신 업데이트
        </h2>
        <div className="grid md:grid-cols-1 gap-6 max-w-2xl">
          {latestUpdates.map((d, i) => (
            <Link key={i} href={d.href} className="border border-dark-border bg-archive-black p-6 hover:border-circus-red/50 transition-colors block">
              <div className="flex items-center gap-2 mb-3">
                <span className="font-mono text-[9px] text-faint-paper/60">{d.date}</span>
                <span
                  className="font-mono text-[9px] px-2 py-0.5 uppercase"
                  style={{ color: d.tagColor, background: "var(--surface-container)" }}
                >
                  {d.tag}
                </span>
              </div>
              <h3 className="font-archive text-base mb-2">{d.title}</h3>
              <p className="text-faint-paper text-sm leading-relaxed">{d.desc}</p>
              <p className="text-dim-paper text-[10px] mt-3 font-mono">출처: {d.source}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* PopularPages — order #4 */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-14">
        <h2 className="font-archive text-2xl md:text-3xl mb-8">
          <span className="font-label text-[0.6rem] text-circus-red block mb-3">조회수 상위</span>
          인기 페이지
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {popularPages.map((page) => (
            <Link
              key={page.num}
              href={page.href}
              className="group border border-dark-border bg-archive-black p-5 hover:border-circus-red/60 transition-colors block"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-[10px] text-faint-paper/50">{page.num}</span>
                <span className="font-mono text-[9px] px-2 py-0.5 border border-dark-border text-faint-paper">
                  {page.tag}
                </span>
              </div>
              <h3 className="font-archive text-base mb-2 group-hover:text-circus-red transition-colors">{page.title}</h3>
              <p className="text-faint-paper text-xs leading-relaxed">{page.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* EndingHubPreview — order #5 */}
      <section className="border-y border-dark-border bg-archive-black">
        <div className="max-w-6xl mx-auto px-4 md:px-12 py-14">
          <p className="font-label text-circus-red mb-3 flex items-center gap-3">
            <span className="inline-block w-6 h-px bg-circus-red" />
            엔딩 카탈로그
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-3">엔딩</h2>
          <p className="text-faint-paper text-sm max-w-lg mb-10">
            확인된 엔딩 {ENDINGS_CONFIRMED}개. 개발자가 itch.io에 공개 예정으로 명시한 엔딩{" "}
            {ENDINGS_PLANNED}개 (아직 미구현).
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {endingsList.map((ending, i) => (
              <Link key={i} href={ending.href} className="group block">
                <div className="border border-dark-border bg-void-black h-full p-6 transition-all duration-300 group-hover:border-circus-red/40">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="font-label text-[0.55rem] px-2 py-0.5 border border-blood-red/30 text-blood-red bg-blood-red/10">
                      {ending.type}
                    </span>
                    <span className="ml-auto font-label text-[0.5rem] px-1.5 py-0.5 border border-status-confirmed/30 text-status-confirmed bg-status-confirmed/5">
                      ✓ 확인됨
                    </span>
                  </div>
                  <h3 className="font-archive text-lg mb-3 group-hover:text-circus-red transition-colors duration-300">
                    {ending.name}
                  </h3>
                  <p className="text-faint-paper text-sm leading-relaxed mb-4">{ending.desc}</p>
                  <span className="font-label text-[0.55rem] text-circus-red flex items-center gap-1">
                    자세히 보기{" "}
                    <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
                  </span>
                </div>
              </Link>
            ))}

            <div className="border border-dark-border bg-void-black p-6">
              <div className="font-label text-[0.55rem] px-2 py-0.5 border border-amber-500/30 text-amber-400 bg-amber-500/10 inline-block mb-4">
                계획됨 — 게임 미수록
              </div>
              <ul className="space-y-2">
                {plannedEndings.map((name) => (
                  <li key={name} className="text-faint-paper text-sm flex items-center gap-2">
                    <span className="text-amber-400">📋</span> {name}
                  </li>
                ))}
              </ul>
              <p className="text-dim-paper text-xs mt-4">출처: itch.io «What is planned?»</p>
            </div>
          </div>
          <div className="mt-8 text-center">
            <Link href="/ko/endings/" className="btn-archive">
              엔딩 상세 보기
            </Link>
          </div>
        </div>
      </section>

      {/* MainCharacters — order #6 */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-14">
        <p className="font-label text-circus-red mb-3 flex items-center gap-3">
          <span className="inline-block w-6 h-px bg-circus-red" />
          캐릭터 도시에
        </p>
        <h2 className="font-archive text-2xl md:text-3xl mb-3">캐릭터를 만나다</h2>
        <p className="text-faint-paper text-sm max-w-lg mb-10">
          The Freak Circus의 다섯 주요 캐릭터. 콜롬비나는 고인이 된 로어 캐릭터로, 플레이할 수 없습니다.
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {cast.map((char) => (
            <Link key={char.name} href={char.href} className="group block">
              <div
                className="border border-dark-border bg-archive-black relative overflow-hidden transition-all duration-300 h-full"
                style={{ borderLeft: `3px solid ${char.accent}` }}
              >
                <div className="flex items-center justify-between mb-4 p-5 pb-0">
                  <span className="font-label text-[0.55rem] text-faint-paper">도시에 {char.caseFile}</span>
                  <span
                    className="font-label text-[0.5rem] px-2 py-0.5"
                    style={
                      char.status === "등장"
                        ? {
                            color: "var(--status-confirmed)",
                            border: "1px solid rgba(76,175,110,0.3)",
                            background: "rgba(76,175,110,0.08)",
                          }
                        : {
                            color: "var(--status-unverified)",
                            border: "1px solid rgba(138,128,120,0.3)",
                            background: "rgba(138,128,120,0.08)",
                          }
                    }
                  >
                    {char.status}
                  </span>
                </div>
                <div className="relative mb-4 overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={char.image} alt={char.name} className="w-full h-48 object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-archive-black via-transparent to-transparent" />
                </div>
                <div className="p-5 pt-0">
                  <h3 className="font-archive text-xl mb-0.5" style={{ color: char.accent }}>
                    {char.name}
                  </h3>
                  <p className="font-label text-[0.6rem] text-faint-paper mb-3">{char.role}</p>
                  <p className="text-faint-paper text-xs leading-relaxed mb-4">{char.desc}</p>
                  <div className="font-label text-[0.6rem] flex items-center gap-2" style={{ color: char.accent }}>
                    도시에 보기
                    <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* CharacterRelationshipMap — order #7 */}
      <section className="border-y border-dark-border bg-archive-black">
        <div className="max-w-6xl mx-auto px-4 md:px-12 py-14">
          <h2 className="font-archive text-2xl md:text-3xl mb-4">캐릭터 간 관계</h2>
          <p className="text-faint-paper text-sm mb-8">게임 서사에서 검증된 관계</p>
          <div className="grid md:grid-cols-2 gap-4">
            {relationships.map((rel, i) => (
              <Link key={i} href={rel.href} className="group block">
                <div className="border border-dark-border bg-void-black p-6 hover:border-circus-red/60 transition-colors">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="font-mono text-xs text-circus-red">{rel.from}</span>
                    <span className="text-faint-paper">↔️</span>
                    <span className="font-mono text-xs text-circus-red">{rel.to}</span>
                    <span className="ml-auto font-mono text-[10px] px-2 py-0.5 border border-dark-border text-faint-paper">
                      {rel.label}
                    </span>
                  </div>
                  <p className="text-faint-paper text-sm mb-2 leading-relaxed">{rel.desc}</p>
                  <span className="font-mono text-[10px] text-status-confirmed">✓ {rel.source}</span>
                </div>
              </Link>
            ))}
          </div>
          <p className="text-faint-paper/50 text-xs mt-6">
            그 밖의 관계 (닥터, 제스터, 티켓 테이커)는 독립적으로 검증되지 않았으며 여기에 실리지 않았습니다.
          </p>
        </div>
      </section>

      {/* AboutTheGame — order #8 */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-14">
        <h2 className="font-archive text-2xl md:text-3xl mb-8">
          <span className="font-label text-[0.6rem] text-circus-red block mb-3">게임 정보</span>
          알아두어야 할 것
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          {aboutCards.map((card, i) => (
            <div key={i} className="border border-dark-border bg-archive-black p-6">
              <h3 className="font-archive text-lg mb-3">{card.title}</h3>
              <p className="text-faint-paper text-sm mb-3 leading-relaxed">{card.content}</p>
              {card.extra && <p className="text-faint-paper/60 text-xs leading-relaxed">{card.extra}</p>}
              {card.link && (
                <Link href={card.link.href} className="text-circus-red font-mono text-xs hover:underline mt-3 inline-block">
                  {card.link.label} →
                </Link>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* QuickNav — order #9 */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-14">
        <p className="font-label text-circus-red mb-8">무엇이 필요하신가요?</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {taskCards.map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className="group border border-dark-border bg-void-black p-6 hover:border-circus-red/60 transition-colors flex flex-col"
            >
              <h2 className="font-archive text-lg mb-3 group-hover:text-circus-red transition-colors">{card.title}</h2>
              <p className="text-faint-paper text-sm leading-relaxed flex-1">{card.desc}</p>
              <span className="font-label text-[0.6rem] text-circus-red mt-5 tracking-widest">
                {card.cta} <span aria-hidden>→</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* TrendingTheories — order #10 */}
      <section className="border-y border-dark-border bg-archive-black">
        <div className="max-w-6xl mx-auto px-4 md:px-12 py-14">
          <p className="font-label text-circus-red mb-3 flex items-center gap-3">
            <span className="inline-block w-6 h-px bg-circus-red" />
            이론 뱅크
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-10">커뮤니티 이론</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {theories.map((t) => (
              <Link key={t.id} href={t.href} className="group block">
                <div className="border border-dark-border bg-void-black h-full p-6 transition-all duration-300 group-hover:border-circus-red/40">
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-label text-[0.55rem] text-faint-paper">{t.id}</span>
                    <span className="font-label text-[0.5rem] px-2 py-0.5 border border-dark-border text-faint-paper">
                      {t.status}
                    </span>
                  </div>
                  <h3 className="font-archive text-base mb-3 group-hover:text-circus-red transition-colors">{t.title}</h3>
                  <p className="text-faint-paper text-sm leading-relaxed mb-4">{t.desc}</p>
                  <span className="font-label text-[0.55rem] text-circus-red flex items-center gap-1">
                    이론 보기 <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/ko/theories/" className="btn-archive">
              모든 이론 보기
            </Link>
          </div>
        </div>
      </section>

      {/* TrustSection — 현재 게임 상태 (order #11) */}
      <section className="border-b border-dark-border bg-void-black">
        <div className="max-w-6xl mx-auto px-4 md:px-12 py-14">
          <p className="font-label text-circus-red mb-8">현재 게임 상태</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <p className="text-faint-paper text-xs font-label tracking-widest mb-2">버전</p>
              <p className="font-archive text-2xl">{CURRENT_VERSION}</p>
              <p className="text-faint-paper text-xs mt-1">✓ 공식 소스: itch.io</p>
            </div>
            <div>
              <p className="text-faint-paper text-xs font-label tracking-widest mb-2">플레이 가능 일차</p>
              <p className="font-archive text-2xl">1일차와 2일차</p>
              <p className="text-faint-paper text-xs mt-1">✓ 확인됨 (2일차는 2025년 12월 3일 릴리스)</p>
            </div>
            <div>
              <p className="text-faint-paper text-xs font-label tracking-widest mb-2">플레이 시간</p>
              <p className="font-archive text-2xl">약 {PLAYTIME_VALUE}</p>
              <p className="text-faint-paper text-xs mt-1">◐ 커뮤니티 보고 (1일차 + 2일차 합산)</p>
            </div>
            <div>
              <p className="text-faint-paper text-xs font-label tracking-widest mb-2">엔딩</p>
              <p className="font-archive text-2xl">
                확인 {ENDINGS_CONFIRMED}개 · 계획 {ENDINGS_PLANNED}개
              </p>
              <p className="text-faint-paper text-xs mt-1">
                ✓ «Missing»는 게임에 존재, 나머지 {ENDINGS_PLANNED}개는 아직 미구현
              </p>
            </div>
          </div>
          <div className="mt-8 border border-dark-border p-5">
            <p className="text-faint-paper text-sm leading-relaxed">
              <span className="text-circus-red font-label text-xs tracking-widest block mb-2">3일차</span>
              공식 일정 없음. 2026년 8월 28일 AMA: 개발자는 '올해 안' 업데이트를 낼 수 있기를 희망한다고
              밝힘 (기대일 뿐, 확약 아님). 2026년 9월 18일 주간 업데이트: 한 루트가 거의 완전히 작동 중.
              공개 빌드도 오픈 베타도 없음.
            </p>
          </div>
          <p className="text-faint-paper text-xs mt-6 leading-relaxed">
            ✓ 게임의 공식 언어는 영어, 포르투갈어(BR), 중국어입니다. 스페인어, 러시아어, 인도네시아어
            팬 번역이 존재합니다. 한국어로 플레이할 수 있는지는 △ 미확인입니다 (한국어 팬 번역은 공식적으로
            확인되지 않았습니다).
          </p>
        </div>
      </section>

      {/* 증거 평가 방식 */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-14">
        <p className="font-label text-circus-red mb-3">증거 평가 방식</p>
        <p className="text-faint-paper text-sm max-w-2xl mb-8">
          이 가이드의 모든 주장에는 라벨이 붙어 있습니다. 확인되지 않은 것은 사실처럼 제시하지 않습니다.
        </p>
        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {KO_LEGEND.map((item) => (
            <li key={item.label} className="border border-dark-border p-4">
              <p className="font-archive text-lg mb-2">
                <span className="mr-2">{item.icon}</span>
                {item.label}
              </p>
              <p className="text-faint-paper text-xs leading-relaxed">{item.desc}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* FAQSection */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-14">
        <p className="font-label text-circus-red mb-8">자주 묻는 질문</p>
        <div className="space-y-4 max-w-3xl">
          {faqs.map((faq) => (
            <details key={faq.q} className="group border border-dark-border open:border-circus-red/50">
              <summary className="cursor-pointer list-none p-5 font-archive text-base flex items-center justify-between gap-4">
                {faq.q}
                <span className="text-circus-red text-xs font-label tracking-widest group-open:rotate-45 transition-transform">
                  +
                </span>
              </summary>
              <p className="px-5 pb-5 text-faint-paper text-sm leading-relaxed">{faq.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* ArchiveIndex — order #13 */}
      <section className="border-t border-dark-border bg-archive-black">
        <div className="max-w-6xl mx-auto px-4 md:px-12 py-14">
          <p className="font-label text-circus-red mb-3 flex items-center gap-3">
            <span className="inline-block w-6 h-px bg-circus-red" />
            전체 색인
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-10">아카이브 색인</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {archiveIndex.map((section) => (
              <div key={section.title}>
                <h3 className="font-archive text-sm mb-4 pb-2 border-b border-dark-border">
                  {section.title.toUpperCase()}
                </h3>
                <ul className="space-y-2">
                  {section.items.map((item) => (
                    <li key={item.name}>
                      <Link href={item.href} className="text-faint-paper text-sm hover:text-paper transition-colors">
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 푸터 바 */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-14">
        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {KO_FOOTER_NOTE} 2026년 10월 18일에 검토됨.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/ko/" className="text-circus-red hover:opacity-80">
              ← 한국어 홈 /KO/ 으로 돌아가기
            </Link>
            <Link href="/" className="text-circus-red hover:opacity-80">
              ENGLISH VERSION →
            </Link>
            <a href={ITCH_IO_URL} target="_blank" rel="noopener noreferrer" className="text-faint-paper hover:text-paper">
              공식 ITCH.IO
            </a>
            <Link href="/ko/contribute/" className="text-faint-paper hover:text-paper">
              이 페이지 수정하기
            </Link>
          </div>
        </div>
      </section>

      <ContinueExploring lang="ko" />
      <Footer />
    </main>
  );
}
