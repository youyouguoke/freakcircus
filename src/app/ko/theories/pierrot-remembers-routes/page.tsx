import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import UnverifiedBanner from "@/components/UnverifiedBanner";
import { KO_FOOTER_NOTE } from "@/i18n/ko";
import { LAST_VERIFIED_LABEL } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "피에로 캐릭터 분석 — 커뮤니티 토론 | Freak Circus Hub",
  description:
    "The Freak Circus의 피에로 캐릭터에 대한 커뮤니티 분석. 얀데레적 성향, 할리퀸과의 관계, 그리고 콜롬비나 전설을 살펴 봅니다.",
  keywords: [
    "피에로 이론",
    "피에로 캐릭터 분석",
    "The Freak Circus 피에로",
  ],
  alternates: {
    canonical: "https://freak-circus.com/ko/theories/pierrot-remembers-routes",
  },
  openGraph: {
    title: "피에로 캐릭터 분석 — 커뮤니티 토론 | Freak Circus Hub",
    description:
      "The Freak Circus의 피에로 캐릭터에 대한 커뮤니티 분석. 얀데레적 성향, 할리퀸과의 관계, 그리고 콜롬비나 전설을 살펴 봅니다.",
    type: "article",
    url: "https://freak-circus.com/ko/theories/pierrot-remembers-routes",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "피에로 캐릭터 분석 — 커뮤니티 토론 | Freak Circus Hub",
    description:
      "The Freak Circus의 피에로 캐릭터에 대한 커뮤니티 분석. 얀데레적 성향, 할리퀸과의 관계, 그리고 콜롬비나 전설을 살펴 봅니다.",
  },
};

export default function KoPierrotAnalysisPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <article className="bg-surface py-16 px-4 md:px-16">
        <div className="max-w-4xl mx-auto">
          <div className="font-mono text-xs text-on-surface-variant mb-4">
            COMMUNITY_ANALYSIS // PIERROT
          </div>
          <h1 className="font-display text-4xl md:text-6xl text-primary mb-4 uppercase">
            피에로 — 커뮤니티 분석
          </h1>
          <p className="text-on-surface-variant text-lg mb-8">
            The Freak Circus의 피에로 캐릭터에 대한 커뮤니티 토론과 분석.
          </p>

          <UnverifiedBanner level="medium" />

          <div className="space-y-12 mt-8">
            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                피에로는 누구인가?
              </h2>
              <p className="text-on-surface-variant text-sm mb-4">
                피에로는 The Freak Circus의 두 주인공 중 한 명으로, 1일차에 조용하고
                우울한 인물로 등장합니다. 그는 플레이어 캐릭터에게 집착하고 소유욕을
                보이는 &quot;얀데레&quot; 캐릭터로 묘사됩니다. 그의 라이벌은 할리퀸이며,
                두 사람의 갈등은 2일차의 콜롬비나 전설로 설명됩니다.
              </p>
              <p className="text-on-surface-variant text-sm">
                위 내용은 공식 출처와 YouTube 플레이 영상에서 확인된 사실입니다.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                확인된 캐릭터 특성
              </h2>
              <ul className="space-y-3 text-on-surface-variant text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>
                    <span className="font-label text-[0.55rem] px-2 py-0.5 border border-status-confirmed/30 text-status-confirmed mr-2">✓ 확인됨</span>
                    얀데레적 성격 — 집착적이고 소유욕적이며, 처음에는 부드러움
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>
                    <span className="font-label text-[0.55rem] px-2 py-0.5 border border-status-confirmed/30 text-status-confirmed mr-2">✓ 확인됨</span>
                    콜롬비나 전설이 견인하는 할리퀸과의 라이벌 관계
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>
                    <span className="font-label text-[0.55rem] px-2 py-0.5 border border-status-confirmed/30 text-status-confirmed mr-2">✓ 확인됨</span>
                    1일차에 등장; 이야기는 2일차 텐트 루트에서 심화
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>
                    <span className="font-label text-[0.55rem] px-2 py-0.5 border border-status-confirmed/30 text-status-confirmed mr-2">✓ 확인됨</span>
                    두 주요 캐릭터 루트 중 하나 (할리퀸과 함께)
                  </span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                커뮤니티 이론 (미검증)
              </h2>
              <div className="glass-card p-6 border-l-4 border-l-yellow-500">
                <p className="text-on-surface/60 text-sm mb-4">
                  다음 내용은 아직 검증되지 않은 커뮤니티의 추측입니다:
                </p>
                <ul className="space-y-3 text-on-surface/50 text-sm">
                  <li>
                    <span className="font-label text-[0.55rem] px-2 py-0.5 border border-status-likely/30 text-status-likely mr-2">◐ 커뮤니티</span>
                    일부 플레이어는 여러 번 플레이한 뒤 피에로의 대사가 달라진다고 보고하며,
                    &quot;리플레이 인식&quot;을 시사합니다 — 그러나 숨겨진 카운터나 기억
                    메커니즘은 독립적으로 검증된 바 없습니다
                  </li>
                  <li>
                    <span className="font-label text-[0.55rem] px-2 py-0.5 border border-status-unverified/30 text-status-unverified mr-2">△ 미확인</span>
                    게임이 세이브 사이에서 플레이어의 행동을 추적하는 &quot;루프&quot;
                    메커니즘에 대한 커뮤니티의 추측 — 여전히 미검증 상태입니다
                  </li>
                  <li>
                    <span className="font-label text-[0.55rem] px-2 py-0.5 border border-status-corrupted/25 text-status-corrupted/80 mr-2">🧠 이론</span>
                    구체적인 세이브 파일 오프셋(예: &quot;0x4A20&quot;)이나 빌드별 동작에 대한
                    주장은 <strong>커뮤니티의 미검증 추측</strong>입니다. 재현 가능한
                    증거도, 개발자의 확인도 없습니다
                  </li>
                  <li>
                    <span className="font-label text-[0.55rem] px-2 py-0.5 border border-status-unverified/30 text-status-unverified mr-2">△ 미확인</span>
                    피에로에게 &quot;진&quot; 엔딩이나 비밀 루트가 있는지는 알려지지 않았습니다
                  </li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl text-on-surface/40 uppercase tracking-widest mb-4">
                출처
              </h2>
              <div className="text-on-surface/40 text-xs space-y-1">

                <p>• YouTube 플레이 영상 — 1일차 및 2일차 콘텐츠</p>
                <p>• 마지막 확인: {LAST_VERIFIED_LABEL}</p>
              </div>
            </section>
          </div>

          <div className="mt-12 flex gap-4">
            <Link href="/theories" className="font-mono text-xs text-primary uppercase hover:underline">
              ← 이론 목록으로 (EN)
            </Link>
            <Link href="/ko/characters/pierrot" className="font-mono text-xs text-secondary uppercase hover:underline">
              피에로 캐릭터 →
            </Link>
          </div>

          <div className="border border-dark-border p-5 mt-12 flex flex-col md:flex-row md:items-center gap-4 justify-between">
            <p className="text-faint-paper text-xs leading-relaxed">
              {KO_FOOTER_NOTE} 2026년 10월 18일 검토 완료.
            </p>
            <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
              <Link href="/ko/" className="text-circus-red hover:opacity-80">
                ← 한국어 홈 /KO/ 으로 돌아가기
              </Link>
              <Link href="/theories/pierrot-remembers-routes" className="text-faint-paper hover:text-paper">
                ENGLISH VERSION →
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
