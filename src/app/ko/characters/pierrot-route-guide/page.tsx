import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import UnverifiedBanner from "@/components/UnverifiedBanner";
import { KO_FOOTER_NOTE } from "@/i18n/ko";
import { ENDINGS_CONFIRMED, ENDINGS_PLANNED } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Pierrot 루트 가이드 — 커뮤니티 공략 | The Freak Circus 한국어",
  description:
    "The Freak Circus의 Pierrot 루트 커뮤니티 가이드. 1일차 등장, 2일차 전개, 그리고 커뮤니티가 발견한 Pierrot의 이야기에 대해 다룹니다.",
  keywords: [
    "The Freak Circus Pierrot 루트",
    "Pierrot 공략",
    "The Freak Circus Pierrot",
    "Pierrot 가이드",
  ],
  alternates: {
    canonical: "https://freak-circus.com/ko/characters/pierrot-route-guide",
  },
};

export default function KoPierrotRouteGuidePage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />
      <article className="py-16 px-4 md:px-16">
        <div className="max-w-4xl mx-auto">
          <div className="font-mono text-xs text-on-surface-variant mb-4">
            ROUTE_GUIDE // PIERROT
          </div>
          <h1 className="font-display text-4xl md:text-6xl text-primary mb-4 uppercase">
            Pierrot 루트 가이드
          </h1>
          <p className="text-on-surface-variant text-lg mb-8">
            The Freak Circus의 Pierrot 루트 커뮤니티 가이드.
          </p>

          <UnverifiedBanner level="medium" />

          <div className="space-y-12 mt-8">
            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                개요
              </h2>
              <p className="text-on-surface-variant text-sm mb-4">
                Pierrot는 The Freak Circus의 두 주인공 중 한 명으로, 1일차에 침묵하고
                우울한 존재로 등장합니다. 그의 루트는 두 가지 주요 스토리 라인 중
                하나입니다(다른 하나는 Harlequin의 루트). 2일차에는 텐트 루트와
                Columbina의 전설을 통해 그의 캐릭터가 더 깊이 다뤄집니다.
              </p>
              <p className="text-on-surface-variant text-sm">
                게임에는 여러 엔딩이 있습니다 — 확인된 나쁜 엔딩이 {ENDINGS_CONFIRMED}개
                (&quot;Missing&quot;). 개발자는 {ENDINGS_PLANNED}개의 추가 엔딩
                (Pierrot 엔딩, Harlequin 엔딩, 주인공 엔딩, 그리고 하나의 세트)을
                계획했지만, 아직 구현된 것은 없습니다. Pierrot의 루트는 아직 나오지 않은
                엔딩 중 적어도 하나와 연관되어 있다고 보고 있으나, 구체적인 조건은
                독립적으로 검증되지 않았습니다.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                우리가 아는 것 (검증됨)
              </h2>
              <ul className="space-y-3 text-on-surface-variant text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Pierrot는 1일차에 Harlequin과 함께 등장합니다</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>그는 &quot;얀데레&quot; 캐릭터로 묘사됩니다 — 강박적이고 집착적입니다</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>2일차에 Columbina의 전설이 공개되며, Harlequin과의 라이벌 관계를 설명합니다</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>2일차에는 Pierrot가 주인공인 텐트 장면이 포함됩니다</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>여러 엔딩이 그의 루트와 연관되어 있습니다 (구체적인 이름은 미확인)</span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                커뮤니티 팁 (미검증)
              </h2>
              <div className="glass-card p-6 border-l-4 border-l-yellow-500">
                <ul className="space-y-3 text-on-surface/60 text-sm">
                  <li>• 중요한 대화 선택지 전에 저장하세요 — 일부 선택지는 특정 루트에 갇히게 만들 수 있습니다</li>
                  <li>• 커뮤니티 멤버들은 1일차에 &quot;comfort&quot;(위로) vs &quot;confess&quot;(고백) 유형의 선택지가 있다고 전합니다</li>
                  <li>• 2일차의 텐트 콘텐츠가 Pierrot의 이야기 전개의 핵심으로 보입니다</li>
                  <li>• Pierrot 관련 콘텐츠를 모두 볼 때는 여러 번 플레이가 필요할 수 있습니다</li>
                  <li>• Columbina의 전설은 Pierrot를 이해하는 데 중요한 배경을 제공합니다</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl text-on-surface/40 uppercase tracking-widest mb-4">
                출처
              </h2>
              <div className="text-on-surface/40 text-xs space-y-1">
                <p>• YouTube 게임플레이 (Tiffany L., MrClockWorks) — 1일차와 2일차 콘텐츠 확인</p>
                <p>• 마지막 검증: 2026년 8월</p>
              </div>
            </section>
          </div>

          <div className="mt-12 flex gap-4">
            <Link href="/walkthroughs/" className="font-mono text-xs text-primary uppercase hover:underline">
              ← 공략 허브 (EN)
            </Link>
            <Link href="/characters/pierrot/" className="font-mono text-xs text-secondary uppercase hover:underline">
              Pierrot 캐릭터 (EN) →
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
              <Link href="/characters/pierrot-route-guide" className="text-faint-paper hover:text-paper">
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
