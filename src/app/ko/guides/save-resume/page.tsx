import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { KO_FOOTER_NOTE } from "@/i18n/ko";
import { CURRENT_VERSION } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "저장 및 이어하기 — The Freak Circus 세이브 파일, 백업 및 전송 | 한국어",
  description:
    "The Freak Circus의 저장 방식: 브라우저 저장 및 Export Saves로 백업, 데스크톱의 Ren'Py 기본 폴����, Android 저장 위치. 모든 주장은 확인됨·커뮤니티 보고·미확인으로 명시.",
  keywords: [
    "The Freak Circus 저장",
    "The Freak Circus 세이브 파일 위치",
    "The Freak Circus 세이브 백업",
    "The Freak Circus 세이브 날볂내기",
    "The Freak Circus 이어하기",
  ],
  alternates: { canonical: "https://freak-circus.com/ko/guides/save-resume" },
  openGraph: {
    title: "저장 및 이어하기 — The Freak Circus 세이브 파일, 백업 및 전송",
    description:
      "브라우저 세이브, 데스크톱 저장 폴����, Android 위치 — 모든 주장에 증거 라벨이 붙어 있고, 모르는 것은 솔직하게 밝힙니다.",
    type: "website",
    url: "https://freak-circus.com/ko/guides/save-resume",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "저장 및 이어하기 — The Freak Circus 세이브 파일, 백업 및 전송",
    description:
      "브라우저 세이브, 데스크톱 저장 폴����, Android 위치 — 모든 주장에 증거 라벨이 붙어 있습니다.",
  },
};

const statusBadge: Record<string, string> = {
  VERIFIED: "text-status-confirmed border-status-confirmed/30 bg-status-confirmed/8",
  SUPPORTED: "text-status-likely border-status-likely/30 bg-status-likely/8",
  COMMUNITY: "text-status-unverified border-status-unverified/30 bg-status-unverified/8",
  UNKNOWN: "text-faint-paper border-dark-border bg-dark-border/20",
};

const statusKeyByLabel: Record<string, string> = {
  "확인됨": "VERIFIED",
  "근거 있음": "SUPPORTED",
  "커뮤니티 보고": "COMMUNITY",
  "미확인": "UNKNOWN",
};

function StatusTag({ label }: { label: string }) {
  const key = statusKeyByLabel[label] ?? "UNKNOWN";
  return (
    <span className={`font-label text-[0.55rem] px-2 py-0.5 border ${statusBadge[key] ?? statusBadge.UNKNOWN}`}>
      {label}
    </span>
  );
}

const confirmed = [
  {
    claim: "게임은 브라우저(HTML5) 버전과 itch.io 공식 페이지의 Windows, macOS, Linux, Android 독립 다운로드로 배포됩니다.",
    status: "확인됨",
    source: "itch.io 공식 페이지",
  },
  {
    claim: "게임은 Ren'Py 엔진을 사용하므로, 저장 동작은 Ren'Py 관례를 따릅니다(게임 내 저장/불러오기 메뉴와 세이브 옆의 persistent 데이터 파일).",
    status: "근거 있음",
    source: "여러 커뮤니티 출처에서 일관됨; 공식 페이지에 명시되지 않음",
  },
];

const browser = [
  "진행 상황은 브라우저 저장소에 보관됩니다 — 계정이나 클라우드 동기화는 없습니다. 사이트 데이터를 지우거나 브라우저를 바꾸면 세이브를 날볂내지 않는 한 모두 사라집니다.",
  "언제든 게임의 Save 메뉴를 사용해 저장 슬롯을 기록하세요.",
  "백업 방법: 브라우저 버전에서 왼쪽 상단의 사이드 메뉴를 열고 Export Saves를 선택하세요. .save 파일과 persistent 파일(본 텍스트 및 잠금 해제 상태)이 들어 있는 savegames.zip이 다운로드됩니다.",
  "복원하거나 브라우저를 옮기려면: savegames.zip으로 Import Saves를 사용하세요.",
];

const desktop = [
  "독립 실행형 버전은 운영체제의 Ren'Py 기본 폴����에 세이브를 저장합니다: Windows — %APPDATA%/RenPy/<게임 폴����>/; macOS — ~/Library/Application Support/RenPy/<게임 폴����>/; Linux — ~/.local/share/RenPy/<게임 폴����>/.",
  "하위 폴����의 정확한 이름은 빌드마다 다릅니다 — RenPy/ 안에서 가장 최근에 수정된 폴����를 찾으세요.",
  "백업은 전체 폴����(persistent 파일 포함)를 안전한 위치로 복사하세요. 복원은 폴����를 다시 복사해 넣은 뒤 게임의 Load 메뉴를 사용합니다.",
  "브라우저에서 데스크톱으로 세이브를 옮기려면: 브라우저에서 savegames.zip을 날볂내고, .save와 persistent 파일을 데스크톱의 Ren'Py 세이브 폴����에 넣은 뒤 Load 메뉴에서 불러오세요.",
];

const android = [
  "Android 세이브는 /Android/data/garula.thefreakcircus/files/saves/에 있는 것으로 보고됩니다(패키지 이름은 itch.io의 공식 APK와 일치).",
  "참고: Android 11 이상에서는 범위 지정 저장소(scoped storage) 때문에 우회 방법 없이 이 경로에 접근하기 어렵습니다. Android에서 날볂내기/백업은 확인되지 않았습니다.",
];

const unknowns = [
  "공식 수동/자동 저장 슬롯 수(개발자가 문서화하지 않음).",
  "브라우저 세이브가 게임 버전 간에 데스크톱 버전으로 안정적으로 전송되는지 여부.",
  `향후 Day 3 빌드가 현재 빌드(${CURRENT_VERSION})의 세이브를 읽을지 여부.`,
];

export default function KoSaveResumeGuide() {
  return (
    <main className="min-h-screen bg-void-black">
      <Navigation />

      {/* Hero + Quick Answer */}
      <section className="px-4 md:px-12 pt-32 md:pt-40 pb-12 max-w-4xl mx-auto">
        <div className="font-label text-circus-red text-[0.6rem] mb-4 flex items-center gap-3">
          <span className="inline-block w-6 h-px bg-circus-red" />
          플레이어 가이드 / 저장 및 이어하기
        </div>
        <h1 className="font-heading text-4xl md:text-5xl text-paper font-bold leading-tight mb-6">
          진행 상황을 안전하게 유지하려면?
        </h1>
        <div className="glass-card p-6 mb-6">
          <div className="font-label text-[0.55rem] tracking-[0.25em] text-circus-red mb-2">빠른 답변</div>
          <p className="text-paper text-sm md:text-base leading-relaxed">
            브라우저 버전에서는 세이브가 브라우저 저장소에 저장됩니다 — 백업 사본을 다운로드하려면{" "}
            <strong>Export Saves</strong>(왼쪽 상단 사이드 메뉴)를 사용하세요. 데스크톱 버전에서는 세이브가
            운영체제의 Ren&rsquo;Py 기본 폴����에 저장됩니다. Android 경로와 슬롯 수는 공식 문서가 아니라
            커뮤니티 보고입니다.
          </p>
        </div>
        <p className="text-faint-paper text-xs leading-relaxed">
          수정 메모: 팬이 작성한 이전 세이브 가이드(우리의 이전 버전 포함)는 «파일 오프셋 0x4A20의 숨겨진
          카운터»와 특정 세이브 슬롯 수를 설명했습니다. 이 주장은 어떤 출처에서도 확인할 수 없어서, 증거
          정책에 따라 제거했습니다.
        </p>
      </section>

      <article className="px-4 md:px-12 pb-8 max-w-4xl mx-auto space-y-12">
        {/* Confirmed */}
        <section>
          <h2 className="font-heading text-2xl text-paper font-bold mb-5">
            확인된 사항
          </h2>
          <div className="space-y-3">
            {confirmed.map((f) => (
              <div key={f.claim} className="glass-card p-5">
                <p className="text-paper/90 text-sm leading-relaxed mb-3">{f.claim}</p>
                <div className="flex flex-wrap items-center gap-3">
                  <StatusTag label={f.status} />
                  <span className="text-faint-paper text-xs">출처: {f.source}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Browser */}
        <section>
          <div className="flex items-center gap-3 mb-5">
            <h2 className="font-heading text-2xl text-paper font-bold">브라우저 (HTML5)</h2>
            <StatusTag label="커뮤니티 보고" />
          </div>
          <div className="glass-card p-6">
            <ol className="space-y-4">
              {browser.map((step, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-circus-red font-label text-[0.6rem] mt-1">{String(i + 1).padStart(2, "0")}</span>
                  <p className="text-paper/80 text-sm leading-relaxed">{step}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Desktop */}
        <section>
          <div className="flex items-center gap-3 mb-5">
            <h2 className="font-heading text-2xl text-paper font-bold">데스크톱 (Windows / macOS / Linux)</h2>
            <StatusTag label="커뮤니티 보고" />
          </div>
          <div className="glass-card p-6">
            <ol className="space-y-4">
              {desktop.map((step, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-circus-red font-label text-[0.6rem] mt-1">{String(i + 1).padStart(2, "0")}</span>
                  <p className="text-paper/80 text-sm leading-relaxed">{step}</p>
                </li>
              ))}
            </ol>
            <p className="text-faint-paper text-xs mt-5 leading-relaxed">
              근거: Ren&rsquo;Py 엔진의 기본 동작으로, 이 게임에 대해 커뮤니티가 관찰함(2026-06 확인).
              개발자는 공식 문서를 공개하지 않았습니다.
            </p>
          </div>
        </section>

        {/* Android */}
        <section>
          <div className="flex items-center gap-3 mb-5">
            <h2 className="font-heading text-2xl text-paper font-bold">Android</h2>
            <StatusTag label="커뮤니티 보고" />
          </div>
          <div className="glass-card p-6">
            <ul className="space-y-3">
              {android.map((step, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-circus-red font-label text-[0.6rem] mt-1">{String(i + 1).padStart(2, "0")}</span>
                  <p className="text-paper/80 text-sm leading-relaxed">{step}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Unknowns */}
        <section>
          <div className="flex items-center gap-3 mb-5">
            <h2 className="font-heading text-2xl text-paper font-bold">우리가 모르는 것</h2>
            <StatusTag label="미확인" />
          </div>
          <div className="glass-card p-6">
            <ul className="space-y-3">
              {unknowns.map((u) => (
                <li key={u} className="flex items-start gap-2 text-paper/70 text-sm leading-relaxed">
                  <span className="text-faint-paper mt-0.5">—</span>
                  <span>{u}</span>
                </li>
              ))}
            </ul>
            <p className="text-faint-paper text-xs mt-5">
              이 빈칸을 추측으로 채우지 않습니다. 검증 가능한 증거가 있으면{" "}
              <Link href="/contribute" className="text-circus-red hover:underline">병내주세요 (EN) →</Link>
            </p>
          </div>
        </section>

        {/* Sources */}
        <section>
          <h2 className="font-label text-[0.6rem] tracking-[0.25em] text-faint-paper mb-3">출처 및 검토</h2>
          <div className="text-faint-paper text-xs space-y-1 leading-relaxed">
            <p>• itch.io 공식 페이지 (빌드 및 플랫폼) — 확인됨</p>
            <p>• thefreakcircus.my 세이브·백업 가이드 (커뮤니티, 2026-05) — 브라우저 날볂내기/가져오기 단계</p>
            <p>• freakcircusguide.click 세이브 위치 참조 (커뮤니티 관찰, 2026-06 확인) — Ren&rsquo;Py 기본 경로</p>
            <p>• freakcircus.online 다운로드 가이드 (커뮤니티) — Android 경로</p>
            <p>• 마지막 검토: 2026-09-21</p>
          </div>
        </section>

        {/* KO footer bar */}
        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {KO_FOOTER_NOTE} 2026년 9월 21일에 검토됨.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/ko/guides" className="text-circus-red hover:opacity-80">
              ← 가이드로 돌아가기 (KO)
            </Link>
            <Link href="/guides/save-resume" className="text-faint-paper hover:text-paper">
              ENGLISH VERSION
            </Link>
          </div>
        </div>
      </article>

      <ContinueExploring lang="ko" />
      <Footer />
    </main>
  );
}
