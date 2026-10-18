import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import UnverifiedBanner from "@/components/UnverifiedBanner";
import { KO_FOOTER_NOTE } from "@/i18n/ko";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Pierrot 루트 가이드 — 커뮤니티 공략 | The Freak Circus 한국어",
  description:
    "The Freak Circus의 Pierrot 루트 커뮤니티 가이드. 1일차 등장, 2일차 전개, 그리고 커뮤니티가 발견한 Pierrot의 이야기에 대해 다룹니다.",
  keywords: [
    "Pierrot 루트 공략",
    "Pierrot 워크스루",
    "The Freak Circus Pierrot",
  ],
  alternates: {
    canonical: "https://freak-circus.com/ko/walkthroughs/pierrot-main-route",
  },
  openGraph: {
    title: "Pierrot 루트 가이드 — 커뮤니티 공략 | The Freak Circus 한국어",
    description:
      "The Freak Circus의 Pierrot 루트 커뮤니티 가이드. 1일차 등장, 2일차 전개, 그리고 커뮤니티가 발견한 Pierrot의 이야기에 대해 다룹니다.",
    type: "website",
    url: "https://freak-circus.com/ko/walkthroughs/pierrot-main-route",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pierrot 루트 가이드 — 커뮤니티 공략 | The Freak Circus 한국어",
    description:
      "The Freak Circus의 Pierrot 루트 커뮤니티 가이드. 1일차 등장, 2일차 전개, 그리고 커뮤니티의 발견에 대해 다룹니다.",
  },
};

export default function KoPierrotMainRoutePage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />
      <article className="py-16 px-4 md:px-16">
        <div className="max-w-4xl mx-auto">
          <div className="font-mono text-xs text-on-surface-variant mb-4">
            ROUTE_GUIDE // PIERROT
          </div>
          <h1 className="font-display text-4xl md:text-6xl text-primary mb-4 uppercase">
            Pierrot 루트
          </h1>
          <p className="text-on-surface-variant text-lg mb-8">
            우울한 광대 — The Freak Circus의 두 주요 캐릭터 루트 중 하나.
          </p>

          <UnverifiedBanner level="medium" />

          <div className="space-y-12 mt-8">
            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">개요</h2>
              <p className="text-on-surface-variant text-sm">
                Pierrot는 1일차에 침묵하고 우울한 인물로 등장합니다. 그의 루트는
                게임의 두 가지 주요 스토리 라인 중 하나입니다(다른 하나는 Harlequin의
                루트). 2일차에는 텐트 루트와 Columbina의 전설을 통해 그의 캐릭터가
                더 깊이 다뤄지며, 이 전설은 Pierrot과 Harlequin의 라이벌 관계 뒤에
                숨겨진 이야기를 드러냅니다.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">우리가 아는 것 (검증됨)</h2>
              <ul className="space-y-3 text-on-surface-variant text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Pierrot는 1일차에 등장하는 두 주요 캐릭터 중 한 명입니다</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>그는 &quot;얀데레&quot; 캐릭터로 묘사됩니다 — 강박적이고 집착적입니다</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>2일차에 Columbina의 전설이 공개되며, Pierrot과 Harlequin의 라이벌 관계를 설명합니다</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>여러 엔딩이 그의 루트와 연관되어 있습니다 (구체적인 이름은 미확인)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>그는 1일차 이야기에서 Harlequin과 함께 등장합니다</span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">커뮤니티 보고 (미검증)</h2>
              <div className="glass-card p-6 border-l-4 border-l-yellow-500">
                <p className="text-on-surface/60 text-sm mb-4">
                  다음 세부 사항은 커뮤니티 멤버들의 보고를 바탕으로 하며 독립적으로
                  검증되지 않았습니다. 특정 대화 선택지, 씬 이름, 메커니즘은 정확하지
                  않을 수 있습니다.
                </p>
                <ul className="space-y-2 text-on-surface/50 text-sm">
                  <li>• 커뮤니티 멤버들은 관계 결과에 영향을 주는 대화 선택지가 있다고 전합니다</li>
                  <li>• 일부 플레이어는 1일차에 &quot;comfort&quot;(위로) vs &quot;confess&quot;(고백) 유형의 선택지가 있다고 보고합니다</li>
                  <li>• 보고에 따른 2일차에는 Pierrot이 출연하는 텐트 기반 씬이 포함됩니다</li>
                  <li>• 결정 지점과 분기 경로의 정확한 수는 알려져 있지 않습니다</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">팁</h2>
              <div className="glass-card p-6">
                <ul className="space-y-3 text-on-surface/60 text-sm">
                  <li>• 주요 대화 선택 전에 저장하세요 — 일부는 다른 루트를 차단할 수 있습니다</li>
                  <li>• 2일차 텐트 콘텐츠를 해금하려면 먼저 1일차를 완료하세요</li>
                  <li>• 2일차의 Columbina의 전설에 주의하세요 — Pierrot의 행동에 대한 배경을 제공합니다</li>
                  <li>• Pierrot 관련 모든 콘텐츠를 볼 때는 여러 번 플레이가 필요할 수 있습니다</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">출처</h2>
              <div className="text-on-surface/40 text-xs space-y-1">
                <p>• YouTube 게임플레이 (Tiffany L., MrClockWorks) — 1일차 및 2일차 콘텐츠 확인</p>
                <p>• 마지막 검증: 2026년 8월</p>
              </div>
            </section>
          </div>

          <div className="mt-12 flex gap-4">
            <Link href="/ko/walkthroughs" className="font-mono text-xs text-primary uppercase hover:underline">
              ← 공략 허브로 돌아가기
            </Link>
            <Link href="/ko/characters/pierrot" className="font-mono text-xs text-secondary uppercase hover:underline">
              Pierrot 캐릭터 페이지 →
            </Link>
          </div>

          <div className="border border-dark-border p-5 mt-12 flex flex-col md:flex-row md:items-center gap-4 justify-between">
            <p className="text-faint-paper text-xs leading-relaxed">
              {KO_FOOTER_NOTE} 2026년 10월 12일에 검토됨.
            </p>
            <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
              <Link href="/ko/" className="text-circus-red hover:opacity-80">
                ← 한국어 홈 /KO/ 으로 돌아가기
              </Link>
              <Link href="/walkthroughs/pierrot-main-route" className="text-faint-paper hover:text-paper">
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
