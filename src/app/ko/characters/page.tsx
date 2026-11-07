import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { KO_FOOTER_NOTE } from "@/i18n/ko";
import {
  CHARACTERS_COUNT,
  CHARACTER_PROFILES,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  MAIN_CHARACTERS,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "The Freak Circus 캐릭터 — 피에로, 할리퀸, 닥터 등 | 한국어",
  description:
    "The Freak Circus의 5명의 주요 캐릭터: 피에로, 할리퀸, 닥터, 제스터, 티켓 테이커, 그리고 콜롬비나. 공식 출처로 확인된 사실과 커뮤니티의 이론을 구분해 정리했습니다.",
  keywords: [
    "The Freak Circus 캐릭터",
    "피에로 The Freak Circus",
    "할리퀸 The Freak Circus",
    "닥터 The Freak Circus",
    "제스터 The Freak Circus",
    "티켓 테이커",
    "프릭 서커스 캐릭터 키",
    "프릭 서커스 캐릭터 생일",
    "프릭 서커스 캐릭터 이름",
  ],
  alternates: { canonical: "https://freak-circus.com/ko/characters" },
};

// 팩트 레지스트리의 값은 영어 리터럴이며, 표시용으로만 한국어로 변환합니다.
// 공식 출처가 없는 필드는 정직하게 표시합니다.
const KO_VALUE_MAP: Record<string, string> = {
  Golden: "황금색",
  "Poisonous Green": "맹독 녹색",
  Male: "남성",
  "Silent Yandere": "무성 얀데레",
  "Seductive Rival": "매혹적인 라이벌",
  "The Clown": "광대",
  "The Rival": "라이벌",
  "The Trickster": "어릿광대",
  "The Circus Physician": "서커스 의사",
  "The Gatekeeper": "관문 지키미",
  "Deceased Performer": "고인의 공연자",
};
const koValue = (v?: string) => (v ? (KO_VALUE_MAP[v] ?? v) : undefined);

const KO_NOT_DISCLOSED = "공식 미공개";

function FactCell({ value }: { value?: string }) {
  const v = koValue(value);
  if (v) {
    return (
      <span className="text-paper">
        {v}{" "}
        <span className="text-green-500" title="공식 또는 다수의 출처로 확인됨">✓</span>
      </span>
    );
  }
  return <span className="text-faint-paper">{KO_NOT_DISCLOSED}</span>;
}

const characters = [
  {
    name: "피에로",
    archetype: "과묵한 얀데레",
    status: "✓ 확인됨",
    desc: "조용하고 관찰력이 뛰어나며 깊은 집착을 보인다. 필요한 것 이상으로는 거의 말하지 않지만, 그 존재감은 무시할 수 없다. 키: 198 cm. 황금빛 눈.",
    enHref: "/ko/characters/pierrot",
  },
  {
    name: "할리퀸",
    archetype: "매혹적인 라이벌",
    status: "✓ 확인됨",
    desc: "카리스마 넘치는 라이벌로, 모든 상호작용을 위험한 시험으로 바꾼다. 맹독 같은 녹색 눈. Day 1의 「Missing」 엔딩과 연관.",
    enHref: "/ko/characters/harlequin",
  },
  {
    name: "닥터",
    archetype: "서커스 의사",
    status: "✓ 확인됨",
    desc: "Day 1의 「Missing」 엔딩 장면과 Day 2의 의료 텐트 루트에 등장. 역할의 전모는 아직 개발 중.",
    enHref: "/ko/characters/doctor",
  },
  {
    name: "제스터",
    archetype: "어릿광대",
    status: "✓ 확인됨",
    desc: "다섯 명의 주요 캐릭터 중 한 명. 「Missing」 장면에서 닥터와 티켓 테이커와 함께 등장. 루트 상세는 아직 미확인.",
    enHref: "/ko/characters/jester",
  },
  {
    name: "티켓 테이커",
    archetype: "표 받는 사람",
    status: "✓ 확인됨",
    desc: "다섯 번째 주요 캐릭터. 전용 루트는 커뮤니티에서 가장 기록이 적은 루트 중 하나 — 널리 돌아다니는 내용 대부분은 추측.",
    enHref: "/ko/characters/ticket-taker",
  },
];

const relationships = [
  {
    pair: "피에로 ↔ 할리퀸",
    tag: "✓ 확인됨",
    desc: "게임의 중심이 되는 라이벌 관계. Day 2에 밝혀지는 콜롬비나의 전설이 두 사람이 라이벌인 이유를 설명 — 할리퀸이 콜롬비나를 죽였고, 그것이 이야기를 움직이는 갈등.",
  },
  {
    pair: "피에로 ↔ 콜롬비나",
    tag: "✓ 확인됨",
    desc: "콜롬비나의 죽음은 피에로에게 깊은 영향을 준다. 그녀의 죽음 이전 두 사람의 관계는 아직 완전히 검증되지 않았다.",
  },
  {
    pair: "할리퀸 ↔ 콜롬비나",
    tag: "✓ 확인됨",
    desc: "할리퀸이 콜롬비나를 죽였다. 게임에서 확인된 가장 중요한 플롯 포인트.",
  },
  {
    pair: "닥터 ↔ 티켓 테이커",
    tag: "△ 미확인",
    desc: "둘 다 Day 2의 텐트 루트에 등장. 두 사람 사이에 더 깊은 연결이 있는지는 커뮤니티의 추측일 뿐, 검증되지 않았다.",
  },
  {
    pair: "제스터 ↔ 전체 캐릭터",
    tag: "△ 미확인",
    desc: "제스터는 Day 2의 텐트 루트에서 다른 캐릭터들과 함께 등장. 구체적인 관계는 아직 기록이 부족하다.",
  },
];

const communityInterest = [
  { char: "피에로", interest: "가장 많이 회자 — 콜롬비나의 전설과 피에로–할리퀸 라이벌 관계의 중심." },
  { char: "할리퀸", interest: "화제 2위 — 확인된 배드 엔딩 「Missing」의 묵직한 존재." },
  { char: "콜롬비나", interest: "고인이지만 관심 높음 — 그녀의 전설이 이야기를 이끈다." },
  { char: "닥터", interest: "관심 보통 — Day 2의 호러 장면이 화제." },
  { char: "제스터", interest: "관심 상승 중 — Day 2의 서사자 역할. 다른 캐릭터보다 기록이 적음." },
  { char: "티켓 테이커", interest: "관심 보통 — 처음 만나는 캐릭터. 핑크 티켓의 의미는 논쟁 중." },
];

const routes = [
  {
    name: "피에로",
    status: "루트 확인됨",
    desc: "우울한 광대. Day 1에서 등장, Day 2의 텐트 루트와 콜롬비나의 전설을 통해 이야기가 깊어진다.",
    href: "/ko/characters/pierrot",
  },
  {
    name: "할리퀸",
    status: "루트 확인됨",
    desc: "매혹적인 라이벌. 확인된 배드 엔딩 「Missing」을 보유, 공격적이고 코믹하게 갈라지는 대화가 특징.",
    href: "/ko/characters/harlequin",
  },
  {
    name: "닥터",
    status: "Day 2 캐릭터",
    desc: "서커스의 의사, Day 2에 등장. 티켓 테이커와 함께 텐트 호러 장면에 출연.",
    href: "/ko/characters/doctor",
  },
  {
    name: "제스터",
    status: "Day 2 캐릭터",
    desc: "Day 2에 등장하는 서사자 캐릭터. 텐트 루트 콘텐츠의 일부.",
    href: "/ko/characters/jester",
  },
];

const endingsByChar = [
  {
    name: "피에로",
    tag: "◐ 커뮤니티",
    desc: `개발자가 ${ENDINGS_PLANNED}개의 엔딩을 계획했지만, 현재 버전에는 구현된 것이 없다. 구체적인 조건은 알려지지 않았다.`,
  },
  {
    name: "할리퀸",
    tag: "✓ 확인됨",
    desc: `배드 엔딩 「Missing」이 확인됨. 개발자가 공표한 계획된 엔딩 ${ENDINGS_PLANNED}개 중 하나는 할리퀸용이지만, 세부 사항은 공개되지 않았다.`,
  },
  {
    name: "닥터",
    tag: "△ 미확인",
    desc: "확인된 엔딩 없음. 개발자가 공표한 계획된 엔딩과 닥터의 관계는 공개되지 않았다.",
  },
  {
    name: "제스터",
    tag: "△ 미확인",
    desc: "확인된 엔딩 없음. Day 3가 제스터 전용 콘텐츠를 추가할 수 있다.",
  },
];

const theories = [
  {
    char: "피에로",
    theory: "일부 플레이어는 다회차 플레이 후 대사가 바뀐다고 보고 — 「리플레이 인식」을 시사하지만, 숨겨진 메커니즘은 검증되지 않았다.",
  },
  {
    char: "할리퀸",
    theory: "커뮤니티 회원이 「공격적 vs 코믹」 선택지 시스템을 묘사. 다른 엔딩으로 이어지는지는 미검증.",
  },
  {
    char: "닥터",
    theory: "닥터가 게임에 대한 메타 인식을 갖고 있다는 추측이 있다. Day 2에서 그의 관찰자 역할에 근거하지만, 구체적인 대사는 검증되지 않았다.",
  },
  {
    char: "콜롬비나",
    theory: "그녀의 죽음은 확인됨. 이야기에 추가 층이 있는지(예: 저 너머에서 지켜보는 그녀)는 미검증 추측.",
  },
];

const searchedQuestions = [
  {
    q: "The Freak Circus의 캐릭터는 몇 명인가요?",
    a: `${CHARACTERS_COUNT}명의 주요 캐릭터: ${MAIN_CHARACTERS.join(", ")}. 콜롬비나는 설정상 언급되는 고인의 캐릭터.`,
  },
  {
    q: "피에로는 악인가요?",
    a: "피에로는 얀데레 — 강박적이고 소유욕이 강한 캐릭터로 묘사됩니다. 「악」인지는 해석에 따라 다르다. 그의 행동은 콜롬비나의 전설에 의해 움직인다.",
  },
  {
    q: "할리퀸은 남자인가요 여자인가요?",
    a: "할리퀸은 남성. VNDB로 확인.",
  },
  {
    q: "콜롬비나에게 무슨 일이 있었나요?",
    a: "콜롬비나는 할리퀸에게 살해당했다. 여러 출처로 확인되며, 피에로–할리퀸 라이벌 관계를 움직이는 중심 사건.",
  },
  {
    q: "닥터는 루트가 있나요?",
    a: "닥터는 Day 2의 텐트 루트에 등장. 전용 플레이 루트와 특정 엔딩이 있는지는 미검증.",
  },
  {
    q: "Day 3에 새 캐릭터가 나오나요?",
    a: "Day 3는 계획됐지만 미출시. 새 캐릭터 추가 여부는 알려지지 않았다.",
  },
];

const faqs = [
  {
    q: "주요 캐릭터가 누구인가요?",
    a: "피에로와 할리퀸은 Day 1에 등장하는 두 주인공. 닥터, 제스터, 티켓 테이커는 Day 2 업데이트로 추가. 콜롬비나는 고인의 (플레이 불가) 캐릭터.",
  },
  {
    q: "콜롬비나는 플레이할 수 있나요?",
    a: "아니오. 콜롬비나는 고인으로, 할리퀸에게 살해당했다. 그녀의 이야기는 Day 2의 콜롬비나 전설을 통해 전해진다.",
  },
  {
    q: "캐릭터마다 엔딩이 몇 개인가요?",
    a: `이름이 확인된 엔딩은 「Missing」(할리퀸 연관) 하나뿐. 현재 버전에서 확인된 엔딩은 ${ENDINGS_CONFIRMED}개, 개발자가 공개한 계획된 엔딩은 ${ENDINGS_PLANNED}개 — 아직 구현되지 않았다. 각 계획 엔딩이 어떤 캐릭터와 연관인지는 미검증.`,
  },
  {
    q: "어느 캐릭터부터 시작해야 하나요?",
    a: "피에로와 할리퀸은 Day 1부터 가능. 커뮤니티에는 어느 쪽부터 시작할지에 대한 합의가 없 — 두 루트 모두 진입점으로 설계됐다.",
  },
  {
    q: "Day 3에 새 캐릭터가 추가되나요?",
    a: "Day 3는 계획됐지만 미출시. 새 캐릭터 추가 또는 기존 캐릭터 확장 여부는 알려지지 않았다.",
  },
];

const recommendations = [
  {
    from: "피에로",
    text: "피에로가 마음에 든다면:",
    links: [
      { name: "할리퀸 가이드", href: "/ko/characters/harlequin" },
      { name: "닥터 가이드", href: "/ko/characters/doctor" },
    ],
  },
  {
    from: "할리퀸",
    text: "할리퀸이 마음에 든다면:",
    links: [
      { name: "피에로 가이드", href: "/ko/characters/pierrot" },
      { name: "닥터 가이드", href: "/ko/characters/doctor" },
    ],
  },
  {
    from: "닥터",
    text: "닥터가 마음에 든다면:",
    links: [
      { name: "피에로 가이드", href: "/ko/characters/pierrot" },
      { name: "할리퀸 가이드", href: "/ko/characters/harlequin" },
    ],
  },
];

export default function KoCharacters() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <section className="relative overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-12">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            5명의 주요 캐릭터 + 콜롬비나
          </p>
          <h1 className="font-archive text-4xl md:text-6xl leading-[0.9] mb-4">캐릭터</h1>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed">
            게임에는 5명의 주요 캐릭터가 있습니다. 각 캐릭터별로 한국어 전체 가이드(증거 매트릭스 포함)가 준비되어 있습니다 —{" "}
            <Link href="/characters/" className="text-circus-red hover:opacity-80">
              또는 영어 전체 아카이브를 참조하세요
            </Link>.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
          {characters.map((c) => (
            <div key={c.name} className="border border-dark-border p-6 flex flex-col">
              <div className="flex items-start justify-between gap-3 mb-3">
                <h2 className="font-archive text-xl">{c.name}</h2>
                <span className="font-label text-[0.55rem] tracking-widest text-circus-red border border-dark-border px-1.5 py-0.5 shrink-0">
                  {c.archetype}
                </span>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed flex-1">{c.desc}</p>
              <p className="text-faint-paper text-xs mt-4">{c.status}</p>
              <Link
                href={c.enHref}
                className="font-label text-[0.6rem] tracking-widest text-circus-red mt-3 hover:opacity-80"
              >
                전체 가이드 →
              </Link>
            </div>
          ))}
          <div className="border border-dark-border p-6 flex flex-col border-circus-red/40">
            <div className="flex items-start justify-between gap-3 mb-3">
              <h2 className="font-archive text-xl text-faint-paper">콜롬비나</h2>
              <span className="font-label text-[0.55rem] tracking-widest text-faint-paper border border-dark-border px-1.5 py-0.5 shrink-0">
                고인
              </span>
            </div>
            <p className="text-faint-paper text-sm leading-relaxed flex-1">
              서커스 과거의 핵심 캐릭터. 게임 사건 이전에 할리퀸에게 살해당한 것이 확인됨. 플레이 가능한 주요
              캐릭터는 아님 — 이야기의 일부.
            </p>
            <p className="text-faint-paper text-xs mt-4">✓ 확인됨</p>
            <Link
              href="/ko/characters/columbina"
              className="font-label text-[0.6rem] tracking-widest text-circus-red mt-3 hover:opacity-80"
            >
              전체 가이드 →
            </Link>
          </div>
        </div>

        {/* ═══ 확인된 사실 비교표 ═══ */}
        <section className="py-12 border-t border-dark-border">
          <p className="font-label text-circus-red mb-4 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            출처가 있는 데이터만 — 있는 그대로
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-4">
            키, 눈, 생일 — 실제로 확인된 것
          </h2>
          <p className="text-faint-paper text-sm mb-8 max-w-3xl leading-relaxed">
            팬 위키에는 이 캐릭터들의 생일, 나이, 신체 수치 등이 만들어져 돌아다니고 있습니다. 이
            표는 공식 출처나 다수의 출처로 거슬러 올라갈 수 있는 것만을 나열하며, 나머지는 추측으로
            채우지 않고 <em>공식 미공개</em>로 표시합니다. 데이터는 영어판과 동일한 사이트 전체의{" "}
            <Link href="/ko/contribute" className="text-circus-red hover:opacity-80">팩트 레지스트리</Link>에서
            가져옵니다.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-dark-border">
              <thead>
                <tr className="border-b border-dark-border">
                  <th className="p-3 text-left font-label text-[0.6rem] tracking-widest text-faint-paper">캐릭터</th>
                  <th className="p-3 text-left font-label text-[0.6rem] tracking-widest text-faint-paper">키</th>
                  <th className="p-3 text-left font-label text-[0.6rem] tracking-widest text-faint-paper">눈</th>
                  <th className="p-3 text-left font-label text-[0.6rem] tracking-widest text-faint-paper">성별</th>
                  <th className="p-3 text-left font-label text-[0.6rem] tracking-widest text-faint-paper">아키타입</th>
                  <th className="p-3 text-left font-label text-[0.6rem] tracking-widest text-faint-paper">생일</th>
                </tr>
              </thead>
              <tbody>
                {CHARACTER_PROFILES.map((ch) => (
                  <tr key={ch.id} className="border-b border-dark-border">
                    <td className="p-3">
                      <Link href={`/ko/characters/${ch.id}`} className="text-paper font-bold hover:text-circus-red transition-colors">
                        {ch.name}
                      </Link>
                      <span className="block text-faint-paper text-xs">{koValue(ch.role) ?? ch.role}</span>
                    </td>
                    <td className="p-3 text-xs"><FactCell value={ch.height} /></td>
                    <td className="p-3 text-xs"><FactCell value={ch.eyes} /></td>
                    <td className="p-3 text-xs"><FactCell value={ch.gender} /></td>
                    <td className="p-3 text-xs"><FactCell value={ch.archetype} /></td>
                    <td className="p-3 text-xs">
                      <span className="text-faint-paper">{KO_NOT_DISCLOSED}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-faint-paper text-xs mt-4 leading-relaxed">
            개발자가 공식적으로 공개한 캐릭터 생일은 없습니다. 공식 출처를 찾으면{" "}
            <Link href="/ko/contribute" className="text-circus-red hover:opacity-80">기여 페이지</Link>에서
            제출해 주세요.
          </p>
        </section>

        {/* ═══ 캐릭터 간 관계 ═══ */}
        <section className="py-12 border-t border-dark-border">
          <p className="font-label text-circus-red mb-4 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            검증된 출처 기반
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-8">캐릭터 간 관계</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {relationships.map((r) => (
              <div key={r.pair} className="border border-dark-border p-5">
                <div className="flex items-center gap-3 mb-2 flex-wrap">
                  <h3 className="font-archive text-sm">{r.pair}</h3>
                  <span
                    className={`font-label text-[0.55rem] tracking-widest ${
                      r.tag.startsWith("✓") ? "text-circus-red" : "text-faint-paper"
                    }`}
                  >
                    {r.tag}
                  </span>
                </div>
                <p className="text-faint-paper text-xs leading-relaxed">{r.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ═══ 커뮤니티 관심도 ═══ */}
        <section className="py-12 border-t border-dark-border">
          <p className="font-label text-circus-red mb-4 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            커뮤니티 토론과 YouTube 조회수 기준
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-8">커뮤니티 관심도</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {communityInterest.map((item) => (
              <div key={item.char} className="border border-dark-border p-4 flex items-start gap-3">
                <span className="font-label text-[0.6rem] tracking-widest text-circus-red shrink-0 mt-0.5">
                  {item.char}
                </span>
                <span className="text-faint-paper text-xs leading-relaxed">{item.interest}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ═══ 캐릭터 루트 ═══ */}
        <section className="py-12 border-t border-dark-border">
          <p className="font-label text-circus-red mb-4 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            확인된 루트와 Day 2 캐릭터
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-8">캐릭터 루트</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {routes.map((r) => (
              <div key={r.name} className="border border-dark-border p-6 flex flex-col">
                <span className="font-label text-[0.55rem] tracking-widest text-circus-red border border-dark-border px-1.5 py-0.5 mb-3 self-start">
                  {r.status}
                </span>
                <h3 className="font-archive text-xl mb-2">{r.name}</h3>
                <p className="text-faint-paper text-sm leading-relaxed flex-1">{r.desc}</p>
                <Link href={r.href} className="font-label text-[0.6rem] tracking-widest text-circus-red mt-4 hover:opacity-80">
                  캐릭터 보기 →
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* ═══ 캐릭터 엔딩 ═══ */}
        <section className="py-12 border-t border-dark-border">
          <p className="font-label text-circus-red mb-4 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            캐릭터별 연관 엔딩 현황
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-8">캐릭터 엔딩</h2>
          <div className="border border-dark-border p-6 space-y-4">
            {endingsByChar.map((e) => (
              <div key={e.name} className="flex items-start gap-3">
                <span className="font-label text-[0.6rem] tracking-widest text-circus-red shrink-0 w-24 mt-0.5">
                  {e.name}
                </span>
                <span className="text-faint-paper text-sm leading-relaxed">{e.desc}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ═══ 커뮤니티 이론 ═══ */}
        <section className="py-12 border-t border-dark-border">
          <p className="font-label text-circus-red mb-4 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            개발자 확인 없음
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-8">커뮤니티 이론</h2>
          <div className="space-y-4">
            {theories.map((t) => (
              <div key={t.char} className="border border-dark-border p-5">
                <div className="flex items-center gap-3 mb-2">
                  <span className="font-label text-[0.6rem] tracking-widest text-circus-red">{t.char}</span>
                  <span className="font-label text-[0.55rem] tracking-widest text-faint-paper">🧠 이론</span>
                </div>
                <p className="text-faint-paper text-sm leading-relaxed">{t.theory}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ═══ 추가 캐릭터 탐색 ═══ */}
        <section className="py-12 border-t border-dark-border">
          <p className="font-label text-circus-red mb-4 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            놓쳤을 수 있는 연결
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-8">추가 캐릭터 탐색</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {recommendations.map((rec) => (
              <div key={rec.from} className="border border-dark-border p-6">
                <p className="font-label text-[0.6rem] tracking-widest text-faint-paper mb-3">
                  {rec.from}이/가 마음에 든다면:
                </p>
                <div className="flex flex-wrap gap-3">
                  {rec.links.map((link) => (
                    <Link
                      key={link.name}
                      href={link.href}
                      className="px-4 py-2 border border-dark-border text-faint-paper hover:border-circus-red hover:text-circus-red transition-colors font-label text-[0.6rem] tracking-widest"
                    >
                      {link.name}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ═══ 자주 검색하는 질문 ═══ */}
        <section className="py-12 border-t border-dark-border">
          <p className="font-label text-circus-red mb-4 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            직접적인 답변
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-8">자주 검색하는 질문</h2>
          <div className="space-y-4">
            {searchedQuestions.map((item) => (
              <div key={item.q} className="border border-dark-border p-6">
                <h3 className="font-archive text-lg mb-2">{item.q}</h3>
                <p className="text-faint-paper text-sm leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ═══ 캐릭터 FAQ ═══ */}
        <section className="py-12 border-t border-dark-border">
          <p className="font-label text-circus-red mb-4 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            자주 묻는 질문
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-8">캐릭터 FAQ</h2>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <div key={faq.q} className="border border-dark-border p-6">
                <h3 className="font-archive text-lg mb-2">{faq.q}</h3>
                <p className="text-faint-paper text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {KO_FOOTER_NOTE} 2026년 10월 18일 검토.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/ko/" className="text-circus-red hover:opacity-80">
              ← 홈 (KO)
            </Link>
            <Link href="/characters/" className="text-faint-paper hover:text-paper">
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
