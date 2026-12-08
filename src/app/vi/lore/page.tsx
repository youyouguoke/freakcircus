import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ContinueExploring from "@/components/ContinueExploring";
import { VI_FOOTER_NOTE, VI_LEGEND } from "@/i18n/vi";
import {
  CHARACTERS_COUNT,
  CURRENT_VERSION,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  MAIN_CHARACTERS,
  PLAYTIME_VALUE,
  RELEASED_DAYS,
} from "@/lib/site-facts";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Bách khoa toàn thư lore The Freak Circus — Lịch sử, biểu tượng, dòng thời gian và ý nghĩa ẩn | Tiếng Việt",
  description:
    "Những gì chúng ta biết về câu chuyện của The Freak Circus, từ Neko Bueno. Lore đã xác minh, các kết nối giữa nhân vật, bối cảnh Circus of Horrors, các yếu tố cốt truyện Day 1 và Day 2 cùng truyền thuyết Columbina. Thông tin chính thức và suy đoán của cộng đồng được tách biệt rõ ràng.",
  keywords: [
    "The Freak Circus lore",
    "The Freak Circus câu chuyện",
    "The Freak Circus thế giới quan",
    "The Freak Circus dòng thời gian",
    "The Freak Circus biểu tượng",
    "The Freak Circus ý nghĩa",
    "truyền thuyết Columbina",
    "đối đầu Pierrot Harlequin",
    "cảnh Mirror Hall",
    "khi nào ra Day 3",
    "The Freak Circus kể về gì",
  ],
  alternates: { canonical: "https://freak-circus.com/vi/lore" },
  openGraph: {
    title: "Bách khoa toàn thư lore The Freak Circus — Lịch sử, biểu tượng, dòng thời gian và ý nghĩa ẩn",
    description:
      "Những gì chúng ta biết về câu chuyện của The Freak Circus. Lore đã xác minh và các kết nối giữa nhân vật.",
    type: "website",
    url: "https://freak-circus.com/vi/lore",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bách khoa toàn thư lore The Freak Circus — Lịch sử, biểu tượng, dòng thời gian và ý nghĩa ẩn",
    description: "Hướng dẫn toàn diện về câu chuyện và thế giới quan của The Freak Circus.",
  },
};

// Character names stay EN per src/i18n/glossary.md (no official vi localization)
const VI_MAIN_CHARACTERS = MAIN_CHARACTERS;

const timeline = [
  {
    label: "Day 1 — Đường phố và cuộc gặp đầu tiên",
    desc: "Nhân vật người chơi gặp Pierrot trước, sau đó là Harlequin. Câu chuyện bắt đầu trong một quán cà phê: tại đây người chơi nhận được một tấm vé màu hồng. Ticket Taker và The Doctor cũng ra mắt trong ngày này.",
    verified: true,
  },
  {
    label: "Day 2 — Lều trại và các tuyến",
    desc: "Câu chuyện chuyển sang cấu trúc tuyến được tổ chức theo các chiếc lều. Truyền thuyết Columbina được tiết lộ tại đây và giải thích lý do Pierrot và Harlequin là đối thủ. Vai trò của Jester, The Doctor và Ticket Taker phát triển đáng kể. Cảnh Mirror Hall là một khoảnh khắc cốt truyện then chốt của chương này.",
    verified: true,
  },
  {
    label: "Truyền thuyết Columbina",
    desc: "Columbina là một nhân vật đã mất, bị Harlequin sát hại. Cái chết của cô là sự kiện trung tâm nuôi dưỡng cuộc đối đầu giữa Pierrot và Harlequin, và là thông tin lore quan trọng nhất được xác nhận đến nay.",
    verified: true,
  },
  {
    label: "Day 3 — Dự kiến (chưa phát hành)",
    desc: "Day 3 đã được xác nhận trong kế hoạch phát triển. Nhà phát triển cho biết kịch bản đã sẵn sàng và việc lập trình đang tiến triển, nhưng nó chưa được phát hành.",
    verified: false,
  },
];

const symbols = [
  {
    name: "Tấm vé màu hồng",
    desc: "Xuất hiện lần đầu trong cảnh quán cà phê của Day 1. Tấm vé là chất xúc tác đưa người chơi vào rạp xiếc. Ngoài vai trò cốt truyện, màu sắc và ý nghĩa sâu xa hơn của nó vẫn chưa được biết.",
    verified: true,
  },
  {
    name: "Những chiếc gương",
    desc: "Cảnh Mirror Hall của Day 2 đã được xác nhận qua nhiều video gameplay trên YouTube và là một khoảnh khắc cốt truyện then chốt. Cộng đồng có xu hướng diễn giải nó như biểu tượng của sự tự soi chiếu hoặc tính nhị nguyên — đây là suy đoán.",
    verified: true,
  },
  {
    name: "Các chiếc lều",
    desc: "Day 2 giới thiệu cấu trúc tuyến theo lều, nơi mỗi chiếc lều chứa câu chuyện của một nhân vật khác nhau. Các chiếc lều là bộ khung xương sống của lối kể chuyện rẽ nhánh.",
    verified: true,
  },
  {
    name: "Những chiếc mặt nạ (suy đoán của cộng đồng)",
    desc: "Một số thành viên cộng đồng nhận thấy các nhân vật đeo trang điểm khuôn mặt hoặc mặt nạ. Việc điều này có ý nghĩa biểu tượng nào ngoài thiết kế nhân vật hay không vẫn chưa được xác nhận.",
    verified: false,
  },
];

const storyElements = [
  { title: "Quán cà phê (Day 1)", desc: "Điểm khởi đầu: người chơi nhận tấm vé màu hồng tại đây và lần đầu tiếp xúc với thế giới của rạp xiếc." },
  { title: "Lối vào rạp xiếc", desc: "Ticket Taker chào đón người chơi tại đây. Bước chuyển tiếp này đánh dấu khoảnh khắc rời bỏ cuộc sống thường nhật để bước vào rạp xiếc." },
  { title: "Các tuyến lều (Day 2)", desc: "Nội dung rẽ nhánh của Day 2 được tổ chức thành các chiếc lều khác nhau, mỗi lều với câu chuyện của một nhân vật." },
  { title: "Cảnh Mirror Hall (Day 2)", desc: "Khoảnh khắc cốt truyện then chốt được xác nhận qua nhiều video gameplay trên YouTube; ý nghĩa cốt truyện của nó vẫn đang được cộng đồng tranh luận." },
  { title: "Truyền thuyết Columbina (Day 2)", desc: "Mảnh ghép lore quan trọng nhất được xác nhận: nó giải thích lý do Pierrot và Harlequin là đối thủ." },
];

const characterLore = [
  {
    name: "Pierrot",
    role: "Nhân vật chính (Day 1)",
    desc: "Chàng hề u sầu. Một yandere điển hình: chiếm hữu và ám ảnh. Cuộc đối đầu của anh với Harlequin được nuôi dưỡng bởi truyền thuyết Columbina.",
    points: ["Ra mắt trong cảnh quán cà phê / đường phố của Day 1", "Nhân vật trung tâm của cuộc đối đầu Pierrot–Harlequin", "Day 2 đào sâu câu chuyện của anh trong các tuyến lều"],
    href: "/vi/characters/pierrot",
  },
  {
    name: "Harlequin",
    role: "Nhân vật chính (Day 1)",
    desc: "Đối thủ nguy hiểm. Thao túng và ám ảnh. Đã giết Columbina và là nguồn gốc xung đột trung tâm của câu chuyện.",
    points: ["Ra mắt ở Day 1 với vai trò kẻ thù của Pierrot", "Kết thúc xấu \"Missing\" gắn với tuyến của anh", "Truyền thuyết Columbina hé lộ liên hệ của anh với cái chết của cô"],
    href: "/vi/characters/harlequin",
  },
  {
    name: "The Doctor",
    role: "Nhân vật Day 2",
    desc: "Bác sĩ của rạp xiếc, xuất hiện ở Day 2. Xuất hiện cùng Ticket Taker trong các cảnh kinh dị của các tuyến lều.",
    points: ["Xuất hiện trong các tuyến lều của Day 2", "Một trong ba nhân vật được thêm trong bản cập nhật Day 2", "Cộng đồng nghi ngờ anh biết những thông tin ẩn — chưa được xác nhận"],
    href: "/vi/characters/doctor",
  },
  {
    name: "Jester",
    role: "Nhân vật Day 2",
    desc: "Một nhân vật dẫn chuyện xuất hiện ở Day 2, một phần của nội dung các tuyến lều.",
    points: ["Ra mắt ở Day 2 cùng The Doctor và Ticket Taker", "Được mô tả như một người dẫn chuyện trong các tuyến lều"],
    href: "/vi/characters/jester",
  },
  {
    name: "Ticket Taker",
    role: "Nhân vật Day 1-2",
    desc: "Nhân vật đầu tiên xuất hiện trong cảnh quán cà phê của Day 1; vai trò của anh tăng lên trong các tuyến lều của Day 2.",
    points: ["Nhân vật đầu tiên người chơi gặp ở Day 1", "Xuất hiện trong cả nội dung Day 1 và Day 2"],
    href: "/vi/characters/ticket-taker",
  },
];

const verifiedFacts = [
  { fact: `Phiên bản game: ${CURRENT_VERSION}`, source: "itch.io" },
  { fact: "Day 1 và Day 2 đã phát hành, Day 3 dự kiến", source: "itch.io" },
  { fact: `${CHARACTERS_COUNT} nhân vật chính: ${VI_MAIN_CHARACTERS.join(", ")}`, source: "VNDB" },
  { fact: "Columbina đã mất — bị Harlequin sát hại", source: "Gameplay YouTube" },
  { fact: `${ENDINGS_CONFIRMED} kết thúc được xác nhận: "Missing" (kết thúc xấu)`, source: "Gameplay YouTube" },
  { fact: `Nhà phát triển liệt kê ${ENDINGS_PLANNED} kết thúc dự kiến (chưa được đưa vào game)`, source: "itch.io" },
  { fact: "Truyền thuyết Columbina giải thích cuộc đối đầu Pierrot–Harlequin", source: "YouTube, wiki" },
  { fact: "Cảnh Mirror Hall tồn tại trong Day 2", source: "YouTube (hơn 240.000 lượt xem) — Báo cáo cộng đồng" },
];

const questions = [
  {
    q: "Truyền thuyết Columbina là gì?",
    a: "Columbina là một nhân vật đã mất, bị Harlequin sát hại. Cái chết của cô giải thích cuộc đối đầu giữa Pierrot và Harlequin, và là thông tin lore quan trọng nhất được xác nhận đến nay.",
    verified: true,
  },
  {
    q: "Rạp xiếc có phải là một địa điểm có thật?",
    a: "Game trình bày rạp xiếc như một địa điểm có thật trong câu chuyện. Việc nó có ý nghĩa siêu hình sâu xa hơn hay không chỉ là suy đoán chưa được xác nhận của cộng đồng.",
    verified: false,
  },
  {
    q: "4 kết thúc dự kiến là gì?",
    a: "Nhà phát triển đã liệt kê 4 kết thúc dự kiến trên itch.io: kết thúc của Pierrot, kết thúc của Harlequin, kết thúc của Protagonist và \"All together\" (MC với cả Pierrot và Harlequin). Chưa có kết thúc nào được đưa vào phiên bản hiện tại.",
    verified: true,
  },
  {
    q: "Day 3 có tiết lộ thêm câu chuyện không?",
    a: "Day 3 đã được lên kế hoạch nhưng chưa phát hành. Nhà phát triển cho biết kịch bản đã sẵn sàng và việc lập trình đang tiến triển. Các chi tiết cụ thể vẫn chưa được tiết lộ chính thức.",
    verified: true,
  },
  {
    q: "Các nhân vật có nhớ những lượt chơi trước không?",
    a: "Đây là suy đoán chưa được xác nhận của cộng đồng. Một số người chơi báo cáo thay đổi trong hội thoại sau khi chơi lại nhiều lần, nhưng chưa có cơ chế ghi nhớ ẩn nào được xác nhận.",
    verified: false,
  },
  {
    q: "Cảnh Mirror Hall có ý nghĩa gì?",
    a: "Cảnh Mirror Hall của Day 2 đã được xác nhận là tồn tại. Ý nghĩa cốt truyện sâu xa hơn của nó vẫn đang được cộng đồng tranh luận.",
    verified: false,
  },
];

const exploreLinks = [
  { label: "Nhân vật", desc: "Gặp gỡ từng thành viên của rạp xiếc", href: "/vi/characters" },
  { label: "Kết thúc", desc: "Những gì chúng ta biết về các kết thúc", href: "/vi/endings" },
  { label: "Hướng dẫn", desc: "Hướng dẫn Day 1 và Day 2", href: "/vi/walkthroughs" },
  { label: "Tải xuống", desc: "Tải game", href: "/vi/download" },
  { label: "FAQ", desc: "Câu hỏi thường gặp và trả lời nhanh", href: "/vi/faq" },
  { label: "Mirror Hall", desc: "Phân tích lore của Mirror Hall", href: "/vi/lore/mirror-hall" },
];

const archiveIndex = [
  {
    title: "Nhân vật",
    items: [
      { name: "Pierrot", href: "/vi/characters/pierrot" },
      { name: "Harlequin", href: "/vi/characters/harlequin" },
      { name: "The Doctor", href: "/vi/characters/doctor" },
      { name: "Jester", href: "/vi/characters/jester" },
      { name: "Ticket Taker", href: "/vi/characters/ticket-taker" },
    ],
  },
  {
    title: "Kết thúc",
    items: [
      { name: "\"Missing\" (Đã xác nhận)", href: "/vi/endings" },
      { name: "Tổng quan tất cả kết thúc", href: "/vi/endings" },
    ],
  },
  {
    title: "Lore",
    items: [
      { name: "Thần thoại khởi nguồn", href: "/vi/lore" },
      { name: "Mirror Hall", href: "/vi/lore/mirror-hall" },
    ],
  },
  {
    title: "Thuyết",
    items: [
      { name: "Pierrot ghi nhớ", href: "/vi/theories/pierrot-remembers-routes" },
      { name: "Tất cả thuyết", href: "/vi/theories" },
    ],
  },
];

export default function ViLore() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <section className="relative overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-12">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            LORE ARCHIVE · KHO LƯU TRỮ LORE
          </p>
          <h1 className="font-archive text-4xl md:text-6xl leading-[0.9] mb-4">Bách khoa toàn thư lore</h1>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed">
            Những gì chúng ta biết về câu chuyện của The Freak Circus — visual novel
            kinh dị tâm lý 18+ của Neko Bueno. Bạn vào vai một nhân viên quán cà phê
            bị kéo vào Circus of Horrors.
          </p>
          <div className="flex flex-wrap gap-8 mt-8">
            <div className="text-center">
              <div className="font-archive text-3xl text-circus-red">{RELEASED_DAYS.length}</div>
              <div className="font-label text-xs text-faint-paper uppercase">Ngày đã phát hành</div>
            </div>
            <div className="text-center">
              <div className="font-archive text-3xl text-circus-red">{CHARACTERS_COUNT}</div>
              <div className="font-label text-xs text-faint-paper uppercase">Nhân vật chính</div>
            </div>
            <div className="text-center">
              <div className="font-archive text-3xl text-circus-red">◐</div>
              <div className="font-label text-xs text-faint-paper uppercase">Thời lượng ước tính {PLAYTIME_VALUE}</div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-4">Cấu trúc câu chuyện: những gì chúng ta biết</h2>
        <p className="text-faint-paper text-sm mb-8">
          Freak Circus không có dòng thời gian chính thức được công bố trong game. Nội dung
          sau đây là cấu trúc cốt truyện đã được xác minh từ các nguồn cộng đồng.
        </p>
        <div className="space-y-4">
          {timeline.map((item) => (
            <div key={item.label} className="border border-dark-border p-6">
              <div className="flex items-center gap-3 mb-2 flex-wrap">
                <h3 className="font-archive text-lg">{item.label}</h3>
                <span
                  className={`font-label text-[0.6rem] tracking-widest ${
                    item.verified ? "text-circus-red" : "text-faint-paper"
                  }`}
                >
                  {item.verified ? "✓ ĐÃ XÁC NHẬN" : "◐ DỰ KIẾN"}
                </span>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-4">Biểu tượng và motif</h2>
        <p className="text-faint-paper text-sm mb-8">
          Các yếu tố hình ảnh và cốt truyện lặp lại được cộng đồng nhận diện trong
          Freak Circus. Trừ khi có ghi chú khác, các diễn giải đều là suy đoán.
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          {symbols.map((s) => (
            <div key={s.name} className="border border-dark-border p-6">
              <div className="flex items-center gap-3 mb-2 flex-wrap">
                <h3 className="font-archive text-lg">{s.name}</h3>
                <span
                  className={`font-label text-[0.6rem] tracking-widest ${
                    s.verified ? "text-circus-red" : "text-faint-paper"
                  }`}
                >
                  {s.verified ? "✓ ĐÃ XÁC NHẬN" : "🧠 THUYẾT"}
                </span>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-4">Các yếu tố cốt truyện trung tâm</h2>
        <p className="text-faint-paper text-sm mb-8">Các yếu tố cốt truyện trung tâm được xác nhận bởi các nguồn cộng đồng.</p>
        <div className="space-y-4">
          {storyElements.map((doc, i) => (
            <div key={doc.title} className="border border-dark-border p-5 flex items-start gap-4">
              <span className="font-label text-xs text-circus-red shrink-0 w-6">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-archive text-base mb-1">{doc.title}</h3>
                <p className="text-faint-paper text-xs leading-relaxed">{doc.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-4">Nhân vật và lore</h2>
        <p className="text-faint-paper text-sm mb-8">
          Vai trò của từng nhân vật trong câu chuyện, theo các nguồn cộng đồng đã xác
          minh. Hồ sơ đầy đủ của nhân vật nằm tại{" "}
          <Link href="/vi/characters/" className="text-circus-red hover:opacity-80">
            /vi/characters/
          </Link>
          .
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
          {characterLore.map((c) => (
            <Link key={c.name} href={c.href} className="border border-dark-border p-6 hover:border-circus-red transition-colors flex flex-col">
              <h3 className="font-archive text-lg mb-1">{c.name}</h3>
              <div className="font-label text-[0.6rem] tracking-widest text-circus-red uppercase mb-3">{c.role}</div>
              <p className="text-faint-paper text-sm mb-4 leading-relaxed">{c.desc}</p>
              <ul className="space-y-1 mt-auto">
                {c.points.map((item) => (
                  <li key={item} className="text-faint-paper text-xs flex items-start gap-2 leading-relaxed">
                    <span className="text-circus-red mt-0.5">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Link>
          ))}
          <div className="border border-dark-border p-6 flex flex-col border-circus-red/40">
            <h3 className="font-archive text-lg text-faint-paper mb-1">Columbina</h3>
            <div className="font-label text-[0.6rem] tracking-widest text-faint-paper uppercase mb-3">Đã mất · Quá khứ</div>
            <p className="text-faint-paper text-sm leading-relaxed">
              Nhân vật trung tâm của quá khứ rạp xiếc. Đã xác nhận: bị Harlequin sát hại
              trước các sự kiện của game. Cái chết của cô là nguồn gốc của toàn bộ cuộc
              đối đầu Pierrot–Harlequin và là thông tin lore quan trọng nhất được xác nhận.
            </p>
            <p className="text-circus-red text-xs mt-4">✓ ĐÃ XÁC NHẬN</p>
          </div>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-4">Dữ kiện đã xác minh</h2>
        <p className="text-faint-paper text-sm mb-8">Các dữ kiện về Freak Circus được xác minh chéo qua nhiều nguồn.</p>
        <div className="grid md:grid-cols-2 gap-4">
          {verifiedFacts.map((item) => (
            <div key={item.fact} className="border border-dark-border p-4 flex items-start gap-3">
              <span className="text-circus-red mt-0.5">✓</span>
              <div>
                <span className="text-faint-paper text-sm">{item.fact}</span>
                <div className="font-label text-[0.55rem] tracking-widest text-faint-paper/60 mt-1 uppercase">
                  Nguồn: {item.source}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-8">Câu hỏi về lore</h2>
        <div className="space-y-4">
          {questions.map((item) => (
            <div key={item.q} className="border border-dark-border p-6">
              <div className="flex items-center gap-3 mb-2 flex-wrap">
                <h3 className="font-archive text-lg">{item.q}</h3>
                <span
                  className={`font-label text-[0.6rem] tracking-widest ${
                    item.verified ? "text-circus-red" : "text-faint-paper"
                  }`}
                >
                  {item.verified ? "✓ ĐÃ XÁC NHẬN" : "🧠 THUYẾT"}
                </span>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-8">Khám phá thêm</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {exploreLinks.map((link) => (
            <Link key={link.href} href={link.href} className="border border-dark-border p-5 hover:border-circus-red transition-colors">
              <h3 className="font-archive text-base mb-1">{link.label}</h3>
              <p className="text-faint-paper text-xs">{link.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <div className="mb-8">
          <p className="font-label text-circus-red text-[0.6rem] mb-3 flex items-center gap-3">
            <span className="inline-block w-6 h-px bg-circus-red" />
            CHỈ MỤC ĐẦY ĐỦ
          </p>
          <h2 className="font-archive text-2xl md:text-3xl">Chỉ mục lưu trữ</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {archiveIndex.map((section) => (
            <div key={section.title}>
              <h3 className="font-archive text-sm mb-4 pb-2 border-b border-dark-border">
                {section.title.toUpperCase()}
              </h3>
              <ul className="space-y-2">
                {section.items.map((item) => (
                  <li key={item.name}>
                    <Link href={item.href} className="text-faint-paper text-sm hover:text-paper transition-colors">
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <ContinueExploring lang="vi" />

      <section className="max-w-4xl mx-auto px-4 md:px-12 pb-12">
        <div className="border border-dark-border p-5">
          <p className="text-faint-paper text-xs leading-relaxed mb-4">
            Chú giải bằng chứng:
            {VI_LEGEND.map((l) => (
              <span key={l.label} className="inline-block mr-3">
                {l.icon} {l.label}
              </span>
            ))}
          </p>
          <p className="text-faint-paper text-xs leading-relaxed">
            {VI_FOOTER_NOTE} Rà soát lần cuối: 8 tháng 12 năm 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest mt-4">
            <Link href="/vi/" className="text-circus-red hover:opacity-80">
              ← VỀ TRANG CHỦ VI
            </Link>
            <Link href="/lore" className="text-faint-paper hover:text-paper">
              ENGLISH VERSION →
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
