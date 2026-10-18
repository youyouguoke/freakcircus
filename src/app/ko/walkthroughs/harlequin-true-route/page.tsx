import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import UnverifiedBanner from "@/components/UnverifiedBanner";
import { KO_FOOTER_NOTE } from "@/i18n/ko";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "할리퀸 루트 가이드 — 커뮤니티 공략 | The Freak Circus 한국어",
  description:
    "The Freak Circus의 할리퀸 루트 커뮤니티 공략. 1일차 등장, 배드 엔딩 «Missing», 커뮤니티가 발견한 할리퀸 스토리 정보를 다룹니다.",
  keywords: [
    "할리퀸 루트 공략",
    "할리퀸 워크스루",
    "The Freak Circus 할리퀸",
    "Missing 엔딩",
  ],
  alternates: {
    canonical: "https://freak-circus.com/ko/walkthroughs/harlequin-true-route",
  },
  openGraph: {
    title: "할리퀸 루트 가이드 — 커뮤니티 공략 | The Freak Circus 한국어",
    description:
      "The Freak Circus의 할리퀸 루트 커뮤니티 공략. 1일차 등장, 배드 엔딩 «Missing», 커뮤니티가 발견한 할리퀸 스토리 정보를 다룹니다.",
    type: "website",
    url: "https://freak-circus.com/ko/walkthroughs/harlequin-true-route",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "할리퀸 루트 가이드 — 커뮤니티 공략 | The Freak Circus 한국어",
    description:
      "The Freak Circus의 할리퀸 루트 커뮤니티 공략. 1일차, 배드 엔딩 «Missing», 커뮤니티 발견 사항을 다룹니다.",
  },
};

export default function KoHarlequinRoutePage() {
  return (
    <main className="min-h-screen bg-surface">
      <Navigation />
      <article className="py-16 px-4 md:px-16">
        <div className="max-w-4xl mx-auto">
          <div className="font-mono text-xs text-on-surface-variant mb-4">
            ROUTE_GUIDE // HARLEQUIN
          </div>
          <h1 className="font-display text-4xl md:text-6xl text-primary mb-4 uppercase">
            할리퀸 루트
          </h1>
          <p className="text-on-surface-variant text-lg mb-8">
            매혹적인 라이벌 — The Freak Circus의 두 주요 캐릭터 루트 중 하나.
            확인된 배드 엔딩 «Missing»의 루트입니다.
          </p>

          <UnverifiedBanner level="medium" />

          <div className="space-y-12 mt-8">
            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">개요</h2>
              <p className="text-on-surface-variant text-sm">
                할리퀸은 1일차에 피에로의 매혹적인 라이벌로 등장합니다. 그는 경쟁적인
                존재로 이야기에 들어와 욕망, 조종, 심리적 긴장의 삼각 구도를 만듭니다.
                그의 루트는 두 개의 주요 스토리 라인 중 하나입니다 (다른 하나는 피에로
                루트). 확인된 배드 엔딩 «Missing»은 할리퀸 루트와 연결됩니다.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">알려진 사실 (검증됨)</h2>
              <ul className="space-y-3 text-on-surface-variant text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>할리퀸은 1일차에 등장하는 두 주요 캐릭터 중 한 명입니다</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>매혹적이고 조종적이며 집착적인 인물로 묘사됩니다</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>배드 엔딩 «Missing»이 그의 루트와 연결된 것으로 확인됐습니다</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>YouTube에 «Bad End» 씬 영상이 있어 이 엔딩의 존재가 확인됩니다</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>피에로와의 라이벌 관계는 콜롬비나 전설에 의해 움직이는 스토리의 중심 요소입니다</span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">«Missing» — 확인된 배드 엔딩</h2>
              <div className="glass-card p-6 border-l-4 border-l-green-500">
                <h3 className="font-display text-lg text-on-surface mb-2">엔딩: «Missing»</h3>
                <div className="space-y-3 text-on-surface/60 text-sm">
                  <p>
                    <strong>상태:</strong> <span className="text-green-500">확인됨</span> — 공식
                    출처나 위키 어디에서도 이름이 확인된 유일한 엔딩입니다.
                  </p>
                  <p>
                    <strong>달성 방법:</strong> 커뮤니티 보고에 따를면 대부분의 플레이어가
                    할리퀸 루트 첫 플레이에서 도달하는 기본 엔딩입니다. 구체적인 선택지
                    요구 조건은 아직 독립적으로 검증되지 않았습니다.
                  </p>
                  <p>
                    <strong>출처:</strong> YouTube 게임플레이 영상이 «Missing»을 이름이
                    확인된 유일한 엔딩으로 확인합니다.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">커뮤니티 보고 (미검증)</h2>
              <div className="glass-card p-6 border-l-4 border-l-yellow-500">
                <p className="text-on-surface/60 text-sm mb-4">
                  아래 내용은 커뮤니티 구성원들이 보고한 것으로, 아직 독립적으로
                  검증되지 않았습니다:
                </p>
                <ul className="space-y-2 text-on-surface/50 text-sm">
                  <li>• 플레이어들은 할리퀸 씬에서 공격적(aggressive) 대화와 코믹(comedic) 대화 선택지를 보고합니다</li>
                  <li>• 보고에 따를면 2일차에 할리퀸과 관련된 텐트 씬이 나옵니다</li>
                  <li>• 일부 플레이어는 «코미디 vs 공격성» 선택지 시스템이 있다고 설명합니다</li>
                  <li>• «Missing» 외에 할리퀸과 연결된 엔딩의 정확한 수는 알려져 있지 않습니다</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">팁</h2>
              <div className="glass-card p-6">
                <ul className="space-y-3 text-on-surface/60 text-sm">
                  <li>• 중요한 대화 선택 전에 저장하세요 — 공격적(aggressive) 선택지와 코믹(comedic) 선택지는 서로 다른 결과로 이어질 수 있습니다</li>
                  <li>• «Missing» 엔딩은 기본 엔딩으로 보입니다 — 다른 선택지를 시도해 대안을 찾아보세요</li>
                  <li>• 1일차를 먼저 클리어해야 2일차 텐트 콘텐츠가 해금됩니다</li>
                  <li>• 2일차의 콜롬비나 전설을 이해하면 할리퀸의 동기에 대한 맥락이 풍부해집니다</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">출처</h2>
              <div className="text-on-surface/40 text-xs space-y-1">
                <p>• YouTube 게임플레이 — «Bad End» 씬 확인</p>
                <p>• 마지막 확인: 2026년 8월</p>
              </div>
            </section>
          </div>

          <div className="mt-12 flex gap-4">
            <Link href="/walkthroughs/" className="font-mono text-xs text-primary uppercase hover:underline">
              ← 공략 허브 (EN)
            </Link>
            <Link href="/ko/characters/harlequin" className="font-mono text-xs text-secondary uppercase hover:underline">
              할리퀸 캐릭터 페이지 →
            </Link>
          </div>

          <div className="border border-dark-border p-5 mt-12 flex flex-col md:flex-row md:items-center gap-4 justify-between">
            <p className="text-faint-paper text-xs leading-relaxed">
              {KO_FOOTER_NOTE} 2026년 10월 12일 검토.
            </p>
            <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
              <Link href="/ko/" className="text-circus-red hover:opacity-80">
                ← /KO/로 돌아가기
              </Link>
              <Link href="/walkthroughs/harlequin-true-route" className="text-faint-paper hover:text-paper">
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
