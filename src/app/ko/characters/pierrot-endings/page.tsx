import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import { KO_FOOTER_NOTE } from "@/i18n/ko";
import { ENDINGS_CONFIRMED, ENDINGS_PLANNED } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Pierrot 엔딩 — 우리가 아는 것 | The Freak Circus 한국어",
  description:
    "The Freak Circus에서 Pierrot와 관련된 엔딩에 대해 우리가 아는 것. 이름으로 확인된 엔딩은 «Missing»뿐이며, 나머지는 아직 구현되지 않은 계획된 엔딩(PLANNED)입니다.",
  keywords: [
    "Pierrot 엔딩",
    "The Freak Circus Pierrot 엔딩",
    "Pierrot 루트 엔딩",
  ],
  alternates: {
    canonical: "https://freak-circus.com/ko/characters/pierrot-endings",
  },
  openGraph: {
    title: "Pierrot 엔딩 — 우리가 아는 것 | The Freak Circus 한국어",
    description:
      "The Freak Circus에서 Pierrot와 관련된 엔딩에 대해 우리가 아는 것. 이름으로 확인된 엔딩은 «Missing»뿐이며, 나머지는 아직 구현되지 않은 계획된 엔딩(PLANNED)입니다.",
    type: "website",
    url: "https://freak-circus.com/ko/characters/pierrot-endings",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pierrot 엔딩 — 우리가 아는 것 | The Freak Circus 한국어",
    description:
      "The Freak Circus에서 Pierrot와 관련된 엔딩에 대해 우리가 아는 것. 이름으로 확인된 엔딩은 «Missing»뿐이며, 나머지는 아직 구현되지 않은 계획된 엔딩(PLANNED)입니다.",
  },
};

export default function KoPierrotEndingsPage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />
      <article className="bg-surface py-16 px-4 md:px-16">
        <div className="max-w-4xl mx-auto">
          <div className="font-mono text-xs text-on-surface-variant mb-4">
            캐릭터_엔딩 // PIERROT
          </div>
          <h1 className="font-display text-4xl md:text-6xl text-primary mb-4 uppercase">
            Pierrot 엔딩
          </h1>
          <p className="text-on-surface-variant text-lg mb-8">
            The Freak Circus에서 Pierrot와 관련된 엔딩에 대해 우리가 아는 것.
          </p>

          <div className="bg-red-950/30 border-circus-red/40 border rounded-lg px-4 py-3 mb-6">
            <p className="font-[JetBrains_Mono] text-xs font-bold text-paper mb-1">
              🔴 미검증 콘텐츠
            </p>
            <p className="text-paper/70 text-xs leading-relaxed">
              이 페이지에는 공식 출처나 교차 데이터베이스에서 확인되지 않은 게임 데이터가 포함되어 있습니다. 아래에 나오는 엔딩 이름, 루트 세부 정보, 캐릭터 정보는 추측, 커뮤니티 제보 또는 오류를 포함할 수 있습니다. 현재로서는 «Missing» (Day 1) 배드 엔딩만 독립적으로 검증되었습니다.
            </p>
            <p className="text-paper/50 text-[10px] mt-2 font-[JetBrains_Mono]">
              출처: VNDB · itch.io · YouTube · 마지막 확인: 2026년 8월
            </p>
          </div>

          <div className="space-y-12 mt-8">
            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">우리가 아는 것</h2>
              <div className="glass-card p-6">
                <ul className="space-y-3 text-on-surface/60 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-green-500 mt-1">✓</span>
                    <span>
                      현재 버전에는 확인된 엔딩이 {ENDINGS_CONFIRMED}개 («Missing») 있습니다. 개발자는 itch.io에 {ENDINGS_PLANNED}개의 계획된 엔딩을 공개했지만, 아직 구현된 것은 없습니다.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-yellow-500 mt-1">?</span>
                    <span>개발자는 Pierrot용 엔딩을 계획 중이라고 밝혔지만, 이름이나 조건 등 세부 사항은 공개되지 않았습니다.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-yellow-500 mt-1">?</span>
                    <span>Pierrot와 관련된 엔딩의 이름과 구체적인 조건은 알려져 있지 않습니다.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-400 mt-1">✗</span>
                    <span>이전에 목록에 있던 엔딩 이름 (&quot;Open Ending B&quot;, &quot;Open Ending C&quot;)은 검증되지 않아 제거되었습니다. &quot;오픈 엔딩&quot;이라는 분류는 공식적으로 존재하지 않습니다.</span>
                  </li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">커뮤니티 제보 (미검증)</h2>
              <div className="glass-card p-6 border-l-4 border-l-yellow-500">
                <ul className="space-y-3 text-on-surface/50 text-sm">
                  <li>• 일부 플레이어는 Pierrot 루트에서 다른 대화 선택지가 다른 결과로 이어진다고 보고합니다.</li>
                  <li>• 커뮤니티 멤버는 &quot;위로하기&quot; vs &quot;고백하기&quot; 유형의 선택지를 언급하지만, 세부 사항은 검증되지 않았습니다.</li>
                  <li>• 특정 조건과 연결된 &quot;비밀&quot; 엔딩이 존재하는지는 알 수 없습니다.</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl text-on-surface/40 uppercase tracking-widest mb-4">출처</h2>
              <div className="text-on-surface/40 text-xs space-y-1">
                <p>• 마지막 확인: 2026년 8월</p>
              </div>
            </section>
          </div>

          <div className="mt-12 flex gap-4">
            <Link href="/ko/characters/pierrot" className="font-mono text-xs text-primary uppercase hover:underline">← Pierrot 캐릭터</Link>
            <Link href="/endings" className="font-mono text-xs text-secondary uppercase hover:underline">모든 엔딩 (EN) →</Link>
          </div>

          <div className="mt-12 border-t border-dark-border pt-6 flex flex-col md:flex-row md:items-center gap-4 justify-between">
            <p className="text-on-surface/40 text-xs leading-relaxed">
              {KO_FOOTER_NOTE} 2026년 10월 12일에 검토됨.
            </p>
            <div className="flex gap-5 font-mono text-xs">
              <Link href="/ko/" className="text-primary hover:underline">
                ← /KO/로 돌아가기
              </Link>
              <Link href="/characters/pierrot-endings" className="text-on-surface/40 hover:text-paper">
                ENGLISH VERSION
              </Link>
            </div>
          </div>
        </div>
      </article>
      <ContinueExploring lang="ko" />
      <Footer />
    </main>
  );
}
