import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import UnverifiedBanner from "@/components/UnverifiedBanner";
import { VI_FOOTER_NOTE } from "@/i18n/vi";
import { ENDINGS_CONFIRMED, ENDINGS_PLANNED } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Hướng dẫn tuyến Pierrot — Walkthrough cộng đồng | The Freak Circus Tiếng Việt",
  description:
    "Hướng dẫn cộng đồng về tuyến của Pierrot trong The Freak Circus. Bao gồm phần ra mắt ở Day 1, sự phát triển ở Day 2 và những gì cộng đồng đã khám phá về câu chuyện của Pierrot.",
  keywords: [
    "tuyến Pierrot The Freak Circus",
    "walkthrough Pierrot",
    "The Freak Circus Pierrot",
    "hướng dẫn Pierrot",
  ],
  alternates: {
    canonical: "https://freak-circus.com/vi/characters/pierrot-route-guide",
  },
};

export default function ViPierrotRouteGuidePage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />
      <article className="py-16 px-4 md:px-16">
        <div className="max-w-4xl mx-auto">
          <div className="font-mono text-xs text-on-surface-variant mb-4">
            ROUTE_GUIDE // PIERROT
          </div>
          <h1 className="font-display text-4xl md:text-6xl text-primary mb-4 uppercase">
            Hướng dẫn tuyến Pierrot
          </h1>
          <p className="text-on-surface-variant text-lg mb-8">
            Hướng dẫn cộng đồng về tuyến của Pierrot trong The Freak Circus.
          </p>

          <UnverifiedBanner level="medium" />

          <div className="space-y-12 mt-8">
            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                Tổng quan
              </h2>
              <p className="text-on-surface-variant text-sm mb-4">
                Pierrot là một trong hai nhân vật chính của The Freak Circus, ra mắt ở Day 1
                với hình ảnh một nhân vật trầm lặng, đa cảm. Tuyến của anh là một trong hai
                tuyến truyện chính (tuyến còn lại là của Harlequin). Day 2 làm sâu thêm
                nhân vật của anh thông qua các tuyến lều trại và truyền thuyết về Columbina.
              </p>
              <p className="text-on-surface-variant text-sm">
                Trò chơi có nhiều kết thúc — {ENDINGS_CONFIRMED} kết thúc tệ đã được xác nhận
                (&quot;Missing&quot;). Nhà phát triển đã lên kế hoạch {ENDINGS_PLANNED} kết
                thúc bổ sung (kết thúc của Pierrot, của Harlequin, của nhân vật chính và một
                kết thúc chung), nhưng hiện chưa có kết thúc nào được triển khai. Người ta tin
                rằng tuyến của Pierrot liên quan đến ít nhất một trong các kết thúc còn mở,
                mặc dù các điều kiện cụ thể chưa được xác minh độc lập.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                Những gì chúng ta biết (Đã xác nhận)
              </h2>
              <ul className="space-y-3 text-on-surface-variant text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Pierrot ra mắt ở Day 1 cùng với Harlequin</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Anh được mô tả là nhân vật &quot;yandere&quot; — ám ảnh và chiếm hữu</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Day 2 tiết lộ truyền thuyết về Columbina, giải thích cuộc đối đầu của anh với Harlequin</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Day 2 có các cảnh trong lều trại liên quan đến Pierrot</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Nhiều kết thúc được liên kết với tuyến của anh (tên cụ thể chưa được xác nhận)</span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                Mẹo từ cộng đồng (Chưa xác minh)
              </h2>
              <div className="glass-card p-6 border-l-4 border-l-yellow-500">
                <ul className="space-y-3 text-on-surface/60 text-sm">
                  <li>• Lưu game trước các lựa chọn hội thoại quan trọng — một số có thể khóa bạn vào tuyến cụ thể</li>
                  <li>• Các thành viên cộng đồng mô tả các lựa chọn kiểu &quot;comfort&quot; (an ủi) so với &quot;confess&quot; (tỏ tình) ở Day 1</li>
                  <li>• Nội dung lều trại ở Day 2 dường như là chìa khóa cho sự phát triển câu chuyện của Pierrot</li>
                  <li>• Có thể cần nhiều lượt chơi để xem hết nội dung liên quan đến Pierrot</li>
                  <li>• Truyền thuyết về Columbina cung cấp bối cảnh quan trọng để hiểu Pierrot</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl text-on-surface/40 uppercase tracking-widest mb-4">
                Nguồn
              </h2>
              <div className="text-on-surface/40 text-xs space-y-1">
                <p>• Các video chơi trên YouTube (Tiffany L., MrClockWorks) — xác nhận nội dung Day 1 &amp; 2</p>
                <p>• Xác minh lần cuối: tháng 8 năm 2026</p>
              </div>
            </section>
          </div>

          <div className="mt-12 flex gap-4">
            <Link href="/vi/walkthroughs/" className="font-mono text-xs text-primary uppercase hover:underline">
              ← Trung tâm walkthrough (EN)
            </Link>
            <Link href="/vi/characters/pierrot/" className="font-mono text-xs text-secondary uppercase hover:underline">
              Nhân vật Pierrot (EN) →
            </Link>
          </div>

          <div className="border border-dark-border p-5 mt-12 flex flex-col md:flex-row md:items-center gap-4 justify-between">
            <p className="text-faint-paper text-xs leading-relaxed">
              {VI_FOOTER_NOTE} Rà soát lần cuối: 8 tháng 12 năm 2026.
            </p>
            <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
              <Link href="/vi/" className="text-circus-red hover:opacity-80">
                ← VỀ TRANG CHỦ (VI)
              </Link>
              <Link href="/characters/pierrot-route-guide" className="text-faint-paper hover:text-paper">
                ENGLISH VERSION
              </Link>
            </div>
          </div>
        </div>
      </article>
      <ContinueExploring lang="vi" />
      <Footer />
    </main>
  );
}
