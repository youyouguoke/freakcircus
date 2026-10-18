import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ContinueExploring from "@/components/ContinueExploring";
import QuickPeek from "@/components/QuickPeek";
import { KO_FOOTER_NOTE } from "@/i18n/ko";
import {
  CURRENT_VERSION,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  ITCH_IO_URL,
  RELEASED_DAYS_LABEL,
} from "@/lib/site-facts";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "The Freak Circus 다운로드 — Windows, macOS, Linux, Android | 한국어 가이드",
  description:
    "The Freak Circus 를 안전하게 다운로드하는 방법: itch.io 공식 페이지, Windows / macOS / Linux / Android(APK) 버전, 단계별 설치, 비공식 미러 사이트 경고.",
  keywords: [
    "The Freak Circus 다운로드",
    "The Freak Circus APK",
    "The Freak Circus Android",
    "The Freak Circus itch.io",
    "The Freak Circus 무료",
    "The Freak Circus 한국어",
  ],
  alternates: { canonical: "https://freak-circus.com/ko/download" },
};

const platforms = [
  {
    name: "Windows",
    note: "itch.io 공식 페이지에서 Windows 버전을 다운로드하세요. Windows Defender SmartScreen 경고가 표시되면 파일이 garula.itch.io에서 온 것인지 확인하세요.",
  },
  {
    name: "macOS",
    note: "itch.io에서 macOS 빌드를 제공합니다. macOS가 미확인 개발자에 대해 경고하면 열기 전에 출처를 확인하세요.",
  },
  {
    name: "Linux",
    note: "itch.io에서 Linux 빌드를 제공합니다. 다운로드 후 실행 권한을 확인하세요.",
  },
  {
    name: "Android (APK)",
    note: "공식 APK는 itch.io에 있습니다. 설치 방법: 이 파일에 대해서만 '출처를 알 수 없는 앱 설치'를 활성화하고, 설치 후 다시 비활성화하세요. 제3자 APK는 절대 사용하지 마세요.",
  },
];

const steps = [
  "itch.io의 게임 공식 페이지에 접속(아래 링크). 유일한 공식 소스입니다.",
  "'Download'를 클릭하고 플랫폼을 선택: Windows, macOS, Linux 또는 Android.",
  "게임은 무료입니다(개발자 후원 옵션 있음). 다운로드에 계정이 필요하지 않습니다.",
  "다운로드한 파일을 실행하세요. Windows/macOS에서는 보안 경고가 표시될 수 있습니다 — 인디 게임에서 흔하지만, 소스가 itch.io인지 항상 확인하세요.",
  "Android에서는 공식 APK 설치를 위해 일시적으로 '출처를 알 수 없는 앱'을 활성화하고 완료 후 비활성화하세요.",
];

const warnings = [
  "공식 미러 사이트는 존재하지 않습니다. 'The Freak Circus APK'나 설치 프로그램을 제공하는 사이트는 구 버전, 변조 버전 또는 악성코드를 포함할 수 있습니다.",
  "게임은 심리 호러로 인해 18+입니다.",
  "현재 버전은 v0.2(Prototype): 1일차와 2일차. 3일차는 아직 출시되지 않았습니다 — '3일차 완전판'을 약속하는 사이트는 모두 의심하세요.",
];

const faqs = [
  {
    question: "여기가 공식 다운로드 소스인가요?",
    answer: `아니요. 이 페이지는 itch.io 공식 페이지(${ITCH_IO_URL})를 안내합니다. 게임을 호스팅하거나 미러링 또는 재배포하지 않습니다.`,
  },
  {
    question: "다운로드에 비용이 드나요?",
    answer:
      "아니요. 공식 공개 빌드는 itch.io를 통해 무료입니다. '가격을 정하세요' 옵션이 표시되면 $0을 입력할 수 있습니다.",
  },
  {
    question: "진짜 게임을 다운로드했는지 어떻게 확인하나요?",
    answer:
      "itch.io 공식 페이지에서만 다운로드하고 제작자 이름을 확인하고, APK·미러·재배포 빌드·3일차 유출 콘텐츠를 약속하는 사이트는 피하세요.",
  },
  {
    question: "현재 빌드에는 무엇이 포함되나요?",
    answer: `현재 빌드는 ${CURRENT_VERSION} 이며 ${RELEASED_DAYS_LABEL} 를 이용할 수 있습니다. 확인된 엔딩 ${ENDINGS_CONFIRMED} 개와 계획된 엔딩 ${ENDINGS_PLANNED} 개가 있지만, 후자는 아직 구현되지 않았습니다.`,
  },
];

export default function KoDownload() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <section className="relative overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-12">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            유일한 공식 소스 · ITCH.IO
          </p>
          <h1 className="font-archive text-4xl md:text-6xl leading-[0.9] mb-4">THE FREAK CIRCUS 다운로드</h1>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed mb-8">
            Windows, macOS, Linux, Android(공식 APK). 무료. 오직{" "}
            <a href={ITCH_IO_URL} target="_blank" rel="noopener noreferrer" className="text-circus-red hover:opacity-80">
              garula.itch.io
            </a>{" "}
            에서 — 개발자 Neko Bueno의 공식 페이지입니다.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href={ITCH_IO_URL} target="_blank" rel="noopener noreferrer" className="btn-archive btn-archive--filled">
              공식 ITCH.IO 열기
            </a>
            <Link href="/ko/faq/" className="btn-archive btn-archive--ghost">
              자주 묻는 질문
            </Link>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <p className="font-label text-circus-red mb-8">플랫폼</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
          {platforms.map((p) => (
            <div key={p.name} className="border border-dark-border p-6">
              <h2 className="font-archive text-xl mb-3">{p.name}</h2>
              <p className="text-faint-paper text-sm leading-relaxed mb-4">{p.note}</p>
              <a
                href={ITCH_IO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-label text-[0.6rem] tracking-widest text-circus-red hover:opacity-80"
              >
                ITCH.IO에서 다운로드 ↗
              </a>
            </div>
          ))}
        </div>

        <p className="font-label text-circus-red mb-8">설치 단계</p>
        <ol className="max-w-3xl space-y-4 mb-12">
          {steps.map((step, i) => (
            <li key={i} className="flex gap-4 border border-dark-border p-5">
              <span className="font-archive text-circus-red text-xl shrink-0">{String(i + 1).padStart(2, "0")}</span>
              <p className="text-faint-paper text-sm leading-relaxed">{step}</p>
            </li>
          ))}
        </ol>

        <p className="font-label text-circus-red mb-8">다운로드 전 — 반드시 읽기</p>
        <div className="max-w-3xl space-y-3 mb-12">
          {warnings.map((w) => (
            <p key={w} className="border border-circus-red/40 bg-circus-red/5 p-4 text-sm text-faint-paper leading-relaxed">
              ⚠ {w}
            </p>
          ))}
        </div>

        <p className="font-label text-circus-red mb-8">자주 묻는 질문</p>
        <div className="max-w-3xl space-y-3 mb-12">
          {faqs.map((faq, i) => (
            <details key={i} className="group border border-dark-border p-5">
              <summary className="flex justify-between items-center cursor-pointer font-medium text-paper hover:text-circus-red transition-colors list-none">
                <span className="pr-4">{faq.question}</span>
                <span className="font-label text-[0.55rem] text-faint-paper group-open:hidden shrink-0">[+]</span>
                <span className="font-label text-[0.55rem] text-circus-red hidden group-open:inline shrink-0">[−]</span>
              </summary>
              <div className="mt-4 text-faint-paper text-sm leading-relaxed border-t border-dark-border pt-4">
                {faq.answer}
              </div>
            </details>
          ))}
        </div>

        <p className="font-label text-circus-red mb-8">플레이 전에</p>
        <div className="grid md:grid-cols-3 gap-4 max-w-5xl mb-12">
          <div className="border border-dark-border p-6" style={{ borderLeft: "3px solid var(--pierrot)" }}>
            <h2 className="font-archive text-lg mb-3">첫 플레이 추천 루트</h2>
            <p className="text-faint-paper text-sm mb-4 leading-relaxed">
              피에로 루트부터 시작하세요: 기본 메커니즘을 소개하고 커뮤니티 문서가 가장 풍부합니다.
            </p>
            <Link href="/ko/characters/pierrot" className="font-label text-[0.6rem] tracking-widest text-circus-red hover:opacity-80">
              피에로 가이드 →
            </Link>
          </div>
          <div className="border border-dark-border p-6" style={{ borderLeft: "3px solid var(--harlequin)" }}>
            <h2 className="font-archive text-lg mb-3">세이브 팁</h2>
            <p className="text-faint-paper text-sm mb-4 leading-relaxed">
              중요한 선택 전에는 항상 세이브하세요. 일부 대화 옵션은 한 번만 나타나며 여러 엔딩에 영향을 줍니다.
            </p>
            <Link href="/ko/walkthroughs" className="font-label text-[0.6rem] tracking-widest text-circus-red hover:opacity-80">
              단계별 가이드 →
            </Link>
          </div>
          <div className="border border-dark-border p-6" style={{ borderLeft: "3px solid var(--blood-red)" }}>
            <h2 className="font-archive text-lg mb-3">콘텐츠 경고</h2>
            <p className="text-faint-paper text-sm leading-relaxed">
              The Freak Circus 에는 심리 호러 테마, 불온한 이미지, 성인 콘텐츠가 포함되어 있습니다. 18+로 분류됩니다.
            </p>
          </div>
        </div>

        <p className="font-label text-circus-red mb-8">다음 단계</p>
        <div className="grid md:grid-cols-3 gap-4 max-w-5xl mb-12">
          <Link href="/ko/characters" className="group block">
            <div className="border border-dark-border p-6 h-full text-center transition-all duration-300 group-hover:border-circus-red/40">
              <div className="text-3xl mb-3">📋</div>
              <h2 className="font-archive text-lg mb-3 group-hover:text-circus-red transition-colors">캐릭터 가이드</h2>
              <p className="text-faint-paper text-sm leading-relaxed">
                각 캐릭터의 루트, 성격 분석, 숨겨진 트리거, 엔딩을 단계별로.
              </p>
            </div>
          </Link>
          <Link href="/ko/endings" className="group block">
            <div className="border border-dark-border p-6 h-full text-center transition-all duration-300 group-hover:border-circus-red/40">
              <div className="text-3xl mb-3">🎭</div>
              <h2 className="font-archive text-lg mb-3 group-hover:text-circus-red transition-colors">이야기 완성하기</h2>
              <p className="text-faint-paper text-sm leading-relaxed">
                모든 엔딩, 비밀 루트, 숨겨진 콘텐츠와 해금 조건 해설.
              </p>
            </div>
          </Link>
          <Link href="/ko/theories" className="group block">
            <div className="border border-dark-border p-6 h-full text-center transition-all duration-300 group-hover:border-circus-red/40">
              <div className="text-3xl mb-3">🧩</div>
              <h2 className="font-archive text-lg mb-3 group-hover:text-circus-red transition-colors">커뮤니티 이론</h2>
              <p className="text-faint-paper text-sm leading-relaxed">
                팬의 조사, 이론, 그리고 커뮤니티의 가장 깊은 로어 분석.
              </p>
            </div>
          </Link>
        </div>

        <div className="border border-dark-border p-8 text-center max-w-3xl mx-auto mb-12">
          <h2 className="font-archive text-2xl md:text-3xl mb-4">공식 데모 다운로드</h2>
          <p className="text-faint-paper text-sm mb-8 leading-relaxed">
            최신 버전을 itch.io 공식 페이지에서 안전하게 다운로드. 무료, 계정 불필요.
          </p>
          <a
            href={ITCH_IO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-archive btn-archive--filled text-base py-3 px-8"
          >
            공식 ITCH.IO 페이지로 →
          </a>
        </div>

        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {KO_FOOTER_NOTE} 2026년 9월 28일에 검토됨.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/ko/" className="text-circus-red hover:opacity-80">
              ← 한국어 홈 (KO)
            </Link>
            <Link href="/download" className="text-faint-paper hover:text-paper">
              ENGLISH VERSION
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
