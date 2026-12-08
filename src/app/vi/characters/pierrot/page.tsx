import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { VI_FOOTER_NOTE } from "@/i18n/vi";
import {
  PIERROT_HEIGHT,
  PIERROT_EYES,
  PIERROT_ARCHETYPE,
  PLAYTIME_LABEL,
  CURRENT_VERSION,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  ITCH_IO_URL,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

const accent = "var(--pierrot)";

export const metadata: Metadata = {
  title: "Pierrot trong The Freak Circus — Hướng dẫn nhân vật & tuyến | Tiếng Việt",
  description:
    "Pierrot là một trong hai nhân vật chính của The Freak Circus. Tuyến của Day 1–2, các dữ kiện đã xác nhận, trạng thái kết thúc và câu chuyện đằng sau sự cạnh tranh với Harlequin.",
  keywords: [
    "The Freak Circus Pierrot",
    "Pierrot",
    "nhân vật Pierrot",
    "hướng dẫn tuyến Pierrot",
    "yandere câm lặng",
    "198cm",
  ],
  alternates: { canonical: "https://freak-circus.com/vi/characters/pierrot" },
  openGraph: {
    title: "Pierrot trong The Freak Circus — Hướng dẫn nhân vật & tuyến",
    description:
      "Pierrot là một trong hai nhân vật chính của The Freak Circus. Tuyến của Day 1–2, các dữ kiện đã xác nhận, trạng thái kết thúc và câu chuyện đằng sau sự cạnh tranh với Harlequin.",
    type: "website",
    url: "https://freak-circus.com/vi/characters/pierrot",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pierrot — Hồ sơ nhân vật & hướng dẫn tuyến | Freak Circus Hub",
    description:
      "Hồ sơ nhân vật Pierrot trong The Freak Circus. 198cm, mắt vàng ánh kim, yandere câm lặng. Một trong hai tuyến nhân vật chính.",
  },
};

const charNavItems = [
  { label: "Hồ sơ", href: "#profile" },
  { label: "Tuyến", href: "#route" },
  { label: "Kết thúc", href: "#endings" },
  { label: "Tính cách", href: "#personality" },
  { label: "Giả thuyết", href: "#theories" },
  { label: "FAQ", href: "#faq" },
];

const heroStats = [
  { label: "CHIỀU CAO", value: PIERROT_HEIGHT },
  { label: "MẮT", value: PIERROT_EYES === "Golden" ? "Vàng ánh kim" : PIERROT_EYES },
  { label: "KẾT THÚC", value: "0 đã xác nhận (1 đã lên kế hoạch)" },
  { label: "NGUYÊN MẪU", value: PIERROT_ARCHETYPE === "Silent Yandere" ? "Yandere câm lặng" : PIERROT_ARCHETYPE },
  { label: "SINH NHẬT", value: "Chưa được công bố chính thức" },
];

const personalityTraits = [
  {
    title: "Câm lặng và dõi theo",
    text: 'Trạng thái mặc định của Pierrot là sự quan sát câm lặng. Anh ta quan sát thay vì tham gia, nói theo từng mảnh vụn và phản ứng với các lựa chọn của người chơi bằng những phản hồi cảm xúc chậm một nhịp. Được mô tả là "quiet, watchful, and deeply possessive" (câm lặng, dõi theo và chiếm hữu sâu sắc).',
  },
  {
    title: "Sự gắn kết chiếm hữu",
    text: "Khi người chơi tương tác với các nhân vật khác, thoại của Pierrot thay đổi. Anh ta nhắc đến sự vắng mặt của người chơi, chất vấn lòng trung thành của họ và, trong các cảnh sau, có thể đối diện trực tiếp với người chơi vì những mối quan hệ khác.",
  },
  {
    title: "Xu hướng yandere",
    text: "Phân tích của cộng đồng chỉ ra các khuôn mẫu yandere kinh điển: vẻ dịu dàng ban đầu che giấu hành vi ám ảnh, cùng sự phụ thuộc cảm xúc ngày càng trở nên kiểm soát. Đây là cách diễn giải của cộng đồng, không phải nhãn chính thức.",
  },
  {
    title: "Bị thúc đẩy bởi truyền thuyết Columbina",
    text: "Truyền thuyết Columbina ở Day 2 tạo bối cảnh cho hành vi của Pierrot. Vì MC giống Columbina (người đã bị Harlequin sát hại), Pierrot đã chuyển sự ám ảnh của mình sang MC.",
  },
];

const evidenceRows: { fact: string; status: string; statusClass: string; detail: string }[] = [
  {
    fact: "Pierrot là một trong hai tuyến nhân vật chính (cùng với Harlequin), xuất hiện trong Day 1",
    status: "✓ ĐÃ XÁC NHẬN",
    statusClass: "text-status-confirmed border-status-confirmed/30 bg-status-confirmed/8",
    detail:
      "Hai walkthrough độc lập của Day 1 đều đi qua nội dung của Pierrot/Harlequin ở Day 1. Nguồn: guide-day1-missing. Đã rà soát: 2026-09-18.",
  },
  {
    fact: "Truyền thuyết Columbina ở Day 2 giải thích sự cạnh tranh của anh ta với Harlequin (Columbina đã bị Harlequin sát hại)",
    status: "◐ CỘNG ĐỒNG BÁO CÁO",
    statusClass: "text-status-likely border-status-likely/30 bg-status-likely/8",
    detail:
      "Nội dung lều của Day 2 đã được xác nhận qua devlog chính thức (cập nhật Day 2 phát hành ngày 03-12-2025, nguồn: devlog-almost-there); phần kể lại truyền thuyết được ghi lại trên trang này và trong các walkthrough của cộng đồng, không trích trực tiếp từ nguồn chính thức. Đã rà soát: 2026-09-18.",
  },
  {
    fact: `Bản build hiện tại có ${ENDINGS_CONFIRMED} kết thúc đã xác nhận (« Missing ») cùng ${ENDINGS_PLANNED} kết thúc đã lên kế hoạch; kết thúc riêng của Pierrot đã được lên kế hoạch nhưng chưa được triển khai`,
    status: "✓ ĐÃ XÁC NHẬN",
    statusClass: "text-status-confirmed border-status-confirmed/30 bg-status-confirmed/8",
    detail: `Trang itch.io chính thức: ${CURRENT_VERSION} liệt kê 1 kết thúc xấu trong các tính năng hiện có và 4 kết thúc đã lên kế hoạch; kết thúc của Pierrot xuất hiện trong mục « What is planned? » (những gì đã lên kế hoạch). Nguồn: itch-page. Khớp với ENDINGS_STATUS_SENTENCE trong site-facts. Đã rà soát: 2026-09-18.`,
  },
  {
    fact: `Kết thúc duy nhất đã xác nhận, « Missing » (Day 1), gắn với tuyến của Harlequin, không phải của Pierrot`,
    status: "◐ CỘNG ĐỒNG BÁO CÁO",
    statusClass: "text-status-likely border-status-likely/30 bg-status-likely/8",
    detail:
      'Hai walkthrough độc lập của Day 1 xác nhận rằng kết thúc « Missing » được kích hoạt bởi các lựa chọn ở Day 1 và rằng Day 2 không có kết thúc nào. Nguồn: guide-day1-missing. Đã rà soát: 2026-09-18.',
  },
  {
    fact: "Thoại của Pierrot có thể thay đổi giữa các lần chơi lặp lại (hành vi có bộ nhớ replay)",
    status: "◐ CỘNG ĐỒNG BÁO CÁO",
    statusClass: "text-status-unverified border-status-unverified/30 bg-status-unverified/8",
    detail: "Chỉ có báo cáo từ cộng đồng — chưa được xác minh độc lập và chưa có phản hồi từ nhà phát triển.",
  },
  {
    fact: "Các bộ đếm ẩn hoặc cơ chế file lưu điều khiển hành vi của Pierrot",
    status: "🧠 THUYẾT",
    statusClass: "text-status-corrupted/80 border-status-corrupted/25 bg-status-corrupted/8",
    detail: "Suy đoán diễn giải (ví dụ: các offset bộ nhớ cụ thể) không có bằng chứng tái lập được và không có tuyên bố chính thức theo hướng nào.",
  },
];

const communityTips = [
  "Hãy lưu trước các lựa chọn thoại quan trọng — một số có thể khóa bạn vào các nhánh cụ thể",
  "Chú ý truyền thuyết Columbina ở Day 2 để hiểu bối cảnh",
  "Day 1 thiết lập mối quan hệ đối đầu Pierrot vs Harlequin — hãy chọn cẩn thận",
  "Chơi lại nhiều lần có thể hé lộ các biến thể thoại khác nhau (chưa xác minh)",
];

const theories = [
  {
    title: "Pierrot nhớ các lần chơi trước",
    status: "△ CHƯA XÁC MINH",
    statusClass: "text-status-unverified border border-status-unverified/30 bg-status-unverified/8",
    desc: 'Một số người chơi báo cáo rằng thoại của Pierrot thay đổi sau các lần chơi lặp lại. Các tuyên bố về cơ chế file lưu cụ thể (ví dụ: các bộ đếm ẩn tại offset 0x4A20) là suy đoán của cộng đồng chưa được xác nhận. Xem /theories (EN) để đọc cuộc thảo luận đầy đủ.',
  },
  {
    title: "Cái chết của Columbina thúc đẩy mọi thứ",
    status: "◐ ĐƯỢC XÁC NHẬN MỘT PHẦN",
    statusClass: "text-amber-400 border border-amber-500/30 bg-amber-500/8",
    desc: "Đã xác nhận rằng truyền thuyết Columbina xuất hiện ở Day 2. Nó giải thích sự cạnh tranh giữa Pierrot và Harlequin: Harlequin đã giết Columbina, người đối tác cũ của Pierrot. Đây là sự kiện trung tâm thúc đẩy cốt truyện.",
  },
];

const relatedFiles = [
  { label: "Nhân vật Harlequin", href: "/vi/characters/harlequin" },
  { label: "Columbina (Đã qua đồi)", href: "/vi/characters/columbina" },
  { label: "Tất cả kết thúc", href: "/vi/endings" },
  { label: "Giả thuyết", href: "/vi/theories" },
  { label: "Walkthrough tuyến Pierrot", href: "/vi/walkthroughs/pierrot-main-route" },
];

const decisionLinks = [
  { label: "Xem thông tin tuyến", href: "/vi/walkthroughs/pierrot-main-route", note: "Walkthrough từng bước của tuyến Pierrot" },
  { label: "Xem trạng thái kết thúc", href: "/vi/guides/endings", note: "Kết thúc đã xác nhận vs đã lên kế hoạch trong toàn bộ game" },
  { label: "Walkthrough liên quan", href: "/vi/walkthroughs/day-2", note: "Các tuyến lều của Day 2 nơi xuất hiện truyền thuyết Columbina" },
  { label: "Hướng dẫn nhân vật", href: "/vi/characters", note: "5 nhân vật chính bằng tiếng Việt" },
];

const faqData = [
  {
    question: "Pierrot là ai trong The Freak Circus?",
    answer:
      "Pierrot là một nghệ sĩ cao 198cm với đôi mắt vàng ánh kim, được mô tả là một yandere câm lặng. Anh ta ám ảnh MC sau khi người chơi bảo vệ anh ta khỏi một kẻ tấn công trong lúc anh ta đang phát tờ rơi của rạp xiếc.",
  },
  {
    question: "Điều gì đã xảy ra giữa Pierrot và Harlequin?",
    answer:
      "Pierrot đã đâm Harlequin 5 nhát. Harlequin đã giết và ăn thịt Columbina (người đối tác cũ của Pierrot). Vì MC giống Columbina, Pierrot đã ám ảnh họ.",
  },
  {
    question: "Pierrot có nhớ các lần chơi trước không?",
    answer:
      "Một số người chơi báo cáo rằng thoại của Pierrot dường như thay đổi sau các lần chơi lặp lại, có thể ám chỉ những lựa chọn trước đó. Tuy nhiên, điều này chưa được xác minh độc lập, và các tuyên bố về cơ chế file lưu cụ thể (như các bộ đếm ẩn) là suy đoán của cộng đồng chưa được xác nhận.",
  },
  {
    question: "Pierrot có kết thúc đã xác nhận không?",
    answer:
      'Không. Kết thúc duy nhất đã xác nhận trong bản build hiện tại là « Missing » (gắn với tuyến của Harlequin). Nhà phát triển đã liệt kê một kết thúc đã lên kế hoạch cho Pierrot trên itch.io, nhưng nó chưa được triển khai.',
  },
  {
    question: "Pierrot có phải là yandere không?",
    answer:
      "Phân tích của cộng đồng cho thấy Pierrot thể hiện các xu hướng yandere — hành vi chiếm hữu, bảo vệ, phụ thuộc cảm xúc, leo thang khi người chơi tương tác với các nhân vật khác. Đây là cách diễn giải của cộng đồng, không phải nhãn chính thức.",
  },
];

export default function ViPierrotPage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      {/* Điều hướng theo mục (tĩnh) */}
      <nav className="max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-32">
        <div className="flex flex-wrap gap-2 border-b border-dark-border pb-4">
          {charNavItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-label text-[0.55rem] tracking-widest px-3 py-1.5 border border-dark-border text-faint-paper hover:border-circus-red hover:text-paper transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>

      {/* ═══ HERO ═══ */}
      <section className="relative min-h-[60vh] flex items-end overflow-hidden">
        <div className="absolute inset-0 z-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/pierrot-hero.webp"
            alt=""
            className="w-full h-full object-cover object-top opacity-45 img-cinematic animate-breathe"
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-void-black via-void-black/60 to-void-black/15" />
          <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-void-black/25" />
          <div className="absolute inset-0 vhs-scanlines opacity-20" />
        </div>
        <div className="relative z-10 max-w-6xl mx-auto w-full px-4 md:px-12 pb-16 pt-32">
          <div>
            <div className="font-label text-faint-paper text-[0.6rem] mb-4 flex items-center gap-3">
              <span className="inline-block w-8 h-px" style={{ background: accent }} />
              HỒ SƠ 01
            </div>
            <h1
              className="font-archive text-6xl md:text-8xl lg:text-9xl leading-[0.85] mb-2"
              style={{ color: accent }}
            >
              PIERROT
            </h1>
            <p className="font-label text-muted-paper text-sm tracking-[0.2em] mb-8">CHÚ HỀ</p>
            <div className="flex flex-wrap gap-3 mb-8">
              <span className="font-label text-[0.55rem] px-2.5 py-1 text-status-confirmed border border-status-confirmed/30 bg-status-confirmed/8">
                TRẠNG THÁI: ĐANG HOẠT ĐỘNG
              </span>
              <span className="font-label text-[0.55rem] px-2.5 py-1 text-status-confirmed border border-status-confirmed/30 bg-status-confirmed/8">
                TUYẾN: CÓ SẴN
              </span>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-px bg-dark-border max-w-3xl">
            {heroStats.map((item) => (
              <div key={item.label} className="bg-void-black p-4">
                <div className="font-label text-[0.5rem] text-faint-paper mb-1">{item.label}</div>
                <div className="text-paper text-sm font-medium">{item.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ PIERROT LÀ AI? ═══ */}
      <section id="profile" className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-5 gap-8 md:gap-12">
            <div className="md:col-span-3">
              <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
                <span className="inline-block w-6 h-px" style={{ background: accent }} />
                PHÂN TÍCH NHÂN VẬT
              </div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-6">
                Pierrot là ai?
              </h2>
              <div className="archive-card mb-6" style={{ borderLeft: `3px solid ${accent}` }}>
                <div className="font-label text-[0.55rem] mb-2" style={{ color: accent }}>
                  TRẢ LỜI NHANH
                </div>
                <p className="text-faint-paper text-sm leading-relaxed">
                  <strong className="text-paper">Pierrot</strong> là một nghệ sĩ cao {PIERROT_HEIGHT}
                  {" "}với đôi mắt vàng ánh kim, được mô tả là một yandere câm lặng. Anh ta ám ảnh MC
                  sau khi người chơi bảo vệ anh ta khỏi một kẻ tấn công. NgườI đối tác cũ của anh ta, Columbina, đã bị
                  Harlequin sát hại (bị đầu độc và ăn thịt). Nhà phát triển đã lên kế hoạch một kết thúc
                  riêng cho Pierrot, nhưng nó chưa được triển khai.
                </p>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed mb-4">
                Pierrot là một trong hai nhân vật chính của The Freak Circus, xuất hiện trong Day 1.
                Anh ta được mô tả là câm lặng, dõi theo và chiếm hữu sâu sắc. Truyền thuyết Columbina
                ở Day 2 hé lộ câu chuyện đằng sau sự cạnh tranh với Harlequin.
              </p>
              <p className="text-faint-paper text-sm leading-relaxed">
                Một số thành viên cộng đồng báo cáo rằng thoại của Pierrot có thể thay đổi giữa
                các lần chơi, gợi ý khả năng có hành vi có bộ nhớ replay. Tuy nhiên, các cơ chế cụ thể
                như các bộ đếm ẩn vẫn là suy đoán của cộng đồng chưa được xác minh.
              </p>
            </div>
            <div className="md:col-span-2">
              <div className="relative overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/pierrot-hero.webp" alt="Chân dung Pierrot" className="w-full object-cover img-cinematic" />
                <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <div className="font-label text-[0.5rem] text-faint-paper">CHÂN DUNG NHÂN VẬT</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ TỔNG QUAN TUYẾN ═══ */}
      <section id="route" className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            DỮ LIỆU TUYẾN
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-6">
            Tuyến của Pierrot
          </h2>
          <div className="space-y-4 max-w-3xl">
            <div className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
              <div className="font-label text-[0.55rem] mb-2" style={{ color: accent }}>
                ✓ ĐÃ XÁC NHẬN
              </div>
              <ul className="space-y-2 text-faint-paper text-sm">
                <li>• Pierrot là một trong hai tuyến nhân vật chính (cùng với Harlequin)</li>
                <li>• Xuất hiện trong Day 1; cốt truyện đi sâu hơn trong các tuyến lều của Day 2</li>
                <li>• Truyền thuyết Columbina ở Day 2 giải thích sự cạnh tranh của anh ta với Harlequin</li>
                <li>• NgườI chơi cộng đồng báo cáo khoảng {PLAYTIME_LABEL} cho cả hai ngày cộng lại</li>
              </ul>
            </div>
            <div className="archive-card" style={{ borderLeft: "3px solid var(--status-unverified)" }}>
              <div className="font-label text-[0.55rem] mb-2 text-status-unverified">
                ? CHƯA XÁC MINH
              </div>
              <ul className="space-y-2 text-faint-paper text-sm">
                <li>• Chưa rõ liệu Pierrot có nhiều nhánh kết thúc trong bản build hiện tại hay không</li>
                <li>• Các điều kiện kích hoạt thoại cụ thể và số cảnh chưa được xác nhận độc lập</li>
                <li>• Việc có tồn tại «thoại có bộ nhớ replay» hay không đang được cộng đồng tranh luận</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ KẾT THÚC ═══ */}
      <section id="endings" className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            TRẠNG THÁI KẾT THÚC
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            Các kết thúc của Pierrot
          </h2>

          <div className="archive-card mb-6" style={{ borderLeft: `3px solid ${accent}` }}>
            <div className="font-label text-[0.55rem] px-2 py-0.5 border border-amber-500/30 text-amber-400 bg-amber-500/8 inline-block mb-3">
              ĐÃ LÊN KẾ HOẠCH — CHƯA CÓ TRONG GAME
            </div>
            <h3 className="font-archive text-lg text-paper mb-2">Kết thúc của Pierrot</h3>
            <p className="text-faint-paper text-sm leading-relaxed">
              Nhà phát triển đã liệt kê một kết thúc đã lên kế hoạch cho Pierrot trên trang itch.io
              chính thức trong mục « What is planned? » (những gì đã lên kế hoạch). Kết thúc này{" "}
              <strong>chưa được triển khai</strong> trong bản build hiện tại ({CURRENT_VERSION}). Nhà phát
              triển cũng tuyên bố: « the script is still a work in progress, so no endings are fully
              planned yet » (kịch bản vẫn đang trong quá trình hoàn thiện, nên chưa có kết thúc nào
              được lên kế hoạch hoàn chỉnh).
            </p>
            <p className="text-dim-paper text-xs mt-3">Nguồn: itch.io ({ITCH_IO_URL})</p>
          </div>

          <div className="archive-card" style={{ borderLeft: "3px solid var(--status-unverified)" }}>
            <div className="font-label text-[0.55rem] mb-2 text-status-unverified">GHI CHÚ</div>
            <p className="text-faint-paper text-sm leading-relaxed">
              Kết thúc duy nhất được xác nhận tồn tại trong bản build hiện tại là « Missing » (kết thúc
              xấu), gắn với tuyến của <strong>Harlequin</strong>, không phải của Pierrot. Việc tuyến của Pierrot
              có kết thúc nào trong bản build hiện tại hay không vẫn chưa được xác minh.
            </p>
          </div>
        </div>
      </section>

      {/* ═══ TÍNH CÁCH ═══ */}
      <section id="personality" className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            PHÂN TÍCH HÀNH VI
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            Phân tích tính cách
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {personalityTraits.map((trait, i) => (
              <div key={i} className="archive-card">
                <h3 className="font-heading text-base font-bold text-paper mb-2">{trait.title}</h3>
                <p className="text-faint-paper text-sm leading-relaxed">{trait.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ MA TRẬN BẰNG CHỨNG ═══ */}
      <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            MA TRẬN BẰNG CHỨNG
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            Chúng ta thực sự biết gì?
          </h2>
          <div className="archive-card">
            <div className="font-label text-[0.55rem] text-faint-paper mb-4 pb-2 border-b border-dark-border">
              SỰ KIỆN / TRẠNG THÁI — NHẤP VÀO MỘT DÒNG ĐỂ XEM LÝ DO
            </div>
            <div className="divide-y divide-dark-border/50">
              {evidenceRows.map((row) => (
                <details key={row.fact} className="group">
                  <summary className="w-full flex items-center justify-between gap-4 py-3 text-left cursor-pointer list-none group">
                    <span className="text-paper/90 text-sm leading-relaxed group-hover:text-paper">
                      {row.fact}
                    </span>
                    <span className="flex items-center gap-3 shrink-0">
                      <span className={`font-label text-[0.55rem] px-2 py-0.5 border whitespace-nowrap ${row.statusClass}`}>
                        {row.status}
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
                      {row.detail}
                    </p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ MẸO TỪ CỘNG ĐỒNG ═══ */}
      <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            MẸO TỪ CỘNG ĐỒNG
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-6">
            Chơi tuyến của Pierrot
          </h2>
          <div className="grid md:grid-cols-2 gap-3 max-w-3xl">
            {communityTips.map((step, i) => (
              <div key={i} className="archive-card flex items-start gap-3 py-3 px-4">
                <span className="font-label text-[0.5rem] shrink-0 mt-0.5" style={{ color: accent }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-faint-paper text-sm">{step}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ GIẢ THUYẾT ═══ */}
      <section id="theories" className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            GIẢ THUYẾT CỘNG ĐỒNG
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            Giả thuyết liên quan
          </h2>
          <div className="space-y-4">
            {theories.map((t, i) => (
              <div key={i} className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
                <div className="flex items-center justify-between mb-3 gap-4">
                  <h3 className="font-heading text-lg font-bold text-paper">{t.title}</h3>
                  <span className={`font-label text-[0.5rem] px-2 py-0.5 shrink-0 ${t.statusClass}`}>
                    {t.status}
                  </span>
                </div>
                <p className="text-faint-paper text-sm leading-relaxed">{t.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-6">
            <Link href="/theories" className="font-label text-[0.55rem] text-primary hover:underline">
              XEM TẤT CẢ GIẢ THUYẾT (EN) →
            </Link>
          </div>
        </div>
      </section>

      {/* ═══ LIÊN QUAN ═══ */}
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

      {/* ═══ LIÊN KẾT QUYẾT ĐỊNH ═══ */}
      <section className="bg-void-black py-16 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            TIẾP THEO BẠN CÓ THỂ LÀM GÌ?
          </div>
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-paper mb-6">
            Tiếp tục điều tra của bạn
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {decisionLinks.map((l) => (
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
      <section id="faq" className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            CÂU HỎI THƯỜNG GẶP
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            Hỏi &amp; đáp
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

      {/* ═══ THANH CHÂN TRANG ═══ */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-12">
        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {VI_FOOTER_NOTE} Rà soát lần cuối: 8 tháng 12 năm 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/vi/" className="text-circus-red hover:opacity-80">
              ← QUAY VỀ TRANG CHỦ TIẾNG VIỆT /VI/
            </Link>
            <Link href="/characters/pierrot" className="text-faint-paper hover:text-paper">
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
