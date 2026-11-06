import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import UnverifiedBanner from "@/components/UnverifiedBanner";
import { KO_FOOTER_NOTE } from "@/i18n/ko";
import {
  CURRENT_VERSION,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  HARLEQUIN_ARCHETYPE,
  HARLEQUIN_DESCRIPTION,
  LAST_VERIFIED_LABEL,
  PLANNED_ENDINGS_LIST,
  currentBuildSummary,
} from "@/lib/site-facts";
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
          <p className="text-on-surface-variant text-lg mb-4">
            매혹적인 라이벌 — 1일차에 등장한 피에로의 무대 위 라이벌. 확인된
            배드 엔딩 &quot;Missing&quot;의 루트입니다.
          </p>
          <p className="text-on-surface-variant text-sm mb-8 border-l-2 border-l-primary pl-4">
            {currentBuildSummary()} 현재 빌드에는 확인된 엔딩이 {ENDINGS_CONFIRMED}개 있습니다(
            &quot;Missing&quot;). 개발자는 {ENDINGS_PLANNED}개의 계획된 엔딩(할리퀸의 엔딩 포함:
            {" "}{PLANNED_ENDINGS_LIST.join(", ")})을 itch.io에 올려 두었지만, 아직 구현된 것은
            없습니다. {CURRENT_VERSION}에는 &quot;트루 루트&quot;나 트루 엔딩이 존재하지 않습니다 —
            존재하는 유일한 엔딩은 1일차 배드 엔딩 &quot;Missing&quot;입니다.
          </p>

          <UnverifiedBanner level="medium" />

          <div className="space-y-12 mt-8">
            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">개요</h2>
              <p className="text-on-surface-variant text-sm">
                할리퀸은 1일차에 피에로의 라이벌로 등장합니다. {HARLEQUIN_DESCRIPTION} 2일차의
                콜롬비나 전설은 피에로와의 갈등의 배경을 설명합니다. 참고: &quot;Missing&quot;은
                1일차 엔딩입니다 — 엔딩 레지스트리상으로는 할리퀸 루트와 연결되어 있지만,
                어떤 루트 분기보다 앞선 1일차 오프닝 대결에서 트리거됩니다.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">알려진 사실 (검증됨)</h2>
              <ul className="space-y-3 text-on-surface-variant text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>할리퀸은 두 주요 캐릭터 중 한 명이며, 1일차에 등장합니다({HARLEQUIN_ARCHETYPE})</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>{HARLEQUIN_DESCRIPTION}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>&quot;Missing&quot;은 확인된 {ENDINGS_CONFIRMED}개의 엔딩 중 하나입니다 — 1일차
                  배드 엔딩이며, 엔딩 레지스트리상 할리퀸 루트와 연결되어 있습니다</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>&quot;Missing&quot;은 1일차 오프닝 대결에서 &quot;Do nothing&quot;(아무것도 하지
                  않기)을 선택하면 트리거됩니다(공식 데브로그 + 두 개의 독립적인 워크스루)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>공식 itch.io 페이지는 {ENDINGS_PLANNED}개의 계획된 엔딩 — 할리퀸의 엔딩
                  포함 —을 올려 두고 있으며, {CURRENT_VERSION}에는 어느 것도 구현되지
                  않았습니다</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>2일차의 콜롬비나 전설은 피에로와의 갈등의 배경을 드러냅니다</span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">&quot;Missing&quot; — 확인된 배드 엔딩</h2>
              <div className="glass-card p-6 border-l-4 border-l-green-500">
                <h3 className="font-display text-lg text-on-surface mb-2">엔딩: &quot;Missing&quot;</h3>
                <div className="space-y-3 text-on-surface/60 text-sm">
                  <p>
                    <strong>상태:</strong> <span className="text-green-500">확인됨</span> — 현재
                    빌드에 구현된 유일한 엔딩입니다(전체 계획 {ENDINGS_CONFIRMED + ENDINGS_PLANNED}개
                    중 {ENDINGS_CONFIRMED}개).
                  </p>
                  <p>
                    <strong>유형:</strong> 배드 엔딩, 1일차.
                  </p>
                  <p>
                    <strong>달성 방법:</strong> 1일차 오프닝 대결에서 &quot;Do nothing&quot;(아무것도
                    하지 않기)을 선택하세요. 엔딩은 서커스에서 마무리되며, 닥터·제스터·티켓
                    테이커가 등장합니다 — 2일차 이전 개발자 데브로그 &quot;Almost there!&quot;로
                    확인되었으며, 두 개의 독립적인 팬 워크스루로 뒷받침됩니다.
                  </p>
                  <p>
                    <strong>출처:</strong> 공식 itch.io 페이지(&quot;1 bad ending&quot;) · 데브로그
                    &quot;Almost there!&quot; (2025년 11월) · 독립적인 1일차 워크스루.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">커뮤니티 보고 (미검증)</h2>
              <div className="glass-card p-6 border-l-4 border-l-yellow-500">
                <p className="text-on-surface/60 text-sm mb-4">
                  아래 내용은 커뮤니티 구성원들이 보고한 것(◐ 커뮤니티 보고)이며, 공식
                  출처나 현재 빌드에서 검증되지 않았습니다. 사실이 아니라 단서로
                  취급하세요:
                </p>
                <ul className="space-y-2 text-on-surface/50 text-sm">
                  <li>◐ 플레이어들은 할리퀸 씬에서 공격적(aggressive) 대화와 코믹(comedic) 대화 선택지를 보고합니다</li>
                  <li>◐ 일부 플레이어는 &quot;코미디 vs 공격성&quot; 선택지 시스템이 있다고 설명합니다 — 이 메커니즘을 확인하는 공식 출처는 없습니다</li>
                  <li>◐ 커뮤니티 플레이 스루에는 2일차 할리퀸 관련 텐트 씬이 묘사되어 있습니다</li>
                  <li>◐ 할리퀸의 계획된 엔딩에 트리거 데이터가 현재 빌드에 있는지는 알 수 없습니다</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">팁</h2>
              <div className="glass-card p-6">
                <ul className="space-y-3 text-on-surface/60 text-sm">
                  <li>• 1일차 오프닝 대결 전에 저장하세요 — 그곳에서 &quot;Do nothing&quot;을 선택하면 &quot;Missing&quot; 배드 엔딩으로 이어집니다</li>
                  <li>• 1일차와 2일차는 출시되었습니다; 3일차와 모든 계획된 엔딩(할리퀸의 엔딩 포함)은 아직 출시되지 않았습니다 — {CURRENT_VERSION}에서는 어떤 가이드로도 해금할 수 없습니다</li>
                  <li>• 첫 플레이에서 &quot;Missing&quot;을 피하려면, 대결에서 아무것도 하지 않는 대신 상호작용하세요</li>
                  <li>• 커뮤니티 보고: 주요 할리퀸 대화 선택 전에 저장하세요 — 씬 변형이 나중에 중요할 수 있습니다(미검증)</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">출처</h2>
              <div className="text-on-surface/40 text-xs space-y-1">
                <p>• 공식 itch.io 페이지 (Garula) — &quot;1 bad ending&quot;, 계획된 엔딩 {ENDINGS_PLANNED}개</p>
                <p>• 데브로그 &quot;Almost there!&quot; (2025년 11월) — &quot;Missing&quot;은 2일차보다 앞선 엔딩; 닥터/제스터/티켓 테이커가 등장</p>
                <p>• 두 개의 독립적인 팬 워크스루 — &quot;do nothing&quot; 트리거 뒷받침</p>
                <p>• 마지막 확인: {LAST_VERIFIED_LABEL}</p>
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
