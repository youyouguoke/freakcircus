import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { VI_FOOTER_NOTE, VI_STATUS_LABELS } from "@/i18n/vi";
import {
  HARLEQUIN_HEIGHT,
  HARLEQUIN_EYES,
  HARLEQUIN_GENDER,
  HARLEQUIN_ARCHETYPE,
  HARLEQUIN_DESCRIPTION,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

const accent = "var(--harlequin)";

export const metadata: Metadata = {
  title: "Harlequin trong The Freak Circus — Kết thúc «Missing» & hướng dẫn nhân vật | Tiếng Việt",
  description:
    "Harlequin là một trong hai nhân vật chính của The Freak Circus và là tuyến gắn với kết thúc «Missing» đã được xác nhận. Dữ kiện đã xác minh, màn xuất hiện ở Day 1–2 và thông tin về tuyến.",
  keywords: [
    "The Freak Circus Harlequin",
    "Harlequin",
    "hướng dẫn tuyến Harlequin",
    "nhân vật Harlequin",
    "nhân vật Freak Circus",
    "kết thúc Missing",
  ],
  alternates: { canonical: "https://freak-circus.com/vi/characters/harlequin" },
};

const profile = {
  role: "ĐỐI THỦ",
  status: "ĐANG HOẠT ĐỘNG",
  route: "KHẢ DỤNG",
  firstEncounter: "Day 1",
  endings: "1 đã xác nhận (Missing) + 1 theo kế hoạch",
};

const stats = [
  { label: "CHIỀU CAO", value: HARLEQUIN_HEIGHT },
  {
    label: "MÀU MẮT",
    value: HARLEQUIN_EYES === "Poisonous Green" ? "Xanh lá độc" : HARLEQUIN_EYES,
  },
  { label: "KẾT THÚC", value: profile.endings },
  {
    label: "GIỚI TÍNH",
    value: HARLEQUIN_GENDER === "Male" ? "Nam" : HARLEQUIN_GENDER,
  },
  {
    label: "NGUYÊN MẪU",
    value:
      HARLEQUIN_ARCHETYPE === "Seductive Rival"
        ? "Đối thủ quyến rũ"
        : HARLEQUIN_ARCHETYPE,
  },
  { label: "SINH NHẬT", value: "Chưa được tiết lộ chính thức" },
];

const endings = [
  {
    name: "Missing (kết thúc xấu)",
    type: "ĐÃ XÁC NHẬN",
    desc: "Kết thúc duy nhất được xác nhận bằng tên. Gắn với tuyến của Harlequin. Đa số người chơi đạt kết thúc này ngay ở lượt chơi đầu tiên.",
  },
  {
    name: "Kết thúc của Harlequin (theo kế hoạch)",
    type: "THEO KẾ HOẠCH",
    desc: "Được nhà phát triển liệt kê trên itch.io trong mục «What is planned?». Chưa được đưa vào bản build hiện tại.",
  },
];

const verifiedFacts = [
  {
    title: "Harlequin là một trong hai nhân vật chính",
    desc: "Xuất hiện từ Day 1 bên cạnh Pierrot. Là một trong hai tuyến nhân vật chính của game.",
  },
  {
    title: "Kết thúc «Missing» gắn với Harlequin",
    desc: "Kết thúc duy nhất được xác nhận bằng tên trong mọi nguồn chính thức hoặc wiki. Các báo cáo của cộng đồng và gameplay trên YouTube xác nhận điều này.",
  },
  {
    title: "Harlequin đã giết Columbina",
    desc: "Harlequin đã đầu độc và ăn thịt Columbina (bạn diễn cũ của Pierrot). Đây là sự kiện trung tâm nuôi dưỡng mâu thuẫn giữa Pierrot và Harlequin.",
  },
  {
    title: "Có nội dung trong lều ở Day 2",
    desc: "Harlequin có các cảnh trong lều ở Day 2. Các điều kiện kích hoạt chính xác và nhánh hội thoại chưa được xác minh.",
  },
];

const unverifiedReports = [
  {
    title: "Câu thoại «You again» khi chơi lại nhiều lần",
    desc: "Một số người chơi báo cáo rằng Harlequin nói «You again» khi chơi lại. Chưa xác minh được đây là câu thoại thật trong game hay do cộng đồng bịa ra.",
  },
  {
    title: "Hệ thống lựa chọn hung hăng vs hài hước",
    desc: "Thành viên cộng đồng mô tả các lựa chọn hội thoại dao động giữa tông vui vẻ và hung hăng. Chưa xác minh được chúng có dẫn đến kết quả khác nhau hay không.",
  },
  {
    title: "Nhiều kết thúc trong một tuyến",
    desc: "Chưa rõ tuyến của Harlequin có nhiều kết thúc trong bản build hiện tại hay không (ngoài «Missing» đã xác nhận).",
  },
];

const evidenceRows = [
  {
    fact: "Một trong hai nhân vật chính, xuất hiện từ Day 1 của bản prototype v0.2",
    status: `✓ ${VI_STATUS_LABELS.confirmed}`,
    detail:
      "Trang itch.io chính thức liệt kê bản prototype v0.2 với nội dung Day 1; Harlequin xuất hiện từ Day 1 bên cạnh Pierrot. Nguồn: itch-page. Rà soát ngày 18 tháng 9 năm 2026.",
  },
  {
    fact: "Có các cảnh trong lều ở Day 2",
    status: `✓ ${VI_STATUS_LABELS.confirmed}`,
    detail:
      "Day 2 ra mắt chính thức ngày 3 tháng 12 năm 2025 và trang này ghi lại nội dung lều của Harlequin ở Day 2. Rà soát ngày 18 tháng 9 năm 2026.",
  },
  {
    fact: "Đã giết Columbina (đầu độc và ăn thịt), khởi nguồn mâu thuẫn với Pierrot",
    status: `◐ ${VI_STATUS_LABELS.community_reported}`,
    detail:
      "Được thể hiện trong game qua truyền thuyết Columbina ở Day 2 (ra mắt ngày 3 tháng 12 năm 2025); không có tuyên bố nào của nhà phát triển ngoài bản thân game. Rà soát ngày 18 tháng 9 năm 2026.",
  },
  {
    fact: "Một kết thúc theo kế hoạch của Harlequin được liệt kê trên itch.io",
    status: `✓ ${VI_STATUS_LABELS.confirmed}`,
    detail:
      "Mục «What is planned?» trên itch.io liệt kê một kết thúc của Harlequin; chưa được đưa vào bản build hiện tại. Nguồn: itch-page. Rà soát ngày 18 tháng 9 năm 2026.",
  },
  {
    fact: "Nam, 187cm, mắt xanh lá độc",
    status: `◐ ${VI_STATUS_LABELS.community_reported}`,
    detail:
      "Chi tiết ngoại hình trích từ trang này (giới tính theo đăng ký VNDB, không phải nguồn chính thức từ nhà phát triển). Báo cáo cộng đồng; chưa được xác minh độc lập với tư liệu chính thức.",
  },
  {
    fact: "Kết thúc «Missing» liên hệ với tuyến của Harlequin",
    status: `△ ${VI_STATUS_LABELS.unverified}`,
    detail:
      "Các trang hướng dẫn của trang này mô tả mối liên hệ như một quan sát của cộng đồng; không có nguồn chính thức nào xác nhận. Nguồn: hướng dẫn/báo cáo cộng đồng trên trang này.",
  },
  {
    fact: "Ý thức về các lần chơi lại — câu thoại «You again» và hội thoại thay đổi khi chơi lại",
    status: `△ ${VI_STATUS_LABELS.unverified}`,
    detail:
      "Chỉ có báo cáo từ người chơi; chưa xác minh được câu thoại là nội dung thật của game hay do cộng đồng bịa ra. Báo cáo cộng đồng.",
  },
];

const personalityTraits = [
  {
    title: "Năng lượng hỗn loạn",
    text: "Hội thoại của Harlequin chuyển đổi khó lường giữa hài hước vui vẻ và đe dọa thật sự. Ngưởi chơi không bao giờ biết mình đang nói chuyện với phiên bản nào.",
  },
  {
    title: "Đối thủ quyến rũ",
    text: "Được mô tả là «một đối thủ đầy sức quyến rũ, biến mọi tương tác thành một bài kiểm tra nguy hiểm». Anh cạnh tranh với Pierrot để giành sự chú ý của người chơi.",
  },
  {
    title: "Bị chi phối bởi truyền thuyết Columbina",
    text: "Truyền thuyết Columbina ở Day 2 tiết lộ rằng Harlequin đã giết Columbina (đầu độc và ăn thịt). Sự kiện này là gốc rễ của mâu thuẫn giữa Pierrot và Harlequin.",
  },
  {
    title: "Nhân vật nam",
    text: "Harlequin là nam (xác nhận qua VNDB). Một số thành viên cộng đồng ban đầu đoán ngược lại vì mô tả «đối thủ quyến rũ».",
  },
];

const theories = [
  {
    title: "Harlequin nhớ các lượt chơi trước",
    status: "CHƯA XÁC MINH",
    desc: "Một số người chơi báo cáo hội thoại thay đổi khi chơi lại. Chưa xác minh được Harlequin có «ý thức về các lần chơi lại» giống như điều được báo cáo về Pierrot hay không.",
  },
  {
    title: "Cái chết của Columbina là động lực của mọi thứ",
    status: "ĐÃ XÁC NHẬN MỘT PHẦN",
    desc: "Đã xác nhận truyền thuyết Columbina xuất hiện ở Day 2. Harlequin đã giết Columbina, điều này giải thích mâu thuẫn trung tâm với Pierrot. Đây là thuyết được chứng cứ hậu thuẫn nhất về cấu trúc cốt truyện của game.",
  },
];

const faqData = [
  {
    question: "Harlequin là ai trong The Freak Circus?",
    answer:
      "Harlequin là một trong hai nhân vật chính của The Freak Circus, xuất hiện từ Day 1 với vai trò đối thủ quyến rũ của Pierrot. Anh được mô tả là kẻ thao túng và ám ảnh, tạo nên một tam giác dục vọng với nhân vật người chơi.",
  },
  {
    question: "Những kết thúc nào gắn với Harlequin?",
    answer:
      "Kết thúc xấu «Missing» đã xác nhận gắn với tuyến của Harlequin. Đây là kết thúc duy nhất được xác nhận bằng tên trong mọi nguồn chính thức. Báo cáo cộng đồng gợi ý rằng ít nhất một kết thúc mở cũng liên hệ với tuyến của anh.",
  },
  {
    question: "Có thể romance với Harlequin không?",
    answer:
      "Harlequin là một trong các tuyến nhân vật chính của The Freak Circus. Game có các nhánh rẽ theo lựa chọn của người chơi, và tuyến của Harlequin là một trong những hướng đi chính của câu chuyện bên cạnh tuyến của Pierrot.",
  },
  {
    question: "Cảnh Gương là gì?",
    answer:
      "Cảnh Gương là một khoảnh khắc then chốt của cốt truyện ở Day 2, được xác nhận qua nhiều video gameplay trên YouTube. Nó dường như là một bước ngoặt cốt truyện liên quan đến mâu thuẫn giữa Pierrot và Harlequin.",
  },
  {
    question: "Mối quan hệ giữa Harlequin và Pierrot là gì?",
    answer:
      "Harlequin và Pierrot là đối thủ của nhau. Truyền thuyết Columbina ở Day 2 tiết lộ câu chuyện đằng sau sự thù địch giữa họ. Mâu thuẫn này là yếu tố trung tâm của cốt truyện game.",
  },
];

const relatedLinks = [
  { l: "Nhân vật Pierrot", h: "/vi/characters/pierrot" },
  { l: "Columbina (Đã khuất)", h: "/vi/characters/columbina" },
  { l: "Tất cả kết thúc", h: "/vi/endings" },
  { l: "Thuyết", h: "/vi/theories" },
  { l: "Hướng dẫn tuyến Harlequin", h: "/vi/walkthroughs/harlequin-true-route" },
];

const decisionLinks = [
  {
    label: "Xem thông tin tuyến",
    href: "/vi/walkthroughs/harlequin-true-route",
    note: "Walkthrough cộng đồng về tuyến Harlequin và bối cảnh kết thúc «Missing»",
  },
  {
    label: "Xem trạng thái kết thúc",
    href: "/vi/guides/endings",
    note: "Kết thúc đã xác nhận vs theo kế hoạch trong toàn bộ game",
  },
  {
    label: "Walkthrough liên quan",
    href: "/vi/walkthroughs/day-1",
    note: "Các lựa chọn Day 1 dẫn đến kết thúc xấu «Missing»",
  },
  {
    label: "Gửi bằng chứng",
    href: "/vi/contribute",
    note: "Giúp chúng tôi xác minh các khẳng định về nhân vật này",
  },
];

export default function ViHarlequinPage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <article>
        {/* ═══ HERO ═══ */}
        <section className="relative min-h-[60vh] flex items-end overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              src="/harlequin-hero-new.webp"
              alt=""
              className="w-full h-full object-cover object-top opacity-45 img-cinematic animate-breathe"
              aria-hidden="true"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-void-black via-void-black/60 to-void-black/15" />
            <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-void-black/25" />
            <div className="absolute inset-0 vhs-scanlines opacity-20" />
          </div>
          <div className="relative z-10 max-w-6xl mx-auto w-full px-4 md:px-12 pb-16 pt-32">
            <div className="font-label text-faint-paper text-[0.6rem] mb-4 flex items-center gap-3">
              <span className="inline-block w-8 h-px" style={{ background: accent }} /> HỒ SƠ 02
            </div>
            <h1
              className="font-archive text-6xl md:text-8xl lg:text-9xl leading-[0.85] mb-2"
              style={{ color: accent }}
            >
              HARLEQUIN
            </h1>
            <p className="font-label text-muted-paper text-sm tracking-[0.2em] mb-8">{profile.role}</p>
            <div className="flex flex-wrap gap-3 mb-8">
              <span className="font-label text-[0.55rem] px-2.5 py-1 text-status-confirmed border border-status-confirmed/30 bg-status-confirmed/8">
                TRẠNG THÁI: {profile.status}
              </span>
              <span className="font-label text-[0.55rem] px-2.5 py-1 text-status-confirmed border border-status-confirmed/30 bg-status-confirmed/8">
                TUYẾN: {profile.route}
              </span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-px bg-dark-border max-w-3xl">
              {stats.map((item) => (
                <div key={item.label} className="bg-void-black p-4">
                  <div className="font-label text-[0.5rem] text-faint-paper mb-1">{item.label}</div>
                  <div className="text-paper text-sm font-medium">{item.value}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ WHO IS ═══ */}
        <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto grid md:grid-cols-5 gap-8 md:gap-12">
            <div className="md:col-span-3">
              <div
                className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
                style={{ color: accent }}
              >
                <span className="inline-block w-6 h-px" style={{ background: accent }} />
                PHÂN TÍCH ĐỐI TƯỢNG
              </div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-6">
                Harlequin là ai?
              </h2>
              <div className="archive-card mb-6" style={{ borderLeft: `3px solid ${accent}` }}>
                <div className="font-label text-[0.55rem] mb-2" style={{ color: accent }}>
                  TRẢ LỜI NHANH
                </div>
                <p className="text-faint-paper text-sm leading-relaxed">
                  <strong className="text-paper">Harlequin</strong> cao {HARLEQUIN_HEIGHT} và có đôi
                  mắt xanh lá độc. Anh là đối thủ quyến rũ của Pierrot và là nhân vật gắn với kết
                  thúc xấu «Missing» đã được xác nhận. Harlequin đã giết Columbina (đầu độc và ăn
                  thịt), sự kiện trung tâm nuôi dưỡng mâu thuẫn giữa Pierrot và Harlequin.
                </p>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed mb-4">
                Harlequin là một trong hai nhân vật chính của The Freak Circus, xuất hiện từ Day 1.{" "}
                {HARLEQUIN_DESCRIPTION} Truyền thuyết Columbina ở Day 2 tiết lộ câu chuyện đằng sau
                xung đột của anh với Pierrot.
              </p>
              <p className="text-faint-paper text-sm leading-relaxed">
                Kết thúc «Missing» đã xác nhận gắn với tuyến của Harlequin. Nhà phát triển cũng đã
                liệt kê một kết thúc theo kế hoạch cho Harlequin trên itch.io, nhưng nó chưa được
                đưa vào game.
              </p>
            </div>
            <div className="md:col-span-2">
              <div className="relative overflow-hidden">
                <img
                  src="/harlequin-hero-new.webp"
                  alt="Chân dung Harlequin"
                  className="w-full object-cover img-cinematic"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <div className="font-label text-[0.5rem] text-faint-paper">CHÂN DUNG ĐỐI TƯỢNG</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ VERIFIED FACTS ═══ */}
        <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              DỮ KIỆN ĐÃ XÁC MINH
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              Những gì chúng tôi biết
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {verifiedFacts.map((fact, i) => (
                <div key={i} className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
                  <div className="font-label text-[0.55rem] mb-2 text-status-confirmed">
                    ✓ {VI_STATUS_LABELS.confirmed}
                  </div>
                  <h3 className="font-heading text-base font-bold text-paper mb-2">{fact.title}</h3>
                  <p className="text-faint-paper text-sm leading-relaxed">{fact.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ UNVERIFIED ═══ */}
        <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              BÁO CÁO CHƯA XÁC MINH
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              Báo cáo từ cộng đồng
            </h2>
            <div className="glass-card p-6 border-l-4 border-l-yellow-500 mb-6">
              <p className="text-on-surface/60 text-sm">
                Các chi tiết sau được thành viên cộng đồng báo cáo, nhưng CHƯA được xác minh độc
                lập.
              </p>
            </div>
            <div className="space-y-4">
              {unverifiedReports.map((r, i) => (
                <div
                  key={i}
                  className="archive-card"
                  style={{ borderLeft: "3px solid var(--status-unverified)" }}
                >
                  <div className="font-label text-[0.55rem] mb-2 text-status-unverified">
                    △ {VI_STATUS_LABELS.unverified}
                  </div>
                  <h3 className="font-heading text-base font-bold text-paper mb-2">{r.title}</h3>
                  <p className="text-faint-paper text-sm leading-relaxed">{r.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ EVIDENCE MATRIX ═══ */}
        <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              MA TRẬN BẰNG CHỨNG
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              Thực sự chúng ta biết gì?
            </h2>
            <div className="space-y-4">
              {evidenceRows.map((row, i) => (
                <div key={i} className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
                  <div
                    className={`font-label text-[0.55rem] mb-2 ${
                      row.status.startsWith("✓")
                        ? "text-status-confirmed"
                        : row.status.startsWith("◐")
                          ? "text-status-likely"
                          : "text-status-unverified"
                    }`}
                  >
                    {row.status}
                  </div>
                  <h3 className="font-heading text-base font-bold text-paper mb-2">{row.fact}</h3>
                  <p className="text-faint-paper text-sm leading-relaxed">{row.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ ENDINGS ═══ */}
        <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              DANH MỤC KẾT THÚC
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              Các kết thúc của tuyến Harlequin
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {endings.map((e, i) => (
                <div
                  key={i}
                  className="archive-card"
                  style={{
                    borderLeft: `3px solid ${
                      e.type === "ĐÃ XÁC NHẬN" ? "var(--status-confirmed)" : "var(--status-likely)"
                    }`,
                  }}
                >
                  <span
                    className="font-label text-[0.5rem] px-2 py-0.5 mb-3 inline-block"
                    style={{
                      color:
                        e.type === "ĐÃ XÁC NHẬN"
                          ? "var(--status-confirmed)"
                          : "var(--status-likely)",
                      border: `1px solid ${
                        e.type === "ĐÃ XÁC NHẬN"
                          ? "rgba(76,175,110,0.3)"
                          : "rgba(196,154,60,0.3)"
                      }`,
                      background:
                        e.type === "ĐÃ XÁC NHẬN"
                          ? "rgba(76,175,110,0.08)"
                          : "rgba(196,154,60,0.08)",
                    }}
                  >
                    {e.type}
                  </span>
                  <h3 className="font-archive text-lg text-paper mb-2">{e.name}</h3>
                  <p className="text-faint-paper text-sm leading-relaxed">{e.desc}</p>
                </div>
              ))}
            </div>
            <p className="text-dim-paper text-xs mt-6">
              Nguồn: itch.io (garula.itch.io/the-freak-circus) — «Current Features» và «What is
              planned?»
            </p>
          </div>
        </section>

        {/* ═══ PERSONALITY ═══ */}
        <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              PHÂN TÍCH HÀNH VI
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              Phân tích tính cách
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {personalityTraits.map((t, i) => (
                <div key={i} className="archive-card">
                  <h3 className="font-heading text-base font-bold text-paper mb-2">{t.title}</h3>
                  <p className="text-faint-paper text-sm leading-relaxed">{t.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ THEORIES ═══ */}
        <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              THUYẾT CỦA CỘNG ĐỒNG
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              Các thuyết liên quan
            </h2>
            <div className="space-y-4">
              {theories.map((t, i) => (
                <div key={i} className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-heading text-lg font-bold text-paper">{t.title}</h3>
                    <span
                      className={`font-label text-[0.5rem] px-2 py-0.5 ${
                        t.status === "ĐÃ XÁC NHẬN MỘT PHẦN"
                          ? "text-amber-400 border border-amber-500/30 bg-amber-500/8"
                          : "text-status-unverified border border-status-unverified/30 bg-status-unverified/8"
                      }`}
                    >
                      {t.status}
                    </span>
                  </div>
                  <p className="text-faint-paper text-sm leading-relaxed">{t.desc}</p>
                </div>
              ))}
            </div>
            <div className="mt-6">
              <Link
                href="/theories"
                className="font-label text-[0.55rem] text-primary hover:underline"
              >
                XEM TẤT CẢ THUYẾT (EN) →
              </Link>
            </div>
          </div>
        </section>

        {/* ═══ RELATED ═══ */}
        <section className="bg-void-black py-16 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div className="font-label text-[0.6rem] mb-4" style={{ color: accent }}>
              HỒ SƠ LIÊN QUAN
            </div>
            <div className="flex flex-wrap gap-2">
              {relatedLinks.map((lnk) => (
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

        {/* ═══ LINK QUYẾT ĐỊNH ═══ */}
        <section className="bg-void-black py-16 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              BẠN CÓ THỂ LÀM GÌ TỪ ĐÂY?
            </div>
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-paper mb-6">
              Tiếp tục cuộc điều tra của bạn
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
        <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-4xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              CÂU HỎI THƯỜNG GẶP
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              Hỏi và đáp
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

      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-12">
        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {VI_FOOTER_NOTE} Rà soát lần cuối: 8 tháng 12 năm 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/vi/" className="text-circus-red hover:opacity-80">
              ← QUAY LẠI /VI/
            </Link>
            <Link href="/characters/harlequin" className="text-faint-paper hover:text-paper">
              BẢN TIẾNG ANH
            </Link>
          </div>
        </div>
      </section>

      <ContinueExploring lang="vi" />
      <Footer />
    </main>
  );
}
