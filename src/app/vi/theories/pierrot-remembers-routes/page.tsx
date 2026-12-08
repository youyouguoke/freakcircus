import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import UnverifiedBanner from "@/components/UnverifiedBanner";
import { VI_FOOTER_NOTE } from "@/i18n/vi";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Phân tích nhân vật Pierrot — Thảo luận cộng đồng | Freak Circus Hub",
  description:
    "Phân tích của cộng đồng về nhân vật Pierrot trong The Freak Circus. Xem xét bản chất yandere của anh ta, mối quan hệ với Harlequin và truyền thuyết Columbina.",
  keywords: [
    "thuyết Pierrot",
    "phân tích nhân vật Pierrot",
    "The Freak Circus Pierrot",
  ],
  alternates: {
    canonical: "https://freak-circus.com/vi/theories/pierrot-remembers-routes",
  },
  openGraph: {
    title: "Phân tích nhân vật Pierrot — Thảo luận cộng đồng | Freak Circus Hub",
    description:
      "Phân tích của cộng đồng về nhân vật Pierrot trong The Freak Circus. Xem xét bản chất yandere của anh ta, mối quan hệ với Harlequin và truyền thuyết Columbina.",
    type: "article",
    url: "https://freak-circus.com/vi/theories/pierrot-remembers-routes",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Phân tích nhân vật Pierrot — Thảo luận cộng đồng | Freak Circus Hub",
    description:
      "Phân tích của cộng đồng về nhân vật Pierrot trong The Freak Circus. Xem xét bản chất yandere của anh ta, mối quan hệ với Harlequin và truyền thuyết Columbina.",
  },
};

export default function ViPierrotAnalysisPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <article className="bg-surface py-16 px-4 md:px-16">
        <div className="max-w-4xl mx-auto">
          <div className="font-mono text-xs text-on-surface-variant mb-4">
            COMMUNITY_ANALYSIS // PIERROT
          </div>
          <h1 className="font-display text-4xl md:text-6xl text-primary mb-4 uppercase">
            Pierrot — Phân tích cộng đồng
          </h1>
          <p className="text-on-surface-variant text-lg mb-8">
            Thảo luận và phân tích của cộng đồng về nhân vật Pierrot trong The Freak Circus.
          </p>

          <UnverifiedBanner level="medium" />

          <div className="space-y-12 mt-8">
            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                Pierrot là ai?
              </h2>
              <p className="text-on-surface-variant text-sm mb-4">
                Pierrot là một trong hai nhân vật chính của The Freak Circus, được giới thiệu
                ở Day 1 với hình ảnh câm lặng và u sầu. Anh ta được mô tả là nhân vật
                «yandere» — ám ảnh và chiếm hữu đối với nhân vật của người chơi. Đối thủ
                của anh ta là Harlequin, và mâu thuẫn giữa hai người được giải thích qua
                truyền thuyết Columbina ở Day 2.
              </p>
              <p className="text-on-surface-variant text-sm">
                Đây là những sự thật đã xác minh từ các nguồn chính thức và các video chơi game trên YouTube.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                Đặc điểm nhân vật đã xác minh
              </h2>
              <ul className="space-y-3 text-on-surface-variant text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Tính cách yandere — ám ảnh, chiếm hữu, ban đầu dịu dàng</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Mâu thuẫn với Harlequin được thúc đẩy bởi truyền thuyết Columbina</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Được giới thiệu ở Day 1; câu chuyện sâu hơn trong các tuyến lều ở Day 2</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Một trong hai tuyến nhân vật chính (cùng với Harlequin)</span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                Các thuyết của cộng đồng (chưa xác minh)
              </h2>
              <div className="glass-card p-6 border-l-4 border-l-yellow-500">
                <p className="text-on-surface/60 text-sm mb-4">
                  Những nội dung sau đây là suy đoán của cộng đồng CHƯA được xác minh:
                </p>
                <ul className="space-y-3 text-on-surface/50 text-sm">
                  <li>• Một số người chơi báo cáo rằng thoại của Pierrot thay đổi sau nhiều lần chơi lại, gợi ý về khả năng «nhận biết việc chơi lại» — nhưng chưa có bộ đếm ẩn hay cơ chế ghi nhớ nào được xác minh độc lập</li>
                  <li>• Các thành viên cộng đồng suy đoán về các cơ chế «loop» (lặp lại) trong đó game theo dõi hành vi của người chơi qua các bản save — điều này vẫn chưa được xác minh</li>
                  <li>• Các tuyên bố về offset cụ thể của file save (ví dụ: «0x4A20») và hành vi riêng theo từng bản build là những báo cáo chưa được xác nhận từ cộng đồng</li>
                  <li>• Chưa biết Pierrot có kết thúc «thật» hay lối đi bí mật hay không</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl text-on-surface/40 uppercase tracking-widest mb-4">
                Nguồn
              </h2>
              <div className="text-on-surface/40 text-xs space-y-1">

                <p>• Các video chơi game trên YouTube — nội dung Day 1 &amp; 2</p>
                <p>• Xác minh lần cuối: tháng 8 năm 2026</p>
              </div>
            </section>
          </div>

          <div className="mt-12 flex gap-4">
            <Link href="/vi/theories" className="font-mono text-xs text-primary uppercase hover:underline">
              ← Quay lại Thuyết
            </Link>
            <Link href="/vi/characters/pierrot" className="font-mono text-xs text-secondary uppercase hover:underline">
              Nhân vật Pierrot →
            </Link>
          </div>

          <div className="border border-dark-border p-5 mt-12 flex flex-col md:flex-row md:items-center gap-4 justify-between">
            <p className="text-faint-paper text-xs leading-relaxed">
              {VI_FOOTER_NOTE} Rà soát lần cuối: 8 tháng 12 năm 2026.
            </p>
            <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
              <Link href="/vi/" className="text-circus-red hover:opacity-80">
                ← QUAY VỀ TRANG CHỦ TIẾNG VIỆT /VI/
              </Link>
              <Link href="/theories/pierrot-remembers-routes" className="text-faint-paper hover:text-paper">
                ENGLISH VERSION →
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
