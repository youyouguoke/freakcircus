import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import QuickPeek from "@/components/QuickPeek";
import { VI_FOOTER_NOTE } from "@/i18n/vi";
import {
  CURRENT_VERSION,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  ITCH_IO_URL,
  LAST_VERIFIED_LABEL,
  PLAYTIME_VALUE,
  RELEASED_DAYS,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Chơi The Freak Circus ở đâu — Nguồn chính thức trên itch.io | Freak Circus Hub",
  description:
    "Chơi The Freak Circus qua nguồn chính thức trên itch.io. Bản build hiện tại, nền tảng, trạng thái nội dung, lưu ý an toàn và hướng dẫn bắt đầu cẩn thận với spoiler.",
  keywords: [
    "The Freak Circus",
    "chơi trực tuyến",
    "nguồn chính thức",
    "itch.io",
    "visual novel kinh dị",
    "game trình duyệt",
  ],
  openGraph: {
    title: "Chơi The Freak Circus ở đâu — Nguồn chính thức trên itch.io",
    description:
      "Bản build hiện tại, nền tảng, trạng thái nội dung, lưu ý an toàn và hướng dẫn bắt đầu cho The Freak Circus.",
    type: "website",
    url: "https://freak-circus.com/vi/play-online",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Chơi The Freak Circus ở đâu — Nguồn chính thức trên itch.io",
    description: "Bản build hiện tại, nền tảng, trạng thái nội dung và lưu ý an toàn.",
  },
  alternates: {
    canonical: "https://freak-circus.com/vi/play-online",
  },
};

export default function ViPlayOnline() {
  return (
    <main className="min-h-screen">
      <Navigation />

      <section className="bg-surface min-h-[60vh] flex flex-col justify-center py-16 px-4 md:px-16 relative overflow-hidden">
        <div className="max-w-4xl mx-auto w-full relative z-10">
          <div className="font-[JetBrains_Mono] text-xs text-primary mb-4 uppercase tracking-widest">
            {CURRENT_VERSION} | Xác minh lần cuối: {LAST_VERIFIED_LABEL}
          </div>
          <h1 className="font-[Creepster] text-5xl md:text-7xl text-primary mb-6 leading-none">
            Chơi The Freak Circus trực tuyến
          </h1>
          <p className="text-on-surface-variant text-lg max-w-2xl mb-8">
            Trải nghiệm bản demo chính thức ngay trong trình duyệt của bạn. Không cần tải xuống. Xếp hạng 18+ vì kinh dị tâm lý và nội dung gây ám ảnh.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href={ITCH_IO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-4 bg-primary text-surface font-[JetBrains_Mono] text-sm uppercase hover:bg-primary/90 transition-colors"
            >
              Chơi bản demo chính thức →
            </a>
            <Link
              href="/vi/download"
              className="inline-block px-8 py-4 border border-primary text-primary font-[JetBrains_Mono] text-sm uppercase hover:bg-primary hover:text-surface transition-colors"
            >
              Tải game
            </Link>
            <Link
              href="/vi/android-installation"
              className="inline-block px-8 py-4 border border-primary text-primary font-[JetBrains_Mono] text-sm uppercase hover:bg-primary hover:text-surface transition-colors"
            >
              Cài đặt Android
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            Về trò chơi
          </h2>
          <p className="text-on-surface-variant text-sm leading-relaxed mb-4">
            The Freak Circus là một visual novel kinh dị tâm lý 18+ che giấu nhiều hơn những gì nó hé lộ. Nội dung đã phát hành hiện bao gồm {RELEASED_DAYS.join(" và ")}; Day 3 đang được lên kế hoạch. Game dùng các cảnh dẫn dắt bởi lựa chọn, và các báo cáo từ cộng đồng gợi ý một số hành vi nhận biết lượt chơi lại — nhưng các cơ chế kỹ thuật cụ thể vẫn chưa được xác minh.
          </p>
          <p className="text-on-surface-variant text-sm leading-relaxed mb-4">
            Bản build hiện tại được xếp hạng 18+ vì các chủ đề dành cho người lớn, bao gồm kinh dị tâm lý và nội dung gây ám ảnh. Cấu trúc route vẫn đang được ghi chép; hãy xem các khẳng định cụ thể về việc hoàn thành route là báo cáo từ cộng đồng, trừ khi được xác nhận trên trang hướng dẫn tương ứng.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
            <div className="bg-surface-container border border-outline/20 p-4 text-center">
              <div className="font-[Creepster] text-2xl text-primary">Miễn phí</div>
              <div className="font-[JetBrains_Mono] text-xs text-on-surface-variant">Giá</div>
            </div>
            <div className="bg-surface-container border border-outline/20 p-4 text-center">
              <div className="font-[Creepster] text-2xl text-primary">{PLAYTIME_VALUE}</div>
              <div className="font-[JetBrains_Mono] text-xs text-on-surface-variant">Độ dài demo (cộng đồng)</div>
            </div>
            <div className="bg-surface-container border border-outline/20 p-4 text-center">
              <div className="font-[Creepster] text-2xl text-primary">Trình duyệt</div>
              <div className="font-[JetBrains_Mono] text-xs text-on-surface-variant">Nền tảng</div>
            </div>
            <div className="bg-surface-container border border-outline/20 p-4 text-center">
              <div className="font-[Creepster] text-2xl text-primary">18+</div>
              <div className="font-[JetBrains_Mono] text-xs text-on-surface-variant">Xếp hạng</div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            Cách chơi
          </h2>
          <div className="space-y-6">
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">
                1. Chọn route của bạn
              </h3>
              <p className="text-on-surface-variant text-sm">
                Hãy bắt đầu với route của Pierrot — đây là route dễ tiếp cận nhất cho người mới chơi và giới thiệu các cơ chế cốt lõi, gồm hệ thống lựa chọn hội thoại và cơ chế comfort/confess (an ủi/thú nhận). Bản demo cũng cho phép truy cập một phần route của Harlequin.
              </p>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">
                2. Đưa ra các lựa chọn hội thoại
              </h3>
              <p className="text-on-surface-variant text-sm">
                Game đưa ra các lựa chọn hội thoại ảnh hưởng đến quan hệ giữa các nhân vật và kết cục của route. Một số lựa chọn chỉ xuất hiện sau nhiều lượt chơi. Game có vẻ theo dõi lịch sử chơi, nhưng các chi tiết kỹ thuật cụ thể chưa được xác minh độc lập.
              </p>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">
                3. Khám phá nội dung ẩn
              </h3>
              <p className="text-on-surface-variant text-sm">
                The Freak Circus tưởng thưởng cho những lượt chơi lại. Các báo cáo từ cộng đồng gợi ý rằng các nhân vật có thể nhắc đến các lựa chọn trước đó. Bản demo chứa nội dung Day 1 và Day 2, với {ENDINGS_CONFIRMED} kết thúc được xác nhận.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            Điều khiển
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-3">
                Bàn phím
              </h3>
              <div className="space-y-2 text-sm text-on-surface-variant">
                <div className="flex justify-between">
                  <span>Chuyển văn bản tiếp</span>
                  <span className="font-[JetBrains_Mono] text-primary">Space / Enter</span>
                </div>
                <div className="flex justify-between">
                  <span>Đưa ra lựa chọn</span>
                  <span className="font-[JetBrains_Mono] text-primary">1 / 2 / 3 / 4</span>
                </div>
                <div className="flex justify-between">
                  <span>Chế độ tự động</span>
                  <span className="font-[JetBrains_Mono] text-primary">A</span>
                </div>
                <div className="flex justify-between">
                  <span>Chế độ bỏ qua</span>
                  <span className="font-[JetBrains_Mono] text-primary">Ctrl</span>
                </div>
                <div className="flex justify-between">
                  <span>Lưu / Tải</span>
                  <span className="font-[JetBrains_Mono] text-primary">S / L</span>
                </div>
              </div>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-3">
                Chuột / Cảm ứng
              </h3>
              <div className="space-y-2 text-sm text-on-surface-variant">
                <div className="flex justify-between">
                  <span>Chuyển văn bản tiếp</span>
                  <span className="font-[JetBrains_Mono] text-primary">Nhấp / Chạm</span>
                </div>
                <div className="flex justify-between">
                  <span>Đưa ra lựa chọn</span>
                  <span className="font-[JetBrains_Mono] text-primary">Nhấp vào lựa chọn</span>
                </div>
                <div className="flex justify-between">
                  <span>Mở menu</span>
                  <span className="font-[JetBrains_Mono] text-primary">Nhấp chuột phải</span>
                </div>
                <div className="flex justify-between">
                  <span>Cuộn lịch sử hội thoại</span>
                  <span className="font-[JetBrains_Mono] text-primary">Con lăn chuột</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            Độ dài bản demo
          </h2>
          <p className="text-on-surface-variant text-sm leading-relaxed mb-6">
            Ngưởi chơi trong cộng đồng báo cáo khoảng {PLAYTIME_VALUE} cho {RELEASED_DAYS.join(" và ")} cộng lại. Bản build hiện tại có {ENDINGS_CONFIRMED} kết thúc được xác nhận (&quot;Missing&quot;). Nhà phát triển đã liệt kê {ENDINGS_PLANNED} kết thúc theo kế hoạch, nhưng chúng chưa được triển khai.
          </p>
          <div className="bg-surface-container border border-outline/20 p-6">
            <div className="font-[JetBrains_Mono] text-xs text-primary mb-2">NỘI DUNG DEMO</div>
            <ul className="space-y-2 text-sm text-on-surface-variant">
              <li>• Nội dung Day 1 và Day 2</li>
              <li>• Route của Pierrot và Harlequin</li>
              <li>• {ENDINGS_CONFIRMED} kết thúc được xác nhận (&quot;Missing&quot;)</li>
              <li>• Truyền thuyết Columbina (cốt truyện nền, không thể chơi)</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            Chơi hoặc tải xuống
          </h2>
          <p className="text-on-surface-variant text-sm mb-8">
            Chọn cách bạn muốn trải nghiệm bản demo. Phiên bản trình duyệt chạy ngay lập tức, còn phiên bản tải xuống hỗ trợ chơi ngoại tuyến trên PC, Mac, Linux và Android. Cả hai chỉ có qua kênh itch.io chính thức: không tồn tại bản mirror bên thứ ba, và bất kỳ trang web nào mạo danh cung cấp &quot;bản đầy đủ&quot; hoặc APK bên thứ ba đều có thể chứa build lỗi thởi, đã bị chỉnh sửa hoặc malware.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">
                Chơi trên trình duyệt
              </h3>
              <p className="text-on-surface-variant text-sm mb-4">
                Không cần tải xuống. Tiến trình của bạn được lưu tự động trong trình duyệt.
              </p>
              <a
                href={ITCH_IO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary font-[JetBrains_Mono] text-xs uppercase hover:underline"
              >
                Chơi trực tuyến →
              </a>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">
                Tải xuống
              </h3>
              <p className="text-on-surface-variant text-sm mb-4">
                Lấy bản demo cho Windows, macOS hoặc Linux trên trang itch.io chính thức.
              </p>
              <Link href="/vi/download" className="text-primary font-[JetBrains_Mono] text-xs uppercase hover:underline">
                Hướng dẫn tải xuống →
              </Link>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">
                Android
              </h3>
              <p className="text-on-surface-variant text-sm mb-4">
                Cài đặt APK trên Android. Bao gồm thiết lập từng bước và các sự cố đã biết.
              </p>
              <Link href="/vi/android-installation" className="text-primary font-[JetBrains_Mono] text-xs uppercase hover:underline">
                Cài đặt trên Android →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            Hướng dẫn liên quan
          </h2>
          <p className="text-on-surface-variant text-sm mb-8">
            Sau khi chơi bản demo, hãy khám phá các hướng dẫn này để tìm nội dung ẩn và chuẩn bị cho trải nghiệm đầy đủ.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">
                Kết thúc
              </h3>
              <p className="text-on-surface-variant text-sm mb-4">
                Tất cả các kết thúc được xác nhận kèm điều kiện mở khóa. Bản demo chứa các bản xem trước của những kết thúc sẽ mở hoàn toàn trong phiên bản hoàn chỉnh.
              </p>
              <Link href="/vi/endings" className="text-primary font-[JetBrains_Mono] text-xs uppercase hover:underline">
                Xem các kết thúc →
              </Link>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">
                Nhân vật
              </h3>
              <p className="text-on-surface-variant text-sm mb-4">
                Gặp gỡ 5 nhân vật chính: Pierrot, Harlequin, The Doctor, Jester và Ticket Taker. Columbina là nhân vật đã chết trong cốt truyện nền.
              </p>
              <Link href="/vi/characters" className="text-primary font-[JetBrains_Mono] text-xs uppercase hover:underline">
                Khám phá nhân vật →
              </Link>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">
                Walkthrough
              </h3>
              <p className="text-on-surface-variant text-sm mb-4">
                Hướng dẫn route từng bước cho từng nhân vật. Căn chỉnh hoàn hảo, vị trí các điểm kích hoạt ẩn và bản đồ lựa chọn.
              </p>
              <Link href="/vi/walkthroughs" className="text-primary font-[JetBrains_Mono] text-xs uppercase hover:underline">
                Xem walkthrough →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">
            Sẵn sàng bước vào rạp xiếc?
          </h2>
          <p className="text-on-surface-variant text-sm mb-8 max-w-2xl mx-auto">
            Bản demo miễn phí và chạy trực tiếp trong trình duyệt của bạn. Không cần tài khoản. Tiến trình của bạn được lưu tự động. Chỉ chơi qua kênh itch.io chính thức.
          </p>
          <a
            href={ITCH_IO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-4 bg-primary text-surface font-[JetBrains_Mono] text-sm uppercase hover:bg-primary/90 transition-colors"
          >
            Chơi bản demo chính thức →
          </a>
        </div>
      </section>

      <section className="bg-surface py-10 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto border border-outline/20 bg-surface-container p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-on-surface-variant text-xs leading-relaxed">
            {VI_FOOTER_NOTE} Rà soát lần cuối: 8 tháng 12 năm 2026.
          </p>
          <div className="flex gap-5 font-[JetBrains_Mono] text-xs uppercase tracking-widest">
            <Link href="/vi/" className="text-primary hover:opacity-80">
              ← QUAY VỀ TRANG CHỦ TIẾNG VIỆT /VI/
            </Link>
            <Link href="/play-online" className="text-on-surface-variant hover:text-primary">
              ENGLISH VERSION
            </Link>
          </div>
        </div>
      </section>

      <QuickPeek theme="surface" />

      <ContinueExploring lang="vi" />
      <Footer />
    </main>
  );
}
