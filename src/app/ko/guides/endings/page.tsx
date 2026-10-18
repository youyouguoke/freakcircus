import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { KO_FOOTER_NOTE } from "@/i18n/ko";
import {
  ENDING_REGISTRY,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "엔딩과 루트 — The Freak Circus: 확인됨 vs 예정 | 한국어",
  description:
    "The Freak Circus의 모든 엔딩과 상태: 확인된 엔딩 1개(Day 1 «Missing»), 개발자 공식 목록의 예정된 엔딩 4개. 각 카드에는 관련 캐릭터, 트리거 근거, 출처가 표시됩니다.",
  keywords: [
    "The Freak Circus 엔딩",
    "The Freak Circus 엔딩 가이드",
    "The Freak Circus 루트",
    "The Freak Circus Missing 엔딩",
    "The Freak Circus 엔딩 개수",
  ],
  openGraph: {
    title: "엔딩과 루트 — The Freak Circus: 확인됨 vs 예정",
    description:
      "확인된 엔딩 1개(Day 1 «Missing») + 예정된 엔딩 4개. 각 카드에는 상태, 캐릭터, 트리거 근거, 출처가 표시됩니다.",
    type: "website",
    url: "https://freak-circus.com/ko/guides/endings",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "엔딩과 루트 — The Freak Circus: 확인됨 vs 예정",
    description:
      "확인된 엔딩 1개(Day 1 «Missing») + 예정된 엔딩 4개. 각 카드에는 상태, 캐릭터, 트리거 근거, 출처가 표시됩니다.",
  },
  alternates: { canonical: "https://freak-circus.com/ko/guides/endings" },
};

const statusStyle: Record<string, string> = {
  CONFIRMED: "text-status-confirmed border-status-confirmed/40 bg-status-confirmed/10",
  PLANNED: "text-status-likely border-status-likely/40 bg-status-likely/10",
  UNVERIFIED: "text-status-unverified border-status-unverified/40 bg-status-unverified/10",
  UNKNOWN: "text-faint-paper border-dark-border bg-dark-border/20",
};

const statusLabel: Record<string, string> = {
  CONFIRMED: "✓확인됨",
  PLANNED: "△미확인",
  UNVERIFIED: "△미확인",
  UNKNOWN: "△미확인",
};

const characterLinks: Record<string, string> = {
  pierrot: "/ko/characters/pierrot",
  harlequin: "/ko/characters/harlequin",
  mc: "/ko/characters",
};

const characterNames: Record<string, string> = {
  pierrot: "피에로",
  harlequin: "할리퀸",
  mc: "주인공",
};

function characterHref(id: string): string | null {
  if (characterLinks[id]) return characterLinks[id];
  const ids = id.split("+").filter((c) => characterLinks[c]);
  return ids.length ? characterLinks[ids[0]] : null;
}

function characterName(id: string): string {
  const names = id
    .split("+")
    .map((c) => characterNames[c] ?? c)
    .filter(Boolean);
  return names.length ? names.join(" + ") : id;
}

const endingsStatusSentence = `현재 빌드에는 확인된 엔딩이 ${ENDINGS_CONFIRMED}개 있습니다(«Missing»). 개발자는 itch.io에서 예정된 엔딩 ${ENDINGS_PLANNED}개를 공개했지만, 아직 구현되지 않았습니다.`;

export default function KoGuidesEndingsPage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      {/* Hero + Quick Answer */}
      <section className="px-4 md:px-12 pt-32 md:pt-40 pb-12 max-w-6xl mx-auto">
        <div className="font-label text-circus-red text-[0.6rem] mb-4 flex items-center gap-3">
          <span className="inline-block w-6 h-px bg-circus-red" />
          플레이어 가이드 / 엔딩과 루트
        </div>
        <h1 className="font-heading text-4xl md:text-5xl text-paper font-bold leading-tight mb-6">
          어떤 엔딩이 있나요 — 그리고 실제로 존재하는 건가요?
        </h1>
        <div className="glass-card p-6 max-w-3xl">
          <div className="font-label text-[0.55rem] tracking-[0.25em] text-circus-red mb-2">빠른 답변</div>
          <p className="text-paper text-sm md:text-base leading-relaxed">{endingsStatusSentence}</p>
        </div>
      </section>

      {/* Ending cards (§11) */}
      <section className="px-4 md:px-12 pb-16 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {ENDING_REGISTRY.map((e) => (
            <div key={e.id} className="archive-card flex flex-col">
              <div className="flex items-start justify-between gap-3 mb-4">
                <h2 className="font-heading text-xl md:text-2xl text-paper">
                  {e.name ?? "이름 없는 엔딩"}
                </h2>
                <span className={`font-label text-[0.55rem] px-2 py-0.5 border whitespace-nowrap ${statusStyle[e.status]}`}>
                  {statusLabel[e.status] ?? e.status}
                </span>
              </div>

              <dl className="space-y-3 text-sm flex-1">
                <div>
                  <dt className="font-label text-[0.55rem] tracking-[0.2em] text-faint-paper mb-1">관련 캐릭터</dt>
                  <dd className="text-paper/85">
                    {e.characterId && characterHref(e.characterId) ? (
                      <Link href={characterHref(e.characterId)!} className="hover:text-circus-red transition-colors">
                        {characterName(e.characterId)}
                      </Link>
                    ) : (
                      (e.characterId ? characterName(e.characterId) : "연관 없음")
                    )}
                  </dd>
                </div>
                <div>
                  <dt className="font-label text-[0.55rem] tracking-[0.2em] text-faint-paper mb-1">트리거</dt>
                  <dd className="text-paper/85 leading-relaxed">
                    {e.id === "missing"
                      ? "커뮤니티 공략에 따르면 Day 1 초반의 대결에서 «Do nothing»(아무것도 하지 않음)을 선택하면 발생합니다."
                      : "독립적인 검증이 없습니다."}
                  </dd>
                </div>
                <div>
                  <dt className="font-label text-[0.55rem] tracking-[0.2em] text-faint-paper mb-1">근거</dt>
                  <dd className="text-paper/85 leading-relaxed">
                    {e.id === "missing"
                      ? "공식 개발일지(Day 2 이전) + 독립적인 Day 1 공략 2개. 콘텐츠 일자: Day 1."
                      : "개발자가 itch.io의 공식 «What is planned?» 섹션에 목록으로 공개. 현재 빌드에는 아직 구현되지 않음."}
                  </dd>
                </div>
              </dl>

              {e.id === "missing" && (
                <Link
                  href="/ko/endings"
                  className="mt-5 inline-block font-label text-[0.55rem] text-circus-red"
                >
                  전체 엔딩 아카이브 →
                </Link>
              )}
            </div>
          ))}
        </div>

        <p className="text-faint-paper text-xs mt-8 leading-relaxed max-w-3xl">
          저희{" "}
          <Link href="/ko/endings" className="text-circus-red hover:underline">엔딩 레지스트리</Link>{" "}
          는 {ENDING_REGISTRY.length}개의 엔딩을 추적합니다. 예정된 엔딩은 아직
          존재하지 않으므로 트리거나 루트 데이터가 없습니다 — 지어내지 않겠습니다.
        </p>
      </section>

      {/* Ending → Character → Route → Evidence chain (§11) */}
      <section className="bg-archive-black py-16 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-circus-red text-[0.6rem] mb-3 flex items-center gap-3">
            <span className="inline-block w-6 h-px bg-circus-red" />
            엔딩은 어떻게 연결되나요
          </div>
          <h2 className="font-heading text-2xl md:text-3xl text-paper font-bold mb-8">
            엔딩 → 캐릭터 → 루트 → 근거
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-dark-border">
            {[
              { step: "엔딩", desc: "어떤 엔딩이 존재하고 상태는 무엇인지", href: "/ko/guides/endings", current: true },
              { step: "캐릭터", desc: "각 엔딩에 연결된 인물", href: "/ko/characters" },
              { step: "루트", desc: "Day 1과 Day 2에서 도달하는 방법", href: "/ko/walkthroughs" },
              { step: "근거", desc: "각 주장을 뒷받침하는 출처", href: "/ko/endings" },
            ].map((s) => (
              <Link key={s.step} href={s.href} className="group">
                <div className={`h-full p-5 transition-colors ${s.current ? "bg-void-black" : "bg-void-black group-hover:bg-dark-border/20"}`}>
                  <div className={`font-label text-[0.6rem] tracking-[0.25em] mb-3 ${s.current ? "text-circus-red" : "text-muted-paper group-hover:text-circus-red"}`}>
                    {s.step}
                  </div>
                  <p className="text-faint-paper text-xs leading-relaxed">{s.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Footer bar */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-10">
        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {KO_FOOTER_NOTE} 2026년 10월 18일에 검토됨.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/ko/" className="text-circus-red hover:opacity-80">
              ← 한국어 홈으로 돌아가기 /KO/
            </Link>
            <Link href="/guides/endings" className="text-faint-paper hover:text-paper">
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
