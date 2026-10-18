import { Metadata } from "next";
import Link from "next/link";
import { CURRENT_VERSION, LAST_VERIFIED_LABEL } from "@/lib/site-facts";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { KO_FOOTER_NOTE } from "@/i18n/ko";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Freak Circus Hub 에 기여하기 | 이론, 가이드, 커뮤니티 수정",
  description:
    "The Freak Circus 아카이브 확장에 도움을 주세요. 이론 제출, 가이드 수정, 숨겨진 발견 공유, 워크스루 기고를 받습니다. 커뮤니티가 서커스를 살아있게 합니다.",
  keywords: [
    "The Freak Circus 기여",
    "The Freak Circus 커뮤니티",
    "이론 제출",
    "팬 이론",
    "The Freak Circus wiki",
    "The Freak Circus 수정",
    "커뮤니티 가이드",
  ],
  openGraph: {
    title: "Freak Circus Hub 에 기여하기",
    description:
      "이론을 제출하고, 가이드를 수정하고, 숨겨진 발견을 공유하세요. 커뮤니티가 서커스를 살아있게 합니다.",
    type: "website",
    url: "https://freak-circus.com/ko/contribute",
    siteName: "Freak Circus Hub",
  },
  alternates: {
    canonical: "https://freak-circus.com/ko/contribute",
  },
};

const contributionTypes = [
  {
    icon: "🧩",
    title: "이론 제출",
    description:
      "서커스 로어, 캐릭터 간 연결, 숨겨진 의미에 대한 이론이 있나요? 잘 조사된 팬 이론을 전체 크레딧과 함께 게재합니다.",
    examples: [
      "콜롬비나와 '서커스 첫 번째 화재'의 연결",
      "닥터의 진짜 정체에 대한 이론",
      "왜 피에로는 주기 사이를 기억하는가",
    ],
    link: "/ko/theories",
  },
  {
    icon: "📝",
    title: "가이드 수정",
    description:
      "워크스루, 엔딩 조건, 캐릭터 분석에서 오류를 찾으셨나요? 아카이브의 정확성을 유지하는 데 도움을 주세요.",
    examples: [
      "대화 선택지 목록의 오류",
      "엔딩 해금 조건 업데이트",
      "누락된 숨겨진 트리거",
    ],
    link: "/ko/walkthroughs",
  },
  {
    icon: "🔍",
    title: "발견 공유",
    description:
      "게임 파일에서 숨겨진 것, 새로운 비밀, 문서화되지 않은 인터랙션을 찾으셨나요? 검증 후 크레딧과 함께 추가합니다.",
    examples: [
      "현재 버전에서 발견된 새로운 숨겨진 대사",
      "게임 파일에서 발견된 미사용 스프라이트",
      "새로 발견된 엔딩 조건",
    ],
    link: "/ko/lore",
  },
  {
    icon: "📖",
    title: "워크스루 작성",
    description:
      "특정 루트를 자세히 아시나요? 아직 다루지 않은 캐릭터 루트의 일차별 워크스루를 기고해 주세요.",
    examples: [
      "콜롬비나 전설 문서화",
      "닥터의 숨겨진 파일 가이드",
      "티켓 테이커 루트에 대한 추측",
    ],
    link: "/ko/walkthroughs",
  },
];

const communityStats = [
  { label: "커뮤니티 이론", value: "25+" },
  { label: "엔딩 변형", value: "14" },
  { label: "캐릭터 루트", value: "8+" },
  { label: "숨겨진 비밀", value: "40+" },
];

export default function KoContributePage() {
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
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">제출</span>
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">검증</span>
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">크레딧</span>
          </div>
          <h1 className="font-[Creepster] text-4xl md:text-6xl text-primary mb-6">
            서커스는 당신을 필요로 합니다
          </h1>
          <p className="text-on-surface-variant text-lg max-w-2xl mb-8">
            Freak Circus Hub 는 커뮤니티가 유지합니다. 모든 이론, 수정, 발견은 당신 같은 플레이어에게서 옵니다. 발견을 제출하고 아카이브에서 크레딧을 받으세요.
          </p>
          <div className="flex flex-wrap gap-8 mb-8">
            {communityStats.map((stat) => (
              <div key={stat.label}>
                <div className="font-[Creepster] text-2xl text-primary">{stat.value}</div>
                <div className="font-[JetBrains_Mono] text-xs text-on-surface-variant">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contribution Types */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">기여 방법</h2>
          <p className="text-on-surface-variant text-sm mb-10 max-w-2xl">
            기여 유형을 선택하세요. 모든 제안은 검토되며 크레딧이 부여됩니다.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {contributionTypes.map((type) => (
              <div key={type.title} className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
                <div className="flex items-start gap-4 mb-4">
                  <span className="text-3xl">{type.icon}</span>
                  <div>
                    <h3 className="font-[Epilogue] text-xl font-bold text-foreground">{type.title}</h3>
                    <p className="text-on-surface-variant text-sm mt-1">{type.description}</p>
                  </div>
                </div>
                <div className="mb-4">
                  <div className="font-[JetBrains_Mono] text-xs text-primary mb-2">예시</div>
                  <ul className="space-y-1">
                    {type.examples.map((ex) => (
                      <li key={ex} className="text-on-surface-variant text-sm flex items-start gap-2">
                        <span className="text-primary mt-1">›</span>
                        {ex}
                      </li>
                    ))}
                  </ul>
                </div>
                <Link href={type.link} className="font-[JetBrains_Mono] text-xs text-primary hover:underline">
                  관련 페이지 보기 →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Submission Guidelines */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">제출 가이드라인</h2>
          <div className="space-y-6">
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">필요한 증거</h3>
              <p className="text-on-surface-variant text-sm">
                모든 제안에는 증거가 포함되어야 합니다: 스크린샷, 게임 파일 데이터, 영상 타임스탬프, 재현 가능한 단계. 검증되지 않은 주장은 '조사 중'으로 표시되며 발견자에게 전체 크레딧이 부여됩니다.
              </p>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">크레딧 및 귀속</h3>
              <p className="text-on-surface-variant text-sm">
                기여자는 해당 페이지에 이름(또는 닉네임)으로 크레딧됩니다. 중요한 발견은 커뮤니티 발견 섹션에 특집됩니다. 발견에 대한 소유권은 기여자에게 완전히 남습니다.
              </p>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">경고 없는 스포일러 없음</h3>
              <p className="text-on-surface-variant text-sm">
                엔딩 세부사항, 비밀 조건, 플롯 반전은 모두 스포일러 경고와 함께 제공되어야 합니다. 처음 플레이하는 사람을 보호하면서 완벽주의자를 위해 모든 것을 문서화합니다.
              </p>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">게임 버전</h3>
              <p className="text-on-surface-variant text-sm">
                발견을 보고할 때 항상 게임 버전을 명시하세요. 콘텐츠는 업데이트로 바뀔 수 있습니다. 현재 확인된 버전: {CURRENT_VERSION} (최종 확인: {LAST_VERIFIED_LABEL}).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Submit CTA */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">제출할 준비가 되셨나요?</h2>
          <p className="text-on-surface-variant mb-8 max-w-xl mx-auto">
            발견, 이론 또는 수정을 우리 팀에 이메일로 본문 주세요. 모든 제안을 48시간 이내에 검토합니다.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="mailto:hello@freak-circus.com?subject=Community Submission: [Your Topic]"
              className="px-8 py-4 bg-primary text-surface font-[JetBrains_Mono] text-sm uppercase hover:bg-primary/90 transition-colors border-2 border-primary shadow-[4px_4px_0px_#000]"
            >
              이메일로 제출하기
            </a>
            <Link
              href="/ko/faq"
              className="px-8 py-4 border border-outline/30 text-on-surface-variant hover:border-primary hover:text-primary transition-colors font-[JetBrains_Mono] text-sm uppercase"
            >
              FAQ 읽기
            </Link>
          </div>
        </div>
      </section>

      {/* Community Links */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">커뮤니티 참여</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">Reddit</h3>
              <p className="text-on-surface-variant text-sm mb-4">
                r/visualnovels 와 r/horrorgaming 의 토론에 참여하세요. 당신의 이론과 발견을 커뮤니티와 공유하세요.
              </p>
              <span className="font-[JetBrains_Mono] text-xs text-primary">r/visualnovels · r/horrorgaming</span>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">Tumblr</h3>
              <p className="text-on-surface-variant text-sm mb-4">
                #freakcircus 와 #the-freak-circus 를 팔로우하여 팬아트, 이론, 커뮤니티 콘텐츠를 확인하세요.
              </p>
              <span className="font-[JetBrains_Mono] text-xs text-primary">#freakcircus · #visualnovel</span>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">YouTube</h3>
              <p className="text-on-surface-variant text-sm mb-4">
                플레이 영상, 이론 영상, 엔딩 모음을 시청하세요. 직접 만들고 아카이브에 링크하세요.
              </p>
              <span className="font-[JetBrains_Mono] text-xs text-primary">Let&apos;s Play · 이론 영상</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer bar */}
      <section className="bg-surface py-12 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <div className="border border-outline/20 p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
            <p className="text-on-surface-variant text-xs leading-relaxed">
              {KO_FOOTER_NOTE} 2026년 10월 18일에 검토됨.
            </p>
            <div className="flex gap-5 font-[JetBrains_Mono] text-xs tracking-widest">
              <Link href="/ko/" className="text-primary hover:underline">
                ← /KO/ 로 돌아가기
              </Link>
              <Link href="/contribute" className="text-on-surface-variant hover:text-primary">
                ENGLISH VERSION →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ContinueExploring lang="ko" />
      <Footer />
    </main>
  );
}
