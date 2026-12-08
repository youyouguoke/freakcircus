import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ENDINGS_CONFIRMED, ENDINGS_PLANNED, ENDINGS_TOTAL } from "@/lib/site-facts";
import { VI_FOOTER_NOTE, VI_STATUS_LABELS } from "@/i18n/vi";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

const accent = "var(--jester)";

export const metadata: Metadata = {
  title: "Jester trong The Freak Circus — Hướng dẫn nhân vật & trạng thái tuyến | Tiếng Việt",
  description:
    "Jester là nhân vật của Day 2 trong The Freak Circus, chưa có tuyến chơi hay kết thúc nào được xác nhận. Xem các lần xuất hiện đã biết, trạng thái đã xác minh và các báo cáo từ cộng đồng.",
  keywords: [
    "The Freak Circus Jester",
    "Jester character",
    "Jester guide",
    "Freak Circus characters",
  ],
  openGraph: {
    title: "Jester trong The Freak Circus — Hướng dẫn nhân vật & trạng thái tuyến",
    description:
      "Jester là nhân vật của Day 2 trong The Freak Circus, chưa có tuyến chơi hay kết thúc nào được xác nhận. Xem các lần xuất hiện đã biết, trạng thái đã xác minh và các báo cáo từ cộng đồng.",
    type: "article",
    url: "https://freak-circus.com/vi/characters/jester",
  },
  alternates: { canonical: "https://freak-circus.com/vi/characters/jester" },
};

/* ─── Mức độ tin cậy (nhãn tiếng Việt, class giống bản EN) ─── */
const CONFIDENCE: Record<string, { label: string; cls: string }> = {
  verified: { label: VI_STATUS_LABELS.confirmed, cls: "text-status-verified border-status-verified/30 bg-status-verified/8" },
  "multi-source": { label: "Đa nguồn", cls: "text-gold-accent border-gold-accent/30 bg-gold-accent/8" },
  unverified: { label: VI_STATUS_LABELS.unverified, cls: "text-status-unverified border-status-unverified/30 bg-status-unverified/8" },
  "single-source": { label: "Một nguồn", cls: "text-status-unverified border-status-unverified/30 bg-status-unverified/8" },
};

function ConfidenceBadge({ level }: { level: string }) {
  const info = CONFIDENCE[level] || CONFIDENCE.unverified;
  return (
    <span className={`font-label text-[0.5rem] px-2 py-0.5 border ${info.cls}`}>
      {info.label}
    </span>
  );
}

/* ─── Nhãn ma trận bằng chứng (class giống bản EN) ─── */
const EVIDENCE_STYLES: Record<string, string> = {
  VERIFIED: "text-status-confirmed border-status-confirmed/30 bg-status-confirmed/8",
  SUPPORTED: "text-status-likely border-status-likely/30 bg-status-likely/8",
  COMMUNITY: "text-status-unverified border-status-unverified/30 bg-status-unverified/8",
  UNVERIFIED: "text-status-unverified border-status-unverified/30 bg-status-unverified/8",
  THEORY: "text-status-corrupted/80 border-status-corrupted/25 bg-status-corrupted/8",
  UNKNOWN: "text-faint-paper border-dark-border bg-dark-border/20",
};

const EVIDENCE_LABELS: Record<string, string> = {
  VERIFIED: VI_STATUS_LABELS.confirmed,
  SUPPORTED: "Có căn cứ",
  COMMUNITY: VI_STATUS_LABELS.community_reported,
  UNVERIFIED: VI_STATUS_LABELS.unverified,
  THEORY: VI_STATUS_LABELS.theory,
  UNKNOWN: "Không rõ",
};

/* ─── Các lần xuất hiện trong Day 2 ─── */
const day2Sightings = [
  {
    scene: "Các lần xuất hiện do cộng đồng báo cáo",
    detail:
      "Người chơi báo cáo đã gặp Jester trong nhiều cảnh của Day 2, bao gồm hình phản chiếu trong Mirror Hall và những lần xuất hiện ở bên lề. Chi tiết cảnh và cơ chế cụ thể vẫn chưa được xác minh trong phiên bản game hiện tại.",
    confidence: "unverified",
  },
  {
    scene: "Sự hiện diện trong cốt truyện",
    detail:
      "Jester dường như tồn tại ở bên lề câu chuyện của các nhân vật khác, đưa ra bình luận thay vì hành động trực tiếp. Việc này tạo thành một tuyến riêng hay chỉ là một phần của cấu trúc truyện rộng lớn hơn vẫn chưa được xác nhận.",
    confidence: "unverified",
  },
];

/* ─── Liên hệ giữa các nhân vật ─── */
const connections = [
  {
    name: "Ticket Taker",
    href: "/vi/characters/ticket-taker",
    relation: "Liên kết giả định",
    detail:
      "Các thành viên cộng đồng suy đoán về một liên kết có thể có giữa Jester và Ticket Taker, vì cả hai đều xuất hiện ở bên lề tuyến của các nhân vật khác. Họ là cùng một thực thể, có liên hệ với nhau hay hoàn toàn riêng biệt vẫn chưa được xác minh.",
    confidence: "unverified",
  },
  {
    name: "The Doctor",
    href: "/vi/characters/doctor",
    relation: "Tương tác chưa xác minh",
    detail:
      "Một số báo cáo từ cộng đồng gợi ý rằng Jester và The Doctor có thể tương tác trong nội dung Day 2. Bản chất và ý nghĩa của mối liên hệ này vẫn chưa được xác minh.",
    confidence: "unverified",
  },
  {
    name: "Columbina",
    href: "/vi/characters/columbina",
    relation: "Ám chỉ quá khứ",
    detail:
      "Jester có thể ám chỉ hoặc liên quan đến quá khứ của Columbina. Đây là một mối liên kết cốt truyện quan trọng hay chỉ là chi tiết vô thưởng vô phạt vẫn chưa được xác minh.",
    confidence: "unverified",
  },
  {
    name: "Harlequin",
    href: "/vi/characters/harlequin",
    relation: "Mối quan hệ chưa xác minh",
    detail:
      "Các thành viên cộng đồng suy đoán về mối quan hệ của Jester với Harlequin. Có sự sợ hãi, kính nể, cạnh tranh hay không có tương tác đặc biệt nào vẫn chưa được xác minh.",
    confidence: "unverified",
  },
];

/* ─── Ma trận bằng chứng ─── */
const evidenceRows = [
  {
    fact: "Được giới thiệu chính thức trong bản cập nhật Day 2",
    status: "VERIFIED",
    detail:
      "Devlog chính thức “Almost there!” (tháng 11 năm 2025): “bản cập nhật này sẽ giới thiệu chính thức với bạn Ticket Taker, Jester và The Doctor”. Day 2 phát hành ngày 2025-12-03. Lưu ý: devlog không mô tả Jester là nhân vật có thể tương tác. Kiểm tra ngày 2026-09-18.",
  },
  {
    fact: "Xuất hiện trong kết thúc xấu “Missing” của Day 1",
    status: "SUPPORTED",
    detail:
      "Cùng devlog: người chơi “có lẽ nhớ họ từ kết thúc xấu Missing”; kết thúc Missing có trước Day 2 theo hai hướng dẫn Day 1 độc lập. Việc xuất hiện là trên màn hình, qua lời thoại hay chỉ là lời nhắc đến vẫn chưa được xác nhận riêng. Kiểm tra ngày 2026-09-18.",
  },
  {
    fact: "Không có kết thúc hay tuyến riêng nào được xác nhận",
    status: "VERIFIED",
    detail:
      "Mục “Current Features” trên itch.io liệt kê đúng 1 kết thúc xấu (kết thúc “Missing” của Day 1) và 4 kết thúc dự kiến, không có kết thúc nào thuộc về Jester. Kiểm tra ngày 2026-09-18.",
  },
  {
    fact: "Các lần xuất hiện Day 2 do cộng đồng báo cáo (phản chiếu trong Mirror Hall, vở kịch rối trong lều tím, lỗi văn bản giao diện)",
    status: "COMMUNITY",
    detail:
      "Nhiều báo cáo độc lập từ người chơi, nhưng chưa được xác minh với bản build game hiện tại. Báo cáo từ cộng đồng.",
  },
  {
    fact: "Jester có thể là kẻ chủ mưu trung tâm của rạp xiếc hoặc nhận thức được các chu kỳ lặp lại",
    status: "THEORY",
    detail:
      "Suy đoán diễn giải từ các câu thoại bí ẩn do cộng đồng cung cấp; không có tuyên bố chính thức nào theo bất kỳ hướng nào.",
  },
];

/* ─── Giả thuyết liên quan ─── */
// Dữ liệu giả thuyết cục bộ đã gỡ — giả thuyết được duy trì trên trang /theories
const relatedTheories: { title: string; href: string; tag: string; connection: string }[] = [];

/* ─── FAQ ─── */
const faqData = [
  {
    question: "Jester là ai trong The Freak Circus?",
    answer:
      "Jester là kẻ chơi khăm của The Freak Circus — một nhân vật đeo mặt nạ hoạt động từ bên lề câu chuyện, bình luận về các sự kiện thay vì dẫn dắt chúng. Jester được giới thiệu chính thức cùng bản cập nhật Day 2 (tháng 12 năm 2025), xuất hiện trong kết thúc xấu “Missing” của Day 1 theo devlog của nhà phát triển, và không có tuyến hay kết thúc nào được xác nhận.",
  },
  {
    question: "Jester trông như thế nào?",
    answer:
      "Sprite trong game cho thấy một nhân vật đeo mặt nạ, nhưng nhà phát triển chưa công bố mô tả hình ảnh chính thức nào. Các nguồn bên thứ ba đưa ra những mô tả mâu thuẫn — một số nói về đôi mắt tím và mái tóc dài sẫm màu, số khác lại mô tả một ngoại hình hoàn toàn khác. Cho đến khi có art nhân vật chính thức hoặc tuyên bố từ nhà phát triển, hãy coi mọi mô tả ngoại hình chi tiết đều không đáng tin cậy.",
  },
  {
    question: "Jester có tuyến riêng không?",
    answer:
      "Chưa có tuyến chơi riêng nào của Jester được xác nhận, và cũng không có thông báo chính thức nào về một tuyến như vậy. Devlog của nhà phát triển chỉ nêu rằng bản cập nhật Day 2 sẽ “giới thiệu chính thức” Jester. Không có kết thúc nào trong số bốn kết thúc dự kiến liệt kê trên itch.io thuộc về Jester, và cũng chưa có ngày mục tiêu nào cho một tuyến Jester.",
  },
  {
    question: "Jester có kết thúc không?",
    answer: `Không có kết thúc nào được xác nhận thuộc về Jester. Bản build hiện tại có ${ENDINGS_CONFIRMED} kết thúc được xác nhận (“Missing”). Nhà phát triển đã liệt kê ${ENDINGS_PLANNED} kết thúc dự kiến trên itch.io, nhưng chưa có kết thúc nào được triển khai. Không có kết thúc dự kiến nào là kết thúc của Jester. Các tuyên bố về dữ liệu tuyến placeholder lan truyền trong cộng đồng không có nguồn công khai nào kiểm chứng được và không nên được xem là bằng chứng về tiến độ phát triển.`,
  },
  {
    question: "Bạn có thể tìm thấy Jester ở đâu trong The Freak Circus?",
    answer:
      "Trong kết thúc xấu “Missing” của Day 1 — devlog viết rằng người chơi “có lẽ nhớ họ từ kết thúc xấu Missing” — và trong nội dung Day 2, nơi Jester được giới thiệu chính thức. Tên các cảnh cụ thể ở Day 2 và điều kiện kích hoạt do cộng đồng báo cáo, chưa được ghi nhận đầy đủ. Xem hướng dẫn Day 1 và Day 2 để biết tiến trình đã xác minh.",
  },
  {
    question: "Jester có phải là Ticket Taker không?",
    answer:
      "Tranh luận trong cộng đồng vẫn tiếp tục. Một số người chơi cho rằng Jester và Ticket Taker là cùng một thực thể dưới những hình hài khác nhau, viện dẫn các mẫu thoại chồng lấn và vị trí truyện đối xứng; số khác coi họ là hai thực thể riêng biệt. Sự thật duy nhất được xác nhận là cả hai đều được giới thiệu chính thức trong cùng một bản cập nhật Day 2. Không có xác nhận chính thức nào theo cả hai hướng.",
  },
  {
    question: "Jester có phải là nhân vật phản diện chính không?",
    answer:
      "Bằng chứng chưa đủ. Các tuyên bố rằng Jester là “thủ lĩnh” hay “nhân vật phản diện chính” của rạp xiếc đến từ những wiki bên thứ ba chưa xác minh, vốn mâu thuẫn với nhau ngay cả về các chi tiết cơ bản như giới tính và ngoại hình. Lời thoại được báo cáo của Jester có sắc thái thao túng, nhưng nhãn “phản diện” là cách diễn giải của cộng đồng, không phải sự thật truyện đã được xác nhận.",
  },
  {
    question: "Jester có biết về vòng lặp thời gian không?",
    answer:
      "Đây là một giả thuyết chưa được xác minh. Người chơi đọc các câu thoại được báo cáo như “again?” (“lại à?”) như thể là nhận thức về các chu kỳ lặp lại, nhưng khác với những tranh luận về khả năng ghi nhớ khi chơi lại của Pierrot, không có điều gì được xác nhận. Nó cũng có thể đơn giản là persona trickster đang nói bằng ẩn dụ. Giả thuyết này được thảo luận trên Theories Hub, được gắn nhãn là suy đoán.",
  },
];

const jesterJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Trang chủ", item: "https://freak-circus.com/vi" },
        { "@type": "ListItem", position: 2, name: "Nhân vật", item: "https://freak-circus.com/vi/characters" },
        { "@type": "ListItem", position: 3, name: "Jester", item: "https://freak-circus.com/vi/characters/jester" },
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

export default function ViJesterPage() {
  return (
    <main className="min-h-screen">
      <Navigation />

      <article>
        {/* ═══ HERO ═══ */}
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
                CASE FILE 05
              </div>
              <h1
                className="font-archive text-6xl md:text-8xl lg:text-9xl leading-[0.85] mb-2"
                style={{ color: accent }}
              >
                JESTER
              </h1>
              <p className="font-label text-muted-paper text-sm tracking-[0.2em] mb-8">
                KẺ CHƠI KHĂM
              </p>
              <div className="flex flex-wrap gap-3 mb-8">
                <span className="font-label text-[0.55rem] px-2.5 py-1 text-status-confirmed border border-status-confirmed/30 bg-status-confirmed/8">
                  TRẠNG THÁI: ĐÃ GIỚI THIỆU (NGÀY 2)
                </span>
                <span className="font-label text-[0.55rem] px-2.5 py-1 text-muted-paper border border-dark-border">
                  TUYẾN: CHƯA XÁC NHẬN
                </span>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-dark-border max-w-2xl transition-all duration-1000 delay-300 opacity-100 translate-y-0">
              {[
                { label: "VAI TRÒ", value: "Kẻ chơi khăm" },
                { label: "SỰ HIỆN DIỆN", value: "Bên lề" },
                { label: "TUYẾN RIÊNG", value: "Chưa xác nhận" },
                { label: "KẾT THÚC RIÊNG", value: "Chưa xác nhận" },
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

        {/* ═══ JESTER LÀ AI ═══ */}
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
                PHÂN TÍCH ĐỐI TƯỢNG
              </div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-6">
                Jester là ai trong The Freak Circus?
              </h2>
              <div
                className="archive-card mb-6"
                style={{ borderLeft: `3px solid ${accent}` }}
              >
                <div
                  className="font-label text-[0.55rem] mb-2"
                  style={{ color: accent }}
                >
                  TRẢ LỜI NHANH
                </div>
                <p className="text-faint-paper text-sm leading-relaxed">
                  <strong className="text-paper">Jester</strong> là kẻ chơi
                  khăm của The Freak Circus — một nhân vật đeo mặt nạ hoạt
                  động từ bên lề câu chuyện, bình luận về các sự kiện thay vì
                  dẫn dắt chúng. Jester được giới thiệu chính thức cùng bản
                  cập nhật Day 2 (tháng 12 năm 2025) và không có tuyến, kết
                  thúc hay mô tả hình ảnh chính thức nào được xác nhận.
                </p>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed">
                Những gì được xác nhận rất hẹp và đáng nói thẳng: Jester xuất
                hiện trong kết thúc xấu “Missing” của Day 1 (theo devlog của
                nhà phát triển) và được giới thiệu chính thức trong Day 2.
                Mọi điều còn lại về danh tính, ngoại hình và mục đích của
                Jester đều là báo cáo của cộng đồng hoặc giả thuyết, được gắn
                nhãn như vậy xuyên suốt trang này.
              </p>
            </div>
            <div className="md:col-span-2">
              <div className="relative overflow-hidden">
                <img
                  src="/jester-hero-new.webp"
                  alt="Nhân vật Jester trong The Freak Circus"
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

        {/* ═══ CÁC LẦN XUẤT HIỆN TRONG NGÀY 2 ═══ */}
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
              BÁO CÁO THỰC ĐỊA
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-3">
              Các lần xuất hiện trong Day 2 &amp; cảnh đã biết
            </h2>
            <p className="text-faint-paper text-sm mb-8 max-w-2xl">
              Các cảnh do cộng đồng báo cáo có sự xuất hiện của Jester trong
              Day 2. Chúng đến từ nhiều báo cáo độc lập của người chơi,
              nhưng chưa được xác minh độc lập trong phiên bản game hiện tại.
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

        {/* ═══ HỒ SƠ NHÂN VẬT ═══ */}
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
              HỒ SƠ ĐỐI TƯỢNG
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              Hồ sơ nhân vật
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="archive-card">
                <div className="font-label text-[0.55rem] text-faint-paper mb-4 pb-2 border-b border-dark-border">
                  ĐÁNH GIÁ TỪ CỘNG ĐỒNG
                </div>
                <div className="space-y-3">
                  <div>
                    <div className="font-label text-[0.5rem] text-faint-paper mb-1">NHẬN THỨC VỀ VÒNG LẶP</div>
                    <p className="text-faint-paper text-sm">
                      Người chơi báo cáo rằng Jester có thể thể hiện nhận thức về các chu kỳ lặp lại, nhưng điều này chưa được xác minh.
                    </p>
                  </div>
                  <div>
                    <div className="font-label text-[0.5rem] text-faint-paper mb-1">MỨC ĐỘ NGUY HIỂM</div>
                    <p className="text-faint-paper text-sm">
                      Mức độ nguy hiểm của Jester chưa rõ — một số người coi Jester là vô hại, số khác thấy tiềm ẩn nguy hiểm.
                    </p>
                  </div>
                  <div>
                    <div className="font-label text-[0.5rem] text-faint-paper mb-1">NHẬN THỨC VỀ BỨC TƯỜNG THỨ TƯ</div>
                    <p className="text-faint-paper text-sm">
                      Một số người chơi diễn giải lời thoại của Jester như một dạng nhận thức siêu (meta), nhưng đó vẫn là suy đoán chưa được xác minh.
                    </p>
                  </div>
                </div>
              </div>
              <div className="archive-card">
                <div className="font-label text-[0.55rem] text-faint-paper mb-4 pb-2 border-b border-dark-border">
                  DỮ LIỆU PHÂN LOẠI
                </div>
                <div className="space-y-4">
                  {[
                    { l: "TÊN GỌI", v: "Jester" },
                    { l: "PHÂN LOẠI", v: "Không rõ" },
                    { l: "VAI TRÒ", v: "Kẻ chơi khăm / Quan sát viên" },
                    { l: "TRẠNG THÁI TUYẾN", v: "Chưa xác nhận" },
                    {
                      l: "LIÊN HỆ ĐÃ BIẾT",
                      v: "Tất cả nhân vật (bên lề)",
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

        {/* ═══ LIÊN HỆ GIỮA CÁC NHÂN VẬT ═══ */}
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
              BẢN ĐỒ MẠNG LƯỚI
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-3">
              Liên hệ giữa các nhân vật
            </h2>
            <p className="text-faint-paper text-sm mb-8 max-w-2xl">
              Các mối quan hệ đã biết và được suy đoán giữa Jester và các
              nhân vật khác. Mức độ tin cậy phản ánh số nguồn độc lập xác
              nhận mối liên hệ.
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
                    XEM HỒ SƠ →
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ MA TRẬN BẰNG CHỨNG ═══ */}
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

        {/* ═══ GIẢ THUYẾT LIÊN QUAN ═══ */}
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
              LIÊN HỆ GIẢ THUYẾT
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-3">
              Các giả thuyết liên quan
            </h2>
            <p className="text-faint-paper text-sm mb-8 max-w-2xl">
              Các giả thuyết của cộng đồng tham chiếu hoặc phụ thuộc vào
              hành vi và sự hiện diện của Jester. Các giả thuyết được duy
              trì trên trang giả thuyết.
            </p>
            <div className="grid md:grid-cols-3 gap-4">
              {relatedTheories.map((t) => (
                <Link
                  key={t.href}
                  href={t.href}
                  className="archive-card group hover:border-circus-red/50 transition-colors flex flex-col gap-3"
                  style={{ borderLeft: `3px solid ${accent}` }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="font-label text-[0.65rem] text-paper group-hover:text-circus-red transition-colors">
                      {t.title}
                    </div>
                    <span className="font-label text-[0.5rem] px-2 py-0.5 border text-status-unverified border-status-unverified/30 bg-status-unverified/8">
                      {t.tag}
                    </span>
                  </div>
                  <p className="text-faint-paper text-sm leading-relaxed flex-1">
                    {t.connection}
                  </p>
                  <div className="font-label text-[0.5rem] text-faint-paper group-hover:text-circus-red transition-colors">
                    XEM GIẢ THUYẾT →
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ TẤT CẢ CÁC KẾT THÚC ═══ */}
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
              TRẠNG THÁI KẾT THÚC
            </div>
            <h2 className="font-heading text-2xl font-bold text-paper mb-4">
              Tất cả các kết thúc
            </h2>
            <div className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
              <div className="flex items-center gap-3 mb-3">
                <span className="font-label text-[0.55rem] px-2 py-0.5 border border-status-unverified/30 text-status-unverified bg-status-unverified/8">
                  CHƯA CÓ KẾT THÚC NÀO ĐƯỢC XÁC NHẬN
                </span>
              </div>
              <p className="text-faint-paper text-sm leading-relaxed">
                Jester không có kết thúc nào được xác nhận gắn với một tuyến
                riêng. Không có thông báo chính thức nào về tuyến Jester, và
                không có kết thúc nào trong số các kết thúc dự kiến trên
                itch.io thuộc về Jester.
              </p>
              <p className="text-muted-paper text-xs mt-3">
                The Freak Circus có {ENDINGS_TOTAL} kết thúc được ghi nhận
                trên toàn bộ các nhân vật ({ENDINGS_CONFIRMED} đã xác nhận).
                Xem{" "}
                <Link href="/vi/endings" className="text-paper hover:text-circus-red transition-colors underline underline-offset-2">
                  Kho lưu trữ kết thúc
                </Link>{" "}
                để biết danh sách đầy đủ.
              </p>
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
              {[
                { l: "Tất cả nhân vật", h: "/vi/characters" },
                { l: "Ticket Taker", h: "/vi/characters/ticket-taker" },
                { l: "Tất cả giả thuyết", h: "/vi/theories" },
                { l: "Kho lưu trữ kết thúc", h: "/vi/endings" },
                { l: "Kho lưu trữ lore", h: "/vi/lore" },
                { l: "Hướng dẫn", h: "/vi/walkthroughs" },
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

        {/* ═══ TIẾP THEO LÀ GÌ? ═══ */}
        <section className="bg-void-black py-16 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <div
              className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              TIẾP THEO LÀ GÌ?
            </div>
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-paper mb-6">
              Tiếp tục cuộc điều tra của bạn
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { label: "Tất cả nhân vật", href: "/vi/characters", note: "Tổng quan đã xác minh về năm nhân vật chính" },
                { label: "Hướng dẫn Day 2", href: "/vi/walkthroughs/day-2", note: "Nội dung Day 2 — nơi Jester được giới thiệu chính thức" },
                { label: "Trạng thái kết thúc", href: "/vi/guides/endings", note: "Kết thúc đã xác nhận và dự kiến trong toàn game" },
                { label: "Hướng dẫn Day 1", href: "/vi/walkthroughs/day-1", note: "Bối cảnh của kết thúc xấu “Missing” — nơi Jester xuất hiện lần đầu" },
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
              CÂU HỎI THƯỜNG GẶP
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
              Câu hỏi &amp; trả lời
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

      {/* ═══ THANH CHÂN TRANG VI ═══ */}
      <section className="bg-void-black px-4 md:px-12 pb-12">
        <div className="max-w-6xl mx-auto">
          <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
            <p className="text-faint-paper text-xs leading-relaxed">
              {VI_FOOTER_NOTE} Rà soát lần cuối: 8 tháng 12 năm 2026.
            </p>
            <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
              <Link href="/vi/" className="text-circus-red hover:opacity-80">
                ← QUAY LẠI (VI)
              </Link>
              <Link href="/characters/jester" className="text-faint-paper hover:text-paper">
                ENGLISH VERSION
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ContinueExploring lang="vi" />
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jesterJsonLd) }} />
    </main>
  );
}
