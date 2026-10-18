import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { KO_FOOTER_NOTE } from "@/i18n/ko";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "The Freak Circus 3일차는 언제 나오나? 실제 개발 현황 | 한국어",
  description:
    "The Freak Circus 3일차는 아직 공식 발표일이 없습니다. 실제 현황: 2026-08-28 AMA(개발자의 '올해 안' 바람, 약속 아님), 2026-09-18 주간 업데이트, 오픈 베타 및 플레이 가능 빌드 없음.",
  keywords: [
    "The Freak Circus 3일차",
    "The Freak Circus Day 3 출시일",
    "The Freak Circus 언제 나옴",
    "The Freak Circus 업데이트",
  ],
  alternates: { canonical: "https://freak-circus.com/ko/day-3" },
};

const confirmed = [
  "개발이 활발하게 진행 중입니다. 공식 블로그에 주간 진행 상황 업데이트가 게시됩니다.",
  "2026년 9월 18일 업데이트: 한 루트가 거의 완전히 작동함; 시각적 버그와 대화 오류 수정; 최소 3-4개의 새 장면 변형이 있는 플레이스홀더 스케치.",
  "2026년 8월 28일 AMA에서 개발자는 베타 테스트에 시간이 꽤 걸리고 있으며 업데이트를 '올해 안에' 출시하기를 바란다고 말했습니다.",
];

const unconfirmed = [
  "정확한 출시일 — 존재하지 않습니다.",
  "오픈 베타 일정 — 발표되지 않았습니다.",
  "3일차 플레이 가능 빌드 — 공개 버전은 전혀 없습니다.",
  "3일차 루트나 엔딩의 구체적인 변경 사항.",
  "'3일차 완전판'을 약속하는 모든 APK나 미러 사이트.",
];

export default function KoDay3() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <section className="relative overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-12">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            개발 현황 · 2026-09-28 검토
          </p>
          <h1 className="font-archive text-4xl md:text-6xl leading-[0.9] mb-4">
            3일차 나왔나?
            <span className="block text-circus-red text-2xl md:text-4xl mt-3">아니요 — 공식 발표일 없음</span>
          </h1>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed">
            현재 게임 버전(<strong className="text-paper">v0.2 Prototype</strong>)에는 1일차와 2일차가 포함되어
            있습니다. 3일차는 개발 중입니다. 출시일도 오픈 베타도 플레이 가능한 빌드도 없습니다. 그와 다르게
            약속하는 것은 모두 가짜입니다.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
          <div className="border border-dark-border p-6">
            <p className="font-label text-[0.6rem] text-circus-red tracking-widest mb-5">✓ 확인됨</p>
            <ul className="space-y-4">
              {confirmed.map((item) => (
                <li key={item} className="text-faint-paper text-sm leading-relaxed flex gap-3">
                  <span className="text-circus-red shrink-0">✓</span>
                  {item}
                </li>
              ))}
              <li className="text-faint-paper text-sm leading-relaxed flex gap-3">
                <span className="text-circus-red shrink-0">✓</span>
                '올해 안에'라는 발언은 약속이 아닌 바람으로 한 것입니다.
              </li>
            </ul>
          </div>
          <div className="border border-dark-border p-6">
            <p className="font-label text-[0.6rem] text-faint-paper tracking-widest mb-5">✗ 미확인 / 존재하지 않음</p>
            <ul className="space-y-4">
              {unconfirmed.map((item) => (
                <li key={item} className="text-faint-paper text-sm leading-relaxed flex gap-3">
                  <span className="shrink-0">✗</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border border-circus-red/40 bg-circus-red/5 p-5 mb-12">
          <p className="text-sm text-faint-paper leading-relaxed">
            ⚠ <strong className="text-paper">가짜 스포일러 주의.</strong> 3일차의 공식 스크린샷도 확정된 날짜도
            없습니다. SNS에 돌아다니는 '3일차 트레일러'와 '유출'은 공식 자료가 아니라 팬 콘텐츠나 추측입니다.
          </p>
        </div>

        <div className="max-w-3xl mb-12">
          <p className="font-label text-circus-red mb-6">3일차 관련 자주 묻는 질문</p>
          <div className="space-y-4">
            <details className="group border border-dark-border open:border-circus-red/50">
              <summary className="cursor-pointer list-none p-5 font-archive text-base flex items-center justify-between gap-4">
                지금 3일차를 플레이할 수 있나요?
                <span className="text-circus-red text-xs font-label tracking-widest group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="px-5 pb-5 text-faint-paper text-sm leading-relaxed">
                아니요. 현재 공개 빌드는 2일차 끝에서 끝납니다. 오픈 베타도 얼리 액세스도 없습니다.
              </p>
            </details>
            <details className="group border border-dark-border open:border-circus-red/50">
              <summary className="cursor-pointer list-none p-5 font-archive text-base flex items-center justify-between gap-4">
                개발자는 날짜에 대해 정확히 뭐라고 했나요?
                <span className="text-circus-red text-xs font-label tracking-widest group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="px-5 pb-5 text-faint-paper text-sm leading-relaxed">
                2026년 8월 28일 AMA(TFC 공식 블로그, AMA 2, 파트 24)에서: 베타 테스트에 시간이 꽤 걸리고 있으며
                업데이트를 '올해 안에' 출시하고 싶지만 아무것도 약속할 수 없다고 분명히 말했습니다. 날짜가 아닙니다.
              </p>
            </details>
            <details className="group border border-dark-border open:border-circus-red/50">
              <summary className="cursor-pointer list-none p-5 font-archive text-base flex items-center justify-between gap-4">
                출시 발표는 어디서 이루어지나요?
                <span className="text-circus-red text-xs font-label tracking-widest group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="px-5 pb-5 text-faint-paper text-sm leading-relaxed">
                공식 채널에서: itch.io 게임 페이지와 TFC 공식 블로그. 발표가 그곳에 올라오기 전까지 다른 모든
                출처는 2차 정보입니다.
              </p>
            </details>
          </div>
        </div>

        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {KO_FOOTER_NOTE} 2026년 9월 28일에 검토됨 · 출처: TFC 공식 블로그(주간 업데이트 및 AMA).
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/ko/" className="text-circus-red hover:opacity-80">
              ← 한국어 홈 (KO)
            </Link>
            <Link href="/day-3" className="text-faint-paper hover:text-paper">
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
