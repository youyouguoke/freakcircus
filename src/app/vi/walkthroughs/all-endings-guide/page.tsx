import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import UnverifiedBanner from "@/components/UnverifiedBanner";
import ContinueExploring from "@/components/ContinueExploring";
import { VI_FOOTER_NOTE } from "@/i18n/vi";
import { ENDINGS_BAD, ENDINGS_CONFIRMED, ENDINGS_PLANNED, ENDINGS_TOTAL, LAST_VERIFIED_LABEL } from "@/lib/site-facts";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Hướng dẫn tất cả các kết thúc — Thông tin kết thúc của The Freak Circus (2026) | Tiếng Việt",
  description: `Những gì chúng tôi biết về các kết thúc trong The Freak Circus. ${ENDINGS_TOTAL} kết thúc được ghi nhận: ${ENDINGS_BAD} kết thúc xấu đã xác nhận (\"Missing\") và ${ENDINGS_PLANNED} kết thúc dự kiến. Chỉ có \"Missing\" được xác minh bằng tên.`,
  keywords: [
    "The Freak Circus tất cả các kết thúc",
    "hướng dẫn kết thúc The Freak Circus",
    "kết thúc Missing The Freak Circus",
    "walkthrough kết thúc The Freak Circus",
  ],
  openGraph: {
    title: "Hướng dẫn tất cả các kết thúc — Thông tin kết thúc của The Freak Circus",
    description: "Những gì chúng tôi biết về các kết thúc trong The Freak Circus. Chỉ có 'Missing' được xác nhận bằng tên.",
    type: "article",
    url: "https://freak-circus.com/vi/walkthroughs/all-endings-guide",
  },
  alternates: {
    canonical: "https://freak-circus.com/vi/walkthroughs/all-endings-guide",
  },
};

export default function ViAllEndingsGuidePage() {
  return (
    <main className="min-h-screen bg-surface">
      <Navigation />

      {/* Hero */}
      <section className="pt-28 pb-16 px-4 md:px-16 border-b border-outline/10 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/hero-endings.webp" alt="" className="w-full h-full object-cover opacity-30" aria-hidden="true" />
          <div className="absolute inset-0 bg-gradient-to-b from-surface/60 via-surface/40 to-surface" />
        </div>
        <div className="max-w-4xl mx-auto relative z-10">
          <span className="font-mono text-[10px] text-primary uppercase tracking-[0.3em] mb-4 block">
            Hướng dẫn kết thúc
          </span>
          <h1 className="font-display text-4xl md:text-5xl text-on-surface mb-6 uppercase tracking-tight">
            Hướng dẫn tất cả các kết thúc
          </h1>
          <p className="text-on-surface/60 text-lg max-w-2xl mb-6 leading-relaxed">
            Những gì chúng tôi biết về từng kết thúc trong The Freak Circus. Bản build hiện tại có{" "}
            {ENDINGS_CONFIRMED} kết thúc đã xác nhận (&quot;Missing&quot;); nhà phát triển đã liệt kê {ENDINGS_PLANNED} kết thúc
            dự kiến trên itch.io, nhưng chưa kết thúc nào được triển khai. Chưa tồn tại bước mở khóa nào
            cho các kết thúc dự kiến.
          </p>
        </div>
      </section>

      {/* Unverified Banner */}
      <div className="max-w-4xl mx-auto px-4 md:px-16 pt-4">
        <UnverifiedBanner level="high" />
      </div>

      <article className="py-16 px-4 md:px-16">
        <div className="max-w-4xl mx-auto space-y-12">

          {/* Summary */}
          <section>
            <h2 className="font-display text-2xl text-primary uppercase tracking-widest mb-4">
              Tóm tắt kết thúc
            </h2>
            <div className="glass-card p-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="font-display text-3xl text-primary">{ENDINGS_TOTAL}</div>
                  <div className="font-mono text-[10px] text-on-surface/40 uppercase">Kết thúc trong bản build hiện tại</div>
                </div>
                <div className="text-center">
                  <div className="font-display text-3xl text-green-500">{ENDINGS_BAD}</div>
                  <div className="font-mono text-[10px] text-on-surface/40 uppercase">Kết thúc xấu (đã đặt tên)</div>
                </div>
                <div className="text-center">
                  <div className="font-display text-3xl text-yellow-500">{ENDINGS_PLANNED}</div>
                  <div className="font-mono text-[10px] text-on-surface/40 uppercase">Kết thúc dự kiến (chưa triển khai)</div>
                </div>
                <div className="text-center">
                  <div className="font-display text-3xl text-on-surface/30">—</div>
                  <div className="font-mono text-[10px] text-on-surface/40 uppercase">Kết thúc đúng/bí mật</div>
                </div>
              </div>
              <p className="text-on-surface/50 text-xs mt-4 text-center">
                Nguồn: Tuyên bố chính thức của nhà phát triển — {ENDINGS_BAD} kết thúc xấu (hiện tại) và {ENDINGS_PLANNED} kết thúc dự kiến
              </p>
            </div>
          </section>

          {/* Confirmed Ending */}
          <section>
            <h2 className="font-display text-2xl text-green-500 uppercase tracking-widest mb-4">
              ✓ Kết thúc đã xác nhận
            </h2>
            <div className="glass-card p-6 border-l-4 border-l-green-500">
              <h3 className="font-display text-xl text-on-surface mb-2">&quot;Missing&quot; — Kết thúc xấu</h3>
              <div className="space-y-3 text-on-surface/70 text-sm">
                <p>
                  YouTube lưu trữ nhiều video cảnh &quot;kết thúc xấu&quot;.
                </p>
                <p>
                  <strong>Cách đạt được:</strong> Theo danh sách đăng ký kết thúc, &quot;Missing&quot; là một
                  kết thúc xấu của Day 1, được kích hoạt bằng cách chọn &quot;do nothing&quot; (không làm gì) trong
                  cuộc đối đầu mở đầu của Day 1.
                </p>
                <p>
                  <strong>Tuyến liên quan:</strong> tuyến Harlequin — đây là kết thúc mà hầu hết người chơi
                  gặp trong lần chơi đầu tiên.
                </p>
                <p>
                  <strong>Điều gì xảy ra:</strong> Chi tiết cốt truyện của kết thúc này chưa được đội ngũ
                  chúng tôi xác minh độc lập. Báo cáo từ cộng đồng mô tả nó như một kết cục u tối
                  cho câu chuyện của Harlequin.
                </p>
              </div>
              <div className="mt-4 flex gap-3">
                <Link href="/vi/endings" className="font-mono text-xs text-primary uppercase hover:underline">
                  Xem trang kết thúc →
                </Link>
              </div>
            </div>
          </section>

          {/* Planned Endings */}
          <section>
            <h2 className="font-display text-2xl text-yellow-500 uppercase tracking-widest mb-4">
              Kết thúc dự kiến (chưa triển khai)
            </h2>
            <div className="glass-card p-6 border-l-4 border-l-yellow-500">
              <p className="text-on-surface/70 text-sm mb-4">
                Nhà phát triển đã liệt kê <strong>{ENDINGS_PLANNED} kết thúc dự kiến</strong> trên itch.io (của Pierrot, của
                Harlequin, của Nhân vật chính và &quot;All together&quot;), nhưng <strong>không kết thúc nào được triển khai
                trong bản build hiện tại</strong>. Nhà phát triển cho biết: &quot;the script is still a work in
                progress, so no endings are fully planned yet&quot; (kịch bản vẫn đang trong quá trình
                hoàn thiện, vì vậy chưa kết thúc nào được lên kế hoạch hoàn chỉnh).
                Mọi tên kết thúc cụ thể mà bạn thấy ở nơi khác đều chưa được xác minh và có thể
                là suy đoán của cộng đồng hoặc thông tin bịa đặt.
              </p>
              <div className="space-y-4">
                {[
                  {
                    label: "Pierrot's ending (kết thúc của Pierrot)",
                    status: "Dự kiến (chưa có trong game)",
                    note: "Được liệt kê trong mục \"What is planned?\" trên itch.io.",
                  },
                  {
                    label: "Harlequin's ending (kết thúc của Harlequin)",
                    status: "Dự kiến (chưa có trong game)",
                    note: "Được liệt kê trong mục \"What is planned?\" trên itch.io.",
                  },
                  {
                    label: "Protagonist's ending (kết thúc của Nhân vật chính)",
                    status: "Dự kiến (chưa có trong game)",
                    note: "Được liệt kê trong mục \"What is planned?\" trên itch.io.",
                  },
                  {
                    label: "All together",
                    status: "Dự kiến (chưa có trong game)",
                    note: "MC cùng cả Pierrot và Harlequin. Được liệt kê trên itch.io.",
                  },
                ].map((ending) => (
                  <div key={ending.label} className="bg-surface/50 p-4 rounded">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-display text-on-surface">{ending.label}</span>
                      <span className="font-mono text-[9px] text-yellow-500 uppercase">{ending.status}</span>
                    </div>
                    <p className="text-on-surface/50 text-xs">{ending.note}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* What We Don't Know */}
          <section>
            <h2 className="font-display text-2xl text-on-surface/60 uppercase tracking-widest mb-4">
              Những điều chúng tôi chưa biết
            </h2>
            <div className="glass-card p-6">
              <ul className="space-y-3 text-on-surface/60 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-on-surface/30 mt-1">?</span>
                  <span>Chi tiết cụ thể của {ENDINGS_PLANNED} kết thúc dự kiến (không kết thúc nào được triển khai, nên không tồn tại bước mở khóa nào cho chúng)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-on-surface/30 mt-1">?</span>
                  <span>Các tổ hợp lựa chọn chính xác cần thiết cho từng kết thúc dự kiến (một khi đã được triển khai)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-on-surface/30 mt-1">?</span>
                  <span>Liệu có một kết thúc &quot;đúng&quot; đòi hỏi hoàn thành 100% hay không</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-on-surface/30 mt-1">?</span>
                  <span>Bao nhiêu kết thúc sẽ được thêm vào trong Day 3 khi nó ra mắt</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-on-surface/30 mt-1">?</span>
                  <span>Liệu nội dung trích xuất từ tệp game (datamined) có thực sự truy cập được trong gameplay thông thường hay không</span>
                </li>
              </ul>
            </div>
          </section>

          {/* Sources */}
          <section>
            <h2 className="font-display text-xl text-on-surface/40 uppercase tracking-widest mb-4">
              Nguồn
            </h2>
            <div className="text-on-surface/40 text-xs space-y-1">
              <p>• itch.io (garula) — Tải game và thông tin chính thức</p>
              <p>• YouTube — Các bản playthrough của cộng đồng và xác minh kết thúc</p>
              <p>• YouTube — Nhiều video cảnh &quot;kết thúc xấu&quot; và &quot;kết thúc tốt&quot; xác nhận các kết thúc tồn tại</p>
              <p>• Xác minh lần cuối: {LAST_VERIFIED_LABEL}</p>
            </div>
          </section>
        </div>
      </article>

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
            <Link href="/walkthroughs/all-endings-guide" className="text-faint-paper hover:text-paper">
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
