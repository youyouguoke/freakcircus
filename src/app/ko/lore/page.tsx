import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { KO_FOOTER_NOTE, KO_LEGEND } from "@/i18n/ko";
import {
  CHARACTERS_COUNT,
  CURRENT_VERSION,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  MAIN_CHARACTERS,
  PLAYTIME_VALUE,
} from "@/lib/site-facts";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "The Freak Circus 로어 백과사전 — 역사, 상징, 타임라인과 숨겨진 의미 | 한국어",
  description:
    "Neko Bueno의 The Freak Circus 이야기에 대해 우리가 아는 것. 검증된 로어, 캐릭터 간 연결, Circus of Horrors 세계관, 1일차와 2일차의 나이트메어 서사 요소, 그리고 콜롬비나 전설. 공식 정보와 커뮤니티 추측을 명확히 구분합니다.",
  keywords: [
    "The Freak Circus 로어",
    "The Freak Circus 스토리",
    "The Freak Circus 세계관",
    "The Freak Circus 타임라인",
    "The Freak Circus 상징",
    "The Freak Circus 의미",
    "콜롬비나 전설",
    "피에로 할리퀸 라이벌 관계",
    "거울 신 Scene",
    "3일차 출시일",
    "The Freak Circus 줄거리",
  ],
  alternates: { canonical: "https://freak-circus.com/ko/lore" },
  openGraph: {
    title: "The Freak Circus 로어 백과사전 — 역사, 상징, 타임라인과 숨겨진 의미",
    description:
      "The Freak Circus 이야기에 대해 우리가 아는 것. 검증된 로어와 캐릭터 간 연결.",
    type: "website",
    url: "https://freak-circus.com/ko/lore",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Freak Circus 로어 백과사전 — 역사, 상징, 타임라인과 숨겨진 의미",
    description: "The Freak Circus 스토리와 세계관의 궁극적 가이드.",
  },
};

const timeline = [
  {
    label: "1일차 — 거리와 첫 만남",
    desc: "플레이어 캐릭터는 먼저 Pierrot를, 그 다음 Harlequin을 만납니다. 이야기는 카페에서 시작됩니다: 플레이어는 여기서 분홍색 티켓을 받습니다. Ticket Taker와 The Doctor도 이 날 처음 등장합니다.",
    verified: true,
  },
  {
    label: "2일차 — 텐트와 루트",
    desc: "이야기는 텐트별로 구성된 루트 구조로 전개됩니다. 콜롬비나 전설이 이곳에서 공개되며 Pierrot와 Harlequin이 라이벌인 이유를 설명합니다. Jester, The Doctor, Ticket Taker의 역할이 크게 확대됩니다. 거울 신은 이 챕터의 중심 나이트메어 서사 장면입니다.",
    verified: true,
  },
  {
    label: "콜롬비나 전설",
    desc: "콜롬비나는 Harlequin에게 살해당한 고인이 된 캐릭터입니다. 그녀의 죽음은 Pierrot와 Harlequin의 라이벌 관계를 이끄는 중심 사건이며, 지금까지 확인된 로어 중 가장 중요한 정보입니다.",
    verified: true,
  },
  {
    label: "3일차 — 계획됨 (미출시)",
    desc: "3일차는 개발 계획에 확정되어 있습니다. 개발자는 시나리오가 완성되었고 코딩이 진행 중이라고 밝혔지만, 아직 출시되지 않았습니다.",
    verified: false,
  },
];

const symbols = [
  {
    name: "분홍색 티켓",
    desc: "1일차 카페 신에서 처음 등장합니다. 이 티켓은 플레이어가 서커스로 들어가는 촉매제입니다. 나이트메어적 기능 외에 색상과 더 깊은 의미는 알려져 있지 않습니다.",
    verified: true,
  },
  {
    name: "거울들",
    desc: "2일차의 거울 신은 여러 YouTube 게임플레이로 확인되었으며 중심 나이트메어 서사 장면입니다. 커뮤니티에서는 보통 자기 성찰이나 이중성의 상징으로 해석하지만, 이는 추측입니다.",
    verified: true,
  },
  {
    name: "텐트들",
    desc: "2일차는 텐트별 루트 구조를 도입하며, 각 텐트에는 다른 캐릭터의 이야기가 담겨 있습니다. 텐트는 분기형 서사의 뼈대입니다.",
    verified: true,
  },
  {
    name: "가면들 (커뮤니티 추측)",
    desc: "커뮤니티 멤버들은 캐릭터들이 페이스 페인팅이나 가면을 쓰고 있다는 점을 지적해 왔습니다. 캐릭터 디자인 너머의 상징적 의미가 있는지는 확인되지 않았습니다.",
    verified: false,
  },
];

const storyElements = [
  { title: "카페 (1일차)", desc: "출발점: 플레이어는 여기서 분홍색 티켓을 받으며 서커스 세계와 처음 접촉합니다." },
  { title: "서커스 입구", desc: "Ticket Taker가 이곳에서 플레이어를 맞이합니다. 이 전환은 일상에서 서커스로의 추락을 표시합니다." },
  { title: "텐트 루트 (2일차)", desc: "2일차의 분기 콘텐츠는 서로 다른 텐트로 구성되며, 각 텐트에는 한 캐릭터의 이야기가 담겨 있습니다." },
  { title: "거울 신 (2일차)", desc: "여러 YouTube 게임플레이로 확인된 중심 나이트메어 서사 장면; 그 나이트메어적 의미는 여전히 커뮤니티에서 논의 중입니다." },
  { title: "콜롬비나 전설 (2일차)", desc: "확인된 로어의 중심 축: Pierrot와 Harlequin이 라이벌인 이유를 설명합니다." },
];

const characterLore = [
  {
    name: "Pierrot",
    role: "주요 캐릭터 (1일차)",
    desc: "우울한 광대. 클래식 얀데레: 소유욕적이고 집착적입니다. Harlequin와의 라이벌 관계는 콜롬비나 전설이 이끕니다.",
    points: ["1일차 카페/거리 신에서 첫 등장", "Pierrot-Harlequin 라이벌 관계의 중심 인물", "2일차 텐트 루트에서 그의 이야기가 깊어집니다"],
    href: "/ko/characters/pierrot",
  },
  {
    name: "Harlequin",
    role: "주요 캐릭터 (1일차)",
    desc: "위험한 라이벌. 조종적이고 집착적입니다. 콜롬비나를 살해했으며 이야기의 중심 갈등의 원천입니다.",
    points: ["1일차에 Pierrot의 적으로 첫 등장", "나쁜 엔딩 \"Missing\"은 그의 루트와 연관됨", "콜롬비나 전설이 그녀의 죽음과의 관계를 드러냅니다"],
    href: "/ko/characters/harlequin",
  },
  {
    name: "The Doctor",
    role: "2일차 캐릭터",
    desc: "2일차에 등장하는 서커스의 의사. 2일차 텐트 루트의 호러 신에서 Ticket Taker와 함께 나타납니다.",
    points: ["2일차 텐트 루트에 등장", "2일차 업데이트에서 추가된 세 캐릭터 중 하나", "커뮤니티는 그가 숨겨진 정보를 알고 있다고 의심 — 확인되지 않음"],
    href: "/ko/characters/doctor",
  },
  {
    name: "Jester",
    role: "2일차 캐릭터",
    desc: "2일차에 등장하는 서사자 캐릭터로, 텐트 루트 콘텐츠의 일부입니다.",
    points: ["2일차에 The Doctor와 Ticket Taker와 함께 첫 등장", "텐트 루트의 서사자로 묘사됨"],
    href: "/ko/characters/jester",
  },
  {
    name: "Ticket Taker",
    role: "1-2일차 캐릭터",
    desc: "1일차 카페 신에서 가장 먼저 등장하는 캐릭터; 2일차 텐트 루트에서 역할이 확대됩니다.",
    points: ["1일차에 플레이어가 가장 먼저 만나는 캐릭터", "1일차와 2일차 콘텐츠 모두에 등장"],
    href: "/ko/characters/ticket-taker",
  },
];

const verifiedFacts = [
  { fact: `게임 버전: ${CURRENT_VERSION}`, source: "itch.io" },
  { fact: "1일차와 2일차 출시 완료, 3일차 계획됨", source: "itch.io" },
  { fact: `${CHARACTERS_COUNT}명의 주요 캐릭터: ${MAIN_CHARACTERS.join(", ")}`, source: "VNDB" },
  { fact: "콜롬비나 사망 — Harlequin에게 살해당함", source: "YouTube 게임플레이" },
  { fact: `${ENDINGS_CONFIRMED}개의 확인된 엔딩: \"Missing\" (나쁜 엔딩)`, source: "YouTube 게임플레이" },
  { fact: `개발자가 ${ENDINGS_PLANNED}개의 계획된 엔딩을 공개 (아직 구현되지 않음)`, source: "itch.io" },
  { fact: "콜롬비나 전설이 Pierrot-Harlequin 라이벌 관계를 설명", source: "YouTube, 위키" },
  { fact: "2일차에 거울 신이 존재함", source: "YouTube (24만+ 조회수, 커뮤니티 통계)" },
];

const questions = [
  {
    q: "콜롬비나 전설이란?",
    a: "콜롬비나는 Harlequin에게 살해당한 고인이 된 캐릭터입니다. 그녀의 죽음은 Pierrot와 Harlequin의 라이벌 관계를 설명하며, 지금까지 확인된 로어 중 가장 중요한 정보입니다.",
    verified: true,
  },
  {
    q: "서커스는 실존하는 장소인가?",
    a: "게임은 서커스를 이야기 안의 실재하는 배경으로 제시합니다. 그것이 더 깊은 형이상학적 의미를 갖는지는 커뮤니티의 미확인 추측일 뿐입니다.",
    verified: false,
  },
  {
    q: "계획된 엔딩 4개는 무엇인가?",
    a: "개발자가 itch.io에 계획된 엔딩 4개를 공개했습니다: Pierrot 엔딩, Harlequin 엔딩, Protagonist 엔딩, 그리고 \"All together\" (MC가 Pierrot와 Harlequin과 함께). 현재 버전에는 구현되어 있지 않습니다.",
    verified: true,
  },
  {
    q: "3일차에 더 많은 이야기가 공개될까?",
    a: "3일차는 계획되어 있지만 출시되지 않았습니다. 개발자는 시나리오가 완성되었고 코딩이 진행 중이라고 밝혔습니다. 구체적인 세부 사항은 아직 공식적으로 공개되지 않았습니다.",
    verified: true,
  },
  {
    q: "캐릭터들이 이전 플레이를 기억하나?",
    a: "미확인 커뮤니티 추측입니다. 일부 플레이어들은 반복 플레이 후 대화 변화를 보고했지만, 숨겨진 기억 메커니즘은 확인되지 않았습니다.",
    verified: false,
  },
  {
    q: "거울 신의 의미는 무엇인가?",
    a: "2일차의 거울 신은 존재함이 확인되었습니다. 그것의 더 깊은 나이트메어적 의미는 여전히 커뮤니티에서 논의 중입니다.",
    verified: false,
  },
];

const exploreLinks = [
  { label: "캐릭터", desc: "서커스의 각 멤버를 만나보세요", href: "/ko/characters" },
  { label: "엔딩", desc: "엔딩에 대해 알려진 것", href: "/ko/endings" },
  { label: "공략", desc: "1일차와 2일차 공략", href: "/ko/walkthroughs" },
  { label: "다운로드", desc: "게임 받기", href: "/ko/download" },
  { label: "자주 묻는 질문", desc: "FAQ와 빠른 답변", href: "/ko/faq" },
  { label: "거울의 전당", desc: "거울의 전당 로어 분석", href: "/ko/lore/mirror-hall" },
];

const archiveIndex = [
  {
    title: "캐릭터",
    items: [
      { name: "Pierrot", href: "/ko/characters/pierrot" },
      { name: "Harlequin", href: "/ko/characters/harlequin" },
      { name: "The Doctor", href: "/ko/characters/doctor" },
      { name: "Jester", href: "/ko/characters/jester" },
      { name: "Ticket Taker", href: "/ko/characters/ticket-taker" },
    ],
  },
  {
    title: "엔딩",
    items: [
      { name: "Missing (확인됨)", href: "/ko/endings" },
      { name: "모든 엔딩 개요", href: "/ko/endings" },
    ],
  },
  {
    title: "로어",
    items: [
      { name: "창립 신화", href: "/ko/lore" },
      { name: "거울의 전당", href: "/ko/lore/mirror-hall" },
    ],
  },
  {
    title: "이론",
    items: [
      { name: "Pierrot는 기억한다", href: "/ko/theories/pierrot-remembers-routes" },
      { name: "모든 이론", href: "/ko/theories" },
    ],
  },
];

const continueExploring = [
  { icon: "🎭", label: "캐릭터", desc: "서커스의 각 아티스트를 만나보세요", href: "/ko/characters" },
  { icon: "🎮", label: "공략", desc: "루트별 일일 공략", href: "/ko/walkthroughs" },
  { icon: "🎪", label: "엔딩", desc: "조건과 함께 설명되는 모든 엔딩", href: "/ko/endings" },
  { icon: "📖", label: "로어 아카이브", desc: "연대기, 상징, 숨겨진 의미", href: "/ko/lore" },
  { icon: "🧩", label: "이론", desc: "커뮤니티의 조사와 이론", href: "/ko/theories" },
  { icon: "⬇️", label: "다운로드", desc: "itch.io에서 공식 데모 받기", href: "/ko/download" },
  { icon: "✏️", label: "기여하기", desc: "이론, 수정 사항, 발견을 본사에 제출", href: "/ko/contribute" },
  { icon: "🔗", label: "리소스", desc: "임베드 가능한 차트, 포스트, 링크", href: "/ko/resources" },
  { icon: "📅", label: "3일차 상태", desc: "3일차 공식 상태, 시나리오, 일정", href: "/ko/day-3" },
];

export default function KoLore() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <section className="relative overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-12">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            LORE ARCHIVE · 로어 아카이브
          </p>
          <h1 className="font-archive text-4xl md:text-6xl leading-[0.9] mb-4">로어 백과사전</h1>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed">
            Neko Bueno의 The Freak Circus — 18금 심리 공포 비주얼 노벨 — 의
            이야기에 대해 우리가 아는 것. 당신은 카페 직원으로 플레이하며 Circus of
            Horrors로 끌려갑니다.
          </p>
          <div className="flex flex-wrap gap-8 mt-8">
            <div className="text-center">
              <div className="font-archive text-3xl text-circus-red">2</div>
              <div className="font-label text-xs text-faint-paper uppercase">출시된 일차</div>
            </div>
            <div className="text-center">
              <div className="font-archive text-3xl text-circus-red">{CHARACTERS_COUNT}</div>
              <div className="font-label text-xs text-faint-paper uppercase">주요 캐릭터</div>
            </div>
            <div className="text-center">
              <div className="font-archive text-3xl text-circus-red">◐</div>
              <div className="font-label text-xs text-faint-paper uppercase">약 {PLAYTIME_VALUE} 플레이타임</div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-4">스토리 구조: 알려진 것</h2>
        <p className="text-faint-paper text-sm mb-8">
          The Freak Circus에는 게임 내에 공식으로 공개된 타임라인이 없습니다. 아래는
          커뮤니티 소스에서 검증된 서사 구조입니다.
        </p>
        <div className="space-y-4">
          {timeline.map((item) => (
            <div key={item.label} className="border border-dark-border p-6">
              <div className="flex items-center gap-3 mb-2 flex-wrap">
                <h3 className="font-archive text-lg">{item.label}</h3>
                <span
                  className={`font-label text-[0.6rem] tracking-widest ${
                    item.verified ? "text-circus-red" : "text-faint-paper"
                  }`}
                >
                  {item.verified ? "✓ 확인됨" : "◐ 계획됨"}
                </span>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-4">상징과 모티프</h2>
        <p className="text-faint-paper text-sm mb-8">
          커뮤니티가 The Freak Circus에서 확인한 반복되는
          시각적, 서사적 요소들. 별도 표시가 없는 한 해석은 추측입니다.
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          {symbols.map((s) => (
            <div key={s.name} className="border border-dark-border p-6">
              <div className="flex items-center gap-3 mb-2 flex-wrap">
                <h3 className="font-archive text-lg">{s.name}</h3>
                <span
                  className={`font-label text-[0.6rem] tracking-widest ${
                    s.verified ? "text-circus-red" : "text-faint-paper"
                  }`}
                >
                  {s.verified ? "✓ 확인됨" : "🧠 이론"}
                </span>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-4">중심 서사 요소</h2>
        <p className="text-faint-paper text-sm mb-8">커뮤니티 소스로 확인된 중심 서사 요소들.</p>
        <div className="space-y-4">
          {storyElements.map((doc, i) => (
            <div key={doc.title} className="border border-dark-border p-5 flex items-start gap-4">
              <span className="font-label text-xs text-circus-red shrink-0 w-6">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-archive text-base mb-1">{doc.title}</h3>
                <p className="text-faint-paper text-xs leading-relaxed">{doc.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-4">캐릭터와 로어</h2>
        <p className="text-faint-paper text-sm mb-8">
          검증된 커뮤니티 소스에 따른 각 캐릭터의 이야기 속 역할. 전체
          캐릭터 프로필은{" "}
          <Link href="/ko/characters/" className="text-circus-red hover:opacity-80">
            /ko/characters/
          </Link>
          에 있습니다.
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
          {characterLore.map((c) => (
            <Link key={c.name} href={c.href} className="border border-dark-border p-6 hover:border-circus-red transition-colors flex flex-col">
              <h3 className="font-archive text-lg mb-1">{c.name}</h3>
              <div className="font-label text-[0.6rem] tracking-widest text-circus-red uppercase mb-3">{c.role}</div>
              <p className="text-faint-paper text-sm mb-4 leading-relaxed">{c.desc}</p>
              <ul className="space-y-1 mt-auto">
                {c.points.map((item) => (
                  <li key={item} className="text-faint-paper text-xs flex items-start gap-2 leading-relaxed">
                    <span className="text-circus-red mt-0.5">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Link>
          ))}
          <div className="border border-dark-border p-6 flex flex-col border-circus-red/40">
            <h3 className="font-archive text-lg text-faint-paper mb-1">Columbina</h3>
            <div className="font-label text-[0.6rem] tracking-widest text-faint-paper uppercase mb-3">고인 · 과거</div>
            <p className="text-faint-paper text-sm leading-relaxed">
              서커스 과거의 중심 인물. 확인된 사실: 게임 사건 이전에
              Harlequin에게 살해당함. 그녀의 죽음이 Pierrot-Harlequin
              라이벌 관계의 전부이자 가장 중요한 확인된 로어 정보입니다.
            </p>
            <p className="text-circus-red text-xs mt-4">✓ 확인됨</p>
          </div>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-4">검증된 사실</h2>
        <p className="text-faint-paper text-sm mb-8">여러 소스를 교차 검증한 The Freak Circus의 사실들.</p>
        <div className="grid md:grid-cols-2 gap-4">
          {verifiedFacts.map((item) => (
            <div key={item.fact} className="border border-dark-border p-4 flex items-start gap-3">
              <span className="text-circus-red mt-0.5">✓</span>
              <div>
                <span className="text-faint-paper text-sm">{item.fact}</span>
                <div className="font-label text-[0.55rem] tracking-widest text-faint-paper/60 mt-1 uppercase">
                  출처: {item.source}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-8">로어 질문</h2>
        <div className="space-y-4">
          {questions.map((item) => (
            <div key={item.q} className="border border-dark-border p-6">
              <div className="flex items-center gap-3 mb-2 flex-wrap">
                <h3 className="font-archive text-lg">{item.q}</h3>
                <span
                  className={`font-label text-[0.6rem] tracking-widest ${
                    item.verified ? "text-circus-red" : "text-faint-paper"
                  }`}
                >
                  {item.verified ? "✓ 확인됨" : "🧠 이론"}
                </span>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-8">더 탐색하기</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {exploreLinks.map((link) => (
            <Link key={link.href} href={link.href} className="border border-dark-border p-5 hover:border-circus-red transition-colors">
              <h3 className="font-archive text-base mb-1">{link.label}</h3>
              <p className="text-faint-paper text-xs">{link.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <div className="mb-8">
          <p className="font-label text-circus-red text-[0.6rem] mb-3 flex items-center gap-3">
            <span className="inline-block w-6 h-px bg-circus-red" />
            전체 인덱스
          </p>
          <h2 className="font-archive text-2xl md:text-3xl">아카이브 인덱스</h2>
        </div>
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
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-8">계속 탐색하기</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {continueExploring.map((item) => (
            <Link key={item.href} href={item.href} className="border border-dark-border p-5 hover:border-circus-red transition-colors flex items-start gap-3">
              <span className="text-2xl">{item.icon}</span>
              <div>
                <h3 className="font-archive text-base mb-1">{item.label}</h3>
                <p className="text-faint-paper text-xs">{item.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 md:px-12 pb-12">
        <div className="border border-dark-border p-5">
          <p className="text-faint-paper text-xs leading-relaxed mb-4">
            증거 범례:
            {KO_LEGEND.map((l) => (
              <span key={l.label} className="inline-block mr-3">
                {l.icon} {l.label}
              </span>
            ))}
          </p>
          <p className="text-faint-paper text-xs leading-relaxed">
            {KO_FOOTER_NOTE} 2026년 10월 12일에 검토됨.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest mt-4">
            <Link href="/ko/" className="text-circus-red hover:opacity-80">
              ← /KO/로 돌아가기
            </Link>
            <Link href="/lore" className="text-faint-paper hover:text-paper">
              ENGLISH VERSION
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
