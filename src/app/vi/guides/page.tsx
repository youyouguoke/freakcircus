import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { VI_FOOTER_NOTE } from "@/i18n/vi";
import ContinueExploring from "@/components/ContinueExploring";
import {
  CHARACTERS_COUNT,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
} from "@/lib/site-facts";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Hướng dẫn The Freak Circus — walkthrough, ending và lưu game | Tiếng Việt",
  description:
    "Hướng dẫn The Freak Circus bằng tiếng Việt: walkthrough Day 1 và Day 2, cách đạt ending «Missing», cách hoạt động của lưu game và hướng dẫn nhân vật. Kèm mức độ bằng chứng.",
  keywords: [
    "The Freak Circus guide",
    "hướng dẫn The Freak Circus",
    "The Freak Circus walkthrough",
    "The Freak Circus endings",
    "The Freak Circus ending Missing",
    "The Freak Circus lưu game",
  ],
  alternates: { canonical: "https://freak-circus.com/vi/guides" },
};

const intents = [
  {
    title: "MUỐN CHƠI",
    desc: "Chơi qua nguồn itch.io chính thức: trình duyệt hoặc tải xuống, hỗ trợ nền tảng và ghi chú an toàn. Không link mirror, không bản tải chưa xác minh.",
    href: "/vi/download/",
    cta: "Tải xuống",
    lang: null,
  },
  {
    title: "ĐANG CHƠI",
    desc: "Walkthrough Day 1 và Day 2 kèm lựa chọn và kết quả. Mỗi bước đều được gắn nhãn đã xác nhận hoặc cộng đồng báo cáo.",
    href: "/vi/walkthroughs/",
    cta: "Mở walkthrough",
    lang: null,
  },
  {
    title: "MUỐN MỘT ENDING",
    desc: `${ENDINGS_CONFIRMED} ending đã xác nhận + ${ENDINGS_PLANNED} ending dự kiến. Cách đạt «Missing» và những ending nào sắp tới.`,
    href: "/vi/guides/endings",
    cta: "Hướng dẫn ending",
    lang: null,
  },
  {
    title: "MUỐN HIỂU VỀ NHÂN VẬT",
    desc: `Hồ sơ ${CHARACTERS_COUNT} thực thể: dữ kiện đã xác minh tách riêng khỏi báo cáo cộng đồng và thuyết.`,
    href: "/vi/characters/",
    cta: "Xem nhân vật",
    lang: null,
  },
  {
    title: "MUỐN BIẾT TIẾP THEO LÀ GÌ",
    desc: "Trạng thái phát hành Day 3: những gì đã được xác nhận chính thức, cập nhật mới nhất đã xác minh từ nhà phát triển và những gì vẫn chưa biết.",
    href: "/vi/day-3/",
    cta: "Trạng thái Day 3",
    lang: null,
  },
];

export default function ViGuides() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <section className="relative overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-12">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            HƯỚNG DẪN · DO NGƯỜI HÂM MỘ · KÈM NGUỒN
          </p>
          <h1 className="font-archive text-4xl md:text-6xl leading-[0.9] mb-4">HƯỚNG DẪN CHƠI GAME</h1>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed">
            Bạn cần gì? Mỗi hướng dẫn đều tách riêng nội dung đã xác minh khỏi
            những gì chỉ do cộng đồng báo cáo.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
          {intents.map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className="group border border-dark-border bg-void-black p-6 hover:border-circus-red/60 transition-colors flex flex-col"
            >
              <h2 className="font-archive text-lg mb-3 group-hover:text-circus-red transition-colors flex items-center gap-2">
                {card.title}
                {card.lang && (
                  <span className="font-label text-[0.55rem] tracking-widest text-faint-paper border border-dark-border px-1.5 py-0.5">
                    {card.lang}
                  </span>
                )}
              </h2>
              <p className="text-faint-paper text-sm leading-relaxed flex-1">{card.desc}</p>
              <span className="font-label text-[0.6rem] text-circus-red mt-5 tracking-widest">
                {card.cta} <span aria-hidden>→</span>
              </span>
            </Link>
          ))}
        </div>

        <div className="border border-dark-border p-5 mb-12">
          <p className="font-label text-circus-red text-xs tracking-widest mb-3">ENDING «MISSING» — TÓM TẮT NHANH</p>
          <p className="text-faint-paper text-sm leading-relaxed">
            Đây là ending duy nhất đã có trong phiên bản hiện tại. Nó xảy ra ở{" "}
            <strong className="text-paper">Day 1</strong>: trong màn đối đầu mở đầu, hãy chọn{" "}
            <strong className="text-paper">«Do nothing»</strong> (không làm gì). Đây là một
            bad ending. {ENDINGS_PLANNED} ending còn lại (ending của Pierrot, Harlequin, của nhân
            vật chính và một ending chung) đã được nhà phát triển thông báo, nhưng{" "}
            <strong className="text-paper">chưa có trong game</strong>.{" "}
            <Link href="/vi/guides/endings" className="text-circus-red hover:opacity-80">
              Hướng dẫn đầy đủ về ending →
            </Link>
          </p>
        </div>

        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {VI_FOOTER_NOTE} Rà soát lần cuối: 8 tháng 12 năm 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/vi/" className="text-circus-red hover:opacity-80">
              ← TRANG CHỦ (VI)
            </Link>
            <Link href="/guides/" className="text-faint-paper hover:text-paper">
              ENGLISH VERSION
            </Link>
          </div>
        </div>
      </section>

      <ContinueExploring lang="vi" />
      <Footer />
    </main>
  );
}
