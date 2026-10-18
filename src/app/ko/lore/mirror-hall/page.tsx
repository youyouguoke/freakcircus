import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { KO_FOOTER_NOTE } from "@/i18n/ko";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "거울 씬 — 2일차의 결정적 순간 | 한국어 The Freak Circus 가이드",
  description:
    "The Freak Circus 2일차의 거울 씬 — 확인된 스토리의 순간으로 무엇이 알려져 있는지, 그리고 커뮤니티의 해석을 설명합니다.",
  keywords: [
    "The Freak Circus 거울 씬",
    "The Freak Circus 2일차 거울",
    "The Freak Circus 로어",
    "Mirror Scene The Freak Circus",
  ],
  alternates: { canonical: "https://freak-circus.com/ko/lore/mirror-hall" },
  openGraph: {
    title: "거울 씬 — 2일차의 결정적 순간 | 한국어 The Freak Circus 가이드",
    description:
      "The Freak Circus 2일차의 거울 씬 — 확인된 스토리의 순간으로 무엇이 알려져 있는지, 그리고 커뮤니티의 해석을 설명합니다.",
    type: "article",
    url: "https://freak-circus.com/ko/lore/mirror-hall",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "거울 씬 — 2일차의 결정적 순간 | 한국어 The Freak Circus 가이드",
    description:
      "The Freak Circus 2일차의 거울 씬 — 확인된 스토리의 순간으로 무엇이 알려져 있는지, 그리고 커뮤니티의 해석을 설명합니다.",
  },
};

const confirmedFacts = [
  <>거울 씬은 2일차에 존재합니다 — YouTube의 여러 플레이 영상(24만 회 이상 조회수)으로 확인됨</>,
  <>스토리의 중심적인 전환점으로 보입니다</>,
  <>2일차 텐트 루트 콘텐츠의 일부입니다</>,
];

const communityReads = [
  <>커뮤니티의 일부는 거울을 자기 성찰이나 이중성의 상징으로 해석합니다</>,
  <>다른 이들은 피에로–할리퀸의 라이벌 관계와 정체성 테마와 연결합니다</>,
  <>거울에 숨겨진 메커니즘이 있는지(예: 선택에 따라 다른 반사를 보여주는 등)는 검증되지 않았습니다</>,
  <>커뮤니티 멤버가 보고한 구체적인 씬 번호와 기술적 세부사항은 독립적으로 확인되지 않았습니다</>,
];

export default function KoMirrorHallPage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-12">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            로어 // 거울_씬
          </p>
          <h1 className="font-archive text-4xl md:text-6xl leading-[0.9] mb-4">
            거울 씬
          </h1>
          <p className="font-label text-faint-paper text-sm tracking-widest mb-6 uppercase">
            The Mirror Scene — 2일차의 결정적 순간
          </p>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed">
            The Freak Circus 2일차의 스토리 결정적 순간.
          </p>
        </div>
      </section>

      {/* 검증 주의 문구 */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-4">
        <div className="border border-circus-red/40 p-4">
          <p className="text-faint-paper text-xs leading-relaxed">
            △ 이 페이지에는 확인된 사실과 커뮤니티의 해석이 명확히 분리되어 포함되어 있습니다. 분류는 영어판을 따르며 카테고리 변경은 없습니다.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <div className="space-y-12">
          {/* 확인됨 */}
          <div>
            <h2 className="font-archive text-2xl mb-4">알려진 내용 (검증됨)</h2>
            <ul className="space-y-3">
              {confirmedFacts.map((fact, i) => (
                <li key={i} className="flex items-start gap-2 text-faint-paper text-sm leading-relaxed">
                  <span className="text-green-500 mt-0.5">✓</span>
                  <span>{fact}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 커뮤니티 해석 */}
          <div>
            <h2 className="font-archive text-2xl mb-4">커뮤니티의 해석 (미검증)</h2>
            <div className="border border-dark-border border-l-4 border-l-yellow-500 p-6">
              <ul className="space-y-3 text-faint-paper text-sm leading-relaxed">
                {communityReads.map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-yellow-500 mt-0.5">△</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 출처 */}
          <div>
            <h2 className="font-label text-faint-paper text-xs tracking-widest uppercase mb-4">
              출처
            </h2>
            <div className="text-faint-paper text-xs space-y-1 leading-relaxed">
              <p>• YouTube — Tiffany L. &quot;The Freak Circus (Day 1 &amp; 2) Full Walkthrough&quot;(24만 회 조회수)</p>
              <p>• YouTube — MrClockWorks &quot;The Freak Circus Day 2 All Routes&quot;(17만 회 조회수)</p>
              <p>• 최종 확인: 2026년 8월</p>
            </div>
          </div>
        </div>

        {/* 푸터 바 */}
        <div className="border border-dark-border p-5 mt-12 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {KO_FOOTER_NOTE} 2026년 10월 18일에 검토됨.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/ko/lore" className="text-circus-red hover:opacity-80">
              ← 로어로 돌아가기
            </Link>
            <Link href="/ko/theories" className="text-faint-paper hover:text-paper">
              커뮤니티 이론 →
            </Link>
            <Link href="/lore/mirror-hall" className="text-faint-paper hover:text-paper">
              ENGLISH VERSION
            </Link>
          </div>
        </div>
      </section>

      <ContinueExploring lang="ko" />
      <Footer />
    </main>
  );
}
