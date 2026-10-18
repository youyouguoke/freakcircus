import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import { KO_FOOTER_NOTE } from "@/i18n/ko";
import { DAY2_RELEASE_DATE, PLAYTIME_LABEL } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Day 2 공략 | The Freak Circus — 닥터, 제스터 & 새 캐릭터",
  description:
    "The Freak Circus Day 2 공략. 닥터, 제스터, 그리고 티켓 테이커의 확장된 역할. 텐트 콘텐츠, 미러 홀 장면, 보라색 텐트의 꼭두각시 쇼, 그리고 콜럼비나의 과거.",
  keywords: [
    "The Freak Circus day 2",
    "day 2 공략",
    "닥터 등장",
    "제스터 목격",
    "보라색 텐트",
    "콜럼비나의 과거",
    "미러 홀",
  ],
  openGraph: {
    title: "Day 2 공략 | The Freak Circus — 닥터, 제스터 & 새 캐릭터",
    description:
      "Day 2 공략. 닥터, 제스터, 티켓 테이커 확장. 텐트 콘텐츠와 콜럼비나의 과거.",
    type: "article",
    url: "https://freak-circus.com/ko/walkthroughs/day-2",
    siteName: "Freak Circus Hub",
  },
  alternates: {
    canonical: "https://freak-circus.com/ko/walkthroughs/day-2",
  },
};

export default function KoDay2Page() {
  return (
    <main className="min-h-screen bg-surface">
      <Navigation />

      {/* Hero */}
      <section className="bg-surface min-h-[50vh] flex flex-col justify-center pt-8 pb-16 px-4 md:px-16 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-surface" />
        </div>
        <div className="max-w-4xl mx-auto w-full relative z-10">
          <div className="flex flex-wrap gap-3 mb-6">
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">
              부분 검증됨
            </span>
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">
              공략
            </span>
          </div>
          <h1 className="font-[Creepster] text-4xl md:text-6xl text-primary mb-6">
            Day 2 공략
          </h1>
          <p className="text-on-surface-variant text-lg max-w-2xl mb-8">
            Day 2는 세 명의 새 캐릭터 — 닥터, 제스터, 그리고 역할이 확장된 티켓 테이커를 선보입니다. 텐트 콘텐츠, 미러 홀 장면, 그리고 콜럼비나의 과거가 밝혀집니다.
          </p>
          <div className="bg-surface-container border-2 border-primary/40 p-6 max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="font-[JetBrains_Mono] text-xs text-primary">빠른 답변</span>
            </div>
            <p className="text-foreground text-lg font-bold mb-2">
              Day 2는 닥터와 제스터를 추가하고 티켓 테이커를 확장합니다.
            </p>
            <p className="text-on-surface-variant text-sm">
              Day 2는 닥터(서커스 의사), 제스터(사기꾼/관찰자)를 도입하고 티켓 테이커의 역할을 확장한 콘텐츠 업데이트입니다. 주요 콘텐츠로는 텐트 장면, 미러 홀 등장, 그리고 콜럼비나의 과거를 드러내는 보라색 텐트의 꼭두각시 쇼가 있습니다.
            </p>
          </div>
        </div>
      </section>

      {/* Verification Sources */}
      <section className="bg-surface py-8 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <p className="text-on-surface-variant text-xs leading-relaxed">
            <strong>출처:</strong> /ko/characters/doctor 및 /ko/characters/jester 페이지와 일치 · 플레이어들의 여러 독립적인 보고 · 커뮤니티 플레이 스루와 대조. Day 2는 {DAY2_RELEASE_DATE}에 출시되었습니다. 마지막 검증: 2026년 8월.
          </p>
          <p className="text-on-surface-variant text-xs leading-relaxed mt-2">
            Day 2가 닥터, 제스터, 티켓 테이커 확장을 도입했다는 사실은 이 사이트의 여러 페이지와 독립적인 출처에서 확인됩니다. 장면의 구체적인 세부사항은 커뮤니티 보고에서 나온 것이며 게임 파일과 한 줄 한 줄 대조하여 검증되지는 않았습니다.
          </p>
          <p className="text-on-surface-variant text-xs leading-relaxed mt-2">
            증거 범례: ✓ 확인됨 · ◐ 근거 기반 · ◐ 커뮤니티 · △ 검증되지 않음 · 🧠 이론
          </p>
        </div>
      </section>

      {/* Verified Core */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">
            ✓ 확인됨 — 새 캐릭터 확인
          </h2>
          <div className="bg-surface-container border border-primary/20 p-6 mb-6">
            <h3 className="font-[JetBrains_Mono] text-xs text-primary uppercase tracking-wider mb-3">
              Day 2에 추가된 캐릭터
            </h3>
            <p className="text-on-surface-variant text-sm leading-relaxed mb-4">
              여러 독립적인 출처가 Day 2가 세 명의 캐릭터를 도입했음을 확인합니다:
            </p>
            <ul className="space-y-2 text-on-surface-variant text-sm">
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">✓</span>
                <span><strong>닥터</strong> — 서커스 의사; 텐트 콘텐츠에 등장</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">✓</span>
                <span><strong>제스터</strong> — 사기꾼/관찰자; 주변부 장면에 등장</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">✓</span>
                <span><strong>티켓 테이커</strong> — Day 1의 관문 지키기 역할에서 확장</span>
              </li>
            </ul>
          </div>
          <div className="bg-surface-container border border-primary/20 p-6">
            <h3 className="font-[JetBrains_Mono] text-xs text-primary uppercase tracking-wider mb-3">
              페이지 간 일치
            </h3>
            <p className="text-on-surface-variant text-sm leading-relaxed">
              이 정보는 다음에서 일치합니다:
            </p>
            <ul className="space-y-1 text-on-surface-variant text-sm mt-2">
              <li>• /ko/characters/doctor — «닥터는 Day 2 업데이트에서 추가된 세 명의 캐릭터 중 하나입니다»</li>
              <li>• /ko/characters/jester — «Day 2 목격 사례 & 알려진 장면»</li>
              <li>• /ko/characters/ticket-taker — 티켓 테이커가 Day 2 콘텐츠에 등장</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Doctor Content */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">
            닥터 — Day 2 콘텐츠
          </h2>
          <p className="text-on-surface-variant text-sm mb-6">
            상태: △ 검증되지 않음 — 구체적인 장면 세부사항은 확인 보류 중
          </p>
          <div className="bg-surface-container border border-outline/20 p-6">
            <p className="text-on-surface-variant text-sm leading-relaxed">
              닥터는 Day 2 콘텐츠의 텐트 공포 장면에 등장합니다. 닥터에게 전용 플레이 가능 루트와 특정 엔딩이 있는지는 검증되지 않았습니다. 커뮤니티 일부에서 숨겨진 메커니즘에 대해 추측하지만 독립적인 검증은 없습니다.
            </p>
            <p className="text-on-surface-variant text-sm leading-relaxed mt-3">
              캐릭터 전체 분석은 <Link href="/ko/characters/doctor" className="text-primary hover:underline">닥터 페이지</Link>를 참조하세요.
            </p>
          </div>
        </div>
      </section>

      {/* Jester Content */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">
            제스터 — Day 2 목격 사례
          </h2>
          <p className="text-on-surface-variant text-sm mb-6">
            상태: ◐ 커뮤니티 — 플레이어들의 여러 독립적인 보고
          </p>
          <div className="bg-surface-container border border-primary/20 p-6 mb-6">
            <p className="text-on-surface-variant text-sm leading-relaxed">
              <strong>✓ 확인됨</strong> — 공식 데브로그 &quot;Almost there!&quot; (2025년 11월): Day 2 업데이트는 티켓 테이커, 제스터, 닥터를 정식으로 도입하며 제스터는 새 인터랙티브 캐릭터로 명시되어 있습니다. Day 2는 {DAY2_RELEASE_DATE}에 출시. 2026-09-18에 대조 완료.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              {
                title: "미러 홀 등장",
                status: "◐ 커뮤니티",
                desc: "제스터의 모습이 미러 홀에 제스터가 물리적으로 존재하지 않는 상황에서도 거울에 비칩니다. 그 반영은 플레이어 캐릭터보다 약간 늦게 움직입니다.",
              },
              {
                title: "UI 텍스트 오염",
                status: "◐ 커뮤니티",
                desc: "제스터가 화면에 있는 동안 대화 텍스트에 가끔 뒤섞인 문자가 표시되거나 프레임이 누락됩니다. 다른 캐릭터에게는 발생하지 않습니다.",
              },
              {
                title: "보라색 텐트 — 꼭두각시 쇼",
                status: "◐ 커뮤니티",
                desc: "보라색 텐트의 꼭두각시 쇼에서 콜럼비나와 연결된 과거 요소가 드러납니다. 제스터가 꼭두각시를 조종하는 것으로 보입니다. 특정 시간에 입장하지 않으면 놓칠 수 있습니다.",
              },
            ].map((scene) => (
              <div key={scene.title} className="archive-card">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-[Epilogue] text-sm font-bold text-foreground">
                    {scene.title}
                  </h3>
                  <span className="font-[JetBrains_Mono] text-[10px] text-on-surface-variant px-2 py-0.5 border border-outline/20">
                    {scene.status}
                  </span>
                </div>
                <p className="text-on-surface-variant text-sm">{scene.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 bg-surface-container border border-outline/20 p-4">
            <p className="text-on-surface-variant text-sm">
              ⚠️ 위 콘텐츠는 플레이어들의 여러 독립적인 보고에서 나온 것이며 현재 게임 빌드에서 검증되지 않았습니다. 캐릭터 전체 분석은 <Link href="/ko/characters/jester" className="text-primary hover:underline">제스터 페이지</Link>를 참조하세요.
            </p>
          </div>
        </div>
      </section>

      {/* Columbina Backstory */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">
            콜럼비나의 과거 — Day 2에서 공개
          </h2>
          <p className="text-on-surface-variant text-sm mb-6">
            상태: ◐ 근거 기반 — 여러 독립적인 출처에서 확인
          </p>
          <div className="bg-surface-container border border-primary/20 p-6">
            <p className="text-on-surface-variant text-sm leading-relaxed mb-4">
              Day 2의 보라색 텐트 꼭두각시 쇼에서 콜럼비나의 과거 핵심 요소가 드러납니다:
            </p>
            <ul className="space-y-2 text-on-surface-variant text-sm">
              <li>• 콜럼비나는 피에로의 옛 파트너였습니다</li>
              <li>• 할리퀸이 콜럼비나를 독살했습니다</li>
              <li>• 그녀의 유언은 &quot;save me&quot;였으며 할리퀸은 이를 잘못 해석했습니다</li>
              <li>• MC는 콜럼비나를 닮았고, 그래서 피에로가 집착을 이어갑니다</li>
            </ul>
            <p className="text-on-surface-variant text-xs mt-4">
              출처: 플레이어들의 여러 독립적인 보고, 커뮤니티 플레이 스루, /ko/characters/columbina 페이지와 일치
            </p>
          </div>
        </div>
      </section>

      {/* Ticket Taker */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">
            티켓 테이커 — Day 2 확장
          </h2>
          <p className="text-on-surface-variant text-sm mb-6">
            상태: △ 검증되지 않음 — 구체적인 메커니즘은 확인 보류 중
          </p>
          <div className="bg-surface-container border border-outline/20 p-6">
            <p className="text-on-surface-variant text-sm leading-relaxed">
              티켓 테이커의 역할은 Day 2 콘텐츠에서 확장됩니다. 구체적인 메커니즘과 장면은 검증 보류 중입니다. 커뮤니티 일부에서 거울 관련 상호작용에 대해 추측하지만 정확한 세부사항은 검증되지 않았습니다.
            </p>
            <p className="text-on-surface-variant text-sm leading-relaxed mt-3">
              캐릭터 전체 분석은 <Link href="/ko/characters/ticket-taker" className="text-primary hover:underline">티켓 테이커 페이지</Link>를 참조하세요.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">
            자주 묻는 질문
          </h2>
          <div className="space-y-4">
            {[
              {
                q: "Day 2에서 무슨 일이 일어나나요?",
                a: "Day 2는 닥터와 제스터를 도입하고 티켓 테이커의 역할을 확장합니다. 알려진 콘텐츠로는 제스터 관련 장면(미러 홀 거울 속 모습, UI 텍스트 오염, 보라색 텐트 꼭두각시 쇼)과 콜럼비나의 과거 공개가 있습니다. 장면 단위의 순서는 아직 검증 중입니다.",
              },
              {
                q: "Day 2는 얼마나 걸리나요?",
                a: `커뮤니티 보고는 Day 1 + Day 2 합산으로 ${PLAYTIME_LABEL}을 추정합니다. Day 2 단독의 검증된 플레이 시간은 없습니다.`,
              },
              {
                q: "닥터는 Day 2에서 루트가 있나요?",
                a: "닥터에게 전용 플레이 가능 루트와 특정 엔딩이 있는지는 검증되지 않았습니다. 커뮤니티 일부에서 숨겨진 메커니즘에 대해 추측하지만 독립적인 검증은 없습니다. 이는 닥터 캐릭터 페이지와 일치합니다.",
              },
              {
                q: "제스터와 티켓 테이커는 같은 존재인가요?",
                a: "커뮤니티의 논쟁은 계속되고 있습니다. 일부 이론가들은 같은 존재라고 믿고, 다른 이들은 별개의 존재라고 주장합니다. 공식 확인은 어느 쪽도 없습니다. 전체 논의는 제스터와 티켓 테이커 페이지를 참조하세요.",
              },
            ].map((faq) => (
              <details key={faq.q} className="bg-surface-container border border-outline/20 p-6 group">
                <summary className="font-[Epilogue] text-lg text-foreground cursor-pointer list-none flex items-center justify-between">
                  {faq.q}
                  <span className="material-symbols-outlined text-on-surface-variant group-open:rotate-180 transition-transform text-xl">
                    expand_more
                  </span>
                </summary>
                <p className="text-on-surface-variant text-sm leading-relaxed mt-4">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            관련 공략
          </h2>
          <div className="flex flex-wrap gap-4">
            <Link href="/ko/characters/doctor" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">닥터 →</Link>
            <Link href="/ko/characters/jester" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">제스터 →</Link>
            <Link href="/ko/characters/ticket-taker" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">티켓 테이커 →</Link>
            <Link href="/ko/characters/columbina" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">콜럼비나 →</Link>
            <Link href="/ko/characters" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">모든 캐릭터 →</Link>
            <Link href="/ko/walkthroughs/day-1" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Day 1 →</Link>
            <Link href="/ko/day-3/" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Day 3 →</Link>
          </div>
        </div>
      </section>

      {/* Footer bar */}
      <section className="max-w-4xl mx-auto px-4 md:px-16 pb-12">
        <div className="border border-outline/20 p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-on-surface-variant text-xs leading-relaxed">
            {KO_FOOTER_NOTE} 2026년 10월 12일에 검토됨.
          </p>
          <div className="flex gap-5 font-[JetBrains_Mono] text-xs">
            <Link href="/ko/" className="text-primary hover:opacity-80">
              ← /KO/로 돌아가기
            </Link>
            <Link href="/walkthroughs/day-2" className="text-on-surface-variant hover:text-foreground">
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
