import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { KO_FOOTER_NOTE } from "@/i18n/ko";
import ContinueExploring from "@/components/ContinueExploring";
import { ENDINGS_PLANNED } from "@/lib/site-facts";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "The Freak Circus 가이드 — 공략, 엔딩, 세이브 | 한국어",
  description:
    "The Freak Circus 한국어 가이드: Day 1·Day 2 공략, 확인된 «Missing» 엔딩 얻는 법, 세이브 방법, 캐릭터 가이드. 검증 수준을 표기합니다.",
  keywords: [
    "The Freak Circus 가이드",
    "The Freak Circus 공략",
    "The Freak Circus 엔딩",
    "The Freak Circus Missing 엔딩",
    "The Freak Circus 세이브",
  ],
  alternates: { canonical: "https://freak-circus.com/ko/guides" },
};

const intents = [
  {
    title: "게임을 하고 싶어요",
    desc: "Windows, macOS, Linux, Android 공식 다운로드와 안전 주의사항.",
    href: "/ko/download/",
    cta: "다운로드",
    lang: null,
  },
  {
    title: "지금 플레이 중이에요",
    desc: "Day 1, Day 2 전체 공략 — 선택지 하나하나 안내.",
    href: "/ko/walkthroughs/",
    cta: "공략 열기",
    lang: null,
  },
  {
    title: "엔딩을 보고 싶어요",
    desc: "확인된 «Missing» 엔딩 얻는 법과 예정된 엔딩 목록.",
    href: "/ko/endings/",
    cta: "엔딩 가이드",
    lang: null,
  },
  {
    title: "캐릭터를 알고 싶어요",
    desc: "피에로, 할리퀸, 닥터, 제스터, 티켓 테이커: 확인된 정보와 추측을 구분.",
    href: "/ko/characters/",
    cta: "캐릭터 보기",
    lang: null,
  },
  {
    title: "이후 일정이 궁금해요",
    desc: "Day 3 실제 상태: 공식 날짜 없음, 개발자 최신 발표 포함.",
    href: "/ko/day-3/",
    cta: "Day 3 상태",
    lang: null,
  },
];

export default function KoGuides() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <section className="relative overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-12">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            가이드 · 팬 제작 · 출처 포함
          </p>
          <h1 className="font-archive text-4xl md:text-6xl leading-[0.9] mb-4">게임 가이드</h1>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed">
            무엇이 필요하신가요? 모든 가이드는 검증된 사실과 커뮤니티 보고를
            구분합니다. 라벨: <span className="text-paper">✓확인됨</span> /{" "}
            <span className="text-paper">◐커뮤니티</span> /{" "}
            <span className="text-paper">△미확인</span> /{" "}
            <span className="text-paper">🧠이론</span>.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
          {intents.map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className="group border border-dark-border bg-void-black p-6 hover:border-circus-red/60 transition-colors flex flex-col"
            >
              <h2 className="font-archive text-lg mb-3 group-hover:text-circus-red transition-colors flex items-center gap-2">
                {card.title}
                {card.lang && (
                  <span className="font-label text-[0.55rem] tracking-widest text-faint-paper border border-dark-border px-1.5 py-0.5">
                    {card.lang}
                  </span>
                )}
              </h2>
              <p className="text-faint-paper text-sm leading-relaxed flex-1">{card.desc}</p>
              <span className="font-label text-[0.6rem] text-circus-red mt-5 tracking-widest">
                {card.cta} <span aria-hidden>→</span>
              </span>
            </Link>
          ))}
        </div>

        <div className="border border-dark-border p-5 mb-12">
          <p className="font-label text-circus-red text-xs tracking-widest mb-3">
            «MISSING» 엔딩 — 빠른 요약
          </p>
          <p className="text-faint-paper text-sm leading-relaxed">
            현재 버전에 구현된 유일한 엔딩입니다. <strong className="text-paper">Day 1</strong>에서
            벌어지며: 시작 대치 장면에서{" "}
            <strong className="text-paper">«아무것도 하지 않기»(Do nothing)</strong>를
            선택하면 됩니다. 배드 엔딩입니다. 나머지 {ENDINGS_PLANNED}개 엔딩(피에로,
            할리퀸, 주인공, 합동)은 개발자가 발표했지만{" "}
            <strong className="text-paper">아직 게임에 구현되지 않았습니다</strong>.{" "}
            <Link href="/ko/endings/" className="text-circus-red hover:opacity-80">
              전체 엔딩 가이드 →
            </Link>
          </p>
        </div>

        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {KO_FOOTER_NOTE} 2026년 10월 18일 검토.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/ko/" className="text-circus-red hover:opacity-80">
              ← 홈 (KO)
            </Link>
            <Link href="/guides/" className="text-faint-paper hover:text-paper">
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
