import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import { KO_FOOTER_NOTE } from "@/i18n/ko";
import { ITCH_IO_URL, currentBuildSummary, ENDING_REGISTRY } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

const MISSING_ENDING = ENDING_REGISTRY.find((e) => e.id === "missing");

export const metadata: Metadata = {
  title: "Day 1 공략 | Freak Circus — 피에로와의 만남, 카페, 서커스",
  description:
    "The Freak Circus Day 1 공략: 거리에서 피에로와의 만남, 카페 씬, 서커스 입장과 Day 1의 결말. 공식 출처와 커뮤니티 보고를 바탕으로 정리했습니다.",
  keywords: [
    "The Freak Circus Day 1",
    "Day 1 공략",
    "피에로 만남",
    "카페 씬",
    "서커스 입장",
    "첫날 가이드",
  ],
  openGraph: {
    title: "Day 1 공략 | Freak Circus — 피에로와의 만남, 카페, 서커스",
    description:
      "The Freak Circus Day 1 공략: 거리에서 피에로와의 만남, 카페 씬, 서커스 입장.",
    type: "article",
    url: "https://freak-circus.com/ko/walkthroughs/day-1",
    siteName: "Freak Circus Hub",
  },
  alternates: {
    canonical: "https://freak-circus.com/ko/walkthroughs/day-1",
  },
};

export default function KoDay1Page() {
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
            Day 1 공략
          </h1>
          <p className="text-on-surface-variant text-lg max-w-2xl mb-8">
            The Freak Circus의 Day 1 — 플레이어와 피에로의 첫 만남, 카페 씬,
            그리고 그의 집착의 시작. itch.io 공식 설명과 커뮤니티 보고를
            바탕으로 정리했습니다.
          </p>
          <div className="bg-surface-container border-2 border-primary/40 p-6 max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="font-[JetBrains_Mono] text-xs text-primary">빠른 답변</span>
            </div>
            <p className="text-foreground text-lg font-bold mb-2">
              Day 1은 피에로를 만나는 것에 관한 이야기입니다 — 그리고 확인된 엔딩이 하나 있습니다: &quot;Missing&quot;.
            </p>
            <p className="text-on-surface-variant text-sm mb-2">
              Day 1의 핵심은 출근 길에 피에로와의 첫 만남입니다 — 공식 itch.io 설명에 따를면
              그의 집착이 시작되는 지점입니다. 사이트의 엔딩 레지스트리에 따를면 Day 1의
              유일하게 확인된 엔딩은 배드 엔딩 &quot;Missing&quot;으로, 오프닝 대결에서
              &quot;do nothing&quot;(아무것도 하지 않기)을 선택하면 트리거됩니다.
            </p>
            <p className="text-on-surface-variant text-xs">
              {currentBuildSummary()} Day 3 상태는{" "}
              <Link href="/ko/day-3" className="text-primary hover:underline">
                Day 3 릴리스 트래커
              </Link>
              를 참조하세요.
            </p>
          </div>
        </div>
      </section>

      {/* Verification Sources */}
      <section className="bg-surface py-8 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <p className="text-on-surface-variant text-xs leading-relaxed">
            <strong>출처:</strong> {ITCH_IO_URL} (공식 itch.io 페이지) · 공식 데브로그 &quot;Almost there!&quot; (2025년 11월) · &quot;Missing&quot; 트리거를 묘사하는 두 개의 독립적인 커뮤니티 워크스루 · 다수의 독립 플레이어 보고. 마지막 검증: 2026년 11월, 사이트 팩트 레지스트리 대조(출처 확인일 2026-09-18).
          </p>
          <p className="text-on-surface-variant text-xs leading-relaxed mt-2">
            Day 1의 핵심 흐름(출근 길에 피에로와 만남, 그의 집착의 시작, 무대 위 라이벌로서의 할리퀸)은 공식 itch.io 설명으로 확인됩니다. &quot;Missing&quot; 엔딩과 그 &quot;do nothing&quot; 트리거는 공식 데브로그와 두 개의 독립적인 커뮤니티 워크스루로 확인됩니다. 그 외의 씬 세부 사항과 대화 옵션은 커뮤니티 보고에서 가져온 것으로, 게임 파일과 한 줄씩 대조 검증되지는 않았습니다.
          </p>
        </div>
      </section>

      {/* Verified Core */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">
            ✓ 확인됨 — 공식 핵심
          </h2>
          <div className="bg-surface-container border border-primary/20 p-6 mb-6">
            <h3 className="font-[JetBrains_Mono] text-xs text-primary uppercase tracking-wider mb-3">
              itch.io 공식 설명
            </h3>
            <blockquote className="text-on-surface-variant text-sm leading-relaxed border-l-2 border-primary/40 pl-4 mb-4">
              &quot;You work at a café, and one day, on your way to work, fate leads you to cross paths with Pierrot. That&apos;s when his obsession begins. But he&apos;s not alone, his stage rival decides to join the game...&quot;
            </blockquote>
            <p className="text-on-surface-variant text-sm leading-relaxed border-l-2 border-primary/40 pl-4 mb-4">
              번역: «당신은 카페에서 일합니다. 어느 날 출근 길에 운이 당신을
              피에로와 마주치게 합니다. 그리고 그의 집착이 시작됩니다. 하지만
              그는 혼자가 아닙니다. 그의 무대 위 라이벌이 게임에 뛰어들기로
              결심합니다…»
            </p>
            <p className="text-on-surface-variant text-xs">
              출처: {ITCH_IO_URL}
            </p>
          </div>
          <div className="bg-surface-container border border-primary/20 p-6">
            <h3 className="font-[JetBrains_Mono] text-xs text-primary uppercase tracking-wider mb-3">
              공식 데브로그 — &quot;Missing&quot; 엔딩
            </h3>
            <blockquote className="text-on-surface-variant text-sm leading-relaxed border-l-2 border-primary/40 pl-4 mb-4">
              &quot;Alongside Pierrot and Harlequin, this update will properly introduce you to Ticket Taker, Jester, and the Doctor — you probably remember them from the &apos;Missing&apos; bad end.&quot;
            </blockquote>
            <p className="text-on-surface-variant text-xs mb-3">
              출처: 공식 데브로그 &quot;Almost there!&quot; (Garula, 2025년 11월). 이 인용은 &quot;Missing&quot; 배드 엔딩이 2일차 출시보다 앞서 있다는 — 즉 1일차 엔딩이라는 — 사실과, 티켓 테이커·제스터·닥터가 그 안에 등장한다는 사실을 확인합니다.
            </p>
            <p className="text-on-surface-variant text-sm">
              트리거: 두 개의 독립적인 커뮤니티 워크스루는 1일차 오프닝 대결에서 &quot;do nothing&quot;(아무것도 하지 않기)을 선택하면 &quot;Missing&quot; 엔딩으로 이어진다고 묘사합니다(엔딩 레지스트리 기준 상태: {MISSING_ENDING?.status}).
            </p>
          </div>
          <div className="mt-6 space-y-2 text-on-surface-variant text-sm">
            <p><strong>확인된 사실:</strong></p>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li>Day 1의 핵심 = 출근 길에 피에로와의 만남, 그의 집착의 시작(공식 itch.io 설명)</li>
              <li>할리퀸은 피에로의 &quot;무대 위 라이벌&quot;로 등장(공식 itch.io 설명)</li>
              <li>확인된 1일차 엔딩은 배드 엔딩 &quot;Missing&quot; 하나뿐이며, 오프닝 대결에서 &quot;do nothing&quot;을 선택하면 트리거됨(공식 데브로그 + 두 개의 커뮤니티 워크스루)</li>
              <li>티켓 테이커, 제스터, 닥터는 &quot;Missing&quot; 엔딩에 등장함(공식 데브로그); 이 세 캐릭터는 2일차 업데이트에서 정식으로 소개됨</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">
            타임라인
          </h2>
          <p className="text-on-surface-variant text-sm mb-8">
            씬 순서는 커뮤니티 보고에 기반합니다. 구체적 대화와 각
            씬의 정확한 경계는 달라질 수 있습니다.
          </p>
          <div className="relative pl-8 border-l border-outline/20 space-y-8">
            {[
              {
                time: "아침",
                title: "거리 — 피에로와의 만남",
                desc: "플레이어가 출근 중이며 피에로와 교차로를 지나갑니다 — 공식 itch.io 설명으로 확인. 커뮤니티 워크스루는 선택이 있는 오프닝 대결을 묘사하며, 여기서 \"do nothing\"(아무것도 하지 않기)을 선택한 플레이어는 \"Missing\" 배드 엔딩을 트리거합니다.",
                status: "공식 + 커뮤니티",
              },
              {
                time: "↓",
                title: "카페",
                desc: "피에로를 도왔다면 커뮤니티 보고는 그가 카페까지 따라오는 짧은 상호작용을 묘사합니다. 구체적인 대화 주장(예: 공연 중에는 말할 수 없다는 설정)은 미검증입니다.",
                status: "커뮤니티 보고",
              },
              {
                time: "↓",
                title: "집",
                desc: "커뮤니티 보고는 플레이어가 카페를 닫고 집에 가는 것, 창밖에 (피에로일 가능성이 있는) 인물이 보이는 것, 그리고 꿈 시퀀스를 묘사합니다. 정확한 내용은 미검증입니다.",
                status: "커뮤니티 보고",
              },
              {
                time: "↓",
                title: "서커스 입구",
                desc: "플레이어가 티켓을 들고 서커스에 도착합니다. 커뮤니티 보고는 입구에서 티켓을 확인하는 티켓 테이커를 묘사하며, 공식 데브로그는 티켓 테이커가 \"Missing\" 배드 엔딩에 등장함을 확인합니다.",
                status: "커뮤니티 보고",
              },
              {
                time: "↓",
                title: "텐트들",
                desc: "커뮤니티 보고는 플레이어가 색이 다른 여러 텐트를 탐험하며 각 텐트에 서로 다른 캐릭터와 이야기가 있다고 묘사합니다.",
                status: "커뮤니티 보고",
              },
              {
                time: "↓",
                title: "피에로의 공연",
                desc: "커뮤니티 보고는 플레이어가 텐트 중 하나에서 피에로의 공연을 관람한다고 묘사합니다.",
                status: "커뮤니티 보고",
              },
              {
                time: "↓",
                title: "분기점",
                desc: "커뮤니티 보고는 서커스 음식을 받아들이는 것을 분기점으로 언급하지만, 정확한 메커니즘과 가능한 모든 결과는 미검증입니다(아래 미확인 섹션 참조).",
                status: "커뮤니티 보고",
              },
              {
                time: "밤",
                title: "Day 1 종료",
                desc: "확인된 1일차 엔딩은 \"Missing\"(배드 엔딩, 오프닝 대결에서 \"do nothing\" 선택으로 트리거) 하나뿐입니다. 커뮤니티 보고는 1일차의 다른 출구도 묘사하지만, \"Missing\" 외에는 공식 확인된 것이 없습니다.",
                status: "공식 (Missing) / 커뮤니티 (기타 출구)",
              },
            ].map((step, i) => (
              <div key={i} className="relative">
                <div className="absolute -left-[37px] top-1 w-3 h-3 bg-primary rounded-full" />
                <span className="font-[JetBrains_Mono] text-xs text-primary uppercase tracking-widest block mb-1">
                  {step.time}
                </span>
                <h3 className="text-foreground text-sm font-bold mb-1">
                  {step.title}
                </h3>
                <p className="text-on-surface-variant text-sm mb-1">
                  {step.desc}
                </p>
                <span className="text-on-surface-variant text-xs">
                  상태: {step.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Characters */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">
            Day 1에 등장하는 캐릭터
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              {
                name: "피에로",
                role: "중심 캐릭터 — Day 1의 주인공",
                desc: "플레이어와 피에로의 첫 만남이 Day 1의 중심 사건입니다. 그의 집착이 여기서 시작됩니다.",
                href: "/ko/characters/pierrot",
                status: "✓ 확인됨",
              },
              {
                name: "할리퀸",
                role: "피에로의 무대 위 라이벌",
                desc: "피에로의 경쟁자로 등장. 공식 설명에는 「그의 무대 위 라이벌이 게임에 뛰어들기로 결심한다」고 언급.",
                href: "/ko/characters/harlequin",
                status: "✓ 확인됨",
              },
              {
                name: "티켓 테이커",
                role: "\"Missing\" 엔딩에 등장; 서커스 입구에 있다고 보고됨",
                desc: "커뮤니티 보고는 입구에서 티켓을 확인하는 것으로 묘사합니다. 공식 데브로그는 그가 \"Missing\" 배드 엔딩에 등장하며 2일차 업데이트에서 정식으로 소개됨을 확인합니다.",
                href: "/ko/characters/ticket-taker",
                status: "커뮤니티 보고",
              },
            ].map((char) => (
              <Link
                key={char.name}
                href={char.href}
                className="archive-card group hover:border-circus-red/50 transition-colors"
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-[Epilogue] text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                    {char.name}
                  </h3>
                  <span className="font-[JetBrains_Mono] text-[10px] text-on-surface-variant px-2 py-0.5 border border-outline/20">
                    {char.status}
                  </span>
                </div>
                <p className="text-primary text-xs mb-2">{char.role}</p>
                <p className="text-on-surface-variant text-sm">{char.desc}</p>
              </Link>
            ))}
          </div>
          <div className="mt-6 bg-surface-container border border-outline/20 p-4">
            <p className="text-on-surface-variant text-sm">
              <strong>참고:</strong> 공식 데브로그 &quot;Almost there!&quot;에 따를면 닥터는
              제스터와 티켓 테이커와 함께 1일차의 &quot;Missing&quot; 배드 엔딩에
              등장하며, 이 엔딩은 2일차 출시보다 앞섭니다. 2일차 업데이트는 이
              셋을 모두 캐릭터로 정식 소개합니다.{" "}
              <Link href="/ko/characters/doctor" className="text-primary hover:underline">
                닥터 캐릭터 페이지
              </Link>
              를 참조하세요.
            </p>
          </div>
        </div>
      </section>

      {/* Unverified */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">
            △ 미확인 — 확인 대기 중
          </h2>
          <div className="space-y-4">
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase tracking-wider mb-2">
                구체적 대화 옵션
              </h3>
              <p className="text-on-surface-variant text-sm">
                정확한 대화 선택지(예: &quot;Ask / Ignore / Stay Silent&quot; — 묻기
                / 무시하기 / 침묵 유지)와 그 플래그 메커니즘의 구체적 동작은
                게임 파일 대조로 검증되지 않았습니다. 커뮤니티 보고는 선택의
                대략적 방향만 설명하며, 정확한 텍스트와 결과는 확인되지
                않았습니다.
              </p>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase tracking-wider mb-2">
                꿈 시퀀스 콘텐츠
              </h3>
              <p className="text-on-surface-variant text-sm">
                다수의 플레이어가 집 씬 이후 꿈 시퀀스를 보고했지만, 정확한
                콘텐츠와 선택에 따라 달라지는지 여부는 검증되지 않았습니다.
              </p>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase tracking-wider mb-2">
                음식 분기점 세부 사항
              </h3>
              <p className="text-on-surface-variant text-sm">
                커뮤니티 보고는 서커스 음식을 받는 것을 분기점으로 언급하지만,
                정확한 메커니즘과 가능한 모든 결과는 검증되지 않았습니다.
              </p>
            </div>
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
            <Link href="/ko/characters/pierrot" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">피에로 캐릭터 →</Link>
            <Link href="/ko/characters/harlequin" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">할리퀸 캐릭터 →</Link>
            <Link href="/ko/characters/ticket-taker" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">티켓 테이커 →</Link>
            <Link href="/ko/walkthroughs/day-2" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Day 2 공략 →</Link>
            <Link href="/ko/endings" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">모든 엔딩 →</Link>
          </div>
        </div>
      </section>

      {/* Footer note */}
      <section className="bg-surface py-8 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-on-surface-variant text-xs leading-relaxed">
            {KO_FOOTER_NOTE} 2026년 10월 18일에 검토됨.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/ko/" className="text-primary hover:underline">
              ← 한국어 홈으로 돌아가기 /KO/
            </Link>
            <Link href="/walkthroughs/day-1" className="text-on-surface-variant hover:underline">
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
