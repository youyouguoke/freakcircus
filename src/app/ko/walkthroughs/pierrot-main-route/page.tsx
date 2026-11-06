import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import UnverifiedBanner from "@/components/UnverifiedBanner";
import { KO_FOOTER_NOTE } from "@/i18n/ko";
import {
  CHARACTERS_COUNT,
  CURRENT_VERSION,
  ENDING_REGISTRY,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  LAST_VERIFIED_LABEL,
  MAIN_CHARACTERS,
  PIERROT_ARCHETYPE,
  PIERROT_DESCRIPTION,
  PLANNED_ENDINGS_LIST,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

const pierrotEnding = ENDING_REGISTRY.find((e) => e.id === "pierrot-ending");
const missingEnding = ENDING_REGISTRY.find((e) => e.id === "missing");

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Pierrot 루트 가이드 — 커뮤니티 공략 | The Freak Circus 한국어",
  description: `The Freak Circus의 Pierrot 루트 커뮤니티 가이드(${CURRENT_VERSION}). Pierrot 자신의 엔딩은 개발자가 계획으로 올려 두었지만 아직 구현되지 않았습니다 — 현재 빌드에는 확인된 엔딩이 ${ENDINGS_CONFIRMED}개뿐입니다(&quot;Missing&quot;).`,
  keywords: [
    "Pierrot 루트 공략",
    "Pierrot 워크스루",
    "The Freak Circus Pierrot",
  ],
  alternates: {
    canonical: "https://freak-circus.com/ko/walkthroughs/pierrot-main-route",
  },
  openGraph: {
    title: "Pierrot 루트 가이드 — 커뮤니티 공략 | The Freak Circus 한국어",
    description:
      `The Freak Circus의 Pierrot 루트 커뮤니티 가이드. Pierrot의 엔딩은 계획되었지만 ${CURRENT_VERSION}에서 아직 구현되지 않았습니다 — 확인된 것은 &quot;Missing&quot;뿐입니다.`,
    type: "website",
    url: "https://freak-circus.com/ko/walkthroughs/pierrot-main-route",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pierrot 루트 가이드 — 커뮤니티 공략 | The Freak Circus 한국어",
    description:
      "The Freak Circus의 Pierrot 루트 커뮤니티 가이드. Pierrot의 엔딩은 계획됨, 아직 미구현 — 확인된 것은 &quot;Missing&quot;뿐.",
  },
};

export default function KoPierrotMainRoutePage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />
      <article className="py-16 px-4 md:px-16">
        <div className="max-w-4xl mx-auto">
          <div className="font-mono text-xs text-on-surface-variant mb-4">
            ROUTE_GUIDE // PIERROT
          </div>
          <h1 className="font-display text-4xl md:text-6xl text-primary mb-4 uppercase">
            Pierrot 루트
          </h1>
          <p className="text-on-surface-variant text-lg mb-4">
            우울한 광대 — The Freak Circus의 {CHARACTERS_COUNT}명의 주요 캐릭터 중 한 명.
          </p>

          {/* 현재 빌드 상태 — ENDING_REGISTRY 기준 */}
          <div className="glass-card p-4 border-l-4 border-l-primary mb-6">
            <p className="text-on-surface-variant text-sm">
              <strong className="text-primary">현재 빌드 ({CURRENT_VERSION}):</strong> 게임에 존재하는
              엔딩은 {ENDINGS_CONFIRMED}개뿐입니다 — &quot;{missingEnding?.name}&quot;(1일차, 배드
              엔딩). Pierrot 자신의 엔딩은 개발자가 <strong>계획으로 올려 두었지만 아직
              구현되지 않았습니다</strong>. 자세한 내용은{" "}
              <Link href="/ko/endings" className="text-primary hover:underline">
                엔딩 페이지
              </Link>
              또는{" "}
              <Link href="/ko/day-3" className="text-primary hover:underline">
                다음에 출시될 내용
              </Link>
              을 참조하세요.
            </p>
          </div>

          <UnverifiedBanner level="medium" />

          <div className="space-y-12 mt-8">
            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">개요</h2>
              <p className="text-on-surface-variant text-sm">
                Pierrot은 The Freak Circus의 {CHARACTERS_COUNT}명의 주요 캐릭터 중 한 명입니다(
                {MAIN_CHARACTERS.join(", ")}). 그의 아키타입은 &quot;{PIERROT_ARCHETYPE}&quot; —{" "}
                {PIERROT_DESCRIPTION} 개발자는 공식 itch.io 페이지에서 &quot;{pierrotEnding?.name}
                &quot;을 {ENDINGS_PLANNED}개의 계획된 엔딩 중 하나로 올려 두었기 때문에, 커뮤니티
                가이드는 Pierrot을 두 개의 주요 캐릭터 경로 중 하나(다른 하나는 Harlequin)로
                취급합니다. 참고: 일자 기반의 캐릭터 분기 루트 구조는 공식이지만, 정확한 분기
                배치는 개발자가 공식적으로 밝히지 않았습니다.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">우리가 아는 것 (검증됨)</h2>
              <ul className="space-y-3 text-on-surface-variant text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>
                    Pierrot은 게임의 {CHARACTERS_COUNT}명의 주요 캐릭터 중 한 명입니다(출처: 공식
                    사이트/itch.io)
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>
                    공식 아키타입은 &quot;{PIERROT_ARCHETYPE}&quot; — &quot;quiet, watchful, and deeply
                    possessive&quot;(조용하고, 경계하며, 깊이 집착하는)(출처: thefreakcircus.my)
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>
                    개발자는 공식 itch.io 페이지에서 &quot;{pierrotEnding?.name}&quot;을 계획(PLANNED)으로
                    올려 두었습니다 — 현재 빌드에는 구현되지 않았습니다
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>
                    {CURRENT_VERSION}에서 존재가 확인된 유일한 엔딩은 &quot;{missingEnding?.name}
                    &quot;({missingEnding?.day}, 배드 엔딩)이며, 엔딩 레지스트리는 이를 Pierrot이
                    아닌 Harlequin에 연결합니다
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>
                    그는 1일차 이야기에서 Harlequin과 함께 등장합니다(출처: 공식 데브로그 &quot;Almost
                    there!&quot;, 2025년 11월)
                  </span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">계획된 엔딩 (아직 미구현)</h2>
              <div className="glass-card p-6 border-l-4 border-l-yellow-500">
                <p className="text-on-surface/60 text-sm mb-4">
                  공식 itch.io 페이지는 &quot;What is planned?&quot; 아래 {ENDINGS_PLANNED}개의 계획된
                  엔딩을 올려 두고 있습니다. 이 중 어느 것도 현재 {CURRENT_VERSION} 빌드에는
                  포함되어 있지 않습니다 — 개발자는 스크립트가 아직 작업 중이라고 밝혔습니다.
                </p>
                <ul className="space-y-2 text-on-surface/50 text-sm">
                  {PLANNED_ENDINGS_LIST.map((name) => (
                    <li key={name}>• {name} — 계획됨</li>
                  ))}
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">커뮤니티 보고 (미검증)</h2>
              <div className="glass-card p-6 border-l-4 border-l-yellow-500">
                <p className="text-on-surface/60 text-sm mb-4">
                  다음 세부 사항은 커뮤니티 멤버들의 보고를 바탕으로 하며 독립적으로
                  검증되지 않았습니다. 특정 대화 선택지, 씬 이름, 메커니즘은 정확하지
                  않을 수 있습니다.
                </p>
                <ul className="space-y-2 text-on-surface/50 text-sm">
                  <li>• 커뮤니티 멤버들은 Pierrot과 Harlequin의 관계에 배경을 제공한다는 2일차의 Columbina 전설이 담긴 씬을 묘사합니다 — 공식 확인 없음</li>
                  <li>• 일부 플레이어는 1일차에 &quot;comfort&quot;(위로) vs &quot;confess&quot;(고백) 유형의 선택지가 있다고 보고합니다</li>
                  <li>• 보고에 따른 2일차에는 Pierrot이 출연하는 텐트 기반 씬이 포함됩니다</li>
                  <li>• 결정 지점과 분기 경로의 정확한 수는 알려져 있지 않습니다</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">팁</h2>
              <div className="glass-card p-6">
                <ul className="space-y-3 text-on-surface/60 text-sm">
                  <li>• 세이브 파일을 보관하세요 — 개발자는 Pierrot의 엔딩을 계획으로 올려 두었으므로, 향후 빌드에서 분기가 달라질 수 있습니다</li>
                  <li>• 현재 빌드에는 1일차와 2일차만 포함되어 있습니다; 그 이상은 계획되었을 뿐 플레이할 수 없습니다</li>
                  <li>• 유일하게 확인된 엔딩(&quot;Missing&quot;, 1일차)을 보고 싶다면 커뮤니티 보고 기준 트리거는 엔딩 페이지에서 확인하세요</li>
                  <li>• 선택지 하나하나의 상세 공략은 신중하게 접근하세요 — 일자 구조를 넘어서는 루트 메커니즘은 커뮤니티 보고에 기반합니다</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">출처</h2>
              <div className="text-on-surface/40 text-xs space-y-1">
                <p>• 공식 itch.io 페이지 (Garula) — {CURRENT_VERSION} 빌드 상태, 확인된 엔딩 1개, 계획된 엔딩 {ENDINGS_PLANNED}개</p>
                <p>• 공식 데브로그 &quot;Almost there!&quot; (2025년 11월) — 1일차 이야기에서 Pierrot과 Harlequin의 등장</p>
                <p>• 커뮤니티 플레이어 보고 — 미검증 루트 세부 사항(대화 선택지, 텐트 씬)</p>
                <p>• 마지막 검증: {LAST_VERIFIED_LABEL}</p>
              </div>
            </section>
          </div>

          <div className="mt-12 flex gap-4">
            <Link href="/ko/walkthroughs" className="font-mono text-xs text-primary uppercase hover:underline">
              ← 공략 허브로 돌아가기
            </Link>
            <Link href="/ko/characters/pierrot" className="font-mono text-xs text-secondary uppercase hover:underline">
              Pierrot 캐릭터 페이지 →
            </Link>
          </div>

          <div className="border border-dark-border p-5 mt-12 flex flex-col md:flex-row md:items-center gap-4 justify-between">
            <p className="text-faint-paper text-xs leading-relaxed">
              {KO_FOOTER_NOTE} 2026년 10월 12일에 검토됨.
            </p>
            <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
              <Link href="/ko/" className="text-circus-red hover:opacity-80">
                ← 한국어 홈 /KO/ 으로 돌아가기
              </Link>
              <Link href="/walkthroughs/pierrot-main-route" className="text-faint-paper hover:text-paper">
                ENGLISH VERSION
              </Link>
            </div>
          </div>
        </div>
      </article>
      <ContinueExploring lang="ko" />
      <Footer />
    </main>
  );
}
