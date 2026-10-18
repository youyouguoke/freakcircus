import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ENDINGS_CONFIRMED, ENDINGS_TOTAL } from "@/lib/site-facts";
import { KO_FOOTER_NOTE } from "@/i18n/ko";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

const accent = "var(--jester)";

export const metadata: Metadata = {
  title: "The Freak Circus의 제스터 — 캐릭터 가이드 & 루트 상태 | 한국어",
  description:
    "제스터는 The Freak Circus의 Day 2 캐릭터로, 확정된 플레이 가능 루트나 엔딩이 없습니다. 알려진 등장, 검증된 상태, 커뮤니티 보고를 확인하세요.",
  keywords: [
    "The Freak Circus 제스터",
    "제스터 캐릭터",
    "제스터 가이드",
    "Freak Circus 캐릭터",
  ],
  openGraph: {
    title: "The Freak Circus의 제스터 — 캐릭터 가이드 & 루트 상태",
    description:
      "제스터는 The Freak Circus의 Day 2 캐릭터로, 확정된 플레이 가능 루트나 엔딩이 없습니다. 알려진 등장, 검증된 상태, 커뮤니티 보고를 확인하세요.",
    type: "article",
    url: "https://freak-circus.com/ko/characters/jester",
  },
  alternates: { canonical: "https://freak-circus.com/ko/characters/jester" },
};

/* ─── 신뢰도 수준 (라벨은 한국어, 클래스는 EN과 동일) ─── */
const CONFIDENCE: Record<string, { label: string; cls: string }> = {
  verified: { label: "검증됨", cls: "text-status-verified border-status-verified/30 bg-status-verified/8" },
  "multi-source": { label: "다중 출처", cls: "text-gold-accent border-gold-accent/30 bg-gold-accent/8" },
  unverified: { label: "미확인", cls: "text-status-unverified border-status-unverified/30 bg-status-unverified/8" },
  "single-source": { label: "단일 출처", cls: "text-status-unverified border-status-unverified/30 bg-status-unverified/8" },
};

function ConfidenceBadge({ level }: { level: string }) {
  const info = CONFIDENCE[level] || CONFIDENCE.unverified;
  return (
    <span className={`font-label text-[0.5rem] px-2 py-0.5 border ${info.cls}`}>
      {info.label}
    </span>
  );
}

/* ─── 증거 매트릭스 태그 (클스는 EN과 동일) ─── */
const EVIDENCE_STYLES: Record<string, string> = {
  VERIFIED: "text-status-confirmed border-status-confirmed/30 bg-status-confirmed/8",
  SUPPORTED: "text-status-likely border-status-likely/30 bg-status-likely/8",
  COMMUNITY: "text-status-unverified border-status-unverified/30 bg-status-unverified/8",
  UNVERIFIED: "text-status-unverified border-status-unverified/30 bg-status-unverified/8",
  THEORY: "text-status-corrupted/80 border-status-corrupted/25 bg-status-corrupted/8",
  UNKNOWN: "text-faint-paper border-dark-border bg-dark-border/20",
};

const EVIDENCE_LABELS: Record<string, string> = {
  VERIFIED: "검증됨",
  SUPPORTED: "지원됨",
  COMMUNITY: "커뮤니티",
  UNVERIFIED: "미확인",
  THEORY: "이론",
  UNKNOWN: "알 수 없음",
};

/* ─── Day 2 목격 사례 ─── */
const day2Sightings = [
  {
    scene: "커뮤니티가 보고한 목격 사례",
    detail:
      "플레이어들은 미러 홀(Mirror Hall)의 거울 속 비침, 주변부 등장 등 Day 2의 여러 장면에서 제스터를 만났다고 보고했습니다. 구체적인 장면 세부사항과 메커니즘은 아직 현재 게임 빌드에서 검증되지 않았습니다.",
    confidence: "unverified",
  },
  {
    scene: "서사적 존재감",
    detail:
      "제스터는 다른 캐릭터들의 이야기 가장자리에 존재하며, 직접적인 행동 대신 코멘트를 던지는 것으로 보입니다. 이것이 별도의 루트를 구성하는지, 더 큰 서사 구조의 일부인지는 확정되지 않았습니다.",
    confidence: "unverified",
  },
];

/* ─── 캐릭터 간 연결 ─── */
const connections = [
  {
    name: "Ticket Taker",
    href: "/characters/ticket-taker",
    relation: "추측된 연결",
    detail:
      "커뮤니티 구성원들은 두 캐릭터 모두 다른 캐릭터 루트의 가장자리에 나타나기 때문에 제스터와 티켓 테이커(Ticket Taker) 사이에 연결 가능성을 추측해 왔습니다. 동일한 존재인지, 연관된 존재인지, 완전히 별개인지는 검증되지 않았습니다.",
    confidence: "unverified",
  },
  {
    name: "The Doctor",
    href: "/characters/doctor",
    relation: "미확인 상호작용",
    detail:
      "커뮤니티의 일부 보고는 제스터와 더 닥터(The Doctor)가 Day 2 콘텐츠에서 상호작용할 수 있다고 제안합니다. 어떤 연결이든 그 성격과 의미는 검증되지 않았습니다.",
    confidence: "unverified",
  },
  {
    name: "Columbina",
    href: "/characters/columbina",
    relation: "배경 스토리 참조",
    detail:
      "제스터는 콜럼비나(Columbina)의 배경 스토리를 참조하거나 그와 연결되어 있을 수 있습니다. 이것이 의미 있는 서사적 연결인지 우연인지는 검증되지 않았습니다.",
    confidence: "unverified",
  },
  {
    name: "Harlequin",
    href: "/characters/harlequin",
    relation: "미확인 역학 관계",
    detail:
      "커뮤니티 구성원들은 제스터와 할리퀸(Harlequin)의 관계를 추측합니다. 두려움, 복종, 경쟁, 또는 특별한 역학 관계가 전혀 없는 것인지는 검증되지 않았습니다.",
    confidence: "unverified",
  },
];

/* ─── 증거 매트릭스 ─── */
const evidenceRows = [
  {
    fact: "제스터는 Day 2 업데이트에서 새로운 인터랙티브 캐릭터로 도입됨",
    status: "VERIFIED",
    detail:
      '공식 개발일지 "Almost there!" (2025년 11월): Day 2 업데이트에서 티켓 테이커, 제스터, 더 닥터를 공식으로 도입하며, 제스터는 새로운 인터랙티브 캐릭터로 명시됨. Day 2는 2025-12-03 출시. 2026-09-18 확인.',
  },
  {
    fact: '제스터는 Day 1의 배드 엔딩 "Missing" 장면에 등장함',
    status: "SUPPORTED",
    detail:
      '개발일지는 플레이어들이 Day 1의 "Missing" 배드 엔딩에서 세 명을 기억할 수 있다고 주장. Missing 엔딩은 두 개의 독립적인 Day 1 공략에 따른 Day 2 이전의 내용. 2026-09-18 확인.',
  },
  {
    fact: "제스터는 전용 루트와 연결된 확정 엔딩이 없음",
    status: "VERIFIED",
    detail:
      'itch.io "Current Features" 섹션은 v0.2에서 정확히 1개의 배드 엔딩(Day 1의 "Missing" 엔딩)을 나열하며 4개의 엔딩이 계획되어 있음. 제스터 루트 엔딩은 구현되지 않음. 2026-09-18 확인.',
  },
  {
    fact: "커뮤니티가 보고한 Day 2 목격 사례(미러 홀 거울 속 비침, 주변부 등장)",
    status: "COMMUNITY",
    detail:
      "여러 독립적인 플레이어 보고이지만, 현재 게임 빌드에서 검증되지 않음. 커뮤니티 보고.",
  },
  {
    fact: "'JESTER_ROUTE'로 표시된 플레이스홀더 대화 파일이 게임 데이터에 존재하지만 비어 있음",
    status: "COMMUNITY",
    detail:
      '본 사례에 명시된 대로, 커뮤니티 데이터마이닝 기반. 개발자는 루트를 "계획됨"으로만 나열하고 목표 날짜는 없음. 커뮤니티 보고.',
  },
  {
    fact: "제스터가 서커스의 중심 조종자일 수 있음 / 반복되는 순환에 대한 의식을 가질 수 있음",
    status: "THEORY",
    detail:
      "암호 같은 대화에 대한 해석적 추측. 어느 쪽에도 공식 성명이 없음.",
  },
];

/* ─── FAQ ─── */
const faqData = [
  {
    question: "The Freak Circus의 제스터는 누구인가요?",
    answer:
      "제스터는 서사의 가장자리에서 활동합니다 — 지켜보고, 코멘트하며, 이론 생성을 부추기는 다의적 대사를 던집니다. 다른 캐릭터들과 달리 제스터는 확정된 루트가 없으며 다른 캐릭터들 이야기의 주변부에 나타납니다. 커뮤니티 일부는 제스터가 서커스의 중심 조종자일 수 있다고 추측하지만, 이는 확인되지 않은 상태입니다.",
  },
  {
    question: "제스터에게 루트가 있나요?",
    answer:
      "현재 버전에 제스터의 확정 루트는 없습니다. 커뮤니티 데이터마이너들은 'JESTER_ROUTE'로 표시된 플레이스홀더 대화 파일을 발견했지만 내용은 비어 있습니다. 개발자는 제스터를 현재 로맨스 불가 캐릭터로 티켓 테이커, 더 닥터, 보스(Boss)와 함께 나열했습니다.",
  },
  {
    question: "제스터와 티켓 테이커는 동일 인물인가요?",
    answer:
      "커뮤니티 논쟁은 계속되고 있습니다. 일부 이론가들은 제스터와 티켓 테이커가 서로 다른 형태의 동일한 존재라고 믿습니다 — 겹치는 대화 패턴과 둘 다 다른 캐릭터 루트의 가장자리에 나타난다는 사실을 근거로 듭니다. 다른 이들은 별개의 역할을 가진 별도의 존재라고 주장합니다. 어느 쪽에도 공식 확인은 없습니다. 비교를 위해 티켓 테이커 전체 프로필(EN)을 참조하세요.",
  },
  {
    question: "Day 2에서 제스터에게 무슨 일이 일어나나요?",
    answer:
      "Day 2의 여러 장면에서 제스터는 주변부적이지만 주목할 만한 역할로 등장합니다. 커뮤니티 보고는 미러 홀 거울 속 등장, 제스터가 화면에 있는 동안의 UI 텍스트 오염, 콜럼비나의 배경 스토리 요소를 드러내는 보라색 텐트에서 펼쳐지는 꼭두각시 쇼를 묘사합니다. ⚠️ 이러한 세부사항은 여러 커뮤니티 보고에서 나온 것이며 현재 게임 빌드에서 독립적으로 검증되지 않았습니다.",
  },
  {
    question: "제스터는 악당이나 적대자인가요?",
    answer:
      "제스터를 단순한 적대자로 분류하기에는 증거가 불충분합니다. 일부 커뮤니티 출처가 제스터를 서커스의 '리더' 또는 '메인 빌런'으로 설명하지만, 이러한 주장은 성별과 외모 같은 근본적 세부사항에서 서로 모순되는 검증되지 않은 제3자 위키에서 나온 것입니다. 제스터의 대화에는 조종적인 뉘앙스가 포함되어 있지만, The Freak Circus의 모든 캐릭터에도 마찬가지입니다. '적대자'라는 레이블은 커뮤니티의 해석이지 확인된 서사적 사실이 아닙니다.",
  },
  {
    question: "제스터의 외모는 어떻게 되나요?",
    answer:
      "개발자가 공식적으로 확인한 시각적 묘사는 공개되지 않았습니다. 커뮤니티 출처는 상반되는 설명을 제공합니다 — 일부는 보라색 눈과 긴 검은 머리로 묘사하고, 다른 일부는 완전히 다른 외모로 묘사합니다. 게임 내 스프라이트는 가면을 쓴 인물을 보여주지만, 그 이상의 세부사항은 공식 캐릭터 아트나 개발자 성명과 대조하여 검증될 때만 신뢰할 수 있습니다.",
  },
  {
    question: "제스터와 다른 캐릭터들의 관계는 어떻게 되나요?",
    answer:
      "제스터의 확인된 상호작용은 제한적입니다. 제스터는 다른 캐릭터들의 장면에 주변부적으로 나타나 직접적인 행동 대신 코멘트를 던집니다. 커뮤니티 이론은 더 닥터(전략적 결속), 할리퀸(할리퀸이 제스터를 두려워하거나 복종할 수 있음), 티켓 테이커(동일 정체성 가능성)와의 구체적 연결을 제안합니다. ⚠️ 관계 세부사항의 대부분은 추측적이며 1~2개의 커뮤니티 보고에서 나온 것입니다.",
  },
  {
    question: "제스터는 제4의 벽을 깨나요?",
    answer:
      "일부 플레이어들은 제스터의 대화를 메타 인식으로 해석합니다 — '지켜보는 자'와 '네가 여기 오기로 선택했어' 같은 대사는 주인공이 아닌 플레이어를 참조할 수 있습니다. 이것이 진정한 제4의 벽 파괴인지, 아니면 그냥 제스터의 트릭스터 페르소나가 수수께끼처럼 말하는 것인지는 논쟁 중이며 검증되지 않았습니다.",
  },
  {
    question: "제스터는 시간 루프를 인식하나요?",
    answer:
      "커뮤니티 구성원들은 제스터의 대화에 '또?'와 '너는 항상 여기서 시작해' 같은 대사가 포함되어 있어 반복되는 순환에 대한 인식을 암시할 수 있다고 지적했습니다. 그러나 이것이 루프에 대한 실제 인식을 나타내는지, 제스터의 트릭스터 페르소나의 일부인지는 검증되지 않았습니다. 피에로(Pierrot)와 달리 제스터는 이전 플레이를 명시적으로 기억한다고 말한 적이 없습니다.",
  },
  {
    question: "제스터 루트는 언제 게임에 추가되나요?",
    answer:
      "공식 일정이 발표되지 않았습니다. Day 3 상태 페이지는 제스터 루트를 '계획됨'으로 나열하며 목표 날짜는 없습니다. 플레이스홀더 파일은 개발자가 예비 작업을 시작했음을 시사하지만, 빈 대화 트리는 적극적인 개발 중이 아님을 나타냅니다. 공식 정보가 발표되면 이 페이지를 업데이트하겠습니다.",
  },
  {
    question: "제스터의 가면은 무엇을 상징하나요?",
    answer:
      "가면은 The Freak Circus 전체에 걸쳐 반복되는 상징으로, 'Masks Hide The Same Face' 이론 — 모든 캐릭터가 동일한 존재의 조각일 수 있다는 아이디어 — 에 연결됩니다. 제스터의 가면은 모든 캐릭터 중 가장 많은 것을 숨기고 있어, 이론가들은 가장 중요한 정체성을 숨기고 있거나 숨길 것이 가장 적다고 해석합니다. 전체 분석은 로어 아카이브(EN)의 상징 분석을 참조하세요.",
  },
  {
    question: "The Freak Circus에는 엔딩이 몇 개 있나요?",
    answer: `The Freak Circus에는 ${ENDINGS_TOTAL}개의 문서화된 엔딩이 있습니다 — ${ENDINGS_CONFIRMED}개 확정, ${ENDINGS_TOTAL - ENDINGS_CONFIRMED}개 미확인. 제스터는 전용 루트와 연결된 확정 엔딩이 없습니다. 전체 엔딩 목록은 엔딩 아카이브(EN)를 참조하세요.`,
  },
];

const jesterJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "홈", item: "https://freak-circus.com/ko" },
        { "@type": "ListItem", position: 2, name: "캐릭터", item: "https://freak-circus.com/ko/characters" },
        { "@type": "ListItem", position: 3, name: "제스터", item: "https://freak-circus.com/ko/characters/jester" },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: faqData.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
  ],
};

export default function KoJesterPage() {
  return (
    <main className="min-h-screen">
      <Navigation />

      <article>
        {/* ═══ 히어로 ═══ */}
        <section className="relative min-h-[60vh] flex items-end overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              src="/jester-hero-new.webp"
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
                <span
                  className="inline-block w-8 h-px"
                  style={{ background: accent }}
                />
                사건 파일 05
              </div>
              <h1
                className="font-archive text-6xl md:text-8xl lg:text-9xl leading-[0.85] mb-2"
                style={{ color: accent }}
              >
                제스터
              </h1>
              <p className="font-label text-muted-paper text-sm tracking-[0.2em] mb-8">
                트릭스터
              </p>
              <div className="flex flex-wrap gap-3 mb-8">
                <span className="font-label text-[0.55rem] px-2.5 py-1 text-status-unverified border border-status-unverified/30 bg-status-unverified/8">
                  상태: 알 수 없음
                </span>
                <span className="font-label text-[0.55rem] px-2.5 py-1 text-muted-paper border border-dark-border">
                  루트: 미확인
                </span>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-dark-border max-w-2xl transition-all duration-1000 delay-300 opacity-100 translate-y-0">
              {[
                { label: "역할", value: "트릭스터" },
                { label: "존재감", value: "주변부" },
                { label: "루트", value: "미확인" },
                { label: "의식", value: "★★★★☆" },
              ].map((i) => (
                <div key={i.label} className="bg-void-black p-4">
                  <div className="font-label text-[0.5rem] text-faint-paper mb-1">
                    {i.label}
                  </div>
                  <div className="text-paper text-sm font-medium">{i.value}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ 제스터는 누구인가 ═══ */}
        <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto grid md:grid-cols-5 gap-8 md:gap-12">
            <div className="md:col-span-3">
              <div
                className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
                style={{ color: accent }}
              >
                <span
                  className="inline-block w-6 h-px"
                  style={{ background: accent }}
                />
                대상 분석
              </div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-6">
                제스터는 누구인가요?
              </h2>
              <div
                className="archive-card mb-6"
                style={{ borderLeft: `3px solid ${accent}` }}
              >
                <div
                  className="font-label text-[0.55rem] mb-2"
                  style={{ color: accent }}
                >
                  빠른 답변
                </div>
                <p className="text-faint-paper text-sm leading-relaxed">
                  <strong className="text-paper">제스터</strong>는 서사의
                  가장자리에서 활동합니다 — 지켜보고, 코멘트하며, 이론 생성을
                  부추기는 다의적 대사를 던집니다. 다른 캐릭터들과 달리
                  제스터는 확정된 루트가 없으며 다른 캐릭터들 이야기의 주변부에
                  나타납니다.
                </p>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed">
                제스터는 The Freak Circus에서 가장 수수께끼 같은 존재입니다.
                다른 캐릭터들이 정해진 루트와 엔딩을 가진 반면, 제스터는
                가장자리에 존재합니다 — 다른 캐릭터들의 장면에 잠시
                나타나서 암호 같은 코멘트를 남기고, 플레이어가 제대로
                얽히기도 전에 사라집니다. 커뮤니티 일부는 제스터가 서커스의
                중심 조종자일 수 있다고 추측하지만, 이는 확인되지 않은
                상태입니다.
              </p>
            </div>
            <div className="md:col-span-2">
              <div className="relative overflow-hidden">
                <img
                  src="/jester-hero-new.webp"
                  alt="제스터의 초상"
                  className="w-full object-cover img-cinematic"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <div className="font-label text-[0.5rem] text-faint-paper">
                    대상 초상
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ Day 2 목격 사례 ═══ */}
        <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span
                className="inline-block w-6 h-px"
                style={{ background: accent }}
              />
              현장 보고
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-3">
              Day 2 목격 사례 &amp; 알려진 장면
            </h2>
            <p className="text-faint-paper text-sm mb-8 max-w-2xl">
              커뮤니티가 보고한 Day 2의 제스터 장면들입니다. 여러 독립적인
              플레이어 보고에서 나온 것이지만, 현재 게임 빌드에서 독립적으로
              검증되지는 않았습니다.
            </p>
            <div className="grid md:grid-cols-3 gap-4">
              {day2Sightings.map((s) => (
                <div
                  key={s.scene}
                  className="archive-card flex flex-col gap-3"
                  style={{ borderLeft: `3px solid ${accent}` }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="font-label text-[0.6rem] text-paper">
                      {s.scene}
                    </div>
                    <ConfidenceBadge level={s.confidence} />
                  </div>
                  <p className="text-faint-paper text-sm leading-relaxed flex-1">
                    {s.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ 캐릭터 프로필 ═══ */}
        <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span
                className="inline-block w-6 h-px"
                style={{ background: accent }}
              />
              대상 프로필
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              캐릭터 프로필
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="archive-card">
                <div className="font-label text-[0.55rem] text-faint-paper mb-4 pb-2 border-b border-dark-border">
                  커뮤니티 평가
                </div>
                <div className="space-y-3">
                  <div>
                    <div className="font-label text-[0.5rem] text-faint-paper mb-1">루프 의식</div>
                    <p className="text-faint-paper text-sm">
                      커뮤니티 구성원들은 제스터가 반복되는 순환에 대한 인식을 보일 수 있다고 보고하지만, 이는 검증되지 않았습니다.
                    </p>
                  </div>
                  <div>
                    <div className="font-label text-[0.5rem] text-faint-paper mb-1">위협 수준</div>
                    <p className="text-faint-paper text-sm">
                      제스터의 위협 수준은 불확실합니다 — 일부는 무해하다고 보고, 다른 일부는 잠재적으로 위험할 수 있다고 봅니다.
                    </p>
                  </div>
                  <div>
                    <div className="font-label text-[0.5rem] text-faint-paper mb-1">제4의 벽 의식</div>
                    <p className="text-faint-paper text-sm">
                      일부 플레이어들은 제스터의 대화를 메타 인식으로 해석하지만, 이는 검증되지 않은 추측으로 남아 있습니다.
                    </p>
                  </div>
                </div>
              </div>
              <div className="archive-card">
                <div className="font-label text-[0.55rem] text-faint-paper mb-4 pb-2 border-b border-dark-border">
                  분류 데이터
                </div>
                <div className="space-y-4">
                  {[
                    { l: "명칭", v: "제스터" },
                    { l: "분류", v: "알 수 없음" },
                    { l: "역할", v: "트릭스터 / 관찰자" },
                    { l: "루트 상태", v: "미확인" },
                    {
                      l: "알려진 연관",
                      v: "모든 캐릭터(주변부)",
                    },
                  ].map((i) => (
                    <div key={i.l} className="flex items-baseline gap-4">
                      <span className="font-label text-[0.5rem] text-faint-paper w-32 shrink-0">
                        {i.l}
                      </span>
                      <span className="text-paper text-sm">{i.v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ 캐릭터 간 연결 ═══ */}
        <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span
                className="inline-block w-6 h-px"
                style={{ background: accent }}
              />
              관계망 지도
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-3">
              캐릭터 간 연결
            </h2>
            <p className="text-faint-paper text-sm mb-8 max-w-2xl">
              제스터와 다른 캐릭터들 사이의 알려진 및 추측된 관계입니다.
              신뢰도 수준은 몇 개의 독립적인 출처가 그 연결을 뒷받침하는지를
              반영합니다.
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              {connections.map((c) => (
                <Link
                  key={c.name}
                  href={c.href}
                  className="archive-card group hover:border-circus-red/50 transition-colors flex flex-col gap-3"
                  style={{ borderLeft: `3px solid ${accent}` }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="font-label text-[0.65rem] text-paper group-hover:text-circus-red transition-colors">
                      {c.name}
                    </div>
                    <ConfidenceBadge level={c.confidence} />
                  </div>
                  <div className="font-label text-[0.55rem] text-faint-paper">
                    {c.relation}
                  </div>
                  <p className="text-faint-paper text-sm leading-relaxed flex-1">
                    {c.detail}
                  </p>
                  <div className="font-label text-[0.5rem] text-faint-paper group-hover:text-circus-red transition-colors">
                    프로필 보기 (EN) →
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ 증거 매트릭스 ═══ */}
        <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span
                className="inline-block w-6 h-px"
                style={{ background: accent }}
              />
              증거 매트릭스
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              우리가 진짜로 아는 것은?
            </h2>
            <div className="archive-card">
              <div className="font-label text-[0.55rem] text-faint-paper mb-4 pb-2 border-b border-dark-border">
                사실 / 상태 — 이유를 보려면 행을 클릭하세요
              </div>
              <div className="divide-y divide-dark-border/50">
                {evidenceRows.map((r) => (
                  <details key={r.fact} className="group">
                    <summary className="w-full flex items-center justify-between gap-4 py-3 text-left group cursor-pointer list-none">
                      <span className="text-paper/90 text-sm leading-relaxed group-hover:text-paper">
                        {r.fact}
                      </span>
                      <span className="flex items-center gap-3 shrink-0">
                        <span
                          className={`font-label text-[0.55rem] px-2 py-0.5 border whitespace-nowrap ${EVIDENCE_STYLES[r.status]}`}
                          data-evidence-status={r.status}
                        >
                          {EVIDENCE_LABELS[r.status]}
                        </span>
                        <span className="text-faint-paper text-xs group-open:hidden">+</span>
                        <span className="text-faint-paper text-xs hidden group-open:inline">−</span>
                      </span>
                    </summary>
                    <div className="pb-4 pl-1">
                      <p
                        className="text-faint-paper text-xs leading-relaxed border-l-2 pl-3"
                        style={{ borderColor: `${accent}55` }}
                      >
                        {r.detail}
                      </p>
                    </div>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ═══ 관련 이론 ═══ */}
        <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span
                className="inline-block w-6 h-px"
                style={{ background: accent }}
              />
              이론 연결
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-3">
              관련 이론
            </h2>
            <p className="text-faint-paper text-sm mb-8 max-w-2xl">
              제스터의 행동과 존재를 참조하거나 그에 의존하는 커뮤니티
              이론들입니다. 이론은 이론 페이지에서 관리됩니다.
            </p>
            <div className="grid md:grid-cols-3 gap-4" />
          </div>
        </section>

        {/* ═══ 모든 엔딩 ═══ */}
        <section className="bg-archive-black py-16 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span
                className="inline-block w-6 h-px"
                style={{ background: accent }}
              />
              엔딩 상태
            </div>
            <h2 className="font-heading text-2xl font-bold text-paper mb-4">
              모든 엔딩
            </h2>
            <div className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
              <div className="flex items-center gap-3 mb-3">
                <span className="font-label text-[0.55rem] px-2 py-0.5 border border-status-unverified/30 text-status-unverified bg-status-unverified/8">
                  확정된 엔딩 없음
                </span>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed">
                제스터는 전용 루트와 연결된 확정 엔딩이 없습니다.
                &apos;JESTER_ROUTE&apos;로 표시된 플레이스홀더 대화 파일이
                게임 데이터에 존재하지만 비어 있습니다. 개발자는 제스터
                루트를 목표 날짜 없이 &quot;계획됨&quot;으로 나열했습니다.
              </p>
              <p className="text-muted-paper text-xs mt-3">
                The Freak Circus에는 모든 캐릭터를 통틀어 {ENDINGS_TOTAL}개의
                문서화된 엔딩이 있습니다 ({ENDINGS_CONFIRMED}개 확정). 전체 목록은{" "}
                <Link href="/endings" className="text-paper hover:text-circus-red transition-colors underline underline-offset-2">
                  엔딩 아카이브 (EN)
                </Link>{" "}
                를 참조하세요.
              </p>
            </div>
          </div>
        </section>

        {/* ═══ 관련 파일 ═══ */}
        <section className="bg-void-black py-16 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div className="font-label text-[0.6rem] mb-4" style={{ color: accent }}>
              관련 파일
            </div>
            <div className="flex flex-wrap gap-2">
              {[
                { l: "모든 캐릭터 (KO)", h: "/ko/characters" },
                { l: "티켓 테이커", h: "/ko/characters/ticket-taker" },
                { l: "모든 이론", h: "/ko/theories" },
                { l: "엔딩 아카이브", h: "/ko/endings" },
                { l: "로어 아카이브", h: "/ko/lore" },
                { l: "공략", h: "/ko/walkthroughs" },
              ].map((lnk) => (
                <Link
                  key={lnk.h}
                  href={lnk.h}
                  className="font-label text-[0.55rem] px-3 py-1.5 border border-dark-border text-faint-paper hover:border-circus-red hover:text-paper transition-colors"
                >
                  {lnk.l}
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ 여기서 무엇을 할 수 있나요? ═══ */}
        <section className="bg-void-black py-16 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              여기서 무엇을 할 수 있나요?
            </div>
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-paper mb-6">
              조사를 계속하세요
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { label: "모든 캐릭터 (KO)", href: "/ko/characters", note: "다섯 주요 캐릭터의 검증된 개요" },
                { label: "Day 2 공략", href: "/ko/walkthroughs/day-2", note: "제스터가 인터랙티브 캐릭터로 도입된 Day 2 콘텐츠" },
                { label: "엔딩 상태", href: "/ko/guides/endings", note: "전 게임의 확정 대 계획 엔딩" },
                { label: "Day 1 공략", href: "/ko/walkthroughs/day-1", note: '제스터가 처음 등장한 "Missing" 배드 엔딩의 맥락' },
              ].map((l) => (
                <Link key={l.href + l.label} href={l.href} className="group block">
                  <div className="archive-card h-full transition-all duration-300 group-hover:border-circus-red/40">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-heading text-base text-paper group-hover:text-circus-red transition-colors">
                        {l.label}
                      </span>
                      <span className="text-circus-red text-sm">→</span>
                    </div>
                    {l.note && (
                      <p className="text-faint-paper text-xs mt-2 leading-relaxed">{l.note}</p>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ FAQ ═══ */}
        <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-4xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span
                className="inline-block w-6 h-px"
                style={{ background: accent }}
              />
              자주 묻는 질문
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              질문 &amp; 답변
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
                      [−]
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
      </article>

      {/* ═══ 한국어 푸터 바 ═══ */}
      <section className="bg-void-black px-4 md:px-12 pb-12">
        <div className="max-w-6xl mx-auto">
          <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
            <p className="text-faint-paper text-xs leading-relaxed">
              {KO_FOOTER_NOTE} 2026년 10월 18일 검토.
            </p>
            <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
              <Link href="/ko/" className="text-circus-red hover:opacity-80">
                ← 돌아가기 (KO)
              </Link>
              <Link href="/characters/jester" className="text-faint-paper hover:text-paper">
                ENGLISH VERSION
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ContinueExploring lang="ko" />
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jesterJsonLd) }} />
    </main>
  );
}
