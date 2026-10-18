import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { KO_FOOTER_NOTE } from "@/i18n/ko";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

const accent = "var(--columbina)";

export const metadata: Metadata = {
  title: "콜롬비나 — 로어상 사망 캐릭터 (플레이 불가) | 한국어",
  description:
    "콜롬비나는 The Freak Circus에서 사망했습니다: 할리퀸이 그녀를 죽였습니다. 플레이 가능한 루트도 엔딩도 없습니다. 이 페이지는 그녀의 이야기 속 역할을 다루고 이전의 잘못된 정보를 바로잡습니다.",
  keywords: [
    "The Freak Circus 콜롬비나",
    "콜롬비나 사망",
    "콜롬비나 플레이 불가",
    "콜롬비나 로어",
  ],
  openGraph: {
    title: "콜롬비나 — 사망 캐릭터와 로어 분석",
    description:
      "콜롬비나는 사망했습니다 (할리퀸에게 살해당함). 커뮤니티 이론과 로어 분석.",
    type: "article",
    url: "https://freak-circus.com/ko/characters/columbina",
  },
  alternates: { canonical: "https://freak-circus.com/ko/characters/columbina" },
};

const stats = [
  { label: "역할", value: "발레리나 (로어)" },
  { label: "상태", value: "사망" },
  { label: "루트", value: "없음" },
  { label: "엔딩", value: "0" },
];

const legend = [
  "콜롬비나는 피에로의 옛 파트너였다",
  "할리퀸은 콜롬비나를 독살하고 잡아먹었다",
  "그녀의 마지막 말은 «save me»였고, 할리퀸은 이를 자신을 먹어도 된다는 허락으로 잘못 해석했다",
  "MC는 콜롬비나와 닮았고, 그래서 피에로는 자신의 집착을 MC에게 옮겼다",
  "이 배경 설정은 2일차 콘텐츠에서 언급된다",
];

const corrections = [
  "«3개의 루프 얼라인먼트 루트» — 콜롬비나에게 플레이 가능한 루트는 없다",
  "«엔딩 «콜롬비나의 진실»» — 그런 엔딩은 존재하지 않는다",
  "«3개의 루프 후 네 번째 문이 나타난다» — 지어낸 메커니즘이다",
  "«루트 사이의 의식» — 게임에서 검증된 기능이 아니다",
  "상태가 «ACTIVE»로, 루트가 «AVAILABLE»로 표시됨 — 콜롬비나는 사망했다",
];

const faqData = [
  {
    question: "The Freak Circus의 콜롬비나는 누구인가요?",
    answer:
      "콜롬비나는 The Freak Circus의 사망한 캐릭터입니다. 피에로의 옛 파트너로, 할리퀸에게 살해(독살 후 잡아먹힘)당했습니다. 플레이 가능한 캐릭터가 아닙니다 — 배경 스토리와 기억 속에만 등장합니다.",
  },
  {
    question: "콜롬비나는 플레이 가능한 캐릭터인가요?",
    answer:
      "아니오. 콜롬비나는 사망했습니다. 할리퀸은 게임의 사건 이전에 그녀를 죽였습니다. 그녀는 배경 스토리, 기억, 그리고 2일차에 언급되는 «콜롬비나의 전설»에만 등장합니다.",
  },
  {
    question: "콜롬비나에게 무슨 일이 있었나요?",
    answer:
      "개발자의 AMA와 여러 출처에 따르면: 할리퀸은 콜롬비나를 독살하고 잡아먹었습니다. 그녀의 마지막 말은 «save me»였고, 할리퀸은 이를 자신을 먹어도 된다는 허락으로 잘못 해석했습니다.",
  },
  {
    question: "왜 피에로는 MC에게 집착하나요?",
    answer:
      "MC가 콜롬비나와 닮았기 때문입니다. 피에로는 콜롬비나에 대한 집착을 MC에게 옮겼습니다.",
  },
];

export default function KoColumbina() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <section className="relative min-h-[60vh] flex items-end overflow-hidden">
        <div className="absolute inset-0 z-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/columbina-hero-new.png"
            alt=""
            className="w-full h-full object-cover object-top opacity-45 img-cinematic animate-breathe"
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-void-black via-void-black/60 to-void-black/15" />
          <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-void-black/25" />
          <div className="absolute inset-0 vhs-scanlines opacity-20" />
        </div>
        <div className="relative z-10 max-w-6xl mx-auto w-full px-4 md:px-12 pb-16 pt-32">
          <div className="transition-all duration-1000 opacity-100 translate-y-0">
            <div className="font-label text-faint-paper text-[0.6rem] mb-4 flex items-center gap-3">
              <span className="inline-block w-8 h-px" style={{ background: accent }} />
              도시에 04
            </div>
            <h1
              className="font-archive text-6xl md:text-8xl lg:text-9xl leading-[0.85] mb-2"
              style={{ color: accent }}
            >
              콜롬비나
            </h1>
            <p className="font-label text-muted-paper text-sm tracking-[0.2em] mb-8">
              발레리나
            </p>
            <div className="flex flex-wrap gap-3 mb-8">
              <span className="font-label text-[0.55rem] px-2.5 py-1 text-status-corrupted border border-status-corrupted/30 bg-status-corrupted/8">
                상태: 사망
              </span>
              <span className="font-label text-[0.55rem] px-2.5 py-1 text-muted-paper border border-dark-border">
                루트: 없음
              </span>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-dark-border max-w-2xl transition-all duration-1000 delay-300 opacity-100 translate-y-0">
            {stats.map((i) => (
              <div key={i.label} className="bg-void-black p-4">
                <div className="font-label text-[0.5rem] text-faint-paper mb-1">{i.label}</div>
                <div className="text-paper text-sm font-medium">{i.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto grid md:grid-cols-5 gap-8 md:gap-12">
          <div className="md:col-span-3">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              대상 분석
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-6">
              콜롬비나는 누구인가요?
            </h2>
            <div className="archive-card mb-6" style={{ borderLeft: `3px solid ${accent}` }}>
              <div className="font-label text-[0.55rem] mb-2" style={{ color: accent }}>
                ⚠️ 사망 캐릭터 — 플레이 불가
              </div>
              <p className="text-faint-paper text-sm leading-relaxed">
                <strong className="text-paper">콜롬비나</strong>는 The Freak
                Circus의 사망한 캐릭터입니다. 피에로의 옛 파트너로, 할리퀸에게 살해(독살 후
                잡아먹힘)당했습니다. 플레이 가능한 루트도 없고, 인터랙티브한 등장도 없으며,
                관련된 엔딩도 없습니다. 2일차에 언급되는 배경 스토리와 «콜롬비나의 전설»
                안에서만 존재합니다.
              </p>
            </div>
            <p className="text-faint-paper text-sm leading-relaxed">
              이전에 이 사이트는 콜롬비나를 «3개의 루프 루트»와 엔딩을 가진 플레이 가능한
              캐릭터로 잘못 소개했습니다. 이는 수정되었습니다. 콜롬비나는 로어 전용
              캐릭터로, 피에로의 배경 스토리와 할리퀸과의 라이벌 관계에 맥락을
              제공합니다.
            </p>
          </div>
          <div className="md:col-span-2">
            <div className="relative overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/columbina-hero-new.png"
                alt="콜롬비나의 초상"
                className="w-full object-cover img-cinematic"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-transparent opacity-60" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <div className="font-label text-[0.5rem] text-faint-paper">
                  대상의 초상 (로어 전용)
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div
            className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
            style={{ color: accent }}
          >
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            콜롬비나에게 무슨 일이 있었는가
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            콜롬비나의 전설
          </h2>
          <div className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
            <p className="text-faint-paper text-sm leading-relaxed mb-4">
              커뮤니티의 출처와 YouTube 플레이 영상에 따르면:
            </p>
            <ul className="space-y-2 text-faint-paper text-sm">
              {legend.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
            <p className="text-muted-paper text-xs mt-4">
              출처: YouTube 플레이 영상, 커뮤니티 보고
            </p>
          </div>
        </div>
      </section>

      <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div
            className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
            style={{ color: accent }}
          >
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            수정 공지
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            이 사이트의 이전 오류
          </h2>
          <div className="archive-card border border-red-500/30">
            <p className="text-faint-paper text-sm leading-relaxed mb-4">
              이 페이지에는 이전에 지어낸 콘텐츠가 포함되어 있었습니다:
            </p>
            <ul className="space-y-2 text-faint-paper text-sm">
              {corrections.map((item) => (
                <li key={item}>❌ {item}</li>
              ))}
            </ul>
            <p className="text-muted-paper text-xs mt-4">
              이러한 오류는 수정되었습니다. 콜롬비나는 사망한 로어 전용 캐릭터로, 플레이
              가능한 루트도 엔딩도 없습니다.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div
            className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
            style={{ color: accent }}
          >
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            자주 묻는 질문
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            질문과 답변
          </h2>
          <div className="space-y-3">
            {faqData.map((f, i) => (
              <details key={i} className="group archive-card">
                <summary className="flex justify-between items-center cursor-pointer font-medium text-paper hover:text-circus-red transition-colors list-none">
                  <span className="pr-4">{f.question}</span>
                  <span className="font-label text-[0.55rem] text-faint-paper group-open:hidden shrink-0">
                    [+]
                  </span>
                  <span
                    className="font-label text-[0.55rem] hidden group-open:inline shrink-0"
                    style={{ color: accent }}
                  >
                    [-]
                  </span>
                </summary>
                <div className="mt-4 text-faint-paper text-sm leading-relaxed border-t border-dark-border pt-4">
                  {f.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-12">
        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {KO_FOOTER_NOTE} 2026년 10월 18일 검토.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/ko/characters" className="text-circus-red hover:opacity-80">
              ← 돌아가기 (KO)
            </Link>
            <Link href="/characters/columbina" className="text-faint-paper hover:text-paper">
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
