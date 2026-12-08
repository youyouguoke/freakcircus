import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import UnverifiedBanner from "@/components/UnverifiedBanner";
import { VI_FOOTER_NOTE } from "@/i18n/vi";
import ContinueExploring from "@/components/ContinueExploring";
import {
  CURRENT_VERSION,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  HARLEQUIN_ARCHETYPE,
  HARLEQUIN_DESCRIPTION,
  LAST_VERIFIED_LABEL,
  PLANNED_ENDINGS_LIST,
  RELEASED_DAYS_LABEL,
} from "@/lib/site-facts";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Hướng dẫn tuyến Harlequin — Walkthrough cộng đồng | The Freak Circus Tiếng Việt",
  description:
    "Hướng dẫn cộng đồng về tuyến của Harlequin trong The Freak Circus. Bao gồm phần ra mắt ở Day 1, kết thúc tệ đã được xác nhận “Missing” và những gì cộng đồng đã khám phá về câu chuyện của Harlequin.",
  keywords: [
    "tuyến Harlequin",
    "walkthrough Harlequin",
    "The Freak Circus Harlequin",
    "kết thúc Missing",
  ],
  alternates: {
    canonical: "https://freak-circus.com/vi/walkthroughs/harlequin-true-route",
  },
  openGraph: {
    title: "Hướng dẫn tuyến Harlequin — Walkthrough cộng đồng | The Freak Circus Tiếng Việt",
    description:
      "Hướng dẫn cộng đồng về tuyến của Harlequin trong The Freak Circus. Bao gồm phần ra mắt ở Day 1, kết thúc tệ “Missing” và những gì cộng đồng đã khám phá về câu chuyện của Harlequin.",
    type: "website",
    url: "https://freak-circus.com/vi/walkthroughs/harlequin-true-route",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hướng dẫn tuyến Harlequin — Walkthrough cộng đồng | The Freak Circus Tiếng Việt",
    description:
      "Hướng dẫn cộng đồng về tuyến của Harlequin trong The Freak Circus. Bao gồm Day 1, kết thúc tệ “Missing” và các khám phá của cộng đồng.",
  },
};

export default function ViHarlequinRoutePage() {
  return (
    <main className="min-h-screen bg-surface">
      <Navigation />
      <article className="py-16 px-4 md:px-16">
        <div className="max-w-4xl mx-auto">
          <div className="font-mono text-xs text-on-surface-variant mb-4">
            ROUTE_GUIDE // HARLEQUIN
          </div>
          <h1 className="font-display text-4xl md:text-6xl text-primary mb-4 uppercase">
            Tuyến Harlequin
          </h1>
          <p className="text-on-surface-variant text-lg mb-4">
            Đối thủ quyến rũ — đối thủ trên sân khấu của Pierrot, ra mắt ở Day 1.
            Nơi diễn ra kết thúc tệ đã được xác nhận “Missing”.
          </p>
          <p className="text-on-surface-variant text-sm mb-8 border-l-2 border-l-primary pl-4">
            Build hiện tại: {CURRENT_VERSION} — có sẵn {RELEASED_DAYS_LABEL}; Day 3 đang được lên kế hoạch.
            Build hiện tại có {ENDINGS_CONFIRMED} kết thúc đã được xác nhận (“Missing”); nhà phát triển đã liệt kê{" "}
            {ENDINGS_PLANNED} kết thúc dự kiến trên itch.io, nhưng chưa có kết thúc nào được triển khai. Không tồn
            tại “tuyến thật” hay kết thúc thật trong {CURRENT_VERSION}: kết thúc riêng của Harlequin được nhà phát triển
            liệt kê là ĐANG DỰ KIẾN (một trong {ENDINGS_PLANNED} kết thúc dự kiến:{" "}
            {PLANNED_ENDINGS_LIST.join(", ")}), và chưa kết thúc nào được triển khai trong build hiện tại. Kết thúc
            duy nhất tồn tại là “Missing”, một kết thúc tệ ở Day 1.
          </p>

          <UnverifiedBanner level="medium" />

          <div className="space-y-12 mt-8">
            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Tổng quan</h2>
              <p className="text-on-surface-variant text-sm">
                Harlequin ra mắt ở Day 1 với tư cách đối thủ của Pierrot. {HARLEQUIN_DESCRIPTION}
                {" "}Truyền thuyết về Columbina ở Day 2 làm sáng tỏ bối cảnh cuộc xung đột giữa anh và
                Pierrot. Lưu ý: “Missing” là một kết thúc ở Day 1 — nó được liên kết với tuyến
                của Harlequin trong sổ đăng ký kết thúc, nhưng nó được kích hoạt ở cuộc đối đầu mở đầu
                của Day 1, trước khi các tuyến tách nhau.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Những gì chúng ta biết (Đã xác nhận)</h2>
              <ul className="space-y-3 text-on-surface-variant text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Harlequin là một trong hai nhân vật chính, ra mắt ở Day 1 ({HARLEQUIN_ARCHETYPE})</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>{HARLEQUIN_DESCRIPTION}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>“Missing” là kết thúc đã được xác nhận thứ {ENDINGS_CONFIRMED} — một kết thúc tệ ở Day 1 được liên kết với tuyến của Harlequin trong sổ đăng ký kết thúc</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>“Missing” được kích hoạt khi chọn “Do nothing” (không làm gì) ở cuộc đối đầu mở đầu của Day 1 (devlog chính thức + hai walkthrough độc lập)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Trang itch.io chính thức liệt kê {ENDINGS_PLANNED} kết thúc dự kiến — bao gồm kết thúc của Harlequin — và chưa có kết thúc nào được triển khai trong {CURRENT_VERSION}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Truyền thuyết về Columbina ở Day 2 tiết lộ bối cảnh cuộc xung đột giữa anh và Pierrot</span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">“Missing” — kết thúc tệ đã được xác nhận</h2>
              <div className="glass-card p-6 border-l-4 border-l-green-500">
                <h3 className="font-display text-lg text-on-surface mb-2">Kết thúc: “Missing”</h3>
                <div className="space-y-3 text-on-surface/60 text-sm">
                  <p>
                    <strong>Trạng thái:</strong> <span className="text-green-500">ĐÃ XÁC NHẬN</span> — kết thúc
                    duy nhất được triển khai trong build hiện tại ({ENDINGS_CONFIRMED} trong số{" "}
                    {ENDINGS_CONFIRMED + ENDINGS_PLANNED} kết thúc đã lên kế hoạch).
                  </p>
                  <p>
                    <strong>Loại:</strong> kết thúc tệ, Day 1.
                  </p>
                  <p>
                    <strong>Cách đạt được:</strong> chọn “Do nothing” (không làm gì) ở cuộc đối đầu
                    mở đầu của Day 1. Kết thúc kết thúc tại rạp xiếc; Doctor, Jester và Ticket Taker
                    xuất hiện trong đó — được xác nhận qua devlog “Almost there!” của nhà phát triển
                    trước Day 2, và được chứng thực bởi hai walkthrough của fan độc lập.
                  </p>
                  <p>
                    <strong>Nguồn:</strong> trang itch.io chính thức (“1 bad ending”) · devlog
                    &quot;Almost there!&quot; (tháng 11 năm 2025) · các walkthrough Day 1 độc lập.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Báo cáo từ cộng đồng (Chưa xác minh)</h2>
              <div className="glass-card p-6 border-l-4 border-l-yellow-500">
                <p className="text-on-surface/60 text-sm mb-4">
                  Những chi tiết sau đây do các thành viên cộng đồng báo cáo (◐ CỘNG ĐỒNG BÁO CÁO)
                  nhưng chưa được xác minh với nguồn chính thức hoặc build hiện tại. Hãy xem chúng
                  như những manh mối, không phải sự thật:
                </p>
                <ul className="space-y-2 text-on-surface/50 text-sm">
                  <li>◐ Ngườii chơi báo cáo các lựa chọn hội thoại kiểu tấn công (aggressive) và hài hước (comedic) trong các cảnh của Harlequin</li>
                  <li>◐ Một số ngườii chơi mô tả hệ thống lựa chọn “hài kịch vs tấn công” — không có nguồn chính thức nào xác nhận cơ chế này</li>
                  <li>◐ Các cảnh trong lều trại có Harlequin ở Day 2 được mô tả trong các playthrough của cộng đồng</li>
                  <li>◐ Chưa rõ kết thúc ĐANG DỰ KIẾN của Harlequin có dữ liệu kích hoạt nào trong build hiện tại hay không</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Mẹo</h2>
              <div className="glass-card p-6">
                <ul className="space-y-3 text-on-surface/60 text-sm">
                  <li>• Lưu game trước cuộc đối đầu mở đầu của Day 1 — chọn “không làm gì” ở đó sẽ dẫn đến kết thúc tệ “Missing”</li>
                  <li>• Day 1 và Day 2 đã ra mắt; Day 3 (và tất cả các kết thúc dự kiến, bao gồm cả của Harlequin) chưa ra mắt — không walkthrough nào có thể mở khóa chúng trong {CURRENT_VERSION}</li>
                  <li>• Để tránh “Missing” trong lượt chơi đầu tiên, hãy tham gia vào cuộc đối đầu thay vì không làm gì</li>
                  <li>◐ Báo cáo cộng đồng: lưu game trước các lựa chọn hội thoại quan trọng của Harlequin, phòng khi các biến thể cảnh có vai trò sau này — chưa xác minh</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Nguồn</h2>
              <div className="text-on-surface/40 text-xs space-y-1">
                <p>• Trang itch.io chính thức (Garula) — “1 bad ending”, {ENDINGS_PLANNED} kết thúc dự kiến</p>
                <p>• Devlog &quot;Almost there!&quot; (tháng 11 năm 2025) — “Missing” có trước Day 2; Doctor, Jester và Ticket Taker xuất hiện trong đó</p>
                <p>• Hai walkthrough của fan độc lập — chứng thực cách kích hoạt “do nothing”</p>
                <p>• Xác minh lần cuối: {LAST_VERIFIED_LABEL}</p>
              </div>
            </section>
          </div>

          <div className="mt-12 flex gap-4">
            <Link href="/vi/walkthroughs" className="font-mono text-xs text-primary uppercase hover:underline">
              ← Trung tâm walkthrough
            </Link>
            <Link href="/vi/characters/harlequin" className="font-mono text-xs text-secondary uppercase hover:underline">
              Nhân vật Harlequin →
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
              <Link href="/walkthroughs/harlequin-true-route" className="text-faint-paper hover:text-paper">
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
