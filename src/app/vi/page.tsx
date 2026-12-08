import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { VI_LEGEND, VI_FOOTER_NOTE } from "@/i18n/vi";
import {
  CURRENT_VERSION,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  HARLEQUIN_HEIGHT,
  ITCH_IO_URL,
  PLAYTIME_LABEL,
  PLAYTIME_VALUE,
  PIERROT_HEIGHT,
  RELEASED_DAYS_LABEL,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "The Freak Circus bằng tiếng Việt — hướng dẫn, nhân vật và tải game",
  description:
    "Hướng dẫn tiếng Việt cho The Freak Circus (đây là game, không phải phim): game là gì, tải ở đâu trên Windows, macOS, Linux và Android, các nhân vật, các ending và trạng thái thật của Day 3. Do fan làm, kèm nguồn chính thức.",
  keywords: [
    "The Freak Circus tiếng Việt",
    "The Freak Circus hướng dẫn",
    "The Freak Circus tải game",
    "The Freak Circus Day 3",
    "The Freak Circus Việt Nam",
    "visual novel kinh dị",
  ],
  openGraph: {
    title: "The Freak Circus bằng tiếng Việt — hướng dẫn, nhân vật và tải game",
    description:
      "Hướng dẫn tiếng Việt cho The Freak Circus: tải game chính thức, nhân vật, ending và trạng thái Day 3. Do fan làm, kèm nguồn chính thức.",
    type: "website",
    url: "https://freak-circus.com/vi",
    siteName: "Freak Circus Hub",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "The Freak Circus — hướng dẫn tiếng Việt" }],
  },
  alternates: { canonical: "https://freak-circus.com/vi" },
};

const taskCards = [
  {
    title: "TẢI VÀ CHƠI",
    desc: "Windows, macOS, Linux và Android (APK chính thức). Chỉ qua itch.io — không dùng mirror bên thứ ba.",
    href: "/vi/download/",
    cta: "Đến trang tải",
  },
  {
    title: "HƯỚNG DẪN",
    desc: "Walkthrough Day 1 và Day 2, các ending và cách hoạt động của file lưu.",
    href: "/vi/guides/",
    cta: "Xem hướng dẫn",
  },
  {
    title: "NHÂN VẬT",
    desc: "Pierrot, Harlequin, Doctor, Jester, Ticket Taker và Columbina — đâu là đã xác nhận, đâu là thuyết.",
    href: "/vi/characters/",
    cta: "Xem nhân vật",
  },
  {
    title: "DAY 3",
    desc: "Khi nào ra mắt? Trạng thái phát triển thật, kèm phát biểu chính thức — không tin đồn.",
    href: "/vi/day-3/",
    cta: "Trạng thái Day 3",
  },
];

const spoilerQuestions = [
  "Game thuộc thể loại gì?",
  "Nên chơi route nào trước?",
  "Một vòng chơi mất bao lâu?",
  "Game có miễn phí không?",
  "Sẽ gặp gì (không spoiler)",
];

const latestUpdates = [
  {
    date: "Tháng 9/2026",
    tag: "MERCH",
    tagColor: "var(--status-info, #60a5fa)",
    title: "Merch chính thức — bông Pierrot và hợp tác phát hành",
    desc: "Garula đã công bố hàng hóa chính thức của The Freak Circus, gồm một món bông Pierrot phiên bản giới hạn. Mua qua trang itch.io.",
    href: "https://garula.itch.io/the-freak-circus/devlog/1585532/official-merch-plush-and-partnership",
    source: "devlog itch.io",
  },
  {
    date: "Tháng 8/2026",
    tag: "CẬP NHẬT",
    tagColor: "var(--status-confirmed)",
    title: "Đã hoàn tất kiểm chứng nội dung toàn bộ site",
    desc: "Các trang nhân vật, thuyết, lore và ending đã được rà soát đối chiếu dữ liệu itch.io chính thức. Nội dung bịa đặt đã bị gỡ. Giờ đây mọi trang đều dùng thông tin nhất quán, đã xác minh.",
    href: "/vi/endings/",
    source: "Cập nhật của site",
  },
];

const popularPages = [
  {
    num: "01",
    title: "Hướng dẫn nhân vật Pierrot",
    desc: "Phân tích đầy đủ về Pierrot — chú hề u sầu và một trong hai route chính.",
    href: "/vi/characters/pierrot/",
    tag: "NHÂN VẬT",
  },
  {
    num: "02",
    title: "Hướng dẫn nhân vật Harlequin",
    desc: "Đối thủ quyến rũ của Pierrot. Ending xấu đã xác nhận « Missing » nằm ở route này.",
    href: "/vi/characters/harlequin/",
    tag: "NHÂN VẬT",
  },
  {
    num: "03",
    title: "Hướng dẫn ending « Missing »",
    desc: "Ending duy nhất được xác nhận trong bản build hiện tại. Điều kiện kích hoạt và chi tiết cốt truyện.",
    href: "/vi/endings/",
    tag: "ENDING",
  },
  {
    num: "04",
    title: "Walkthrough Day 1",
    desc: "Hướng dẫn cộng đồng cho Day 1 — giới thiệu, cảnh quán cà phê và những lần gặp đầu tiên.",
    href: "/vi/walkthroughs/day-1/",
    tag: "WALKTHROUGH",
  },
  {
    num: "05",
    title: "Columbina — nhân vật lore đã chết",
    desc: "Không thể chơi. Bị Harlequin giết. Câu chuyện của cô được kể qua truyền thuyết Columbina trong Day 2.",
    href: "/vi/characters/columbina/",
    tag: "LORE",
  },
  {
    num: "06",
    title: "Thuyết của cộng đồng",
    desc: "Phân tích của fan về các đoạn thoại thay đổi khi chơi lại, thuyết vòng lặp và động cơ nhân vật. Phần lớn vẫn chưa xác minh.",
    href: "/vi/theories/",
    tag: "THUYẾT",
  },
];

const endingsList = [
  {
    name: "Missing",
    type: "ENDING XẤU",
    desc: "Ending duy nhất được xác nhận trong bản build hiện tại. Nhân vật người chơi biến mất và không bao giờ được tìm thấy. Gắn với route của Harlequin.",
    href: "/vi/endings/",
  },
];

const plannedEndings = [
  "Ending của Pierrot",
  "Ending của Harlequin",
  "Ending của Protagonist",
  "Tất cả cùng nhau (MC với Pierrot và Harlequin)",
];

const cast = [
  {
    name: "Pierrot",
    role: "CHÚ HỀ",
    caseFile: "01",
    image: "/Pierrot.jpg",
    accent: "var(--pierrot)",
    status: "HOẠT ĐỘNG",
    desc: `${PIERROT_HEIGHT}, mắt vàng. Yandere im lặng, chiếm hữu. Thường là route đầu tiên của người chơi. Một ending đã được lên kế hoạch nhưng chưa được thêm vào game.`,
    href: "/vi/characters/pierrot/",
  },
  {
    name: "Harlequin",
    role: "NGHỆ SĨ",
    caseFile: "02",
    image: "/Harlequin.jpg",
    accent: "var(--harlequin)",
    status: "HOẠT ĐỘNG",
    desc: `${HARLEQUIN_HEIGHT}, mắt xanh độc. Đối thủ quyến rũ của Pierrot. Đã giết Columbina. Ending xấu đã xác nhận « Missing » nằm ở route này.`,
    href: "/vi/characters/harlequin/",
  },
  {
    name: "Doctor",
    role: "BÁC SĨ",
    caseFile: "03",
    image: "/Doctor.jpg",
    accent: "var(--doctor)",
    status: "CHƯA RÕ",
    desc: "Nhân vật xuất hiện trong Day 2. Bác sĩ của rạp xiếc, có hồ sơ bệnh án. Có route hay ending riêng không: △ chưa xác minh.",
    href: "/vi/characters/doctor/",
  },
  {
    name: "Jester",
    role: "TÊN HỀ",
    caseFile: "04",
    image: "/Jester2.png",
    accent: "var(--jester)",
    status: "CHƯA RÕ",
    desc: "Nhân vật xuất hiện trong Day 2. Đứng ở rìa câu chuyện — quan sát, bình luận và thả những câu nói hai nghĩa.",
    href: "/vi/characters/jester/",
  },
  {
    name: "Ticket Taker",
    role: "NGƯỜI GÁC CỬA",
    caseFile: "05",
    image: "/tickettaker.jpg",
    accent: "var(--ticket-taker)",
    status: "HOẠT ĐỘNG",
    desc: "Nhân vật đầu tiên người chơi gặp trong Day 1. Kẻ gác cổng bí ẩn của rạp xiếc.",
    href: "/vi/characters/ticket-taker/",
  },
];

const relationships = [
  {
    from: "Pierrot",
    to: "Harlequin",
    label: "ĐỐI THỦ",
    desc: "Truyền thuyết Columbina tiết lộ nguồn gốc mâu thuẫn: Harlequin đã giết Columbina, bạn diễn cũ của Pierrot. Đây là xung đột trung tâm của câu chuyện.",
    source: "Truyền thuyết Columbina trong Day 2 (đã xác minh)",
    href: "/vi/characters/",
  },
];

const aboutCards = [
  {
    title: "The Freak Circus là gì?",
    content:
      "The Freak Circus là visual novel kinh dị tâm lý 18+ của Neko Bueno. Một nhân viên quán cà phê bị cuốn vào một rạp xiếc lưu động — Circus of Horrors — nơi ám ảnh, mâu thuẫn và sinh tồn va chạm nhau. Game không dùng jump scare truyền thống: nó xây dựng nỗi kinh hoàng bằng sự im lặng, sự lặp lại và cảm giác dần dần rằng các nhân vật biết nhiều hơn những gì họ nên biết.",
    extra: "Kho lưu trữ của fan này tập hợp mọi thứ đã được xác minh qua nhiều nguồn, tách biệt rõ sự thật đã xác nhận khỏi phỏng đoán.",
  },
  {
    title: "Vì sao game này hiệu quả?",
    content:
      "Khác với phần lớn visual novel kinh dị, The Freak Circus dùng sự lặp lại và im lặng để tạo căng thẳng tâm lý. Cộng đồng tranh luận về việc game có theo dõi hành vi của người chơi giữa các lần chơi hay không — một số người báo cáo thoại thay đổi sau nhiều lần chơi, nhưng điều này vẫn △ chưa xác minh.",
    extra: "🧠 THUYẾT — việc game có thật sự « nhớ » các lựa chọn trước đây của bạn hay đó chỉ là cảm giác của người chơi là một trong những tranh luận sôi nổi nhất của cộng đồng.",
  },
  {
    title: "Có bao nhiêu ending?",
    content: `Bản build hiện tại (${CURRENT_VERSION}) có ${ENDINGS_CONFIRMED} ending đã xác nhận: « Missing » (ending xấu). Nhà phát triển đã liệt kê ${ENDINGS_PLANNED} ending dự kiến trên itch.io, nhưng chưa có ending nào được thêm vào game.`,
    link: { label: "Xem tất cả ending", href: "/vi/endings/" },
  },
  {
    title: "Chơi ở đâu",
    content: `Nguồn chính thức là itch.io (${ITCH_IO_URL}). Ngườ i chơi trong cộng đồng báo cáo ${PLAYTIME_LABEL} cho tổng ${RELEASED_DAYS_LABEL}. Xếp hạng 18+ vì kinh dị tâm lý.`,
    link: { label: "Tải / Chơi", href: "/vi/download/" },
  },
];

const theories = [
  {
    id: "T_03",
    title: "Cái chết của Columbina là động lực của mọi thứ",
    status: "◐ XÁC MINH MỘT PHẦN",
    desc: "Truyền thuyết Columbina được xác nhận trong Day 2 và giải thích mâu thuẫn giữa Pierrot và Harlequin. Columbina đã bị Harlequin giết — đây là sự kiện trung tâm của câu chuyện.",
    href: "/vi/theories/",
  },
  {
    id: "T_05",
    title: "Pierrot nhớ các lần chơi trước",
    status: "△ CHƯA XÁC MINH",
    desc: "Một số người chơi báo cáo thoại của Pierrot thay đổi sau nhiều vòng chơi. Các khẳng định về cơ chế lưu game cụ thể (ví dụ: bộ đếm ẩn) là suy đoán của cộng đồng, chưa được xác nhận.",
    href: "/vi/theories/pierrot-remembers-routes/",
  },
  {
    id: "T_06",
    title: "Rạp xiếc là một vòng lặp",
    status: "🧠 THUYẾT",
    desc: "Thuyết cho rằng toàn bộ rạp xiếc vận hành như một vòng lặp, các nhân vật giữ lại mảnh ký ức giữa các chu kỳ. Chưa có xác nhận chính thức.",
    href: "/vi/theories/",
  },
];

const archiveIndex = [
  {
    title: "Nhân vật",
    items: [
      { name: "Pierrot", href: "/vi/characters/pierrot/" },
      { name: "Harlequin", href: "/vi/characters/harlequin/" },
      { name: "Doctor", href: "/vi/characters/doctor/" },
      { name: "Jester", href: "/vi/characters/jester/" },
      { name: "Ticket Taker", href: "/vi/characters/ticket-taker/" },
    ],
  },
  {
    title: "Ending",
    items: [
      { name: "« Missing » (đã xác nhận)", href: "/vi/endings/" },
      { name: "Tổng quan ending", href: "/vi/guides/endings/" },
    ],
  },
  {
    title: "Lore",
    items: [
      { name: "Kho lưu trữ lore", href: "/vi/lore/" },
      { name: "Mirror Hall", href: "/vi/lore/mirror-hall/" },
    ],
  },
  {
    title: "Thuyết",
    items: [
      { name: "Pierrot nhớ các route", href: "/vi/theories/pierrot-remembers-routes/" },
      { name: "Tất cả thuyết", href: "/vi/theories/" },
    ],
  },
];

const faqs = [
  {
    q: "The Freak Circus có phải là phim không?",
    a: "Không. Đây là game: một visual novel kinh dị tâm lý 18+ do Neko Bueno phát triển. Nếu bạn đang tìm « phim », thứ bạn cần là game chính thức trên itch.io.",
  },
  {
    q: "Tải game ở đâu?",
    a: `Chỉ trên trang itch.io chính thức (${ITCH_IO_URL}). Mọi trang khác cung cấp APK hay bộ cài đều là mirror không chính thức — có thể là bản cũ hoặc đã bị chỉnh sửa.`,
  },
  {
    q: "Khi nào Day 3 ra mắt?",
    a: "Chưa có ngày chính thức. Trong AMA ngày 28/8/2026, nhà phát triển nói hy vọng ra mắt bản cập nhật « trước cuối năm », nhưng đó là nguyện vọng, không phải cam kết. Trong cập nhật hàng tuần trên blog chính thức (18/9/2026), một route gần như đã hoàn chỉnh.",
  },
];

export default function ViLanding() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-void-black via-void-black to-void-black" />
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-16">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            HƯỚNG DẪN KHÔNG CHÍNH THỨC · DO FAN LÀM · NGUỒN CHÍNH THỨC: ITCH.IO
          </p>
          <h1 className="font-archive text-5xl md:text-7xl leading-[0.9] mb-4">
            THE FREAK CIRCUS
            <span className="block text-circus-red text-2xl md:text-4xl mt-3">HƯỚNG DẪN TIẾNG VIỆT</span>
          </h1>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed mb-6">
            The Freak Circus là visual novel kinh dị tâm lý 18+ do{" "}
            <strong className="text-paper">Neko Bueno</strong> phát triển. Đây không phải phim hay series: đây là game
            phát hành qua itch.io. Bản hiện tại là <strong className="text-paper">{CURRENT_VERSION}</strong> và bao
            gồm Day 1 và Day 2. Day 3 chưa ra mắt.
          </p>
          <div className="flex flex-wrap gap-2 mb-10">
            {[`✓ ${CURRENT_VERSION}`, "✓ DAY 1 + DAY 2", `◐ ≈${PLAYTIME_VALUE} (cộng đồng)`, "18+ · MIỄN PHÍ"].map(
              (chip) => (
                <span
                  key={chip}
                  className="text-[0.65rem] font-label tracking-widest border border-dark-border text-faint-paper px-3 py-1.5"
                >
                  {chip}
                </span>
              )
            )}
          </div>
          <div className="flex flex-wrap gap-4">
            <Link href="/vi/download/" className="btn-archive btn-archive--filled">
              TẢI GAME
            </Link>
            <Link href="/vi/guides/" className="btn-archive btn-archive--ghost">
              XEM HƯỚNG DẪN
            </Link>
          </div>
        </div>
      </section>

      {/* SpoilerFreeGuide — EN thứ tự #2 */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-14">
        <div className="border border-dark-border bg-archive-black p-6 md:p-10">
          <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-12">
            <div className="flex-1">
              <p className="font-label text-[0.6rem] text-circus-red mb-4">BRIEFING CHO NGƯỜI CHƠI MỚI</p>
              <h2 className="font-archive text-2xl md:text-3xl mb-4">Bắt đầu tại đây, không spoiler</h2>
              <p className="text-faint-paper text-sm mb-6 leading-relaxed">
                Mới chơi The Freak Circus? Hướng dẫn khởi động nhanh này giải thích game là gì, nên chơi route nào
                trước, mất bao lâu và bạn sẽ gặp gì — không tiết lộ chi tiết cốt truyện hay điều kiện ending.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/vi/characters/pierrot/" className="btn-archive btn-archive--filled">
                  BẮT ĐẦU VỚI PIERROT
                </Link>
                <Link href="/vi/characters/" className="btn-archive btn-archive--ghost">
                  KHÁM PHÁ GÁNH HÁT
                </Link>
              </div>
              <p className="text-dim-paper text-xs mt-4">
                Lưu ý: phần còn lại của kho lưu trữ này chứa spoiler đầy đủ. Hãy hoàn thành ít nhất một route trước
                khi đi tiếp.
              </p>
            </div>
            <div className="md:w-56 shrink-0">
              <div className="space-y-2.5">
                {spoilerQuestions.map((q) => (
                  <div key={q} className="flex items-center gap-2.5">
                    <span className="text-circus-red text-xs">▸</span>
                    <span className="text-faint-paper text-sm">{q}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LatestDiscoveries — EN thứ tự #3 */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-14">
        <h2 className="font-archive text-2xl md:text-3xl mb-8">
          <span className="font-label text-[0.6rem] text-circus-red block mb-3">CẬP NHẬT GẦN ĐÂY</span>
          Những cập nhật mới nhất
        </h2>
        <div className="grid md:grid-cols-1 gap-6 max-w-2xl">
          {latestUpdates.map((d, i) => (
            <Link key={i} href={d.href} className="border border-dark-border bg-archive-black p-6 hover:border-circus-red/50 transition-colors block">
              <div className="flex items-center gap-2 mb-3">
                <span className="font-mono text-[9px] text-faint-paper/60">{d.date}</span>
                <span
                  className="font-mono text-[9px] px-2 py-0.5 uppercase"
                  style={{ color: d.tagColor, background: "var(--surface-container)" }}
                >
                  {d.tag}
                </span>
              </div>
              <h3 className="font-archive text-base mb-2">{d.title}</h3>
              <p className="text-faint-paper text-sm leading-relaxed">{d.desc}</p>
              <p className="text-dim-paper text-[10px] mt-3 font-mono">Nguồn: {d.source}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* PopularPages — EN thứ tự #4 */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-14">
        <h2 className="font-archive text-2xl md:text-3xl mb-8">
          <span className="font-label text-[0.6rem] text-circus-red block mb-3">ĐƯỢC XEM NHIỀU NHẤT</span>
          Trang phổ biến
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {popularPages.map((page) => (
            <Link
              key={page.num}
              href={page.href}
              className="group border border-dark-border bg-archive-black p-5 hover:border-circus-red/60 transition-colors block"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-[10px] text-faint-paper/50">{page.num}</span>
                <span className="font-mono text-[9px] px-2 py-0.5 border border-dark-border text-faint-paper">
                  {page.tag}
                </span>
              </div>
              <h3 className="font-archive text-base mb-2 group-hover:text-circus-red transition-colors">{page.title}</h3>
              <p className="text-faint-paper text-xs leading-relaxed">{page.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* EndingHubPreview — EN thứ tự #5 */}
      <section className="border-y border-dark-border bg-archive-black">
        <div className="max-w-6xl mx-auto px-4 md:px-12 py-14">
          <p className="font-label text-circus-red mb-3 flex items-center gap-3">
            <span className="inline-block w-6 h-px bg-circus-red" />
            DANH MỤC ENDING
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-3">Các ending</h2>
          <p className="text-faint-paper text-sm max-w-lg mb-10">
            {ENDINGS_CONFIRMED} ending đã xác nhận. {ENDINGS_PLANNED} ending dự kiến do nhà phát triển liệt kê (chưa
            được thêm vào game).
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {endingsList.map((ending, i) => (
              <Link key={i} href={ending.href} className="group block">
                <div className="border border-dark-border bg-void-black h-full p-6 transition-all duration-300 group-hover:border-circus-red/40">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="font-label text-[0.55rem] px-2 py-0.5 border border-blood-red/30 text-blood-red bg-blood-red/10">
                      {ending.type}
                    </span>
                    <span className="ml-auto font-label text-[0.5rem] px-1.5 py-0.5 border border-status-confirmed/30 text-status-confirmed bg-status-confirmed/5">
                      ✓ ĐÃ XÁC NHẬN
                    </span>
                  </div>
                  <h3 className="font-archive text-lg mb-3 group-hover:text-circus-red transition-colors duration-300">
                    {ending.name}
                  </h3>
                  <p className="text-faint-paper text-sm leading-relaxed mb-4">{ending.desc}</p>
                  <span className="font-label text-[0.55rem] text-circus-red flex items-center gap-1">
                    XEM CHI TIẾT{" "}
                    <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
                  </span>
                </div>
              </Link>
            ))}

            <div className="border border-dark-border bg-void-black p-6">
              <div className="font-label text-[0.55rem] px-2 py-0.5 border border-amber-500/30 text-amber-400 bg-amber-500/10 inline-block mb-4">
                DỰ KIẾN — CHƯA CÓ TRONG GAME
              </div>
              <ul className="space-y-2">
                {plannedEndings.map((name) => (
                  <li key={name} className="text-faint-paper text-sm flex items-center gap-2">
                    <span className="text-amber-400">📋</span> {name}
                  </li>
                ))}
              </ul>
              <p className="text-dim-paper text-xs mt-4">Nguồn: itch.io « Kế hoạch là gì? »</p>
            </div>
          </div>
          <div className="mt-8 text-center">
            <Link href="/vi/endings/" className="btn-archive">
              XEM CHI TIẾT CÁC ENDING
            </Link>
          </div>
        </div>
      </section>

      {/* MainCharacters — EN thứ tự #6 */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-14">
        <p className="font-label text-circus-red mb-3 flex items-center gap-3">
          <span className="inline-block w-6 h-px bg-circus-red" />
          HỒ SƠ NHÂN VẬT
        </p>
        <h2 className="font-archive text-2xl md:text-3xl mb-3">Gặp gỡ gánh hát</h2>
        <p className="text-faint-paper text-sm max-w-lg mb-10">
          5 nhân vật chính của The Freak Circus. Columbina là nhân vật lore đã chết, không thể chơi.
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {cast.map((char) => (
            <Link key={char.name} href={char.href} className="group block">
              <div
                className="border border-dark-border bg-archive-black relative overflow-hidden transition-all duration-300 h-full"
                style={{ borderLeft: `3px solid ${char.accent}` }}
              >
                <div className="flex items-center justify-between mb-4 p-5 pb-0">
                  <span className="font-label text-[0.55rem] text-faint-paper">HỒ SƠ {char.caseFile}</span>
                  <span
                    className="font-label text-[0.5rem] px-2 py-0.5"
                    style={
                      char.status === "HOẠT ĐỘNG"
                        ? {
                            color: "var(--status-confirmed)",
                            border: "1px solid rgba(76,175,110,0.3)",
                            background: "rgba(76,175,110,0.08)",
                          }
                        : {
                            color: "var(--status-unverified)",
                            border: "1px solid rgba(138,128,120,0.3)",
                            background: "rgba(138,128,120,0.08)",
                          }
                    }
                  >
                    {char.status}
                  </span>
                </div>
                <div className="relative mb-4 overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={char.image} alt={char.name} className="w-full h-48 object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-archive-black via-transparent to-transparent" />
                </div>
                <div className="p-5 pt-0">
                  <h3 className="font-archive text-xl mb-0.5" style={{ color: char.accent }}>
                    {char.name}
                  </h3>
                  <p className="font-label text-[0.6rem] text-faint-paper mb-3">{char.role}</p>
                  <p className="text-faint-paper text-xs leading-relaxed mb-4">{char.desc}</p>
                  <div className="font-label text-[0.6rem] flex items-center gap-2" style={{ color: char.accent }}>
                    XEM HỒ SƠ
                    <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* CharacterRelationshipMap — EN thứ tự #7 */}
      <section className="border-y border-dark-border bg-archive-black">
        <div className="max-w-6xl mx-auto px-4 md:px-12 py-14">
          <h2 className="font-archive text-2xl md:text-3xl mb-4">Quan hệ giữa các nhân vật</h2>
          <p className="text-faint-paper text-sm mb-8">Các kết nối đã xác minh trong cốt truyện game</p>
          <div className="grid md:grid-cols-2 gap-4">
            {relationships.map((rel, i) => (
              <Link key={i} href={rel.href} className="group block">
                <div className="border border-dark-border bg-void-black p-6 hover:border-circus-red/60 transition-colors">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="font-mono text-xs text-circus-red">{rel.from}</span>
                    <span className="text-faint-paper">↔️</span>
                    <span className="font-mono text-xs text-circus-red">{rel.to}</span>
                    <span className="ml-auto font-mono text-[10px] px-2 py-0.5 border border-dark-border text-faint-paper">
                      {rel.label}
                    </span>
                  </div>
                  <p className="text-faint-paper text-sm mb-2 leading-relaxed">{rel.desc}</p>
                  <span className="font-mono text-[10px] text-status-confirmed">✓ {rel.source}</span>
                </div>
              </Link>
            ))}
          </div>
          <p className="text-faint-paper/50 text-xs mt-6">
            Các quan hệ khác (Doctor, Jester, Ticket Taker) chưa được xác minh độc lập nên không được liệt kê ở đây.
          </p>
        </div>
      </section>

      {/* AboutTheGame — EN thứ tự #8 */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-14">
        <h2 className="font-archive text-2xl md:text-3xl mb-8">
          <span className="font-label text-[0.6rem] text-circus-red block mb-3">VỀ GAME NÀY</span>
          Những điều bạn cần biết
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          {aboutCards.map((card, i) => (
            <div key={i} className="border border-dark-border bg-archive-black p-6">
              <h3 className="font-archive text-lg mb-3">{card.title}</h3>
              <p className="text-faint-paper text-sm mb-3 leading-relaxed">{card.content}</p>
              {card.extra && <p className="text-faint-paper/60 text-xs leading-relaxed">{card.extra}</p>}
              {card.link && (
                <Link href={card.link.href} className="text-circus-red font-mono text-xs hover:underline mt-3 inline-block">
                  {card.link.label} →
                </Link>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* QuickNav tương đương — taskCards (EN thứ tự #9) */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-14">
        <p className="font-label text-circus-red mb-8">BẠN CẦN GÌ?</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {taskCards.map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className="group border border-dark-border bg-void-black p-6 hover:border-circus-red/60 transition-colors flex flex-col"
            >
              <h2 className="font-archive text-lg mb-3 group-hover:text-circus-red transition-colors">{card.title}</h2>
              <p className="text-faint-paper text-sm leading-relaxed flex-1">{card.desc}</p>
              <span className="font-label text-[0.6rem] text-circus-red mt-5 tracking-widest">
                {card.cta} <span aria-hidden>→</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* TrendingTheories — EN thứ tự #10 */}
      <section className="border-y border-dark-border bg-archive-black">
        <div className="max-w-6xl mx-auto px-4 md:px-12 py-14">
          <p className="font-label text-circus-red mb-3 flex items-center gap-3">
            <span className="inline-block w-6 h-px bg-circus-red" />
            NGÂN HÀNG THUYẾT
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-10">Thuyết của cộng đồng</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {theories.map((t) => (
              <Link key={t.id} href={t.href} className="group block">
                <div className="border border-dark-border bg-void-black h-full p-6 transition-all duration-300 group-hover:border-circus-red/40">
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-label text-[0.55rem] text-faint-paper">{t.id}</span>
                    <span className="font-label text-[0.5rem] px-2 py-0.5 border border-dark-border text-faint-paper">
                      {t.status}
                    </span>
                  </div>
                  <h3 className="font-archive text-base mb-3 group-hover:text-circus-red transition-colors">{t.title}</h3>
                  <p className="text-faint-paper text-sm leading-relaxed mb-4">{t.desc}</p>
                  <span className="font-label text-[0.55rem] text-circus-red flex items-center gap-1">
                    XEM THUYẾT <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/vi/theories/" className="btn-archive">
              XEM TẤT CẢ THUYẾT
            </Link>
          </div>
        </div>
      </section>

      {/* TrustSection tương đương — TRẠNG THÁI HIỆN TẠI (EN thứ tự #11) */}
      <section className="border-b border-dark-border bg-void-black">
        <div className="max-w-6xl mx-auto px-4 md:px-12 py-14">
          <p className="font-label text-circus-red mb-8">TRẠNG THÁI GAME HIỆN TẠI</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <p className="text-faint-paper text-xs font-label tracking-widest mb-2">PHIÊN BẢN</p>
              <p className="font-archive text-2xl">{CURRENT_VERSION}</p>
              <p className="text-faint-paper text-xs mt-1">✓ Nguồn chính thức: itch.io</p>
            </div>
            <div>
              <p className="text-faint-paper text-xs font-label tracking-widest mb-2">NGÀY ĐÃ CÓ</p>
              <p className="font-archive text-2xl">Day 1 và Day 2</p>
              <p className="text-faint-paper text-xs mt-1">✓ Đã xác nhận (Day 2 ra mắt ngày 3/12/2025)</p>
            </div>
            <div>
              <p className="text-faint-paper text-xs font-label tracking-widest mb-2">THỜI LƯỢNG</p>
              <p className="font-archive text-2xl">≈{PLAYTIME_VALUE}</p>
              <p className="text-faint-paper text-xs mt-1">◐ Cộng đồng báo cáo (Day 1 + Day 2)</p>
            </div>
            <div>
              <p className="text-faint-paper text-xs font-label tracking-widest mb-2">ENDING</p>
              <p className="font-archive text-2xl">
                {ENDINGS_CONFIRMED} đã xác nhận · {ENDINGS_PLANNED} dự kiến
              </p>
              <p className="text-faint-paper text-xs mt-1">
                ✓ « Missing » có trong game; {ENDINGS_PLANNED} ending còn lại chưa được thêm vào
              </p>
            </div>
          </div>
          <div className="mt-8 border border-dark-border p-5">
            <p className="text-faint-paper text-sm leading-relaxed">
              <span className="text-circus-red font-label text-xs tracking-widest block mb-2">DAY 3</span>
              Chưa có ngày chính thức. AMA 28/8/2026: nhà phát triển hy vọng ra mắt bản cập nhật « trước cuối năm »
              (nguyện vọng, không phải cam kết). Cập nhật hàng tuần 18/9/2026: một route gần như đã hoàn chỉnh. Chưa
              có build công khai hay beta mở nào.
            </p>
          </div>
          <p className="text-faint-paper text-xs mt-6 leading-relaxed">
            ✓ Ngôn ngữ chính thức của game: tiếng Anh, tiếng Bồ Đào Nha (BR) và tiếng Trung. Có bản dịch của fan bằng
            tiếng Tây Ban Nha, Nga và Indonesia. Chơi bằng tiếng Việt: △ Chưa xác nhận (chưa có bản dịch tiếng Việt
            nào được xác nhận chính thức).
          </p>
        </div>
      </section>

      {/* Chú giải bằng chứng */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-14">
        <p className="font-label text-circus-red mb-3">CÁCH CHÚNG TÔI ĐÁNH GIÁ BẰNG CHỨNG</p>
        <p className="text-faint-paper text-sm max-w-2xl mb-8">
          Mọi khẳng định trong hướng dẫn này đều mang một nhãn. Nếu điều gì đó chưa được xác nhận, chúng tôi nói
          thẳng — không trình bày nó như một sự thật.
        </p>
        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {VI_LEGEND.map((item) => (
            <li key={item.label} className="border border-dark-border p-4">
              <p className="font-archive text-lg mb-2">
                <span className="mr-2">{item.icon}</span>
                {item.label}
              </p>
              <p className="text-faint-paper text-xs leading-relaxed">{item.desc}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* FAQSection tương đương */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-14">
        <p className="font-label text-circus-red mb-8">CÂU HỎI THƯỜNG GẶP</p>
        <div className="space-y-4 max-w-3xl">
          {faqs.map((faq) => (
            <details key={faq.q} className="group border border-dark-border open:border-circus-red/50">
              <summary className="cursor-pointer list-none p-5 font-archive text-base flex items-center justify-between gap-4">
                {faq.q}
                <span className="text-circus-red text-xs font-label tracking-widest group-open:rotate-45 transition-transform">
                  +
                </span>
              </summary>
              <p className="px-5 pb-5 text-faint-paper text-sm leading-relaxed">{faq.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* ArchiveIndex — EN thứ tự #13 */}
      <section className="border-t border-dark-border bg-archive-black">
        <div className="max-w-6xl mx-auto px-4 md:px-12 py-14">
          <p className="font-label text-circus-red mb-3 flex items-center gap-3">
            <span className="inline-block w-6 h-px bg-circus-red" />
            MỤC LỤC ĐẦY ĐỦ
          </p>
          <h2 className="font-archive text-2xl md:text-3xl mb-10">Mục lục lưu trữ</h2>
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
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-12 py-14">
        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {VI_FOOTER_NOTE} Rà soát lần cuối: 8 tháng 12 năm 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/vi/" className="text-circus-red hover:opacity-80">
              ← VỀ TRANG CHỦ VI
            </Link>
            <Link href="/" className="text-circus-red hover:opacity-80">
              BẢN TIẾNG ANH →
            </Link>
            <a href={ITCH_IO_URL} target="_blank" rel="noopener noreferrer" className="text-faint-paper hover:text-paper">
              ITCH.IO CHÍNH THỨC
            </a>
            <Link href="/vi/contribute/" className="text-faint-paper hover:text-paper">
              SỬA TRANG NÀY
            </Link>
          </div>
        </div>
      </section>

      <ContinueExploring lang="vi" />
      <Footer />
    </main>
  );
}
