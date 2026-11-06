import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import UnverifiedBanner from "@/components/UnverifiedBanner";
import ContinueExploring from "@/components/ContinueExploring";
import { KO_FOOTER_NOTE } from "@/i18n/ko";
import { ENDINGS_BAD, ENDINGS_PLANNED, ENDINGS_TOTAL, LAST_VERIFIED_LABEL } from "@/lib/site-facts";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "전체 엔딩 가이드 — The Freak Circus (2026) 엔딩 정보 | 한국어",
  description: `The Freak Circus의 엔딩에 대해 알려진 내용. 보고된 엔딩 ${ENDINGS_TOTAL}개: 확인된 배드 엔딩 ${ENDINGS_BAD}개("Missing") 및 계획 중인 엔딩 ${ENDINGS_PLANNED}개. 이름이 확인된 엔딩은 "Missing"뿐입니다.`,
  keywords: [
    "The Freak Circus 전체 엔딩",
    "The Freak Circus 엔딩 가이드",
    "The Freak Circus Missing 엔딩",
    "The Freak Circus 엔딩 공략",
  ],
  openGraph: {
    title: "전체 엔딩 가이드 — The Freak Circus 엔딩 정보",
    description: "The Freak Circus의 엔딩에 대해 알려진 내용. 이름이 확인된 엔딩은 «Missing»뿐입니다.",
    type: "article",
    url: "https://freak-circus.com/ko/walkthroughs/all-endings-guide",
  },
  alternates: {
    canonical: "https://freak-circus.com/ko/walkthroughs/all-endings-guide",
  },
};

export default function KoAllEndingsGuidePage() {
  return (
    <main className="min-h-screen bg-surface">
      <Navigation />

      {/* Hero */}
      <section className="pt-28 pb-16 px-4 md:px-16 border-b border-outline/10 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/hero-endings.webp" alt="" className="w-full h-full object-cover opacity-30" aria-hidden="true" />
          <div className="absolute inset-0 bg-gradient-to-b from-surface/60 via-surface/40 to-surface" />
        </div>
        <div className="max-w-4xl mx-auto relative z-10">
          <span className="font-mono text-[10px] text-primary uppercase tracking-[0.3em] mb-4 block">
            엔딩 가이드
          </span>
          <h1 className="font-display text-4xl md:text-5xl text-on-surface mb-6 uppercase tracking-tight">
            전체 엔딩 가이드
          </h1>
          <p className="text-on-surface/60 text-lg max-w-2xl mb-6 leading-relaxed">
            현재 빌드에는 확인된 엔딩이 {ENDINGS_TOTAL}개 있습니다(«Missing»). 개발자는 itch.io에{" "}
            {ENDINGS_PLANNED}개의 계획된 엔딩을 올려 두었지만, 아직 구현된 것은 없습니다.{" "}
            계획된 엔딩에는 해금 절차가 존재하지 않습니다.
          </p>
        </div>
      </section>

      {/* Unverified Banner */}
      <div className="max-w-4xl mx-auto px-4 md:px-16 pt-4">
        <UnverifiedBanner level="high" />
      </div>

      <article className="py-16 px-4 md:px-16">
        <div className="max-w-4xl mx-auto space-y-12">

          {/* Summary */}
          <section>
            <h2 className="font-display text-2xl text-primary uppercase tracking-widest mb-4">
              엔딩 요약
            </h2>
            <div className="glass-card p-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="font-display text-3xl text-primary">{ENDINGS_TOTAL}</div>
                  <div className="font-mono text-[10px] text-on-surface/40 uppercase">현재 빌드의 엔딩</div>
                </div>
                <div className="text-center">
                  <div className="font-display text-3xl text-green-500">{ENDINGS_BAD}</div>
                  <div className="font-mono text-[10px] text-on-surface/40 uppercase">배드 엔딩 (이름 있음)</div>
                </div>
                <div className="text-center">
                  <div className="font-display text-3xl text-yellow-500">{ENDINGS_PLANNED}</div>
                  <div className="font-mono text-[10px] text-on-surface/40 uppercase">계획된 엔딩 (미구현)</div>
                </div>
                <div className="text-center">
                  <div className="font-display text-3xl text-on-surface/30">—</div>
                  <div className="font-mono text-[10px] text-on-surface/40 uppercase">트루/시크릿 엔딩</div>
                </div>
              </div>
              <p className="text-on-surface/50 text-xs mt-4 text-center">
                출처: 개발자의 공식 발언 — 배드 엔딩 {ENDINGS_BAD}개(현재)와 계획된 엔딩 {ENDINGS_PLANNED}개
              </p>
            </div>
          </section>

          {/* Confirmed Ending */}
          <section>
            <h2 className="font-display text-2xl text-green-500 uppercase tracking-widest mb-4">
              ✓ 확인된 엔딩
            </h2>
            <div className="glass-card p-6 border-l-4 border-l-green-500">
              <h3 className="font-display text-xl text-on-surface mb-2">&quot;Missing&quot; — 배드 엔딩</h3>
              <div className="space-y-3 text-on-surface/70 text-sm">
                <p>
                  YouTube에는 &quot;Bad End&quot; 장면을 담은 영상이 여러 개 있습니다.
                </p>
                <p>
                  <strong>달성 방법:</strong> 엔딩 레지스트리에 따를면 &quot;Missing&quot;은 1일차 배드
                  엔딩으로, 1일차 오프닝 대결에서 &quot;do nothing&quot;(아무것도 하지 않기)을 선택하면
                  트리거됩니다.
                </p>
                <p>
                  <strong>연결된 루트:</strong> Harlequin 루트 — 대부분의 플레이어가 첫 플레이에서
                  도달하는 엔딩입니다.
                </p>
                <p>
                  <strong>내용:</strong> 이 엔딩의 나이트레이티브 세부 사항은 아직 저희 팀의 독립
                  검증이 완료되지 않았습니다. 커뮤니티 보고에 따른 Harlequin의 이야기에 어두운
                  결말이라고 설명합니다.
                </p>
              </div>
              <div className="mt-4 flex gap-3">
                <Link href="/ko/endings" className="font-mono text-xs text-primary uppercase hover:underline">
                  엔딩 페이지 보기  →
                </Link>
              </div>
            </div>
          </section>

          {/* Planned Endings */}
          <section>
            <h2 className="font-display text-2xl text-yellow-500 uppercase tracking-widest mb-4">
              계획 중인 엔딩 (아직 미구현)
            </h2>
            <div className="glass-card p-6 border-l-4 border-l-yellow-500">
              <p className="text-on-surface/70 text-sm mb-4">
                개발자는 itch.io에서 <strong>계획된 엔딩 {ENDINGS_PLANNED}개</strong>(Pierrot&apos;s, Harlequin&apos;s,
                Protagonist&apos;s, &quot;All together&quot;)를 언급했지만, <strong>현재 빌드에는 어느
                것도 구현되어 있지 않습니다</strong>. 개발자의 발언: &quot;the script is still a work in
                progress, so no endings are fully planned yet&quot; (스크립트는 아직 작업 중이므로
                아직 완전히 확정된 엔딩은 없습니다).
                다른 곳에서 보이는 구체적인 엔딩 이름은 검증되지 않았으며 커뮤니티의 추측이나
                창작일 수 있습니다.
              </p>
              <div className="space-y-4">
                {[
                  {
                    label: "Pierrot's ending (피에로 엔딩)",
                    status: "계획 중 (게임 내 없음)",
                    note: "itch.io의 «What is planned?»에 기재됨.",
                  },
                  {
                    label: "Harlequin's ending (할리퀸 엔딩)",
                    status: "계획 중 (게임 내 없음)",
                    note: "itch.io의 «What is planned?»에 기재됨.",
                  },
                  {
                    label: "Protagonist's ending (주인공 엔딩)",
                    status: "계획 중 (게임 내 없음)",
                    note: "itch.io의 «What is planned?»에 기재됨.",
                  },
                  {
                    label: "All together",
                    status: "계획 중 (게임 내 없음)",
                    note: "주인공이 Pierrot와 Harlequin과 함께 있는 결말. itch.io에 기재됨.",
                  },
                ].map((ending) => (
                  <div key={ending.label} className="bg-surface/50 p-4 rounded">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-display text-on-surface">{ending.label}</span>
                      <span className="font-mono text-[9px] text-yellow-500 uppercase">{ending.status}</span>
                    </div>
                    <p className="text-on-surface/50 text-xs">{ending.note}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* What We Don't Know */}
          <section>
            <h2 className="font-display text-2xl text-on-surface/60 uppercase tracking-widest mb-4">
              아직 알 수 없는 것
            </h2>
            <div className="glass-card p-6">
              <ul className="space-y-3 text-on-surface/60 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-on-surface/30 mt-1">?</span>
                  <span>계획된 엔딩 {ENDINGS_PLANNED}개의 구체적인 내용(구현되지 않았으므로 해금 절차도 없음)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-on-surface/30 mt-1">?</span>
                  <span>각 계획된 엔딩에 필요한 선택지의 정확한 조합(구현 이후)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-on-surface/30 mt-1">?</span>
                  <span>100% 클리어를 조건으로 하는 &quot;트루 엔딩&quot;이 존재하는지</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-on-surface/30 mt-1">?</span>
                  <span>Day 3 출시 시 추가될 엔딩의 수</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-on-surface/30 mt-1">?</span>
                  <span>게임 파일에서 추출된(데이터마이닝된) 콘텐츠가 정상 플레이에서 실제로 도달 가능한지</span>
                </li>
              </ul>
            </div>
          </section>

          {/* Sources */}
          <section>
            <h2 className="font-display text-xl text-on-surface/40 uppercase tracking-widest mb-4">
              출처
            </h2>
            <div className="text-on-surface/40 text-xs space-y-1">
              <p>• itch.io (garula) — 게임 다운로드 및 공식 정보</p>
              <p>• YouTube — 커뮤니티 플레이 영상 및 엔딩 확인</p>
              <p>• YouTube — &quot;Bad End&quot;와 &quot;Good End&quot; 장면을 담은 여러 영상이 엔딩의 존재를 확인함</p>
              <p>• 마지막 검증: {LAST_VERIFIED_LABEL}</p>
            </div>
          </section>
        </div>
      </article>

      {/* ═══ 푸터 바 ═══ */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-12">
        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {KO_FOOTER_NOTE} 2026년 10월 12일에 검토됨.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/ko/" className="text-circus-red hover:opacity-80">
              ← 한국어 홈으로 돌아가기 /KO/
            </Link>
            <Link href="/walkthroughs/all-endings-guide" className="text-faint-paper hover:text-paper">
              ENGLISH VERSION →
            </Link>
          </div>
        </div>
      </section>

      <ContinueExploring
        title="계속 탐색하기"
        items={[
          { label: "캐릭터", href: "/ko/characters", icon: "🎭", description: "서커스의 모든 공연자를 만나보세요" },
          { label: "공략 가이드", href: "/ko/walkthroughs", icon: "🎮", description: "각 루트별 일일 가이드" },
          { label: "엔딩", href: "/ko/endings", icon: "🎪", description: "해금 조건과 함께 설명하는 전체 엔딩" },
          { label: "로어 아카이브", href: "/ko/lore", icon: "📖", description: "연대표, 상징, 숨겨진 의미" },
          { label: "이론", href: "/ko/theories", icon: "🧩", description: "커뮤니티 조사 및 팬 이론" },
          { label: "다운로드", href: "/ko/download", icon: "⬇️", description: "itch.io에서 공식 데모 받기" },
          { label: "기여하기", href: "/ko/contribute", icon: "✏️", description: "이론, 수정 사항, 발견을 제출하세요" },
          { label: "리소스", href: "/ko/resources", icon: "🔗", description: "임베드 가능한 그래픽, SNS 게시물, 링크용 에셋" },
          { label: "Day 3 상태", href: "/ko/day-3", icon: "📅", description: "Day 3의 공식 상태, 스크립트, 일정" },
        ]}
      />

      <Footer />
    </main>
  );
}
