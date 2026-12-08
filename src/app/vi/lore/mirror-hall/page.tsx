import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { VI_FOOTER_NOTE } from "@/i18n/vi";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Cảnh Mirror Hall — Khoảnh khắc then chốt của Day 2 | The Freak Circus bằng tiếng Việt",
  description:
    "Cảnh Mirror Hall trong The Freak Circus Day 2 — những gì chúng ta biết về khoảnh khắc cốt truyện đã được xác nhận này và các diễn giải từ cộng đồng.",
  keywords: [
    "The Freak Circus cảnh Mirror Hall",
    "Mirror Hall Day 2 The Freak Circus",
    "lore The Freak Circus",
    "Mirror Scene The Freak Circus",
  ],
  alternates: { canonical: "https://freak-circus.com/vi/lore/mirror-hall" },
  openGraph: {
    title: "Cảnh Mirror Hall — Khoảnh khắc then chốt của Day 2 | The Freak Circus bằng tiếng Việt",
    description:
      "Cảnh Mirror Hall trong The Freak Circus Day 2 — những gì chúng ta biết về khoảnh khắc cốt truyện đã được xác nhận này và các diễn giải từ cộng đồng.",
    type: "article",
    url: "https://freak-circus.com/vi/lore/mirror-hall",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cảnh Mirror Hall — Khoảnh khắc then chốt của Day 2 | The Freak Circus bằng tiếng Việt",
    description:
      "Cảnh Mirror Hall trong The Freak Circus Day 2 — những gì chúng ta biết về khoảnh khắc cốt truyện đã được xác nhận này và các diễn giải từ cộng đồng.",
  },
};

const confirmedFacts = [
  <>Cảnh Mirror Hall tồn tại trong Day 2 — được xác nhận qua nhiều video gameplay trên YouTube (hơn 240.000 lượt xem)</>,
  <>Đây dường như là một bước ngoặt quan trọng của câu chuyện</>,
  <>Đây là một phần của nội dung tuyến lều trong Day 2</>,
];

const communityReads = [
  <>Một số thành viên cộng đồng diễn giải chiếc gương như biểu tượng của sự tự soi chiếu hoặc tính nhị nguyên</>,
  <>Những người khác liên hệ nó với cuộc đối đầu Pierrot–Harlequin và chủ đề bản sắc</>,
  <>Việc chiếc gương có cơ chế ẩn hay không (ví dụ: hiển thị những hình phản chiếu khác nhau tùy theo lựa chọn) vẫn chưa được xác minh</>,
  <>Các số thứ tự cảnh cụ thể và chi tiết kỹ thuật do thành viên cộng đồng báo cáo chưa được xác nhận độc lập</>,
];

export default function ViMirrorHallPage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-12">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            LORE // CẢNH_MIRROR_HALL
          </p>
          <h1 className="font-archive text-4xl md:text-6xl leading-[0.9] mb-4">
            Cảnh Mirror Hall
          </h1>
          <p className="font-label text-faint-paper text-sm tracking-widest mb-6 uppercase">
            The Mirror Scene — Khoảnh khắc then chốt của Day 2
          </p>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed">
            Một khoảnh khắc then chốt trong cốt truyện của Day 2 trong The Freak Circus.
          </p>
        </div>
      </section>

      {/* Cảnh báo xác minh */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-4">
        <div className="border border-circus-red/40 p-4">
          <p className="text-faint-paper text-xs leading-relaxed">
            △ Trang này chứa các dữ kiện đã xác nhận và các diễn giải từ cộng đồng, được tách biệt rõ ràng. Việc phân loại tuân theo phiên bản tiếng Anh, không thay đổi hạng mục.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <div className="space-y-12">
          {/* Đã xác nhận */}
          <div>
            <h2 className="font-archive text-2xl mb-4">Những gì chúng ta biết (đã xác minh)</h2>
            <ul className="space-y-3">
              {confirmedFacts.map((fact, i) => (
                <li key={i} className="flex items-start gap-2 text-faint-paper text-sm leading-relaxed">
                  <span className="text-green-500 mt-0.5">✓</span>
                  <span>{fact}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Diễn giải từ cộng đồng */}
          <div>
            <h2 className="font-archive text-2xl mb-4">Các diễn giải từ cộng đồng (chưa xác minh)</h2>
            <div className="border border-dark-border border-l-4 border-l-yellow-500 p-6">
              <ul className="space-y-3 text-faint-paper text-sm leading-relaxed">
                {communityReads.map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-yellow-500 mt-0.5">△</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Nguồn */}
          <div>
            <h2 className="font-label text-faint-paper text-xs tracking-widest uppercase mb-4">
              Nguồn
            </h2>
            <div className="text-faint-paper text-xs space-y-1 leading-relaxed">
              <p>• YouTube — Tiffany L. &quot;The Freak Circus (Day 1 &amp; 2) Full Walkthrough&quot; (240.000 lượt xem)</p>
              <p>• YouTube — MrClockWorks &quot;The Freak Circus Day 2 All Routes&quot; (170.000 lượt xem)</p>
              <p>• Lần xác minh cuối: tháng 8 năm 2026</p>
            </div>
          </div>
        </div>

        {/* Thanh chân trang */}
        <div className="border border-dark-border p-5 mt-12 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {VI_FOOTER_NOTE} Rà soát lần cuối: 8 tháng 12 năm 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/vi/lore" className="text-circus-red hover:opacity-80">
              ← QUAY LẠI LORE
            </Link>
            <Link href="/vi/theories" className="text-faint-paper hover:text-paper">
              THUYẾT CỦA CỘNG ĐỒNG →
            </Link>
            <Link href="/lore/mirror-hall" className="text-faint-paper hover:text-paper">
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
