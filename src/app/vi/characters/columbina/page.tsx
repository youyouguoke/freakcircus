import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { VI_FOOTER_NOTE } from "@/i18n/vi";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

const accent = "var(--columbina)";

export const metadata: Metadata = {
  title: "Columbina — Nhân vật lore đã qua đởi (Không thể chơi) | Tiếng Việt",
  description:
    "Columbina ĐÃ QUA ĐỞI trong The Freak Circus: Harlequin đã giết cô. Cô KHÔNG có tuyến chơi được và KHÔNG có kết thúc. Trang này nói về vai trò của cô trong câu chuyện quá khứ và sửa các thông tin sai trước đây.",
  keywords: [
    "Columbina The Freak Circus",
    "Columbina đã qua đởi",
    "Columbina không thể chơi",
    "Columbina lore",
  ],
  openGraph: {
    title: "Columbina — Nhân vật đã qua đởi & Phân tích lore",
    description:
      "Columbina đã qua đởi (bị Harlequin giết). Các thuyết của cộng đồng và phân tích lore.",
    type: "article",
    url: "https://freak-circus.com/vi/characters/columbina",
  },
  alternates: { canonical: "https://freak-circus.com/vi/characters/columbina" },
};

const stats = [
  { label: "VAI TRÒ", value: "Vũ công ballet (lore)" },
  { label: "TRẠNG THÁI", value: "Đã qua đởi" },
  { label: "TUYẾN", value: "Không có" },
  { label: "KẾT THÚC", value: "0" },
];

const legend = [
  "Columbina từng là bạn diễn cũ của Pierrot",
  "Harlequin đã đầu độc và ăn thịt Columbina",
  "Lời cuối cùng của cô là \"save me\", bị Harlequin hiểu nhầm thành sự cho phép ăn thịt cô",
  "MC giống Columbina; đó là lý do Pierrot chuyển sự ám ảnh của mình sang MC",
  "Câu chuyện quá khứ này được nhắc đến trong nội dung Day 2",
];

const corrections = [
  "«Tuyến vòng lặp ba lần» — Columbina không có tuyến chơi được",
  "«Kết thúc “Sự thật về Columbina”» — Kết thúc này không tồn tại",
  "«Cánh cửa thứ tư xuất hiện sau ba vòng lặp» — Cơ chế bịa đặt",
  "«Ý thức giữa các tuyến» — Đây không phải tính năng đã được xác minh của game",
  "Trạng thái hiển thị «ACTIVE» kèm tuyến «AVAILABLE» — Columbina đã qua đởi",
];

const faqData = [
  {
    question: "Columbina là ai trong The Freak Circus?",
    answer:
      "Columbina là một nhân vật ĐÃ QUA ĐỞI trong The Freak Circus. Cô từng là bạn diễn cũ của Pierrot và đã bị Harlequin giết (đầu độc và ăn thịt). Cô KHÔNG phải nhân vật chơi được — cô chỉ xuất hiện trong câu chuyện quá khứ và ký ức.",
  },
  {
    question: "Columbina có phải nhân vật chơi được không?",
    answer:
      "Không. Columbina đã qua đởi. Cô bị Harlequin giết trước các sự kiện của game. Cô chỉ xuất hiện trong câu chuyện quá khứ, ký ức, và «truyền thuyết Columbina» được nhắc đến trong Day 2.",
  },
  {
    question: "Điều gì đã xảy ra với Columbina?",
    answer:
      "Theo AMA của nhà phát triển và nhiều nguồn: Harlequin đã đầu độc và ăn thịt Columbina. Lời cuối cùng của cô là \"save me\", bị Harlequin hiểu nhầm thành sự cho phép ăn thịt cô.",
  },
  {
    question: "Tại sao Pierrot quan tâm đến MC?",
    answer:
      "Vì MC giống Columbina. Pierrot đã chuyển sự ám ảnh từ Columbina sang MC.",
  },
];

export default function ViColumbina() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <section className="relative min-h-[60vh] flex items-end overflow-hidden">
        <div className="absolute inset-0 z-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/columbina-hero-new.png"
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
              <span className="inline-block w-8 h-px" style={{ background: accent }} />
              HỒ SƠ 04
            </div>
            <h1
              className="font-archive text-6xl md:text-8xl lg:text-9xl leading-[0.85] mb-2"
              style={{ color: accent }}
            >
              COLUMBINA
            </h1>
            <p className="font-label text-muted-paper text-sm tracking-[0.2em] mb-8">
              VŨ CÔNG BALLET
            </p>
            <div className="flex flex-wrap gap-3 mb-8">
              <span className="font-label text-[0.55rem] px-2.5 py-1 text-status-corrupted border border-status-corrupted/30 bg-status-corrupted/8">
                TRẠNG THÁI: ĐÃ QUA ĐỞI
              </span>
              <span className="font-label text-[0.55rem] px-2.5 py-1 text-muted-paper border border-dark-border">
                TUYẾN: KHÔNG CÓ
              </span>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-dark-border max-w-2xl transition-all duration-1000 delay-300 opacity-100 translate-y-0">
            {stats.map((i) => (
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
              PHÂN TÍCH NHÂN VẬT
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-6">
              Columbina là ai?
            </h2>
            <div className="archive-card mb-6" style={{ borderLeft: `3px solid ${accent}` }}>
              <div className="font-label text-[0.55rem] mb-2" style={{ color: accent }}>
                ⚠️ NHÂN VẬT ĐÃ QUA ĐỞI — KHÔNG THỂ CHƠI
              </div>
              <p className="text-faint-paper text-sm leading-relaxed">
                <strong className="text-paper">Columbina</strong> là một nhân vật đã qua đởi của
                The Freak Circus. Cô từng là bạn diễn cũ của Pierrot và đã bị Harlequin giết
                (đầu độc và ăn thịt). Cô KHÔNG có tuyến chơi được, KHÔNG xuất hiện với tư cách
                nhân vật tương tác và KHÔNG có kết thúc nào liên quan. Cô chỉ tồn tại trong câu
                chuyện quá khứ và trong «truyền thuyết Columbina» được nhắc đến trong Day 2.
              </p>
            </div>
            <p className="text-faint-paper text-sm leading-relaxed">
              Trước đây, trang này đã trình bày sai Columbina như một nhân vật chơi được với
              «tuyến ba vòng lặp» và các kết thúc. Điều này đã được sửa. Columbina là nhân vật
              chỉ thuộc về lore, tạo bối cảnh cho câu chuyện quá khứ của Pierrot và mối thù địch
              với Harlequin.
            </p>
          </div>
          <div className="md:col-span-2">
            <div className="relative overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/columbina-hero-new.png"
                alt="Chân dung Columbina"
                className="w-full object-cover img-cinematic"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-transparent opacity-60" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <div className="font-label text-[0.5rem] text-faint-paper">
                  CHÂN DUNG NHÂN VẬT (chỉ lore)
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
            ĐIỀU GÌ ĐÃ XẢY RA VỚI COLUMBINA
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            Truyền thuyết Columbina
          </h2>
          <div className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
            <p className="text-faint-paper text-sm leading-relaxed mb-4">
              Theo các nguồn cộng đồng và video gameplay trên YouTube:
            </p>
            <ul className="space-y-2 text-faint-paper text-sm">
              {legend.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
            <p className="text-muted-paper text-xs mt-4">
              Nguồn: gameplay YouTube, báo cáo từ cộng đồng
            </p>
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
            THÔNG BÁO SỬA SAI
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            Các lỗi trước đây của trang này
          </h2>
          <div className="archive-card border border-red-500/30">
            <p className="text-faint-paper text-sm leading-relaxed mb-4">
              Trang này trước đây chứa nội dung bịa đặt, bao gồm:
            </p>
            <ul className="space-y-2 text-faint-paper text-sm">
              {corrections.map((item) => (
                <li key={item}>❌ {item}</li>
              ))}
            </ul>
            <p className="text-muted-paper text-xs mt-4">
              Các lỗi này đã được sửa. Columbina là nhân vật đã qua đởi, chỉ thuộc về lore,
              không có tuyến chơi được hay kết thúc.
            </p>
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
                    [-]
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
              ← QUAY LẠI (VI)
            </Link>
            <Link href="/characters/columbina" className="text-faint-paper hover:text-paper">
              PHIÊN BẢN TIẾNG ANH
            </Link>
          </div>
        </div>
      </section>

      <ContinueExploring lang="vi" />
      <Footer />
    </main>
  );
}
