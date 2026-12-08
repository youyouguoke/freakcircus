import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { VI_FOOTER_NOTE, VI_STATUS_LABELS } from "@/i18n/vi";
import {
  CHARACTERS_COUNT,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  MAIN_CHARACTERS,
  CHARACTER_PROFILES,
  PIERROT_HEIGHT,
  PIERROT_EYES,
  HARLEQUIN_EYES,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Nhân vật The Freak Circus — Pierrot, Harlequin, Doctor và các nhân vật khác | Tiếng Việt",
  description:
    "Năm nhân vật chính của The Freak Circus: Pierrot, Harlequin, Doctor, Jester và Ticket Taker, cùng Columbina. Những gì đã được xác nhận bởi các nguồn chính thức, tách biệt khỏi các thuyết của cộng đồng.",
  keywords: [
    "The Freak Circus nhân vật",
    "Pierrot The Freak Circus",
    "Harlequin The Freak Circus",
    "Doctor The Freak Circus",
    "Jester The Freak Circus",
    "Ticket Taker",
    "chiều cao nhân vật Freak Circus",
    "sinh nhật nhân vật Freak Circus",
    "tên nhân vật Freak Circus",
  ],
  alternates: { canonical: "https://freak-circus.com/vi/characters" },
};

// Localized display names (official EN names come from site-facts)
const VI_CHARACTER_NAMES: Record<string, string> = {
  Pierrot: "Pierrot",
  Harlequin: "Harlequin",
  "The Doctor": "Doctor",
  Jester: "Jester",
  "Ticket Taker": "Ticket Taker",
};
const VI_MAIN_CHARACTERS = MAIN_CHARACTERS.map((n) => VI_CHARACTER_NAMES[n]);

// Localized fact-table labels — values come from the site-facts registry;
// anything without an official basis renders as "Chưa được công bố chính thức".
const VI_NOT_DISCLOSED = "Chưa được công bố chính thức";

const VI_FACT_ROLES: Record<string, string> = {
  "The Clown": "Chú hề",
  "The Rival": "Đối thủ",
  "The Trickster": "Kẻ lừa đảo",
  "The Circus Physician": "Bác sĩ của gánh xiếc",
  "The Gatekeeper": "Ngưởi soát vé",
  "Deceased Performer": "Nghệ sĩ đã khuất",
};

const VI_FACT_VALUES: Record<string, string> = {
  Golden: "Vàng",
  "Poisonous Green": "Xanh lục độc",
  Male: "Nam",
  "Silent Yandere": "Yandere lặng lẽ",
  "Seductive Rival": "Đối thủ quyến rũ",
};

const TAG_CONFIRMED = `✓ ${VI_STATUS_LABELS.confirmed}`;
const TAG_COMMUNITY = `◐ ${VI_STATUS_LABELS.community_reported}`;
const TAG_UNVERIFIED = `△ ${VI_STATUS_LABELS.unverified}`;
const TAG_THEORY = `🧠 ${VI_STATUS_LABELS.theory}`;

function FactCell({ value }: { value?: string }) {
  if (value) {
    return (
      <span className="text-paper">
        {VI_FACT_VALUES[value] ?? value}{" "}
        <span className="text-green-500" title="Được xác nhận bởi nguồn chính thức hoặc nhiều nguồn">✓</span>
      </span>
    );
  }
  return <span className="text-faint-paper/60">{VI_NOT_DISCLOSED}</span>;
}

const FACT_COLUMNS: { key: "height" | "eyes" | "gender" | "archetype" | "birthday"; label: string }[] = [
  { key: "height", label: "Chiều cao" },
  { key: "eyes", label: "Màu mắt" },
  { key: "gender", label: "Giới tính" },
  { key: "archetype", label: "Nguyên mẫu" },
  { key: "birthday", label: "Sinh nhật" },
];

const characters = [
  {
    name: "Pierrot",
    archetype: "Yandere lặng lẽ",
    status: TAG_CONFIRMED,
    desc: `Lặng lẽ, quan sát và cực kỳ chiếm hữu. Anh hiếm khi nói nhiều hơn mức cần thiết, nhưng sự hiện diện của anh không thể phớt lờ. Chiều cao: ${PIERROT_HEIGHT}. Màu mắt: ${VI_FACT_VALUES[PIERROT_EYES]}.`,
    enHref: "/vi/characters/pierrot",
  },
  {
    name: "Harlequin",
    archetype: "Đối thủ quyến rũ",
    status: TAG_CONFIRMED,
    desc: `Một đối thủ đầy sức hút, biến mọi tương tác thành một phép thử nguy hiểm. Màu mắt: ${VI_FACT_VALUES[HARLEQUIN_EYES]}. Gắn liền với kết thúc "Missing" của Day 1.`,
    enHref: "/vi/characters/harlequin",
  },
  {
    name: "Doctor",
    archetype: "Bác sĩ của gánh xiếc",
    status: TAG_CONFIRMED,
    desc: "Xuất hiện trong cảnh kết thúc \"Missing\" (Day 1) và trong các tuyến lều y tế ở Day 2. Vai trò đầy đủ của anh vẫn đang được phát triển.",
    enHref: "/vi/characters/doctor",
  },
  {
    name: "Jester",
    archetype: "Kẻ tinh nghịch",
    status: TAG_CONFIRMED,
    desc: "Một trong năm nhân vật chính. Xuất hiện cùng Doctor và Ticket Taker trong cảnh \"Missing\". Chi tiết tuyến của anh: chưa được xác nhận.",
    enHref: "/vi/characters/jester",
  },
  {
    name: "Ticket Taker",
    archetype: "Ngưởi soát vé",
    status: TAG_CONFIRMED,
    desc: "Nhân vật chính thứ năm. Tuyến riêng của anh là một trong những tuyến ít được cộng đồng ghi chép nhất — phần lớn những gì lan truyền đều là suy đoán.",
    enHref: "/vi/characters/ticket-taker",
  },
];

const relationships = [
  {
    pair: "Pierrot ↔ Harlequin",
    tag: TAG_CONFIRMED,
    desc: "Mâu thuẫn trung tâm của game. Truyền thuyết về Columbina được tiết lộ ở Day 2 giải thích lý do họ là đối thủ — Harlequin đã giết Columbina, và xung đột này thúc đẩy câu chuyện.",
  },
  {
    pair: "Pierrot ↔ Columbina",
    tag: TAG_CONFIRMED,
    desc: "Cái chết của Columbina ảnh hưởng sâu sắc đến Pierrot. Bản chất mối quan hệ giữa họ trước khi cô mất chưa được xác minh đầy đủ.",
  },
  {
    pair: "Harlequin ↔ Columbina",
    tag: TAG_CONFIRMED,
    desc: "Harlequin đã giết Columbina. Đây là chi tiết cốt truyện được xác nhận quan trọng nhất của game.",
  },
  {
    pair: "Doctor ↔ Ticket Taker",
    tag: TAG_UNVERIFIED,
    desc: "Cả hai xuất hiện trong các tuyến lều ở Day 2. Nếu có mối liên hệ sâu hơn giữa họ, đó là suy đoán của cộng đồng, chưa được xác minh.",
  },
  {
    pair: "Jester ↔ Tất cả nhân vật",
    tag: TAG_UNVERIFIED,
    desc: "Jester xuất hiện trong các tuyến lều ở Day 2 cùng các nhân vật khác. Các mối quan hệ cụ thể của anh vẫn ít được ghi chép.",
  },
];

const communityInterest = [
  { char: "Pierrot", interest: "Được bàn tán nhiều nhất — trung tâm của truyền thuyết Columbina và mâu thuẫn Pierrot–Harlequin." },
  { char: "Harlequin", interest: "Được bàn tán nhiều thứ hai — sở hữu kết thúc xấu đã xác nhận \"Missing\"." },
  { char: "Columbina", interest: "Mức quan tâm cao dù cô đã khuất — truyền thuyết của cô gánh câu chuyện." },
  { char: "Doctor", interest: "Mức quan tâm vừa phải — các cảnh kinh dị ở Day 2 gây nhiều thảo luận." },
  { char: "Jester", interest: "Mức quan tâm đang tăng — vai trò người kể chuyện ở Day 2, ít được ghi chép hơn các nhân vật khác." },
  { char: "Ticket Taker", interest: "Mức quan tâm vừa phải — nhân vật đầu tiên bạn gặp; ý nghĩa của tấm vé hồng vẫn đang tranh cãi." },
];

const routes = [
  {
    name: "Pierrot",
    status: "Tuyến đã xác nhận",
    desc: "Chú hề u sầu. Ra mắt ở Day 1, câu chuyện của anh đào sâu hơn ở Day 2 qua các tuyến lều và truyền thuyết Columbina.",
    href: "/vi/characters/pierrot",
  },
  {
    name: "Harlequin",
    status: "Tuyến đã xác nhận",
    desc: "Đối thủ quyến rũ. Sở hữu kết thúc xấu đã xác nhận \"Missing\" cùng các nhánh hội thoại vừa hung hăng vừa hài hước.",
    href: "/vi/characters/harlequin",
  },
  {
    name: "Doctor",
    status: "Nhân vật Day 2",
    desc: "Bác sĩ của gánh xiếc, ra mắt ở Day 2. Xuất hiện trong các cảnh kinh dị của lều cùng Ticket Taker.",
    href: "/vi/characters/doctor",
  },
  {
    name: "Jester",
    status: "Nhân vật Day 2",
    desc: "Nhân vật người kể chuyện ra mắt ở Day 2. Thuộc nội dung các tuyến lều.",
    href: "/vi/characters/jester",
  },
];

const endingsByChar = [
  {
    name: "Pierrot",
    tag: TAG_COMMUNITY,
    desc: `Nhà phát triển đã lên kế hoạch ${ENDINGS_PLANNED} kết thúc, nhưng chưa kết thúc nào được đưa vào phiên bản hiện tại. Điều kiện cụ thể vẫn chưa biết.`,
  },
  {
    name: "Harlequin",
    tag: TAG_CONFIRMED,
    desc: "Kết thúc xấu \"Missing\" đã được xác nhận. \"Harlequin's ending\" được liệt kê là kết thúc theo kế hoạch, chưa có chi tiết.",
  },
  {
    name: "Doctor",
    tag: TAG_UNVERIFIED,
    desc: "Chưa biết kết thúc nào được xác nhận. Chi tiết vẫn chưa biết.",
  },
  {
    name: "Jester",
    tag: TAG_UNVERIFIED,
    desc: "Chưa có kết thúc nào được xác nhận. Day 3 có thể bổ sung nội dung riêng cho Jester.",
  },
];

const theories = [
  {
    char: "Pierrot",
    theory: "Một số người chơi báo cáo hội thoại thay đổi sau nhiều lần chơi, gợi ý một kiểu \"ý thức về người chơi lại\" — nhưng chưa có cơ chế ẩn nào được xác minh.",
  },
  {
    char: "Harlequin",
    theory: "Các thành viên cộng đồng mô tả một hệ thống lựa chọn \"hung hăng vs hài hước\". Liệu nó có dẫn đến các kết thúc khác nhau hay không vẫn chưa được xác minh.",
  },
  {
    char: "Doctor",
    theory: "Một số người suy đoán Doctor có ý thức siêu việt (meta) về trò chơi. Điều này dựa trên vai trò quan sát của anh ở Day 2, nhưng chưa có hội thoại cụ thể nào được xác minh.",
  },
  {
    char: "Columbina",
    theory: "Cái chết của cô đã được xác nhận. Việc câu chuyện của cô có thêm tầng ý nghĩa nào khác (ví dụ: cô quan sát từ cõi sau) thuộc về suy đoán chưa xác minh.",
  },
];

const searchedQuestions = [
  {
    q: "The Freak Circus có bao nhiêu nhân vật?",
    a: `${CHARACTERS_COUNT} nhân vật chính: ${VI_MAIN_CHARACTERS.join(", ")}. Columbina là nhân vật đã khuất được nhắc đến trong lore.`,
  },
  {
    q: "Pierrot có phải là kẻ xấu không?",
    a: "Pierrot được mô tả là nhân vật yandere — ám ảnh và chiếm hữu. Anh có \"xấu\" hay không tùy thuộc cách diễn giải. Hành vi của anh được thúc đẩy bởi truyền thuyết Columbina.",
  },
  {
    q: "Harlequin là nam hay nữ?",
    a: "Harlequin là nam. Được xác nhận bởi VNDB.",
  },
  {
    q: "Chuyện gì đã xảy ra với Columbina?",
    a: "Columbina đã bị Harlequin sát hại. Được xác nhận bởi nhiều nguồn, đây là sự kiện trung tâm nuôi dưỡng mâu thuẫn Pierrot–Harlequin.",
  },
  {
    q: "Doctor có tuyến riêng không?",
    a: "Doctor xuất hiện trong các tuyến lều ở Day 2. Liệu anh có tuyến chơi riêng với các kết thúc riêng hay không vẫn chưa được xác minh.",
  },
  {
    q: "Day 3 có thêm nhân vật mới không?",
    a: "Day 3 đã được lên kế hoạch nhưng chưa phát hành. Việc nó có thêm nhân vật mới hay không vẫn chưa biết.",
  },
];

const faqs = [
  {
    q: "Nhân vật chính là những ai?",
    a: "Pierrot và Harlequin là hai nhân vật chính ra mắt ở Day 1. Doctor, Jester và Ticket Taker được thêm vào trong bản cập nhật Day 2. Columbina là nhân vật đã khuất (không thể chơi).",
  },
  {
    q: "Columbina có thể chơi được không?",
    a: "Không. Columbina là nhân vật đã khuất, bị Harlequin sát hại. Câu chuyện của cô được kể qua truyền thuyết Columbina ở Day 2.",
  },
  {
    q: "Mỗi nhân vật có bao nhiêu kết thúc?",
    a: `Chỉ có kết thúc "Missing" (gắn với Harlequin) được xác nhận theo tên. Game có ${ENDINGS_CONFIRMED} kết thúc đã xác nhận trong phiên bản hiện tại, và nhà phát triển đã liệt kê ${ENDINGS_PLANNED} kết thúc theo kế hoạch chưa được đưa vào. Nhân vật nào gắn với từng kết thúc theo kế hoạch vẫn chưa được xác minh.`,
  },
  {
    q: "Nên bắt đầu với nhân vật nào?",
    a: "Pierrot và Harlequin có sẵn từ Day 1. Cộng đồng chưa có đồng thuận về việc chọn ai — cả hai tuyến đều được thiết kế làm điểm khởi đầu.",
  },
  {
    q: "Day 3 có thêm nhân vật mới không?",
    a: "Day 3 đã được lên kế hoạch nhưng chưa phát hành. Việc nó có thêm nhân vật mới hay phát triển các nhân vật hiện có vẫn chưa biết.",
  },
];

const recommendations = [
  {
    from: "Pierrot",
    text: "Nếu bạn thích Pierrot, hãy đọc:",
    links: [
      { name: "Hướng dẫn Harlequin", href: "/vi/characters/harlequin" },
      { name: "Hướng dẫn Doctor", href: "/vi/characters/doctor" },
    ],
  },
  {
    from: "Harlequin",
    text: "Nếu bạn thích Harlequin, hãy đọc:",
    links: [
      { name: "Hướng dẫn Pierrot", href: "/vi/characters/pierrot" },
      { name: "Hướng dẫn Doctor", href: "/vi/characters/doctor" },
    ],
  },
  {
    from: "Doctor",
    text: "Nếu bạn thích Doctor, hãy đọc:",
    links: [
      { name: "Hướng dẫn Pierrot", href: "/vi/characters/pierrot" },
      { name: "Hướng dẫn Harlequin", href: "/vi/characters/harlequin" },
    ],
  },
];

export default function ViCharacters() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <section className="relative overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-12">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            5 NHÂN VẬT CHÍNH + COLUMBINA
          </p>
          <h1 className="font-archive text-4xl md:text-6xl leading-[0.9] mb-4">NHÂN VẬT</h1>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed">
            Game có năm nhân vật chính. Mỗi nhân vật đã có hướng dẫn đầy đủ bằng tiếng Việt (kèm ma trận bằng
            chứng) —{" "}
            <Link href="/characters/" className="text-circus-red hover:opacity-80">
              hoặc xem toàn bộ lưu trữ bằng tiếng Anh
            </Link>
            .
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
                HƯỚNG DẪN ĐẦY ĐỦ →
              </Link>
            </div>
          ))}
          <div className="border border-dark-border p-6 flex flex-col border-circus-red/40">
            <div className="flex items-start justify-between gap-3 mb-3">
              <h2 className="font-archive text-xl text-faint-paper">Columbina</h2>
              <span className="font-label text-[0.55rem] tracking-widest text-faint-paper border border-dark-border px-1.5 py-0.5 shrink-0">
                Đã khuất
              </span>
            </div>
            <p className="text-faint-paper text-sm leading-relaxed flex-1">
              Nhân vật quan trọng trong quá khứ của gánh xiếc. Đã xác nhận: bị Harlequin sát hại trước các sự kiện
              của game. Cô không phải nhân vật chính có thể chơi — cô là một phần của câu chuyện.
            </p>
            <p className="text-faint-paper text-xs mt-4">{TAG_CONFIRMED}</p>
            <Link
              href="/vi/characters/columbina"
              className="font-label text-[0.6rem] tracking-widest text-circus-red mt-3 hover:opacity-80"
            >
              HƯỚNG DẪN ĐẦY ĐỦ →
            </Link>
          </div>
        </div>

        {/* ═══ DỮ KIỆN ĐÃ XÁC NHẬN VS CHƯA CÔNG BỐ ═══ */}
        <section className="py-12 border-t border-dark-border">
          <p className="font-label text-circus-red mb-4 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            DỮ KIỆN NHÂN VẬT — ĐÃ XÁC NHẬN VS CHƯA CÔNG BỐ
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-4">Chiều cao, màu mắt &amp; sinh nhật — đâu là thông tin thực sự được xác nhận</h2>
          <p className="text-faint-paper text-sm mb-8 max-w-3xl">
            Các wiki của fan lan truyền sinh nhật, tuổi và số đo bịa đặt cho các nhân vật này. Bảng này chỉ liệt kê
            những gì dựa trên nguồn chính thức hoặc nhiều nguồn — mọi thứ còn lại được đánh dấu là{" "}
            <em>chưa được công bố chính thức</em>, không bao giờ điền bằng phỏng đoán. Dữ kiện lấy từ{" "}
            <Link href="/vi/contribute" className="text-circus-red hover:opacity-80">sổ đăng ký dữ kiện</Link> của trang.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-dark-border">
              <thead>
                <tr className="border-b border-dark-border">
                  <th className="p-3 text-left font-label text-xs text-faint-paper uppercase">Nhân vật</th>
                  {FACT_COLUMNS.map((c) => (
                    <th key={c.label} className="p-3 text-left font-label text-xs text-faint-paper uppercase">{c.label}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {CHARACTER_PROFILES.map((ch) => (
                  <tr key={ch.id} className="border-b border-dark-border/50">
                    <td className="p-3">
                      <Link href={`/vi/characters/${ch.id}`} className="text-paper font-bold hover:text-circus-red transition-colors">
                        {VI_CHARACTER_NAMES[ch.name] ?? ch.name}
                      </Link>
                      <span className="block text-faint-paper/60 text-xs">{VI_FACT_ROLES[ch.role] ?? ch.role}</span>
                    </td>
                    {FACT_COLUMNS.map((c) => (
                      <td key={c.label} className="p-3 text-xs">
                        {c.key === "birthday" ? (
                          <span className="text-faint-paper/60">{VI_NOT_DISCLOSED}</span>
                        ) : (
                          <FactCell value={ch[c.key] as string | undefined} />
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-faint-paper/60 text-xs mt-4">
            Chưa có sinh nhật nhân vật nào được nhà phát triển công bố chính thức. Nếu bạn tìm thấy một nguồn chính
            thức, hãy gửi qua{" "}
            <Link href="/vi/contribute" className="text-circus-red hover:opacity-80">trang đóng góp</Link>.
          </p>
        </section>

        {/* ═══ MỐI QUAN HỆ GIỮA CÁC NHÂN VẬT ═══ */}
        <section className="py-12 border-t border-dark-border">
          <p className="font-label text-circus-red mb-4 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            DỰA TRÊN CÁC NGUỒN ĐÃ XÁC MINH
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-8">MỐI QUAN HỆ GIỮA CÁC NHÂN VẬT</h2>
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

        {/* ═══ MỨC ĐỘ QUAN TÂM CỦA CỘNG ĐỒNG ═══ */}
        <section className="py-12 border-t border-dark-border">
          <p className="font-label text-circus-red mb-4 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            THEO CÁC THẢO LUẬN CỘNG ĐỒNG VÀ LƯỢT XEM YOUTUBE
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-8">MỨC ĐỘ QUAN TÂM CỦA CỘNG ĐỒNG</h2>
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

        {/* ═══ CÁC TUYẾN NHÂN VẬT ═══ */}
        <section className="py-12 border-t border-dark-border">
          <p className="font-label text-circus-red mb-4 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            CÁC TUYẾN ĐÃ XÁC NHẬN VÀ NHÂN VẬT DAY 2
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-8">CÁC TUYẾN NHÂN VẬT</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {routes.map((r) => (
              <div key={r.name} className="border border-dark-border p-6 flex flex-col">
                <span className="font-label text-[0.55rem] tracking-widest text-circus-red border border-dark-border px-1.5 py-0.5 mb-3 self-start">
                  {r.status}
                </span>
                <h3 className="font-archive text-xl mb-2">{r.name}</h3>
                <p className="text-faint-paper text-sm leading-relaxed flex-1">{r.desc}</p>
                <Link href={r.href} className="font-label text-[0.6rem] tracking-widest text-circus-red mt-4 hover:opacity-80">
                  XEM NHÂN VẬT →
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* ═══ KẾT THÚC CỦA NHÂN VẬT ═══ */}
        <section className="py-12 border-t border-dark-border">
          <p className="font-label text-circus-red mb-4 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            NHỮNG GÌ CHÚNG TA BIẾT VỀ KẾT THÚC GẮN VỚI TỪNG NHÂN VẬT
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-8">KẾT THÚC CỦA NHÂN VẬT</h2>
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

        {/* ═══ CÁC THUYẾT CỦA CỘNG ĐỒNG ═══ */}
        <section className="py-12 border-t border-dark-border">
          <p className="font-label text-circus-red mb-4 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            CHƯA CÓ THUYẾT NÀO ĐƯỢC NHÀ PHÁT TRIỂN XÁC NHẬN
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-8">CÁC THUYẾT CỦA CỘNG ĐỒNG</h2>
          <div className="space-y-4">
            {theories.map((t) => (
              <div key={t.char} className="border border-dark-border p-5">
                <div className="flex items-center gap-3 mb-2">
                  <span className="font-label text-[0.6rem] tracking-widest text-circus-red">{t.char}</span>
                  <span className="font-label text-[0.55rem] tracking-widest text-faint-paper">{TAG_THEORY}</span>
                </div>
                <p className="text-faint-paper text-sm leading-relaxed">{t.theory}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ═══ KHÁM PHÁ THÊM NHÂN VẬT ═══ */}
        <section className="py-12 border-t border-dark-border">
          <p className="font-label text-circus-red mb-4 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            NHỮNG LIÊN KẾT CÓ THỂ BẠN CHƯA THẤY
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-8">KHÁM PHÁ THÊM NHÂN VẬT</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {recommendations.map((rec) => (
              <div key={rec.from} className="border border-dark-border p-6">
                <p className="font-label text-[0.6rem] tracking-widest text-faint-paper mb-3">
                  NẾU BẠN THÍCH {rec.from.toUpperCase()}, HÃY ĐỌC:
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

        {/* ═══ CÂU HỎI ĐƯỢC TÌM KIẾM NHIỀU NHẤT ═══ */}
        <section className="py-12 border-t border-dark-border">
          <p className="font-label text-circus-red mb-4 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            TRẢ LỜI TRỰC TIẾP
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-8">CÂU HỎI ĐƯỢC TÌM KIẾM NHIỀU NHẤT</h2>
          <div className="space-y-4">
            {searchedQuestions.map((item) => (
              <div key={item.q} className="border border-dark-border p-6">
                <h3 className="font-archive text-lg mb-2">{item.q}</h3>
                <p className="text-faint-paper text-sm leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ═══ FAQ NHÂN VẬT ═══ */}
        <section className="py-12 border-t border-dark-border">
          <p className="font-label text-circus-red mb-4 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            CÂU HỎI THƯỜNG GẶP
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-8">FAQ NHÂN VẬT</h2>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <div key={faq.q} className="border border-dark-border p-6">
                <h3 className="font-archive text-lg mb-2">{faq.q}</h3>
                <p className="text-faint-paper text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ═══ LƯU TRỮ LORE ═══ */}
        <section className="py-12 border-t border-dark-border">
          <p className="font-label text-circus-red mb-4 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            DÒNG THỜI GIAN, BIỂU TƯỢNG VÀ Ý NGHĨA ẨN
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-8">LƯU TRỮ LORE</h2>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/vi/lore"
              className="px-4 py-2 border border-dark-border text-faint-paper hover:border-circus-red hover:text-circus-red transition-colors font-label text-[0.6rem] tracking-widest"
            >
              LƯU TRỮ LORE →
            </Link>
            <Link
              href="/vi/lore/mirror-hall"
              className="px-4 py-2 border border-dark-border text-faint-paper hover:border-circus-red hover:text-circus-red transition-colors font-label text-[0.6rem] tracking-widest"
            >
              SẢNH GƯƠNG →
            </Link>
          </div>
        </section>

        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {VI_FOOTER_NOTE} Rà soát lần cuối: 8 tháng 12 năm 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/vi/" className="text-circus-red hover:opacity-80">
              ← VỀ TRANG CHỦ VI
            </Link>
            <Link href="/characters/" className="text-faint-paper hover:text-paper">
              ENGLISH VERSION →
            </Link>
          </div>
        </div>
      </section>

      <ContinueExploring lang="vi" />
      <Footer />
    </main>
  );
}
