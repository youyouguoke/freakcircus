import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { VI_FOOTER_NOTE } from "@/i18n/vi";
import {
  CURRENT_VERSION,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  DEVELOPER,
  ITCH_IO_URL,
  RELEASED_DAYS_LABEL,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

const accent = "var(--circus-red)";

export const metadata: Metadata = {
  title: "Thuyết của The Freak Circus — Phân tích niên biểu và lore ẩn | Tiếng Việt",
  description:
    "Hướng dẫn đầy đủ các thuyết của The Freak Circus. Khám phá thuyết vòng lặp của Pierrot, thuyết The Doctor biết nhiều hơn những gì hắn thể hiện, sự rối loạn niên biểu, lore ẩn, lỗi ký ức và các cuộc điều tra của cộng đồng. Tất cả thuyết của người hâm mộ, kèm bằng chứng và phân tích.",
  keywords: [
    "The Freak Circus thuyết",
    "The Freak Circus lore",
    "The Freak Circus niên biểu",
    "The Freak Circus ý nghĩa ẩn",
    "thuyết Pierrot",
    "thuyết The Doctor",
    "rối loạn niên biểu",
    "lỗi ký ức",
    "lore ẩn",
    "thuyết người hâm mộ",
    "thuyết vòng lặp",
    "điểm bất thường khi chơi lại",
  ],
  alternates: { canonical: "https://freak-circus.com/vi/theories" },
  openGraph: {
    title: "Thuyết của The Freak Circus — Phân tích niên biểu và lore ẩn",
    description:
      "Hướng dẫn đầy đủ các thuyết của The Freak Circus. Thuyết vòng lặp của Pierrot, The Doctor có biết, rối loạn niên biểu, lore ẩn và các cuộc điều tra của cộng đồng.",
    type: "website",
    url: "https://freak-circus.com/vi/theories",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Thuyết của The Freak Circus — Hướng dẫn lore và thuyết người hâm mộ | Freak Circus Hub",
    description:
      "Hướng dẫn đầy đủ các thuyết của The Freak Circus. Tất cả thuyết của người hâm mộ, kèm bằng chứng và phân tích.",
  },
};

const heroStats = [
  { label: "THUYẾT TỪ CỘNG ĐỒNG", value: "6" },
  { label: "MỘT PHẦN ĐÃ XÁC MINH", value: "1" },
  { label: "ĐƯỢC NHÀ PHÁT TRIỂN XÁC NHẬN", value: "0" },
];

const evidenceWall = [
  { id: "T_04", title: "Vòng lặp của Pierrot", href: "#theories" },
  { id: "T_11", title: "The Doctor có biết?", href: "#theories" },
  { id: "T_07", title: "Lỗi ký ức", href: "#theories" },
  { id: "T_15", title: "Hướng dẫn mọi kết thúc", href: "/vi/walkthroughs/all-endings-guide" },
  { id: "T_22", title: "Thuyết chiếc mặt nạ", href: "#theories" },
  { id: "T_??", title: "Bị hỏng", href: "#theories" },
];

const theories = [
  {
    id: "T_01",
    title: "Pierrot và Harlequin là hai tấm gương",
    status: "🧠 THUYẾT",
    statusClass:
      "text-status-corrupted/80 border border-status-corrupted/25 bg-status-corrupted/8",
    character: "Pierrot / Harlequin",
    desc: "Một số người hâm mộ suy đoán rằng Pierrot và Harlequin đại diện cho hai mặt của cùng một tính cách: một người nén đau đớn vào trong, một người bộc lộ ra ngoài. Truyền thuyết Columbina ở Day 2 có phần ủng hộ điều này, nhưng nó vẫn chỉ là suy đoán chưa được xác minh của cộng đồng.",
    tags: ["Thuyết nhân vật", "Chưa xác minh"],
  },
  {
    id: "T_02",
    title: "Rạp xiếc là một vòng lặp",
    status: "🧠 THUYẾT",
    statusClass:
      "text-status-corrupted/80 border border-status-corrupted/25 bg-status-corrupted/8",
    character: "Tất cả",
    desc: "Một số người chơi tin rằng cấu trúc của game (Day 1 → Day 2 → các kết thúc → chơi lại) gợi ý một vòng lặp cốt truyện. Chưa rõ đây là một cơ chế game hay một hiện tượng trong thế giới truyện. Chưa có nguồn chính thức nào xác nhận hay phủ nhận điều này.",
    tags: ["Thuyết meta", "Chưa xác minh"],
  },
  {
    id: "T_03",
    title: "Cái chết của Columbina khơi nguồn mọi thứ",
    status: "◐ MỘT PHẦN ĐÃ XÁC MINH",
    statusClass: "text-amber-400 border border-amber-500/30 bg-amber-500/8",
    character: "Columbina",
    desc: "Đã xác nhận truyền thuyết Columbina tồn tại ở Day 2 và giải thích cuộc đối đầu giữa Pierrot và Harlequin. Tuy nhiên, chi tiết cụ thể về cái chết của cô và ý nghĩa cốt truyện của nó ngoài cuộc đối đầu vẫn chưa được xác minh độc lập.",
    tags: ["Thuyết lore", "Một phần đã xác minh"],
  },
  {
    id: "T_04",
    title: "The Doctor biết nhiều hơn những gì hắn thể hiện",
    status: "🧠 THUYẾT",
    statusClass:
      "text-status-corrupted/80 border border-status-corrupted/25 bg-status-corrupted/8",
    character: "The Doctor",
    desc: "Các thành viên cộng đồng suy đoán rằng The Doctor có ý thức meta về các sự kiện trong game. Điều này dựa trên vai trò quan sát viên của hắn trong nội dung Day 2. Chưa có thoại cụ thể hay dữ liệu game nào xác minh được hành vi phá vỡ bức tường thứ tư.",
    tags: ["Thuyết nhân vật", "Chưa xác minh"],
  },
  {
    id: "T_05",
    title: "4 kết thúc đã lên kế hoạch sẽ tạo thành một khuôn mẫu (suy đoán chưa xác minh)",
    status: "🧠 THUYẾT",
    statusClass:
      "text-status-corrupted/80 border border-status-corrupted/25 bg-status-corrupted/8",
    character: "Tất cả",
    desc: `Với ${ENDINGS_PLANNED} kết thúc đã lên kế hoạch được nhà phát triển liệt kê (chưa có trong game), một số người hâm mộ suy đoán chúng có thể đại diện cho các cách phản hồi chủ đề khác nhau trước rạp xiếc (chấp nhận, từ chối, siêu việt). Đây là suy đoán thuần túy: chưa có nguồn chính thức nào đặt tên hay mô tả các kết thúc.`,
    tags: ["Thuyết kết thúc", "Chưa xác minh"],
  },
  {
    id: "T_06",
    title: "Day 3 sẽ hé lộ sự thật",
    status: "🧠 THUYẾT",
    statusClass:
      "text-status-corrupted/80 border border-status-corrupted/25 bg-status-corrupted/8",
    character: "Tất cả",
    desc: "Day 3 được xác nhận là đã lên kế hoạch nhưng chưa phát hành. Một số người hâm mộ kỳ vọng nó sẽ giải đáp các câu hỏi chưa có lời giải của Day 1 và Day 2. Nhà phát triển tuyên bố kịch bản đã hoàn thành và lập trình đang tiến hành. Chi tiết nội dung cụ thể chưa được tiết lộ chính thức.",
    tags: ["Nội dung tương lai", "Chưa xác minh"],
  },
];

const relatedEndings = [
  { name: "Missing (kết thúc xấu)", status: "ĐÃ XÁC NHẬN", statusClass: "text-status-confirmed" },
  { name: "Kết thúc của Pierrot", status: "ĐÃ LÊN KẾ HOẠCH", statusClass: "text-amber-400" },
  { name: "Kết thúc của Harlequin", status: "ĐÃ LÊN KẾ HOẠCH", statusClass: "text-amber-400" },
  { name: "Kết thúc của Protagonist", status: "ĐÃ LÊN KẾ HOẠCH", statusClass: "text-amber-400" },
  { name: "All together", status: "ĐÃ LÊN KẾ HOẠCH", statusClass: "text-amber-400" },
];

const relatedFiles = [
  { label: "Columbina (VI)", href: "/vi/characters/columbina" },
  { label: "Tất cả nhân vật (VI)", href: "/vi/characters" },
  { label: "Tất cả kết thúc (VI)", href: "/vi/endings" },
  { label: "Walkthrough (VI)", href: "/vi/walkthroughs" },
  { label: "Pierrot nhớ các tuyến", href: "/vi/theories/pierrot-remembers-routes" },
  { label: "Lore", href: "/vi/lore" },
];

const faqData = [
  {
    question: "Nhà phát triển đã xác nhận thuyết nào chưa?",
    answer: `Không. Nhà phát triển chưa trực tiếp xác nhận hay bác bỏ thuyết nào của cộng đồng. Game vẫn đang được phát triển tích cực (${CURRENT_VERSION}) với Day 3 đã lên kế hoạch nhưng chưa phát hành.`,
  },
  {
    question: "Pierrot có nhớ các lần chơi trước không?",
    answer:
      "Đây là một thuyết của cộng đồng chưa được xác minh. Một số người chơi báo cáo rằng thoại của Pierrot thay đổi sau nhiều lần chơi, nhưng chưa có bộ đếm ẩn hay cơ chế ký ức nào được xác minh độc lập. Các tuyên bố về offset cụ thể trong file lưu chưa được xác nhận.",
  },
  {
    question: "Truyền thuyết Columbina là gì?",
    answer:
      "Đã xác nhận truyền thuyết Columbina xuất hiện ở Day 2. Nó giải thích câu chuyện đằng sau cuộc đối đầu giữa Pierrot và Harlequin. Columbina là một nhân vật đã chết, bị Harlequin sát hại. Đã xác minh qua các video gameplay trên YouTube.",
  },
  {
    question: "Day 3 có trả lời các câu hỏi còn bỏ ngỏ không?",
    answer:
      "Day 3 được xác nhận là đã lên kế hoạch nhưng chưa phát hành. Nhà phát triển tuyên bố kịch bản đã hoàn thành và lập trình đang tiến hành. Chi tiết nội dung cụ thể chưa được tiết lộ chính thức. Chưa rõ liệu nó có giải quyết các câu hỏi mở của cộng đồng hay không.",
  },
  {
    question: "Có bao nhiêu kết thúc tồn tại?",
    answer: `Bản build hiện tại có ${ENDINGS_CONFIRMED} kết thúc được xác nhận: “Missing” (kết thúc xấu). Nhà phát triển đã liệt kê ${ENDINGS_PLANNED} kết thúc đã lên kế hoạch trên itch.io (của Pierrot, của Harlequin, của Protagonist và All together), nhưng chưa kết thúc nào được triển khai. Nhà phát triển tuyên bố: “the script is still a work in progress, so no endings are fully planned yet” (kịch bản vẫn đang được hoàn thiện, chưa kết thúc nào được lên kế hoạch trọn vẹn).`,
  },
];

export default function ViTheoriesPage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      {/* ═══ HERO ═══ */}
      <section className="relative min-h-[55vh] flex items-end overflow-hidden">
        <div className="absolute inset-0 z-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/hero-theories.webp"
            alt=""
            className="w-full h-full object-cover opacity-30 img-cinematic"
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-void-black/60 via-void-black/70 to-void-black" />
          <div className="absolute inset-0 vhs-scanlines opacity-20" />
        </div>
        <div className="relative z-10 max-w-6xl mx-auto w-full px-4 md:px-12 pb-16 pt-32">
          <div>
            <div className="font-label text-faint-paper text-[0.6rem] mb-4 flex items-center gap-3">
              <span className="inline-block w-8 h-px" style={{ background: accent }} />
              THUYẾT TỪ CỘNG ĐỒNG
            </div>
            <h1
              className="font-archive text-6xl md:text-8xl leading-[0.85] mb-2"
              style={{ color: accent }}
            >
              THUYẾT
            </h1>
            <p className="font-label text-muted-paper text-sm tracking-[0.2em] mb-8">
              SUY ĐOÁN VÀ PHÂN TÍCH CỦA NGƯỜI HÂM MỘ
            </p>
            <p className="text-faint-paper text-sm leading-relaxed max-w-2xl mb-8">
              Các thuyết của cộng đồng về The Freak Circus — một visual novel kinh dị
              tâm lý 18+ của {DEVELOPER}. Không thuyết nào trong số này được xác nhận. Day 3
              đã lên kế hoạch nhưng chưa phát hành.
            </p>
            <div className="grid grid-cols-3 gap-px bg-dark-border max-w-2xl">
              {heroStats.map((item) => (
                <div key={item.label} className="bg-void-black p-4">
                  <div className="font-display text-3xl mb-1" style={{ color: accent }}>
                    {item.value}
                  </div>
                  <div className="font-label text-[0.5rem] text-faint-paper">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ TƯỜNG BẰNG CHỨNG ═══ */}
      <section className="bg-void-black py-16 px-4 md:px-12 border-t border-dark-border/50">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            TƯỜNG BẰNG CHỨNG // TỐI MẬT
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {evidenceWall.map((t) => (
              <Link
                key={t.id}
                href={t.href}
                className="block bg-archive-black border border-dark-border p-6 hover:border-circus-red transition-colors group"
              >
                <div className="font-label text-xs text-faint-paper mb-2">search</div>
                <div className="font-label text-2xl mb-1" style={{ color: accent }}>
                  {t.id}
                </div>
                <div className="font-heading text-sm font-bold text-paper">{t.title}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ THUYẾT NỔI BẬT ═══ */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            THUYẾT NỔI BẬT
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-4">
            Cái chết của Columbina là chìa khóa
          </h2>
          <div className="font-label text-[0.55rem] px-2 py-0.5 border border-amber-500/30 text-amber-400 bg-amber-500/8 inline-block mb-6">
            ◐ MỘT PHẦN ĐÃ XÁC MINH
          </div>
          <p className="text-faint-paper text-sm leading-relaxed mb-6">
            Thuyết duy nhất có một số bằng chứng đã xác minh: truyền thuyết Columbina ở Day 2 được
            xác nhận là lời giải thích cho cuộc đối đầu giữa Pierrot và Harlequin. Columbina đã bị
            Harlequin sát hại, và sự kiện này khơi nguồn xung đột trung tâm của game.
          </p>
          <div className="archive-card">
            <h3 className="font-heading text-lg font-bold text-paper mb-3">Những gì chúng ta biết</h3>
            <ul className="space-y-2 text-faint-paper text-sm">
              <li>• Columbina là một nhân vật đã chết — được nhà phát triển xác nhận</li>
              <li>• Truyền thuyết Columbina xuất hiện ở Day 2 — được xác nhận qua các video gameplay trên YouTube</li>
              <li>• Nó giải thích vì sao Pierrot và Harlequin là đối thủ — được xác nhận qua nhiều nguồn</li>
              <li>• Chi tiết cụ thể về cái chết của cô và ý nghĩa rộng lớn hơn vẫn chưa được xác minh</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ═══ KHO LƯU TRỮ THUYẾT ═══ */}
      <section id="theories" className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            KHO LƯU TRỮ THUYẾT
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-4">
            6 thuyết từ cộng đồng
          </h2>
          <p className="text-faint-paper text-sm mb-8 max-w-2xl">
            Các thuyết của người hâm mộ về The Freak Circus. Không thuyết nào được nhà phát triển xác nhận.
            Đây là những suy đoán của cộng đồng dựa trên quan sát gameplay. Các nhãn{" "}
            <strong className="text-paper">🧠 THUYẾT</strong> là cách diễn giải của cộng đồng:
            <strong className="text-paper"> tuyệt đối không được xem chúng như sự thật</strong>.
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            {theories.map((t) => (
              <div key={t.id} className="archive-card">
                <div className="flex items-center gap-3 mb-3">
                  <span className="font-label text-xs" style={{ color: accent }}>
                    {t.id}
                  </span>
                  <span className={`font-label text-[0.5rem] px-2 py-0.5 ${t.statusClass}`}>
                    {t.status}
                  </span>
                </div>
                <h3 className="font-heading text-lg font-bold text-paper mb-2">{t.title}</h3>
                <div className="font-label text-[0.55rem] text-faint-paper mb-3">
                  ĐỐI TƯỢNG: {t.character}
                </div>
                <p className="text-faint-paper text-sm leading-relaxed mb-4">{t.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {t.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-label text-[0.5rem] text-faint-paper border border-dark-border px-2 py-0.5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ KẾT NỐI GIỮA CÁC THUYẾT ═══ */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            BẢN ĐỒ KẾT NỐI
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-4">
            Kết nối giữa các thuyết
          </h2>
          <p className="text-faint-paper text-sm mb-8">
            Các thuyết chính của cộng đồng liên hệ với nhau như thế nào. Mọi kết nối đều là
            suy đoán, trừ khi được ghi là đã xác minh.
          </p>
          <div className="archive-card">
            <div className="space-y-4">
              {[
                { from: "Cái chết của Columbina", to: "Cuộc đối đầu Pierrot–Harlequin", relation: "giải thích", verified: true },
                { from: "Cuộc đối đầu Pierrot–Harlequin", to: "Thuyết nhiều kết thúc", relation: "gợi ý", verified: false },
                { from: "Các tuyến lều ở Day 2", to: "Kết thúc riêng theo nhân vật", relation: "củng cố", verified: false },
                { from: `${ENDINGS_PLANNED} kết thúc đã lên kế hoạch (chưa có trong game)`, to: "Thuyết kết thúc theo tuyến", relation: "ngụ ý", verified: false },
                { from: "Day 3 đã lên kế hoạch", to: "Thêm kết thúc sắp ra mắt", relation: "được nhà phát triển xác nhận", verified: true },
              ].map((c, i) => (
                <div key={i} className="flex items-center gap-3 text-sm">
                  <span className="text-faint-paper flex-1 text-right">{c.from}</span>
                  <span
                    className={`font-label text-[0.5rem] px-2 py-0.5 shrink-0 ${
                      c.verified
                        ? "text-status-confirmed border border-status-confirmed/30 bg-status-confirmed/8"
                        : "text-amber-400 border border-amber-500/30 bg-amber-500/8"
                    }`}
                  >
                    {c.verified ? "✓ ĐÃ XÁC NHẬN" : "◐ CÓ CƠ SỞ"}
                  </span>
                  <span className="text-faint-paper flex-1">{c.to}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ NHỮNG GÌ CHÚNG TA BIẾT CHẮC ═══ */}
      <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            BẢNG SỰ THẬT ĐÃ XÁC MINH
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-4">
            Những gì chúng ta biết chắc
          </h2>
          <p className="text-faint-paper text-sm mb-8">
            Các sự thật đã xác minh về The Freak Circus, làm nền tảng cho những thuyết của cộng đồng.
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              { category: "Nhân vật", fact: "Pierrot và Harlequin là hai nhân vật chính (Day 1)" },
              { category: "Nhân vật", fact: "Jester, The Doctor và Ticket Taker xuất hiện ở Day 2" },
              { category: "Lore", fact: "Columbina đã chết — bị Harlequin sát hại" },
              { category: "Lore", fact: "Truyền thuyết Columbina giải thích cuộc đối đầu giữa Pierrot và Harlequin" },
              { category: "Kết thúc", fact: `${ENDINGS_CONFIRMED} kết thúc được xác nhận: “Missing” (kết thúc xấu)` },
              { category: "Kết thúc", fact: `${ENDINGS_PLANNED} kết thúc đã lên kế hoạch, liệt kê trên itch.io (của Pierrot, của Harlequin, của Protagonist và All together) — chưa được triển khai` },
              { category: "Cấu trúc", fact: `${RELEASED_DAYS_LABEL} đã phát hành, Day 3 đã lên kế hoạch` },
              { category: "Cấu trúc", fact: `Game đang ở phiên bản ${CURRENT_VERSION}, đang được phát triển tích cực` },
            ].map((item, i) => (
              <div key={i} className="archive-card flex items-start gap-3">
                <span className="font-label text-[0.5rem] text-status-confirmed border border-status-confirmed/30 bg-status-confirmed/8 px-2 py-0.5 uppercase shrink-0">
                  ✓ {item.category}
                </span>
                <span className="text-faint-paper text-sm">{item.fact}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ CÁC TUYÊN BỐ CHƯA XÁC MINH ═══ */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            KHO LƯU TRỮ BỊ HỎNG
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-4">
            Các tuyên bố chưa xác minh
          </h2>
          <p className="text-faint-paper text-sm mb-8">
            Những tuyên bố lan truyền trong cộng đồng nhưng CHƯA được xác minh độc lập.
            Hãy tiếp cận chúng với sự hoài nghi.
          </p>
          <div className="space-y-4">
            {[
              {
                claim: "Cơ chế ẩn trong file lưu",
                desc: "Một số người chơi khẳng định game theo dõi dữ liệu giữa các lần chơi bằng các bộ đếm ẩn trong file lưu. Các tuyên bố về offset cụ thể (ví dụ: một bộ đếm tại offset 0x4A20) là suy đoán chưa xác minh của cộng đồng — chưa tồn tại xác minh độc lập nào.",
              },
              {
                claim: "Thoại phá vỡ bức tường thứ tư",
                desc: "Những lời kể về nhân vật nhắc đến người chơi (không phải nhân vật chính) hoặc các lần chơi trước. Có thể là thoại bị nhớ nhầm hoặc huyền thoại cộng đồng.",
              },
              {
                claim: "Nội dung bị cắt khai thác từ file game",
                desc: "Các tuyên bố về những file game chưa dùng chứa kết thúc bị cắt, tuyến ẩn hoặc thông điệp của nhà phát triển. Chưa có kết quả data mining nào được xác minh và công bố.",
              },
              {
                claim: "Thay đổi kiến trúc giữa các lần chơi",
                desc: "Một số người chơi báo cáo rằng môi trường trong game thay đổi sau nhiều lần chơi. Đây có thể là thiên kiến xác nhận hoặc cơ chế ẩn có thật — chưa có xác minh độc lập.",
              },
            ].map((item, i) => (
              <div key={i} className="archive-card border-l-4" style={{ borderLeftColor: "rgba(245,158,11,0.3)" }}>
                <div className="flex items-center gap-3 mb-2 flex-wrap">
                  <h3 className="font-heading text-lg font-bold text-paper">{item.claim}</h3>
                  <span className="font-label text-[0.5rem] px-2 py-0.5 text-faint-paper border border-dark-border">
                    △ CHƯA XÁC MINH
                  </span>
                </div>
                <p className="text-faint-paper text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ PHÂN TÍCH BIỂU TƯỢNG ═══ */}
      <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            GIẢI MÃ BIỂU TƯỢNG
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-4">
            Phân tích biểu tượng
          </h2>
          <p className="text-faint-paper text-sm mb-8">
            Các biểu tượng lặp lại trong The Freak Circus được cộng đồng nhận diện. Các cách diễn giải
            đều là suy đoán (△ CHƯA XÁC MINH), trừ khi bản thân khoảnh khắc cốt truyện đã được xác nhận.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                title: "Tấm Gương",
                desc: "Cảnh gương ở Day 2 là một khoảnh khắc cốt truyện được xác nhận. Các thành viên cộng đồng diễn giải gương như biểu tượng của sự tự phản chiếu, tính lưỡng trùng của bản sắc và cuộc đối đầu Pierrot–Harlequin — diễn giải △ CHƯA XÁC MINH.",
              },
              {
                title: "Tấm Vé Hồng",
                desc: "Tấm vé hồng xuất hiện ở Day 1, trong cảnh quán cà phê. Ý nghĩa của nó ngoài vai trò một vật phẩm cốt truyện vẫn chưa rõ. Suy đoán của cộng đồng về biểu tượng màu sắc chưa được xác minh.",
              },
              {
                title: "Những Chiếc Lều Rạp Xiếc",
                desc: "Day 2 giới thiệu các tuyến dựa trên những chiếc lều. Mỗi chiếc lều dường như chứa nội dung của các nhân vật khác nhau. Liệu các chiếc lều có ý nghĩa biểu tượng ngoài chức năng cốt truyện hay không vẫn chưa biết.",
              },
              {
                title: "Truyền Thuyết Columbina",
                desc: "Câu chuyện của Columbina là yếu tố giàu tính biểu tượng nhất được xác nhận trong game. Cái chết của cô dưới tay Harlequin khơi nguồn xung đột trung tâm và đã được diễn giải như hình ảnh của sự ngây thơ bị đánh mất — diễn giải △ CHƯA XÁC MINH.",
              },
            ].map((s, i) => (
              <div key={i} className="archive-card">
                <h3 className="font-heading text-lg font-bold text-paper mb-2">{s.title}</h3>
                <p className="text-faint-paper text-sm">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ CÂU HỎI CÒN BỎ NGỎ ═══ */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            HỒ SƠ CHƯA ĐÓNG
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-4">
            Câu hỏi còn bỏ ngỏ
          </h2>
          <p className="text-faint-paper text-sm mb-8">
            Những câu hỏi chưa có lời giải về The Freak Circus mà cộng đồng vẫn đang điều tra.
          </p>
          <div className="space-y-4">
            {[
              `${ENDINGS_PLANNED} kết thúc đã lên kế hoạch là gì?`,
              "Game có theo dõi hành vi của người chơi giữa các lần chơi không?",
              "Day 3 sẽ bổ sung gì cho câu chuyện?",
              "Có tồn tại một kết thúc “thật” đòi hỏi hoàn thành mọi tuyến không?",
              "Ý nghĩa của cảnh gương ở Day 2 là gì?",
              "Có cơ chế ẩn nào chưa được khám phá không?",
            ].map((q, i) => (
              <div key={i} className="archive-card p-4 flex items-center gap-3">
                <span className="font-label text-xs text-faint-paper shrink-0">Q{i + 1}</span>
                <span className="text-faint-paper text-sm">{q}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ NIÊN BIỂU ĐÃ XÁC MINH ═══ */}
      <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            NIÊN BIỂU // ĐÃ XÁC MINH
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            Niên biểu đã xác minh
          </h2>
          <div className="space-y-4">
            {[
              { year: "2024", event: "Phát hành đầu tiên của The Freak Circus — nội dung Day 1 khả dụng với Pierrot và Harlequin" },
              { year: "2024-25", event: "Bản cập nhật Day 2 — thêm các tuyến lều, truyền thuyết Columbina và các nhân vật Jester/The Doctor/Ticket Taker" },
              { year: "2025", event: "Cộng đồng xác nhận “Missing” là kết thúc duy nhất được đặt tên" },
              { year: "2025-26", event: `Nhà phát triển liệt kê ${ENDINGS_PLANNED} kết thúc đã lên kế hoạch trên itch.io — chưa triển khai kết thúc nào` },
              { year: "2026", event: "Day 3 đã lên kế hoạch nhưng chưa ra mắt — nhà phát triển tuyên bố kịch bản đã hoàn thành, lập trình đang tiến hành" },
            ].map((e, i) => (
              <div key={i} className="flex items-start gap-4">
                <span className="font-label text-xs shrink-0 w-16" style={{ color: accent }}>
                  {e.year}
                </span>
                <span className="text-faint-paper text-sm">{e.event}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ THẢO LUẬN CỘNG ĐỒNG ═══ */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            PHÒNG ĐIỀU TRA
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-4">
            Thảo luận cộng đồng
          </h2>
          <p className="text-faint-paper text-sm mb-8">
            Cộng đồng The Freak Circus hoạt động sôi nổi trên Reddit (r/TheFreakCircus), YouTube và
            Discord. Dưới đây là các chủ đề thảo luận chính:
          </p>
          <div className="space-y-4">
            {[
              {
                topic: `${ENDINGS_PLANNED} kết thúc đã lên kế hoạch là gì?`,
                desc: `Câu hỏi được thảo luận nhiều nhất. Nhà phát triển đã liệt kê ${ENDINGS_PLANNED} kết thúc đã lên kế hoạch trên itch.io (của Pierrot, của Harlequin, của Protagonist và All together). Chưa kết thúc nào được triển khai trong bản build hiện tại.`,
              },
              {
                topic: "Ý nghĩa của cảnh gương",
                desc: "Cảnh gương ở Day 2 được xác nhận là có tồn tại. Cộng đồng tranh luận về ý nghĩa cốt truyện của nó và việc liệu nó có ẩn chứa cơ chế bí mật hay không.",
              },
              {
                topic: "Kỳ vọng về Day 3",
                desc: "Với Day 3 được xác nhận là đã lên kế hoạch, cộng đồng suy đoán về những nội dung, kết thúc và tiết lộ mà nó sẽ mang lại.",
              },
              {
                topic: "Câu chuyện đầy đủ của Columbina",
                desc: "Dù cái chết của Columbina đã được xác nhận, chi tiết đầy đủ về câu chuyện của cô và tác động của nó lên cốt truyện vẫn là đối tượng điều tra của cộng đồng.",
              },
            ].map((item, i) => (
              <div key={i} className="archive-card">
                <h3 className="font-heading text-lg font-bold text-paper mb-2">{item.topic}</h3>
                <p className="text-faint-paper text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ KẾT THÚC LIÊN QUAN ═══ */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            KẾT THÚC LIÊN QUAN
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            Trạng thái các kết thúc
          </h2>
          <div className="grid md:grid-cols-2 gap-3">
            {relatedEndings.map((e) => (
              <Link
                key={e.name}
                href="/vi/endings"
                className="archive-card flex items-center justify-between hover:border-circus-red transition-colors"
              >
                <span className="font-heading text-sm font-bold text-paper">{e.name}</span>
                <span className={`font-label text-[0.55rem] ${e.statusClass}`}>{e.status}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ HỒ SƠ LIÊN QUAN ═══ */}
      <section className="bg-void-black py-16 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-4" style={{ color: accent }}>
            HỒ SƠ LIÊN QUAN
          </div>
          <div className="flex flex-wrap gap-2">
            {relatedFiles.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-label text-[0.55rem] px-3 py-1.5 border border-dark-border text-faint-paper hover:border-circus-red hover:text-paper transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ GỬI MỘT CUỘC ĐIỀU TRA MỚI ═══ */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            HỒ SƠ MỚI TRONG KHO LƯU TRỮ
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            Gửi một cuộc điều tra mới
          </h2>

          <div className="border border-dark-border bg-void-black p-6 md:p-8">
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="font-label text-[0.55rem] text-faint-paper block mb-2">
                  TIÊU ĐỀ THUYẾT
                </label>
                <input
                  type="text"
                  className="w-full bg-archive-black border border-dark-border p-3 text-paper text-sm focus:border-circus-red focus:outline-none"
                  placeholder="Nhập tiêu đề thuyết..."
                />
              </div>
              <div>
                <label className="font-label text-[0.55rem] text-faint-paper block mb-2">
                  NHÂN VẬT TRUNG TÂM
                </label>
                <input
                  type="text"
                  className="w-full bg-archive-black border border-dark-border p-3 text-paper text-sm focus:border-circus-red focus:outline-none"
                  placeholder="Nhân vật nào?"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="font-label text-[0.55rem] text-faint-paper block mb-2">
                  MỨC ĐỘ TIN CẬY
                </label>
                <select className="w-full bg-archive-black border border-dark-border p-3 text-paper text-sm focus:border-circus-red focus:outline-none">
                  <option>Được cộng đồng chấp nhận</option>
                  <option>Gây tranh cãi</option>
                  <option>Chưa xác minh</option>
                  <option>Bị hỏng</option>
                </select>
              </div>
              <div>
                <label className="font-label text-[0.55rem] text-faint-paper block mb-2">
                  ĐIỀU KIỆN TÁI HIỆN (NẾU CÓ)
                </label>
                <input
                  type="text"
                  className="w-full bg-archive-black border border-dark-border p-3 text-paper text-sm focus:border-circus-red focus:outline-none"
                  placeholder="Số vòng lặp, yêu cầu tuyến..."
                />
              </div>
            </div>

            <div className="mb-6">
              <label className="font-label text-[0.55rem] text-faint-paper block mb-2">
                TÓM TẮT BẰNG CHỨNG
              </label>
              <textarea
                className="w-full bg-archive-black border border-dark-border p-3 text-paper text-sm focus:border-circus-red focus:outline-none h-32 resize-none"
                placeholder="Mô tả bằng chứng và quan sát của bạn..."
              ></textarea>
            </div>

            <button className="px-6 py-3 border border-circus-red text-circus-red hover:bg-circus-red hover:text-void-black transition-colors font-label text-[0.6rem] tracking-widest">
              GỬI CUỘC ĐIỀU TRA
            </button>
          </div>
        </div>
      </section>

      {/* ═══ FAQ ═══ */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            CÂU HỎI THƯỜNG GẶP
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            FAQ về các thuyết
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
          <p className="text-dim-paper text-xs mt-6">
            Nguồn dữ liệu về kết thúc và phiên bản: itch.io ({ITCH_IO_URL}).
          </p>
        </div>
      </section>

      {/* ═══ KẾT ═══ */}
      <section className="bg-void-black py-16 px-4 md:px-12 border-t border-dark-border/50">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex flex-wrap gap-3 justify-center mb-4">
            <span className="font-label text-[0.55rem] px-3 py-1 border border-dark-border text-faint-paper">
              BRANCH_09
            </span>
            <span className="font-label text-[0.55rem] px-3 py-1 border border-dark-border text-faint-paper">
              LOOP_FAILED
            </span>
          </div>
          <h2
            className="font-archive text-3xl md:text-5xl mb-4"
            style={{ color: accent }}
          >
            Một số thuyết giải thích quá nhiều
          </h2>
          <p className="text-faint-paper text-sm mb-8 max-w-2xl mx-auto">
            Điều tra các tuyến ẩn, điểm bất thường khi chơi lại và những khuôn mẫu tâm lý
            chôn sâu trong kho lưu trữ của The Freak Circus.
          </p>
          <Link
            href="/vi/lore"
            className="inline-block px-6 py-3 border border-circus-red font-label text-[0.6rem] tracking-widest hover:bg-circus-red hover:text-void-black transition-colors"
          >
            TIẾP TỤC ĐIỀU TRA →
          </Link>
        </div>
      </section>

      {/* ═══ THANH CHÂN TRANG ═══ */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-12">
        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {VI_FOOTER_NOTE} Rà soát lần cuối: 8 tháng 12 năm 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/vi/" className="text-circus-red hover:opacity-80">
              ← VỀ TRANG CHỦ VI /VI/
            </Link>
            <Link href="/theories" className="text-faint-paper hover:text-paper">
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
