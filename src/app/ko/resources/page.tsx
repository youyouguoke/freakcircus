import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { KO_FOOTER_NOTE } from "@/i18n/ko";
import { CURRENT_VERSION, ENDINGS_CONFIRMED, ENDINGS_PLANNED } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Freak Circus 리소스 | 임베드 차트, 공유용 가이드, 링크 모음",
  description:
    "Freak Circus 콘텐츠 크리에이터를 위한 무료 임베드 리소스: 엔딩 차트, 캐릭터 가이드, 티어 리스트, SNS 카드. 아카이브 링크 포함.",
  keywords: [
    "Freak Circus 리소스",
    "Freak Circus 임베드",
    "Freak Circus 차트",
    "Freak Circus 티어 리스트",
    "Freak Circus 인포그래픽",
    "비주얼 노벨 리소스",
    "임베드 가이드",
  ],
  openGraph: {
    title: "Freak Circus 리소스 — 무료 임베드 콘텐츠",
    description:
      "콘텐츠 크리에이터를 위한 무료 임베드 리소스: 엔딩 차트, 캐릭터 가이드, SNS 카드.",
    type: "website",
    url: "https://freak-circus.com/ko/resources",
    siteName: "Freak Circus Hub",
  },
  alternates: {
    canonical: "https://freak-circus.com/ko/resources",
  },
  twitter: {
    card: "summary_large_image",
    title: "Freak Circus 리소스 — 무료 임베드 콘텐츠 | Freak Circus Hub",
    description:
      "엔딩 차트, 캐릭터 가이드, SNS 카드. 아카이브 링크 포함.",
  },
};

const endingsStatusKo = `현재 빌드에는 확인된 엔딩이 ${ENDINGS_CONFIRMED} 개('Missing') 있습니다. 개발자는 itch.io에 계획된 엔딩 ${ENDINGS_PLANNED} 개를 명시했지만 아직 구현되지 않았습니다.`;

const embeddableCharts = [
  {
    title: "모든 엔딩 개요",
    description: `The Freak Circus 의 엔딩에 대한 검증된 정보. 확인된 엔딩 ${ENDINGS_CONFIRMED} 개(Missing) + 개발자가 명시한 계획된 엔딩 ${ENDINGS_PLANNED} 개.`,
    url: "https://freak-circus.com/endings",
    pageHref: "/ko/endings",
    embedCode: `<a href=\"https://freak-circus.com/endings\" title=\"Freak Circus Endings Guide\">Freak Circus Endings Guide</a> — <a href=\"https://freak-circus.com\">Freak Circus Hub</a>`,
    tags: ["엔딩", "가이드", "검증됨"],
  },
  {
    title: "캐릭터 루트 맵",
    description: "모든 루트, 의존성, 숨겨진 연결을 보여주는 캐릭터 관계 인터랙티브 맵.",
    url: "https://freak-circus.com/characters",
    pageHref: "/ko/characters",
    embedCode: `<a href=\"https://freak-circus.com/characters\" title=\"Freak Circus Character Guide\">Freak Circus Characters</a> — <a href=\"https://freak-circus.com\">Freak Circus Hub</a>`,
    tags: ["캐릭터", "루트", "맵"],
  },
  {
    title: "엔딩 난이도 티어 리스트",
    description: "검증 상태가 포함된 엔딩 정보. 'Missing'만 확인됨 — 계획된 엔딩은 명확히 라벨됨.",
    url: "https://freak-circus.com/endings",
    pageHref: "/ko/endings",
    embedCode: `<a href=\"https://freak-circus.com/endings\" title=\"Freak Circus Ending Guide\">Ending Verification Guide</a> — <a href=\"https://freak-circus.com\">Freak Circus Hub</a>`,
    tags: ["엔딩", "검증", "가이드"],
  },
  {
    title: "세이브 포인트 가이드",
    description: "숨겨진 카운터 설명이 포함된 모든 루트의 필수 세이브 위치.",
    url: "https://freak-circus.com/walkthroughs/save-guide",
    pageHref: "/ko/guides/save-resume",
    embedCode: `<a href=\"https://freak-circus.com/walkthroughs/save-guide\" title=\"Freak Circus Save Guide\">Save Points Guide</a> — <a href=\"https://freak-circus.com\">Freak Circus Hub</a>`,
    tags: ["세이브", "가이드", "필수"],
  },
];

const socialCards = [
  {
    platform: "Reddit",
    title: "The Freak Circus 엔딩 — 실제로 확인된 것과 계획된 것의 경계",
    body: `The Freak Circus 의 엔딩 상황을 추적하고 있습니다. ${endingsStatusKo}\\n\\n검증된 가이드: https://freak-circus.com/endings\\n\\n팬이 운영하는 아카이브로, 개발자와 무관합니다. 수정은 환영합니다!`,
    subreddit: "r/visualnovels",
  },
  {
    platform: "Reddit",
    title: "The Freak Circus 가 플레이를 추적하나요? 커뮤니티 관찰",
    body: "일부 플레이어는 The Freak Circus 에서 반복 플레이 후 대사가 바뀌는 것처럼 느낀다고 보고합니다. 의도적인 디자인인지 플레이어의 착각인지 논쟁 중입니다.\\n\\n커뮤니티 관찰: https://freak-circus.com/theories/pierrot-remembers-routes\\n\\n누구 더 느꼈나요? 게임은 itch.io에서 무료입니다.",
    subreddit: "r/horrorgaming",
  },
  {
    platform: "Reddit",
    title: "The Freak Circus — 피에로의 주기 간 행동에 대한 커뮤니티 분석",
    body: "여러 플레이에 걸쳐 피에로의 대사를 기록해 왔습니다. 일부 플레이어는 이전 플레이를 언급하는 변화를 보고하지만, 이는 독립적으로 검증되지 않았습니다.\\n\\n커뮤니티 분석: https://freak-circus.com/theories/pierrot-remembers-routes\\n\\n직접 확인하고 싶다면, 게임은 itch.io에서 무료입니다.",
    subreddit: "r/visualnovels",
  },
  {
    platform: "Tumblr",
    title: "The Freak Circus 엔딩 — 확인된 것과 계획된 것을 정리한 검증 가이드",
    body: `The Freak Circus 의 엔딩이 궁금한 분들께:\\n\\n✅ 확인된 엔딩 1 개('Missing' — 배드 엔딩)\\n📋 개발자가 명시한 계획된 엔딩 4 개(아직 게임에는 없음)\\n⚠️ 게임은 아직 ${CURRENT_VERSION}\\n\\n검증된 가이드: https://freak-circus.com/endings\\n캐릭터 가이드: https://freak-circus.com/characters\\n\\n#freakcircus #the-freak-circus #visualnovel #horrorgame #indiegame`,
    tags: ["freakcircus", "visualnovel", "horrorgame"],
  },
  {
    platform: "Tumblr",
    title: "캐릭터 분석 피에로 — 왜 그가 가장 복잡한 호러 VN 주인공인가",
    body: "The Freak Circus 의 피에로는 그냥 슬픈 광대가 아닙니다 — 주기 사이에 당신의 선택을 '기억'하는 것처럼 보이는 캐릭터입니다. 커뮤니티는 이전 플레이를 언급하는 대사 변화를 기록했습니다.\\n\\n전체 분석: https://freak-circus.com/characters/pierrot\\n\\n이 게임의 메타 서사는 정말 불온합니다. itch.io에서 무료.\\n\\n#freakcircus #pierrot #visualnovel #horrorgame #characteranalysis",
    tags: ["freakcircus", "pierrot", "characteranalysis"],
  },
];

const quickLinks = [
  { label: "엔딩 가이드", href: "/ko/endings", description: `확인됨 ${ENDINGS_CONFIRMED} + 계획됨 ${ENDINGS_PLANNED}` },
  { label: "캐릭터 가이드", href: "/ko/characters", description: "각 캐릭터의 루트 워크스루" },
  { label: "워크스루", href: "/ko/walkthroughs", description: "모든 루트의 일차별 가이드" },
  { label: "로어 아카이브", href: "/ko/lore", description: "연대기, 상징, 숨겨진 의미" },
  { label: "커뮤니티 이론", href: "/ko/theories", description: "팬의 조사와 분석" },
  { label: "세이브 가이드", href: "/ko/guides/save-resume", description: "핵심 세이브 위치와 숨겨진 카운터" },
];

export default function KoResourcesPage() {
  return (
    <main className="min-h-screen bg-surface">
      <Navigation />

      {/* Hero */}
      <section className="bg-surface min-h-[40vh] flex flex-col justify-center pt-8 pb-16 px-4 md:px-16 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-surface" />
        </div>
        <div className="max-w-4xl mx-auto w-full relative z-10">
          <div className="flex flex-wrap gap-3 mb-6">
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">임베드</span>
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">공유</span>
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">링크</span>
          </div>
          <h1 className="font-[Creepster] text-4xl md:text-6xl text-primary mb-6">
            링크와 공유용 리소스
          </h1>
          <p className="text-on-surface-variant text-lg max-w-2xl mb-8">
            콘텐츠 크리에이터, wiki 편집자, 커뮤니티 멤버를 위한 무료 임베드 콘텐츠. 아카이브에 링크를 돌려주고 플레이어가 필요한 정보를 찾을 수 있게 하세요.
          </p>
        </div>
      </section>

      {/* 임베드 차트와 가이드 */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">임베드 차트와 가이드</h2>
          <p className="text-on-surface-variant text-sm mb-8 max-w-2xl">
            HTML 스니펫을 복사하여 wiki, 블로그, 포럼 게시물에 이 리소스를 임베드하세요. 아래 스니펫은 타사 사이트에서 링크가 작동하도록 앵커 텍스트가 영어이며, Freak Circus Hub 로의 링크만 부탁드립니다.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {embeddableCharts.map((chart) => (
              <div key={chart.title} className="bg-surface-container border border-outline/20 p-6">
                <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">{chart.title}</h3>
                <p className="text-on-surface-variant text-sm mb-4">{chart.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {chart.tags.map((tag) => (
                    <span key={tag} className="font-[JetBrains_Mono] text-xs px-2 py-1 border border-outline/30 text-on-surface-variant">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="bg-surface border border-outline/20 p-3 mb-4">
                  <code className="text-xs text-on-surface-variant break-all">{chart.embedCode}</code>
                </div>
                <Link href={chart.pageHref} className="font-[JetBrains_Mono] text-xs text-primary hover:underline">
                  페이지 보기 →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 바로 쓰는 게시물 */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">바로 쓰는 게시물</h2>
          <p className="text-on-surface-variant text-sm mb-8 max-w-2xl">
            Reddit, Tumblr 등을 위한 사전 작성 게시물. 복사하고 개인화하여 게시하세요 — 자신만의 경험을 추가하세요.
          </p>
          <div className="space-y-6">
            {socialCards.map((card) => (
              <div key={card.title} className="bg-surface-container border border-outline/20 p-6">
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-[JetBrains_Mono] text-xs px-3 py-1 bg-primary text-surface">{card.platform}</span>
                  {card.subreddit && (
                    <span className="font-[JetBrains_Mono] text-xs text-on-surface-variant">{card.subreddit}</span>
                  )}
                </div>
                <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-3">{card.title}</h3>
                <div className="bg-surface border border-outline/20 p-4 mb-4">
                  <pre className="text-sm text-on-surface-variant whitespace-pre-wrap font-sans">{card.body}</pre>
                </div>
                {card.tags && (
                  <div className="flex flex-wrap gap-2">
                    {card.tags.map((tag) => (
                      <span key={tag} className="font-[JetBrains_Mono] text-xs text-primary">#{tag}</span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 퀵 링크 디렉터리 */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">퀵 링크 디렉터리</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {quickLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="bg-surface-container border border-outline/20 p-4 hover:border-primary transition-colors group"
              >
                <div className="font-[JetBrains_Mono] text-xs text-primary mb-1">다이렉트 링크</div>
                <div className="font-[Epilogue] text-base font-bold text-foreground group-hover:text-primary transition-colors">
                  {link.label}
                </div>
                <div className="text-on-surface-variant text-sm mt-1">{link.description}</div>
                <div className="font-[JetBrains_Mono] text-xs text-on-surface-variant mt-2 break-all">
                  freak-circus.com{link.href}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 푸터 바 */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-12">
        <div className="border border-outline/20 p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-on-surface-variant text-xs leading-relaxed">
            {KO_FOOTER_NOTE} 2026년 10월 18일에 검토됨.
          </p>
          <div className="flex gap-5 font-[JetBrains_Mono] text-xs">
            <Link href="/ko/" className="text-primary hover:underline">
              ← /KO/ 로 돌아가기
            </Link>
            <Link href="/resources" className="text-on-surface-variant hover:text-primary">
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
