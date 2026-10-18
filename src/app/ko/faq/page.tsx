import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { KO_FOOTER_NOTE } from "@/i18n/ko";
import {
  CURRENT_VERSION,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  HARLEQUIN_DESCRIPTION,
  ITCH_IO_URL,
  PIERROT_DESCRIPTION,
  PLAYTIME_VALUE,
  RELEASED_DAYS_LABEL,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "The Freak Circus 자주 묻는 질문 | 한국어",
  description:
    "한국어 FAQ: 게임인지(영화 아님), 무료 다운로드처, 플랫폼, 플레이 시간, 엔딩, 세이브, 번역, 3일차 출시 시기.",
  keywords: [
    "The Freak Circus 질문",
    "The Freak Circus FAQ",
    "The Freak Circus 무료",
    "The Freak Circus 영화인지 게임인지",
  ],
  alternates: { canonical: "https://freak-circus.com/ko/faq" },
};

const faqs = [
  {
    q: "The Freak Circus 는 영화인가요?",
    a: "아니요. 게임입니다: Neko Bueno가 개발한 심리 호러 18+ 비주얼 노벨입니다. '영화'를 찾고 있다면 itch.io의 공식 게임이 찾으시는 것입니다.",
  },
  {
    q: "게임은 무료인가요?",
    a: "네. 공식 itch.io 페이지에서 무료로 다운로드할 수 있으며 개발자에게 자발적인 후원 옵션이 있습니다. 돈을 받거나 가입을 요구하는 사이트는 불필요합니다 — 그리고 의심스럽습니다.",
  },
  {
    q: "어떤 플랫폼에서 플레이할 수 있나요?",
    a: "Windows, macOS, Linux, Android(공식 APK)를 지원하며 모두 itch.io를 통해 제공됩니다. itch.io 페이지에서는 브라우저에서 바로 플레이할 수 있는 버전도 있습니다. 가이드: /ko/download/.",
  },
  {
    q: "현재 버전은 무엇인가요?",
    a: `✓ 현재 공개 빌드는 ${CURRENT_VERSION} 이며 ${RELEASED_DAYS_LABEL} 를 이용할 수 있습니다. 3일차는 계획 중(날짜 미발표).`,
  },
  {
    q: "The Freak Circus 는 18+ 인가요?",
    a: "✓ 네. 심리 호러, 성숙한 테마, 불온한 이미지, 관련 콘텐츠로 인해 18+로 분류됩니다.",
  },
  {
    q: "플레이 시간은 얼마나 되나요?",
    a: `◐ 커뮤니티 보고 기준 1일차 + 2일차 합쳐 약 ${PLAYTIME_VALUE} 입니다. 이는 추정치이며 공식 데이터가 아닙니다.`,
  },
  {
    q: "챕터 2(Day 2)가 있나요?",
    a: "있습니다. 현재 공개 빌드에는 1일차와 2일차가 모두 포함되어 있고, 3일차는 개발 중입니다. 2일차를 진행하려면 한국어 공략이 /ko/walkthroughs/day-2/ 에 있습니다.",
  },
  {
    q: "선택지는 어떻게 작동하나요?",
    a: "◐ 게임은 대화와 루트 선택지를 제시합니다. 커뮤니티 보고에 따른 일부 선택지가 씬과 루트 결말에 영향을 준다는 암시가 있지만, 정확한 메커니즘과 숨겨진 트리거는 현재 빌드에서 완전히 검증되지 않았습니다.",
  },
  {
    q: "선택지가 엔딩에 영향을 주나요?",
    a: `◐ 현재 빌드에는 확인된 엔딩이 ${ENDINGS_CONFIRMED} 개('Missing') 있습니다. 커뮤니티 보고는 선택지가 루트 결말에 영향을 줄 수 있다고 암시하지만, 엔딩 발동의 정확한 조건은 여전히 미검증입니다.`,
  },
  {
    q: "엔딩은 몇 개인가요?",
    a: `현재 버전에서 구현된 엔딩은 ${ENDINGS_CONFIRMED} 개('Missing' — 1일차 시작에서 '아무것도 하지 않기'를 선택하면 얻는 배드 엔딩)입니다. 개발자는 추가로 ${ENDINGS_PLANNED} 개를 발표했지만 아직 게임에는 구현되지 않았습니다.`,
  },
  {
    q: "계획된 엔딩은 무엇인가요?",
    a: `✓ 개발자가 계획 중으로 명시한 엔딩은 ${ENDINGS_PLANNED} 개: 피에로의 엔딩; 할리퀸의 엔딩; 주인공의 엔딩; 그리고 '전원 함께'(주인공과 피에로와 할리퀸). 모두 현재 빌드에서는 구현되지 않았습니다.`,
  },
  {
    q: "피에로는 누구인가요?",
    a: `✓ ${PIERROT_DESCRIPTION} 게임의 주요 캐릭터 중 한 명입니다.`,
  },
  {
    q: "할리퀸은 누구인가요?",
    a: `✓ ${HARLEQUIN_DESCRIPTION} 피에로의 무대 라이벌입니다. 그의 루트 콘텐츠는 현재 빌드에 포함되어 있지만, 커뮤니티가 보고하는 씬 세부사항(◐) 중 일부는 아직 검증되지 않았습니다.`,
  },
  {
    q: "제스터는 누구인가요?",
    a: "△ 제스터는 2일차 주변 씬에 연결된 장난기 많은 관찰자 캐릭터입니다. 구체적인 메커니즘, 루트 존재 여부, 메타 서사적 의미는 미검증 상태로 남아 있습니다.",
  },
  {
    q: "티켓 테이커는 누구인가요?",
    a: "✓ 티켓 테이커는 서커스 입장문의 문지기로, 1일차에 등장하고 2일차에서 확장됩니다. 전용 루트나 고유 엔딩이 있는지는 미검증(△)입니다.",
  },
  {
    q: "세이브는 어떻게 작동하나요?",
    a: "◐ 커뮤니티 보고: 브라우저 버전은 로컬 스토리지 사용, PC 버전은 게임 폴더의 세이브 파일(Ren'Py 엔진). 정확한 세부사항(슬롯 수, 버전 간 호환성)은 미확인. 상세 가이드: /ko/guides/save-resume/.",
  },
  {
    q: "한국어 번역이 있나요?",
    a: "△ 아니요, 공식 한국어 버전은 없습니다(공식 언어는 영어·포르투갈어·중국어). 커뮤니티에 한국어 팬 번역이 유통될 가능성은 있지만, 이는 팬 제작으로 미검증입니다.",
  },
  {
    q: "3일차는 언제 나오나요?",
    a: "공식 발표일이 없습니다. 2026-08-28 AMA: 개발자는 업데이트를 '올해 안에' 출시하기를 바란다는 입장을 밝혔습니다. 2026-09-18 주간 업데이트: 거의 완성된 루트의 존재. 상세 현황: /ko/day-3/.",
  },
  {
    q: "다른 사이트의 APK를 다운로드해도 안전한가요?",
    a: `안전하지 않습니다. 공식 소스는 ${ITCH_IO_URL} 뿐입니다. APK 미러 사이트에는 구 버전이나 변조된 버전이 포함될 수 있습니다. 이미 다른 곳에서 다운로드한 경우 파일 이름을 공식 페이지와 대조하세요.`,
  },
  {
    q: "이 사이트에 스포일러가 있나요?",
    a: "✓ 네. 이 아카이브는 이미 게임을 시작한 사람, 또는 명시적으로 스포일러와 이론 분석을 원하는 사람을 위한 것입니다.",
  },
];

export default function KoFaq() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <section className="relative overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-12">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            자주 묻는 질문 · 2026-09-28 검토
          </p>
          <h1 className="font-archive text-4xl md:text-6xl leading-[0.9] mb-4">FAQ</h1>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed">
            증거 레이블이 있는 직접적인 답변:{" "}
            <span className="text-circus-red">✓ 확인됨</span>,{" "}
            <span className="text-circus-red">◐ 커뮤니티 보고</span>.
          </p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 md:px-12 py-12">
        <div className="space-y-4 mb-12">
          {faqs.map((faq) => (
            <details key={faq.q} className="group border border-dark-border open:border-circus-red/50">
              <summary className="cursor-pointer list-none p-5 font-archive text-base flex items-center justify-between gap-4">
                {faq.q}
                <span className="text-circus-red text-xs font-label tracking-widest group-open:rotate-45 transition-transform">
                  +
                </span>
              </summary>
              <p className="px-5 pb-5 text-faint-paper text-sm leading-relaxed">{faq.a}</p>
            </details>
          ))}
        </div>

        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">{KO_FOOTER_NOTE} 2026년 9월 28일에 검토됨.</p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/ko/" className="text-circus-red hover:opacity-80">
              ← 한국어 홈 (KO)
            </Link>
            <Link href="/faq" className="text-faint-paper hover:text-paper">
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
