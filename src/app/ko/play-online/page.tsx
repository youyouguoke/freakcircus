import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import QuickPeek from "@/components/QuickPeek";
import { KO_FOOTER_NOTE } from "@/i18n/ko";
import {
  CURRENT_VERSION,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  ITCH_IO_URL,
  LAST_VERIFIED_LABEL,
  PLAYTIME_VALUE,
  RELEASED_DAYS,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "The Freak Circus 플레이 위치 — itch.io 공식 소스 | Freak Circus Hub",
  description:
    "itch.io 공식 소스에서 The Freak Circus 를 플레이하세요. 현재 빌드, 플랫폼, 콘텐츠 상태, 보안 참고 사항 및 스포일러 주의 가이드.",
  keywords: [
    "The Freak Circus",
    "온라인 플레이",
    "공식 소스",
    "itch.io",
    "호러 비주얼 노벨",
    "브라우저 게임",
  ],
  openGraph: {
    title: "The Freak Circus 플레이 위치 — itch.io 공식 소스",
    description:
      "The Freak Circus 의 현재 빌드, 플랫폼, 콘텐츠 상태, 보안 참고 사항 및 시작 가이드.",
    type: "website",
    url: "https://freak-circus.com/ko/play-online",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Freak Circus 플레이 위치 — itch.io 공식 소스",
    description: "현재 빌드, 플랫폼, 콘텐츠 상태 및 보안 참고 사항.",
  },
  alternates: {
    canonical: "https://freak-circus.com/ko/play-online",
  },
};

export default function KoPlayOnline() {
  return (
    <main className="min-h-screen">
      <Navigation />

      <section className="bg-surface min-h-[60vh] flex flex-col justify-center py-16 px-4 md:px-16 relative overflow-hidden">
        <div className="max-w-4xl mx-auto w-full relative z-10">
          <div className="font-[JetBrains_Mono] text-xs text-primary mb-4 uppercase tracking-widest">
            {CURRENT_VERSION} | 최종 확인: {LAST_VERIFIED_LABEL}
          </div>
          <h1 className="font-[Creepster] text-5xl md:text-7xl text-primary mb-6 leading-none">
            The Freak Circus 온라인 플레이
          </h1>
          <p className="text-on-surface-variant text-lg max-w-2xl mb-8">
            공식 데모를 브라우저에서 바로 플레이하세요. 다운로드 불필요. 심리 호러 및 불온한 나레이티브 콘텐츠로 인해 18+ 등급.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href={ITCH_IO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-4 bg-primary text-surface font-[JetBrains_Mono] text-sm uppercase hover:bg-primary/90 transition-colors"
            >
              공식 데모 플레이 →
            </a>
            <Link
              href="/ko/download"
              className="inline-block px-8 py-4 border border-primary text-primary font-[JetBrains_Mono] text-sm uppercase hover:bg-primary hover:text-surface transition-colors"
            >
              게임 다운로드
            </Link>
            <Link
              href="/ko/android-installation"
              className="inline-block px-8 py-4 border border-primary text-primary font-[JetBrains_Mono] text-sm uppercase hover:bg-primary hover:text-surface transition-colors"
            >
              Android 설치
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            게임 정보
          </h2>
          <p className="text-on-surface-variant text-sm leading-relaxed mb-4">
            The Freak Circus 는 보여주는 것보다 숨기는 것이 더 많은 심리 호러 18+ 비주얼 노벨입니다. 현재 출시된 콘텐츠는 {RELEASED_DAYS.join(" 및 ")} 를 포함하고 3일차는 계획 중입니다. 게임은 선택지 중심 씬을 사용하며, 커뮤니티 보고는 리플레이 인식 같은 특정 동작을 암시하지만 구체적인 기술적 메커니즘은 아직 검증되지 않았습니다.
          </p>
          <p className="text-on-surface-variant text-sm leading-relaxed mb-4">
            현재 빌드는 성숙한 테마로 인해 18+로 분류되며, 심리 호러와 불온한 나레이티브 콘텐츠를 포함합니다. 루트 구조는 아직 문서화 중입니다; 루트 완료에 대한 구체적인 주장은 해당 가이드 페이지에서 확인되지 않는 한 커뮤니티 보고로 취급하세요.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
            <div className="bg-surface-container border border-outline/20 p-4 text-center">
              <div className="font-[Creepster] text-2xl text-primary">무료</div>
              <div className="font-[JetBrains_Mono] text-xs text-on-surface-variant">가격</div>
            </div>
            <div className="bg-surface-container border border-outline/20 p-4 text-center">
              <div className="font-[Creepster] text-2xl text-primary">{PLAYTIME_VALUE}</div>
              <div className="font-[JetBrains_Mono] text-xs text-on-surface-variant">데모 분량(커뮤니티)</div>
            </div>
            <div className="bg-surface-container border border-outline/20 p-4 text-center">
              <div className="font-[Creepster] text-2xl text-primary">브라우저</div>
              <div className="font-[JetBrains_Mono] text-xs text-on-surface-variant">플랫폼</div>
            </div>
            <div className="bg-surface-container border border-outline/20 p-4 text-center">
              <div className="font-[Creepster] text-2xl text-primary">18+</div>
              <div className="font-[JetBrains_Mono] text-xs text-on-surface-variant">등급</div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            플레이 방법
          </h2>
          <div className="space-y-6">
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">
                1. 루트 선택
              </h3>
              <p className="text-on-surface-variant text-sm">
                피에로 루트부터 시작하세요 — 신규 플레이어에게 가장 접근하기 쉽고 대화 선택지 시스템과 comfort/confess(위로/고백) 역학을 포함한 핵심 메커니즘을 소개합니다. 데모에는 할리퀸 루트의 부분 접근도 포함됩니다.
              </p>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">
                2. 대화 선택지
              </h3>
              <p className="text-on-surface-variant text-sm">
                게임은 캐릭터 간 관계와 루트 결말에 영향을 주는 대화 선택지를 제시합니다. 일부 옵션은 여러 번 플레이한 후에야 나타납니다. 게임이 플레이 기록을 기록하는 것처럼 보이지만 구체적인 기술적 세부사항은 독립적으로 검증되지 않았습니다.
              </p>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">
                3. 숨겨진 콘텐츠 발견
              </h3>
              <p className="text-on-surface-variant text-sm">
                The Freak Circus 는 반복 플레이를 보답합니다. 커뮤니티 보고는 캐릭터가 이전 선택을 언급할 수 있다고 암시합니다. 데모에는 1일차와 2일차 콘텐츠가 포함되어 있으며 확인된 엔딩이 {ENDINGS_CONFIRMED} 개 있습니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            조작
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-3">
                키보드
              </h3>
              <div className="space-y-2 text-sm text-on-surface-variant">
                <div className="flex justify-between">
                  <span>텍스트 진행</span>
                  <span className="font-[JetBrains_Mono] text-primary">Space / Enter</span>
                </div>
                <div className="flex justify-between">
                  <span>선택지 선택</span>
                  <span className="font-[JetBrains_Mono] text-primary">1 / 2 / 3 / 4</span>
                </div>
                <div className="flex justify-between">
                  <span>자동 모드</span>
                  <span className="font-[JetBrains_Mono] text-primary">A</span>
                </div>
                <div className="flex justify-between">
                  <span>빠른 진행 모드</span>
                  <span className="font-[JetBrains_Mono] text-primary">Ctrl</span>
                </div>
                <div className="flex justify-between">
                  <span>저장 / 불러오기</span>
                  <span className="font-[JetBrains_Mono] text-primary">S / L</span>
                </div>
              </div>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-3">
                마우스 / 터치
              </h3>
              <div className="space-y-2 text-sm text-on-surface-variant">
                <div className="flex justify-between">
                  <span>텍스트 진행</span>
                  <span className="font-[JetBrains_Mono] text-primary">클릭 / 터치</span>
                </div>
                <div className="flex justify-between">
                  <span>선택지 선택</span>
                  <span className="font-[JetBrains_Mono] text-primary">옵션 클릭</span>
                </div>
                <div className="flex justify-between">
                  <span>메뉴 열기</span>
                  <span className="font-[JetBrains_Mono] text-primary">오른쪽 클릭</span>
                </div>
                <div className="flex justify-between">
                  <span>히스토리 스크롤</span>
                  <span className="font-[JetBrains_Mono] text-primary">마우스 휠</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            데모 분량
          </h2>
          <p className="text-on-surface-variant text-sm leading-relaxed mb-6">
            커뮤니티 플레이어는 {RELEASED_DAYS.join(" 및 ")} 합쳐 약 {PLAYTIME_VALUE} 를 보고합니다. 현재 빌드에는 확인된 엔딩이 {ENDINGS_CONFIRMED} 개 있습니다(&quot;Missing&quot;). 개발자는 계획된 엔딩 {ENDINGS_PLANNED} 개를 명시했지만 아직 구현되지 않았습니다.
          </p>
          <div className="bg-surface-container border border-outline/20 p-6">
            <div className="font-[JetBrains_Mono] text-xs text-primary mb-2">데모 콘텐츠</div>
            <ul className="space-y-2 text-sm text-on-surface-variant">
              <li>• 1일차 및 2일차 콘텐츠</li>
              <li>• 피에로와 할리퀸 루트</li>
              <li>• 확인된 엔딩 {ENDINGS_CONFIRMED} 개(&quot;Missing&quot;)</li>
              <li>• 콜롬비나 전설(배경 스토리, 플레이 불가)</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            플레이 또는 다운로드
          </h2>
          <p className="text-on-surface-variant text-sm mb-8">
            데모를 즐길 방식을 선택하세요. 브라우저 버전은 즉시 작동하고 다운로드 버전은 PC, Mac, Linux, Android에서 오프라인 플레이를 가능하게 합니다. 둘 다 오직 itch.io 공식 채널로만 제공됩니다: 제3자 미러는 존재하지 않으며, '완전판'이나 제3자 APK를 제공하는 사이트는 구 버전, 변조 버전 또는 악성코드를 포함할 수 있습니다.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">
                브라우저에서 플레이
              </h3>
              <p className="text-on-surface-variant text-sm mb-4">
                다운로드 불필요. 진행 상황은 브라우저에 자동 저장됩니다.
              </p>
              <a
                href={ITCH_IO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary font-[JetBrains_Mono] text-xs uppercase hover:underline"
              >
                온라인 플레이 →
              </a>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">
                다운로드
              </h3>
              <p className="text-on-surface-variant text-sm mb-4">
                itch.io 공식 페이지에서 Windows, macOS 또는 Linux용 데모를 받으세요.
              </p>
              <Link href="/ko/download" className="text-primary font-[JetBrains_Mono] text-xs uppercase hover:underline">
                다운로드 가이드 →
              </Link>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">
                Android
              </h3>
              <p className="text-on-surface-variant text-sm mb-4">
                Android에 APK 설치. 단계별 설정과 알려진 문제 포함.
              </p>
              <Link href="/ko/android-installation" className="text-primary font-[JetBrains_Mono] text-xs uppercase hover:underline">
                Android에 설치 →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            관련 가이드
          </h2>
          <p className="text-on-surface-variant text-sm mb-8">
            데모 플레이 후 이 가이드를 살펴 숨겨진 콘텐츠를 발견하고 완전한 경험을 준비하세요.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">
                엔딩
              </h3>
              <p className="text-on-surface-variant text-sm mb-4">
                해금 조건이 포함된 모든 확인된 엔딩. 데모에는 최종 버전에서 완전히 해금되는 엔딩의 프리뷰가 포함됩니다.
              </p>
              <Link href="/ko/endings" className="text-primary font-[JetBrains_Mono] text-xs uppercase hover:underline">
                엔딩 보기 →
              </Link>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">
                캐릭터
              </h3>
              <p className="text-on-surface-variant text-sm mb-4">
                5명의 주요 캐릭터를 만나보세요: Pierrot, Harlequin, The Doctor, Jester, Ticket Taker. Columbina는 배경 스토리상 사망한 캐릭터입니다.
              </p>
              <Link href="/ko/characters" className="text-primary font-[JetBrains_Mono] text-xs uppercase hover:underline">
                캐릭터 살펴기 →
              </Link>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">
                워크스루
              </h3>
              <p className="text-on-surface-variant text-sm mb-4">
                각 캐릭터의 단계별 루트 가이드. 완벽한 정렬 가이드, 숨겨진 트리거 위치, 선택지 매핑.
              </p>
              <Link href="/ko/walkthroughs" className="text-primary font-[JetBrains_Mono] text-xs uppercase hover:underline">
                워크스루 보기 →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">
            서커스에 들어갈 준비가 되셨나요?
          </h2>
          <p className="text-on-surface-variant text-sm mb-8 max-w-2xl mx-auto">
            데모는 무료이며 브라우저에서 바로 작동합니다. 계정이 필요하지 않습니다. 진행 상황은 자동으로 저장됩니다. 오직 itch.io 공식 채널로만 플레이하세요.
          </p>
          <a
            href={ITCH_IO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-4 bg-primary text-surface font-[JetBrains_Mono] text-sm uppercase hover:bg-primary/90 transition-colors"
          >
            공식 데모 플레이 →
          </a>
        </div>
      </section>

      <section className="bg-surface py-10 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto border border-outline/20 bg-surface-container p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-on-surface-variant text-xs leading-relaxed">
            {KO_FOOTER_NOTE} 2026년 10월 18일에 검토됨.
          </p>
          <div className="flex gap-5 font-[JetBrains_Mono] text-xs uppercase tracking-widest">
            <Link href="/ko/" className="text-primary hover:opacity-80">
              ← /KO/ 한국어 홈으로 돌아가기
            </Link>
            <Link href="/play-online" className="text-on-surface-variant hover:text-primary">
              ENGLISH VERSION
            </Link>
          </div>
        </div>
      </section>

      <QuickPeek theme="surface" />

      <ContinueExploring lang="ko" />
      <Footer />
    </main>
  );
}
