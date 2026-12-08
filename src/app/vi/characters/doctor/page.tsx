import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { VI_FOOTER_NOTE, VI_STATUS_LABELS } from "@/i18n/vi";
import { ENDINGS_CONFIRMED, ENDINGS_PLANNED } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

const accent = "var(--doctor)";

const viEndingsSentence = `Bản hiện tại có ${ENDINGS_CONFIRMED} kết thúc đã xác nhận ("Missing"). Nhà phát triển đã liệt kê ${ENDINGS_PLANNED} kết thúc dự kiến trên itch.io, nhưng chưa có kết thúc nào được triển khai.`;

const STATUS_SUPPORTED = "Được hỗ trợ";

export const metadata: Metadata = {
  title: "The Doctor trong The Freak Circus — Hướng dẫn nhân vật & trạng thái route",
  description:
    "The Doctor là bác sĩ của rạp xiếc trong The Freak Circus, xuất hiện trong nội dung Day 2. Xem các lần xuất hiện đã biết, thông tin nhân vật và trạng thái route cùng kết thúc hiện tại.",
  keywords: [
    "The Freak Circus The Doctor",
    "nhân vật The Doctor",
    "các nhân vật Freak Circus",
    "nhân vật Day 2",
    "hướng dẫn The Doctor",
  ],
  alternates: { canonical: "https://freak-circus.com/vi/characters/doctor" },
};

const statGrid = [
  { label: "VAI TRÒ", value: "Bác sĩ rạp xiếc" },
  { label: "XUẤT HIỆN", value: "Day 1 & Day 2" },
  { label: "ROUTE RIÊNG", value: "Chưa xác nhận" },
  { label: "KẾT THÚC RIÊNG", value: "Chưa xác nhận" },
];

const classificationRows = [
  { l: "ĐỊNH DANH", v: "The Doctor" },
  { l: "PHÂN LOẠI", v: "Thực thể rạp xiếc" },
  { l: "CHỨC NĂNG", v: "Bác sĩ rạp xiếc" },
  { l: "KẾT THÚC ĐÃ XÁC NHẬN", v: "Không có" },
  { l: "CÁC LẦN XUẤT HIỆN ĐÃ BIẾT", v: "Kết thúc « Missing » của Day 1 ; các route lều của Day 2" },
];

const evidenceRows = [
  {
    fact: "Bác sĩ rạp xiếc; được giới thiệu chính thức trong nội dung lều của Day 2",
    status: VI_STATUS_LABELS.confirmed,
    detail:
      "Devlog chính thức « Almost there! » (tháng 11/2025): bản cập nhật Day 2 « sẽ giới thiệu chính thức ... the Doctor ». Nguồn: devlog-almost-there. Đã kiểm tra ngày 2026-09-18.",
  },
  {
    fact: "Xuất hiện trong cảnh kết thúc xấu « Missing » của Day 1",
    status: STATUS_SUPPORTED,
    detail:
      "Devlog nhắc đến những người chơi nhớ ông « từ kết thúc xấu Missing »; kết thúc Missing có trước Day 2 theo hai hướng dẫn Day 1 độc lập. Đã kiểm tra ngày 2026-09-18.",
  },
  {
    fact: "Không có kết thúc nào được xác nhận gắn với route riêng của The Doctor",
    status: VI_STATUS_LABELS.confirmed,
    detail:
      "Mục « Current Features » trên itch.io liệt kê đúng 1 kết thúc xấu; không có kết thúc route Doctor nào được triển khai trong v0.2. Đã kiểm tra ngày 2026-09-18.",
  },
  {
    fact: "Mô hình thoại bất thường / khả năng báo trước",
    status: VI_STATUS_LABELS.community_reported,
    detail:
      "Báo cáo của người chơi từ các lượt chơi Day 2. Chưa được xác minh độc lập; nhà phát triển chưa bình luận.",
  },
  {
    fact: "Nhận thức meta về người chơi hoặc cấu trúc game",
    status: VI_STATUS_LABELS.theory,
    detail: "Suy đoán diễn giải. Không có tuyên bố chính thức theo bất kỳ hướng nào.",
  },
  {
    fact: "Tệp hoặc vật phẩm ẩn liên quan đến The Doctor",
    status: VI_STATUS_LABELS.unverified,
    detail:
      "Do các thành viên cộng đồng suy đoán; không có bằng chứng tái lập được về vị trí hay nội dung cụ thể.",
  },
];

const hiddenTriggers = [
  {
    title: "Hành vi được cộng đồng quan sát",
    desc: "Một số người chơi đã báo cáo các mô hình thoại bất thường của The Doctor trong nội dung Day 2. Liệu những quan sát này là thiết kế có chủ đích hay cách diễn giải của người chơi thì chưa được xác minh.",
  },
  {
    title: "Nội dung ẩn được báo cáo",
    desc: "Các thành viên cộng đồng suy đoán về tệp hoặc vật phẩm ẩn liên quan đến The Doctor. Không có xác minh độc lập nào về vị trí hay nội dung cụ thể.",
  },
];

const personalityTraits = [
  {
    title: "Lạnh lùng và tách rời",
    text: "The Doctor thể hiện sự tách rời và lạnh lùng trong các tương tác — chính xác, không cảm xúc, chuyên nghiệp. Đây là hành vi được báo cáo nhất quán nhất của ông qua các lượt chơi, và là đặc điểm khiến cộng đồng chú ý nhất.",
  },
  {
    title: "Sự hiện diện đáng sợ",
    text: "Cảm giác bất an quanh The Doctor đến ít hơn từ bất cứ điều gì ông làm và nhiều hơn từ việc ông là ai: một bác sĩ bên trong một rạp xiếc ác mộng, bình tĩnh ở nơi hoảng loạn mới là phản ứng tự nhiên. Nỗi kinh hoàng mang tính không khí — game không bao giờ xác nhận liệu sự bình tĩnh ấy có che giấu điều gì tồi tệ hơn không.",
  },
  {
    title: "Người quan sát hay người tham gia?",
    text: "Người chơi bất đồng về việc The Doctor chỉ quan sát câu chuyện hay định hình nó. Một số người đọc thoại của ông như lời báo trước hay bình luận meta; số khác thấy một vai phụ tiêu chuẩn. Không có tuyên bố nào của nhà phát triển giải quyết câu hỏi này, nên cả hai cách đọc vẫn chỉ là diễn giải.",
  },
];

const relatedLinks = [
  { l: "Tất cả nhân vật", h: "/vi/characters" },
  { l: "Ticket Taker", h: "/vi/characters/ticket-taker" },
  { l: "Tất cả các thuyết", h: "/vi/theories" },
  { l: "Tất cả các kết thúc", h: "/vi/endings" },
];

const decisionLinks = [
  {
    label: "Xem thông tin route (EN)",
    href: "/walkthroughs/day-2",
    note: "Các route lều của Day 2 nơi The Doctor xuất hiện",
  },
  {
    label: "Xem trạng thái kết thúc (EN)",
    href: "/guides/endings",
    note: "Kết thúc đã xác nhận vs dự kiến trong toàn bộ game",
  },
  {
    label: "Hướng dẫn Day 1 (EN)",
    href: "/walkthroughs/day-1",
    note: "Bối cảnh của kết thúc xấu « Missing »",
  },
  {
    label: "Gửi bằng chứng (EN)",
    href: "/contribute",
    note: "Giúp chúng tôi xác minh các khẳng định về nhân vật này",
  },
];

const faqData = [
  {
    question: "The Doctor là ai trong The Freak Circus?",
    answer:
      "The Doctor là bác sĩ của rạp xiếc, được giới thiệu trong Day 2. Ông xuất hiện trong các cảnh kinh dị ở lều cùng với Ticket Taker. Hành vi của ông lạnh lùng và tách rời.",
  },
  {
    question: "The Doctor có route riêng không?",
    answer:
      "The Doctor xuất hiện trong các route lều của Day 2. Liệu ông có một route chơi được riêng với các kết thúc cụ thể hay không thì chưa được xác minh. Các thành viên cộng đồng suy đoán về những cơ chế ẩn, nhưng chưa có xác minh độc lập nào.",
  },
  {
    question: "The Doctor có liên hệ với Ticket Taker không?",
    answer:
      "Cả hai đều xuất hiện trong các route lều của Day 2. Liệu có một mối liên hệ sâu xa hơn giữa họ hay không là suy đoán chưa được xác minh của cộng đồng.",
  },
  {
    question: "The Doctor có kết thúc không?",
    answer: `${viEndingsSentence} Liệu có kết thúc nào trong số đó gắn với The Doctor hay không thì chưa được xác minh.`,
  },
  {
    question: "Vai trò của The Doctor trong câu chuyện là gì?",
    answer:
      "The Doctor là một trong ba nhân vật được thêm vào trong bản cập nhật Day 2. Ông xuất hiện trong nội dung lều cùng với Jester và Ticket Taker.",
  },
];

export default function ViDoctorPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <article>
        <section className="relative min-h-[60vh] flex items-end overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              src="/doctor-hero-new.webp"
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
                HỒ SƠ 03
              </div>
              <h1
                className="font-archive text-6xl md:text-8xl lg:text-9xl leading-[0.85] mb-2"
                style={{ color: accent }}
              >
                THE DOCTOR
              </h1>
              <p className="font-label text-muted-paper text-sm tracking-[0.2em] mb-2">
                BÁC SĨ
              </p>
              <p className="font-label text-faint-paper text-[0.55rem] tracking-[0.2em] mb-8">
                THE FREAK CIRCUS · HƯỚNG DẪN NHÂN VẬT
              </p>
              <div className="flex flex-wrap gap-3 mb-3">
                <span className="font-label text-[0.55rem] px-2.5 py-1 text-status-confirmed border border-status-confirmed/30 bg-status-confirmed/8">
                  TRẠNG THÁI: ĐÃ RA MẮT
                </span>
                <span className="font-label text-[0.55rem] px-2.5 py-1 text-muted-paper border border-dark-border">
                  XUẤT HIỆN: Day 1 (cảnh kết thúc « Missing ») ; Day 2 (các route lều)
                </span>
              </div>
              <p className="font-label text-[0.55rem] text-faint-paper mb-8">
                CHƯA XÁC NHẬN ROUTE RIÊNG HOẶC KẾT THÚC RIÊNG
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-dark-border max-w-2xl">
              {statGrid.map((i) => (
                <div key={i.label} className="bg-void-black p-4">
                  <div className="font-label text-[0.5rem] text-faint-paper mb-1">{i.label}</div>
                  <div className="text-paper text-sm font-medium">{i.value}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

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
                The Doctor là ai?
              </h2>
              <div className="archive-card mb-6" style={{ borderLeft: `3px solid ${accent}` }}>
                <div className="font-label text-[0.55rem] mb-2" style={{ color: accent }}>
                  TRẢ LỜI NHANH
                </div>
                <p className="text-faint-paper text-sm leading-relaxed">
                  <strong className="text-paper">The Doctor</strong> là bác sĩ của rạp xiếc trong
                  The Freak Circus — một nhân vật lạnh lùng, tách rời, được giới thiệu chính thức
                  trong nội dung cốt truyện dạng lều của Day 2, cùng với một lần xuất hiện được báo
                  cáo trong cảnh kết thúc xấu « Missing » của Day 1.
                </p>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed mb-4">
                Trong câu chuyện, The Doctor nằm trong phần nội dung kinh dị liên quan đến lều cùng
                với Jester và Ticket Taker. Phong thái của ông chính xác và không cảm xúc: ông cư
                xử như một bác sĩ đang thực hiện một ca thủ thuật, và điều đó — bên trong một rạp
                xiếc ác mộng — còn đáng sợ hơn bất kỳ cơn bùng nổ nào.
              </p>
              <p className="text-faint-paper text-sm leading-relaxed">
                Ranh giới thông tin hiện tại rất quan trọng: The Doctor{" "}
                <strong className="text-paper">
                  không có route riêng được xác nhận, không có kết thúc được xác nhận và không có
                  danh tính sâu xa hơn được xác nhận
                </strong>
                . Các thuyết của cộng đồng về nhận thức và các mối liên hệ của ông được trình bày
                riêng bên dưới và trên{" "}
                <Link
                  href="/vi/theories"
                  className="text-primary hover:underline"
                >
                  Trung tâm Thuyết
                </Link>{" "}
                — không thuyết nào được trình bày ở đây như sự thật.
              </p>
            </div>
            <div className="md:col-span-2">
              <div className="relative overflow-hidden">
                <img
                  src="/doctor-hero-new.webp"
                  alt="Chân dung nhân vật The Doctor từ The Freak Circus"
                  className="w-full object-cover img-cinematic"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <div className="font-label text-[0.5rem] text-faint-paper">
                    CHÂN DUNG ĐỐI TƯỢNG
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              HỒ SƠ ĐỐI TƯỢNG
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              Hồ sơ nhân vật
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="archive-card">
                <div className="font-label text-[0.55rem] text-faint-paper mb-4 pb-2 border-b border-dark-border">
                  ĐÁNH GIÁ CỦA CỘNG ĐỒNG
                </div>
                <div className="space-y-3">
                  <div>
                    <div className="font-label text-[0.5rem] text-faint-paper mb-1">
                      MỨC ĐỘ ĐE DỌA
                    </div>
                    <p className="text-faint-paper text-sm">
                      Mức độ đe dọa của The Doctor không rõ ràng — phong thái lạnh lùng của ông
                      khiến một số người chơi bất an, nhưng liệu điều đó có ám chỉ nguy hiểm hay
                      không thì chưa được xác minh.
                    </p>
                  </div>
                  <div>
                    <div className="font-label text-[0.5rem] text-faint-paper mb-1">NHẬN THỨC</div>
                    <p className="text-faint-paper text-sm">
                      Một số người chơi diễn giải thoại của The Doctor như một dạng nhận thức meta,
                      nhưng điều này vẫn là suy đoán chưa được xác minh.
                    </p>
                  </div>
                </div>
              </div>
              <div className="archive-card">
                <div className="font-label text-[0.55rem] text-faint-paper mb-4 pb-2 border-b border-dark-border">
                  DỮ LIỆU PHÂN LOẠI
                </div>
                <div className="space-y-4">
                  {classificationRows.map((i) => (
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

        <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              MA TRẬN BẰNG CHỨNG
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              Chúng ta thực sự biết gì?
            </h2>
            <div className="archive-card">
              <div className="font-label text-[0.55rem] text-faint-paper mb-4 pb-2 border-b border-dark-border">
                SỰ THẬT / TRẠNG THÁI — NHẤN VÀO MỘT DÒNG ĐỂ XEM LÝ DO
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
                          className={`font-label text-[0.55rem] px-2 py-0.5 border whitespace-nowrap ${evidenceStatusStyle(r.status)}`}
                        >
                          {r.status}
                        </span>
                        <span className="font-label text-[0.55rem] text-faint-paper group-open:hidden shrink-0">
                          [+]
                        </span>
                        <span
                          className="font-label text-[0.55rem] hidden group-open:inline shrink-0"
                          style={{ color: accent }}
                        >
                          [−]
                        </span>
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

        <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              CƠ CHẾ ẨN
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              Các trình kích hoạt thoại ẩn
            </h2>
            <div className="space-y-4">
              {hiddenTriggers.map((t, i) => (
                <div key={i} className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
                  <span
                    className="font-label text-[0.5rem] px-2 py-0.5 mb-3 inline-block"
                    style={{ color: accent, border: `1px solid ${accent}33`, background: `${accent}0D` }}
                  >
                    BẰNG CHỨNG {String(i + 1).padStart(3, "0")}
                  </span>
                  <h3 className="font-heading text-lg font-bold text-paper mb-2">{t.title}</h3>
                  <p className="text-faint-paper text-sm leading-relaxed">{t.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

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
              Các kết thúc của route The Doctor
            </h2>
            <div className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
              <div className="flex items-center gap-3 mb-3">
                <span className="font-label text-[0.55rem] px-2 py-0.5 border border-status-unverified/30 text-status-unverified bg-status-unverified/8">
                  CHƯA CÓ KẾT THÚC ĐƯỢC XÁC NHẬN
                </span>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed">
                The Doctor không có kết thúc được xác nhận gắn với một route riêng. Kết thúc đã
                xác nhận duy nhất của game, « Missing », là một kết thúc xấu của Day 1 — The Doctor
                xuất hiện trong cảnh của nó, nhưng đó <strong className="text-paper">không</strong>{" "}
                phải kết thúc của ông. Liệu có kết thúc nào gắn riêng với The Doctor hay không thì
                chưa được xác minh.
              </p>
              <p className="text-muted-paper text-xs mt-3">{viEndingsSentence}</p>
            </div>
          </div>
        </section>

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

        <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              LIÊN KẾT THUYẾT
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              Các thuyết của fan về The Doctor
            </h2>
            <div className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
              <p className="text-faint-paper text-sm leading-relaxed mb-4">
                Các thuyết chính của cộng đồng về The Doctor — nhận thức meta về người chơi, mối
                liên hệ khả dĩ với chính rạp xiếc, và liên kết với Ticket Taker — được duy trì cùng
                trạng thái bằng chứng trên Trung tâm Thuyết. Không thuyết nào được trình bày như
                sự thật của câu chuyện; mỗi thuyết được gắn nhãn suy đoán của cộng đồng hoặc thuyết
                trừ khi tài liệu chính thức nói khác đi.
              </p>
              <p className="text-faint-paper text-sm leading-relaxed">
                Để xem toàn bộ các thuyết của cộng đồng, hãy xem{" "}
                <Link
                  href="/vi/theories"
                  className="text-paper hover:text-circus-red transition-colors underline underline-offset-2"
                >
                  Trung tâm Thuyết
                </Link>
                .
              </p>
            </div>
          </div>
        </section>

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

        <section className="bg-void-black py-16 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              TÔI CÓ THỂ LÀM GÌ TỪ ĐÂY?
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
              Câu hỏi và trả lời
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

        <section className="max-w-6xl mx-auto px-4 md:px-12 pb-12">
          <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
            <p className="text-faint-paper text-xs leading-relaxed">
              {VI_FOOTER_NOTE} Rà soát lần cuối: 8 tháng 12 năm 2026.
            </p>
            <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
              <Link href="/vi/characters" className="text-circus-red hover:opacity-80">
                ← QUAY LẠI /VI/CHARACTERS
              </Link>
              <Link href="/characters/doctor" className="text-faint-paper hover:text-paper">
                BẢN TIẾNG ANH
              </Link>
            </div>
          </div>
        </section>
      </article>
      <ContinueExploring lang="vi" />
      <Footer />
    </main>
  );
}

function evidenceStatusStyle(status: string): string {
  switch (status) {
    case VI_STATUS_LABELS.confirmed:
      return "text-status-confirmed border-status-confirmed/30 bg-status-confirmed/8";
    case STATUS_SUPPORTED:
      return "text-status-likely border-status-likely/30 bg-status-likely/8";
    case VI_STATUS_LABELS.community_reported:
    case VI_STATUS_LABELS.unverified:
      return "text-status-unverified border-status-unverified/30 bg-status-unverified/8";
    case VI_STATUS_LABELS.theory:
      return "text-status-corrupted/80 border-status-corrupted/25 bg-status-corrupted/8";
    default:
      return "text-faint-paper border-dark-border bg-dark-border/20";
  }
}
