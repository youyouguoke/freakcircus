import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import UnverifiedBanner from "@/components/UnverifiedBanner";
import ContinueExploring from "@/components/ContinueExploring";
import { KO_FOOTER_NOTE } from "@/i18n/ko";
import {
  CURRENT_VERSION,
  RELEASED_DAYS_LABEL,
  PLAYTIME_VALUE,
  ENDINGS_CONFIRMED,
  ENDINGS_BAD,
  ENDINGS_PLANNED,
} from "@/lib/site-facts";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title:
    "The Freak Circus 공략 허브 — 일차별 공략, 루트 및 엔딩 안내 | 한국어",
  description:
    "Neko Bueno의 The Freak Circus 한국어 공략: Day 1, Day 2 공략, 캐릭터 루트 정보, 확인된 \"Missing\" 엔딩 상세와 커뮤니티 팁.",
  keywords: [
    "The Freak Circus 공략",
    "The Freak Circus 워크스루",
    "Day 1 공략",
    "Day 2 공략",
    "루트 공략",
    "엔딩 공략",
  ],
  alternates: {
    canonical: "https://freak-circus.com/ko/walkthroughs",
  },
  openGraph: {
    title:
      "The Freak Circus 공략 허브 — 일차별 공략, 루트 및 엔딩 안내",
    description:
      "The Freak Circus 공략 — Day 1, Day 2 공략, 캐릭터 루트 정보와 확인된 엔딩 상세.",
    type: "website",
    url: "https://freak-circus.com/ko/walkthroughs",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "The Freak Circus 공략 허브 — 일차별 공략, 루트 및 엔딩 안내",
    description:
      "The Freak Circus 공략 — Day 1, Day 2 공략, 캐릭터 루트 정보와 확인된 엔딩 상세.",
  },
};

export default function KoWalkthroughsPage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      {/* Hero */}
      <section className="pt-28 pb-16 px-4 md:px-16 border-b border-outline/10 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="/hero-walkthroughs.webp" alt="" className="w-full h-full object-cover opacity-40" aria-hidden="true" />
          <div className="absolute inset-0 bg-gradient-to-b from-surface/50 via-surface/30 to-surface" />
        </div>
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="mb-6">
            <span className="font-mono text-[10px] text-primary uppercase tracking-[0.3em]">
              공략 허브
            </span>
          </div>
          <h1 className="font-display text-4xl md:text-5xl text-on-surface mb-6 uppercase tracking-tight">
            The Freak Circus 공략 허브
          </h1>
          <p className="text-on-surface/60 text-lg max-w-2xl mb-10 leading-relaxed">
            The Freak Circus 커뮤니티 공략 — Neko Bueno의 18+ 심리 공포
            비주얼 노벨. 현재 버전{" "}
            {CURRENT_VERSION} — {RELEASED_DAYS_LABEL} 공개. Day 3
            예정.
          </p>
          <div className="flex flex-wrap gap-6">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] text-on-surface/40 uppercase tracking-widest">
                버전
              </span>
              <span className="font-display text-primary">{CURRENT_VERSION}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] text-on-surface/40 uppercase tracking-widest">
                공개된 일차
              </span>
              <span className="font-display text-primary">{RELEASED_DAYS_LABEL}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] text-on-surface/40 uppercase tracking-widest">
                예상 플레이 시간
              </span>
              <span className="font-display text-primary">
                {PLAYTIME_VALUE} (커뮤니티 보고 기준)
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Unverified Content Banner */}
      <div className="max-w-6xl mx-auto px-4 md:px-16 pt-4">
        <UnverifiedBanner level="medium" />
      </div>

      {/* Quick Navigation */}
      <section className="py-12 px-4 md:px-16">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
          {[
            {
              title: "일차별 공략",
              desc: "Day 1, Day 2 커뮤니티 공략 (공개됨)",
              href: "#day-guides",
              icon: "calendar_today",
            },
            {
              title: "루트 공략",
              desc: "Pierrot 및 Harlequin 루트 — Doctor 루트 개발 중",
              href: "#route-guides",
              icon: "route",
            },
            {
              title: "엔딩 정보",
              desc: "확인된 \"Missing\" 엔딩과 예정된 엔딩에 대한 정보",
              href: "#ending-guides",
              icon: "flag",
            },
          ].map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className="glass-card p-8 hover:border-primary transition-colors group"
            >
              <span className="material-symbols-outlined text-primary text-3xl mb-4 group-hover:scale-110 transition-transform">
                {card.icon}
              </span>
              <h3 className="font-display text-xl text-on-surface mb-2">
                {card.title}
              </h3>
              <p className="text-on-surface/60 text-sm">{card.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Day Guides — Only Day 1 & 2 */}
      <section className="py-16 px-4 md:px-16 border-t border-outline/10" id="day-guides">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-10">
            <h2 className="font-display text-2xl md:text-3xl text-primary uppercase tracking-widest">
              일차별 공략
            </h2>
            <span className="text-primary">★★★★★</span>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                day: "DAY 1",
                title: "거리와 첫 만남",
                image: "/ticket-taker-cafe.png",
                chars: ["Ticket Taker", "Doctor", "Pierrot"],
                events: ["카페 씬", "핑크 티켓", "Pierrot과 Harlequin 첫 만남", "Ticket Taker 공연"],
                href: "/ko/walkthroughs/day-1",
                cta: "공략 시작 →",
                verified: true,
              },
              {
                day: "DAY 2",
                title: "부스와 루트",
                image: "/ticket-taker-mirror-scene.png",
                chars: ["Pierrot", "Harlequin", "Jester", "Doctor", "Ticket Taker"],
                events: ["부스 루트", "Columbina의 전설", "거울 씬", "Jester / Doctor / Ticket Taker 이야기"],
                href: "/ko/walkthroughs/day-2",
                cta: "계속하기 →",
                verified: true,
              },
              {
                day: "DAY 3",
                title: "예정 — 아직 공개되지 않음",
                image: "/ticket-taker-entrance.png",
                chars: ["미정"],
                events: ["더 큰 내기", "루트 잠금", "엔딩 결말"],
                href: "/ko/day-3",
                cta: "출시 후 공개",
                verified: false,
              },
            ].map((d) => (
              <Link
                key={d.day}
                href={d.href}
                className={`glass-card overflow-hidden hover:border-primary transition-colors group ${!d.verified ? 'opacity-60' : ''}`}
              >
                <div className="relative h-40 overflow-hidden">
                  <img
                    src={d.image}
                    alt={`${d.day} — ${d.title}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-surface/90 px-3 py-1">
                    <span className="font-mono text-[10px] text-primary uppercase tracking-widest">
                      {d.day}
                    </span>
                  </div>
                  {!d.verified && (
                    <div className="absolute top-3 right-3 bg-red-900/80 px-2 py-1">
                      <span className="font-mono text-[9px] text-red-300 uppercase">
                        미공개
                      </span>
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl text-on-surface mb-2">
                    {d.title}
                  </h3>
                  <div className="space-y-3 mb-4">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[9px] text-on-surface/40 uppercase tracking-widest">
                        캐릭터
                      </span>
                      <span className="text-xs text-on-surface/60">
                        {d.chars.join(", ")}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[9px] text-on-surface/40 uppercase tracking-widest">
                        주요 이벤트
                      </span>
                      <span className="text-xs text-on-surface/60">
                        {d.events.join(", ")}
                      </span>
                    </div>
                  </div>
                  <span className="text-primary font-mono text-xs uppercase hover:underline">
                    {d.cta}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Route Guides — Only confirmed routes */}
      <section className="py-16 px-4 md:px-16 border-t border-outline/10" id="route-guides">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-10">
            <h2 className="font-display text-2xl md:text-3xl text-primary uppercase tracking-widest">
              루트 공략
            </h2>
            <span className="text-primary">★★★</span>
          </div>
          <p className="text-on-surface/50 text-sm mb-8 max-w-2xl">
            The Freak Circus는 선택에 따라 갈라지는 캐릭터 기반 루트를
            가지고 있습니다. Pierrot과 Harlequin이 두 개의 메인
            루트입니다. Doctor와 Jester는 Day 2 콘텐츠에 등장합니다.
            아래에 명시된 루트 관련 구체적 메커니즘은 커뮤니티 보고를
            바탕으로 하며 완전히 정확하지 않을 수 있습니다.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                name: "Pierrot 루트",
                desc: "우울한 광대. Day 1에서 그의 취약함을 보여주고 Day 2에서 관계가 깊어집니다. 커뮤니티 보고에 따르면 여러 엔딩 경로가 있는 것으로 보입니다.",
                href: "/ko/walkthroughs/pierrot-main-route",
                verified: true,
              },
              {
                name: "Harlequin 루트",
                desc: "유혹적인 라이벌. 공격적이고 코믹한 대화 분기를 포함합니다. 배드 엔딩 \"Missing\"은 이 루트와 연관되어 있습니다.",
                href: "/ko/walkthroughs/harlequin-true-route",
                verified: true,
              },
            ].map((route) => (
              <Link
                key={route.name}
                href={route.href}
                className="glass-card p-6 hover:border-primary transition-colors"
              >
                <h3 className="font-display text-lg text-on-surface mb-2">
                  {route.name}
                </h3>
                <p className="text-on-surface/60 text-sm mb-3">{route.desc}</p>
                <span className="font-mono text-[9px] text-secondary uppercase tracking-widest">
                  ◐ 커뮤니티 · 공략 이용 가능
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Ending Info */}
      <section className="py-16 px-4 md:px-16 border-t border-outline/10" id="ending-guides">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-10">
            <h2 className="font-display text-2xl md:text-3xl text-primary uppercase tracking-widest">
              엔딩 정보
            </h2>
            <span className="text-primary">★★★</span>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <Link
              href="/ko/endings"
              className="glass-card p-6 hover:border-primary transition-colors"
            >
              <h3 className="font-display text-lg text-on-surface mb-2">
                &quot;Missing&quot; — 확인된 배드 엔딩 (EN)
              </h3>
              <p className="text-on-surface/60 text-sm mb-3">
                이름이 확인된 유일한 엔딩. Harlequin 루트와
                연관되어 있습니다. 대부분의 플레이어가 첫 플레이에서
                도달하는 엔딩입니다.
              </p>
              <span className="font-mono text-[9px] text-green-500 uppercase tracking-widest">
                ✓ 확인됨
              </span>
            </Link>
            <Link
              href="/ko/walkthroughs/all-endings-guide"
              className="glass-card p-6 hover:border-primary transition-colors"
            >
              <h3 className="font-display text-lg text-on-surface mb-2">
                모든 엔딩 공략
              </h3>
              <p className="text-on-surface/60 text-sm mb-3">
                {ENDINGS_BAD} 확인됨 · {ENDINGS_PLANNED} 예정 (아직
                게임에 미구현) — 각 엔딩에 대해 알려진 내용과
                해금 방법.
              </p>
              <span className="font-mono text-[9px] text-secondary uppercase tracking-widest">
                공략 보기
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Tips — Only verified tips */}
      <section className="py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-10">
            <h2 className="font-display text-2xl md:text-3xl text-on-surface uppercase tracking-widest">
              커뮤니티 팁
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "자주 저장하기",
                desc: "중요한 대화 선택 전에 저장하세요. 일부 분기는 다른 경로를 차단합니다.",
              },
              {
                title: "모두와 대화하기",
                desc: "Day 2에서 Jester, Doctor, Ticket Taker가 등장합니다 — 모두와 대화해 각자의 콘텐츠를 확인하세요.",
              },
              {
                title: "여러 번 플레이하기",
                desc: `현재 빌드에는 확인된 엔딩이 ${ENDINGS_CONFIRMED}개(\"Missing\")입니다. 개발자는 itch.io에 예정 엔딩 ${ENDINGS_PLANNED}개를 공개했지만 아직 구현되지 않았습니다. 다양한 루트를 탐험하려면 여러 번 플레이해야 할 수 있습니다.`,
              },
            ].map((tip) => (
              <div key={tip.title} className="glass-card p-6">
                <h3 className="font-display text-lg text-on-surface mb-2">
                  {tip.title}
                </h3>
                <p className="text-on-surface/60 text-sm">{tip.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Guides */}
      <section className="py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-display text-2xl text-primary uppercase tracking-widest mb-8">
            관련 공략
          </h2>
          <div className="flex flex-wrap gap-4">
            {[
              { label: "캐릭터", href: "/ko/characters" },
              { label: "엔딩", href: "/ko/endings" },
              { label: "이론", href: "/ko/theories" },
              { label: "로어 아카이브", href: "/ko/lore" },
            ].map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="glass-card px-5 py-3 text-sm text-on-surface hover:text-primary hover:border-primary transition-colors"
              >
                {link.label} →
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 푸터 바 */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-12">
        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {KO_FOOTER_NOTE} 2026년 9월 18일에 검토됨.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/ko/" className="text-circus-red hover:opacity-80">
              ← 한국어 홈으로 돌아가기 /KO/
            </Link>
            <Link href="/walkthroughs" className="text-faint-paper hover:text-paper">
              ENGLISH VERSION →
            </Link>
          </div>
        </div>
      </section>

      <ContinueExploring
        title="계속 탐험하기"
        items={[
          { label: "캐릭터", href: "/ko/characters", icon: "🎭", description: "서커스의 모든 아티스트를 만나보세요" },
          { label: "공략", href: "/ko/walkthroughs", icon: "🎮", description: "각 루트의 일차별 공략" },
          { label: "엔딩", href: "/ko/endings", icon: "🎪", description: "해금 조건과 함께 설명하는 모든 엔딩" },
          { label: "로어 아카이브", href: "/ko/lore", icon: "📖", description: "타임라인, 상징, 숨은 의미" },
          { label: "이론", href: "/ko/theories", icon: "🧩", description: "커뮤니티 탐사와 팬 이론" },
          { label: "다운로드", href: "/ko/download", icon: "⬇️", description: "itch.io에서 공식 데모 받기" },
          { label: "기여하기", href: "/ko/contribute", icon: "✏️", description: "이론, 수정 사항, 발견 사항 제출" },
          { label: "리소스", href: "/ko/resources", icon: "🔗", description: "임베드 가능한 그래픽, SNS 게시물, 링크 에셋" },
          { label: "Day 3 상태", href: "/ko/day-3-release-date", icon: "📅", description: "Day 3 공식 상태, 로드맵 및 일정" },
        ]}
      />

      <Footer />
    </main>
  );
}
