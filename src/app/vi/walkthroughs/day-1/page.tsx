import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import { VI_FOOTER_NOTE } from "@/i18n/vi";
import {
  CURRENT_VERSION,
  ENDING_REGISTRY,
  ITCH_IO_URL,
  RELEASED_DAYS_LABEL,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

const MISSING_ENDING = ENDING_REGISTRY.find((e) => e.id === "missing");

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Walkthrough Day 1 | Freak Circus — Gặp Pierrot, quán café và rạp xiếc",
  description:
    "Walkthrough Day 1 của The Freak Circus: lần gặp đầu tiên với Pierrot trên đường phố, cảnh ở quán café, vào rạp xiếc và kết thúc Day 1. Dựa trên nguồn chính thức và báo cáo của cộng đồng.",
  keywords: [
    "The Freak Circus Day 1",
    "walkthrough Day 1",
    "gặp Pierrot",
    "cảnh quán café",
    "vào rạp xiếc",
    "hướng dẫn ngày đầu tiên",
  ],
  openGraph: {
    title: "Walkthrough Day 1 | Freak Circus — Gặp Pierrot, quán café và rạp xiếc",
    description:
      "Walkthrough Day 1 của The Freak Circus: lần gặp đầu tiên với Pierrot trên đường phố, cảnh ở quán café, vào rạp xiếc.",
    type: "article",
    url: "https://freak-circus.com/vi/walkthroughs/day-1",
    siteName: "Freak Circus Hub",
  },
  alternates: {
    canonical: "https://freak-circus.com/vi/walkthroughs/day-1",
  },
};

export default function ViDay1Page() {
  return (
    <main className="min-h-screen bg-surface">
      <Navigation />

      {/* Hero */}
      <section className="bg-surface min-h-[50vh] flex flex-col justify-center pt-8 pb-16 px-4 md:px-16 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-surface" />
        </div>
        <div className="max-w-4xl mx-auto w-full relative z-10">
          <div className="flex flex-wrap gap-3 mb-6">
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">
              MỘT PHẦN ĐÃ XÁC MINH
            </span>
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">
              WALKTHROUGH
            </span>
          </div>
          <h1 className="font-[Creepster] text-4xl md:text-6xl text-primary mb-6">
            Walkthrough Day 1
          </h1>
          <p className="text-on-surface-variant text-lg max-w-2xl mb-8">
            Day 1 của The Freak Circus — lần gặp đầu tiên của người chơi với Pierrot, cảnh ở quán café và khởi đầu cơn ám ảnh của anh ta. Dựa trên mô tả chính thức trên itch.io và các báo cáo của cộng đồng.
          </p>
          <div className="bg-surface-container border-2 border-primary/40 p-6 max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="font-[JetBrains_Mono] text-xs text-primary">TRẢ LỜI NHANH</span>
            </div>
            <p className="text-foreground text-lg font-bold mb-2">
              Day 1 xoay quanh việc gặp Pierrot — và nó có một kết thúc đã được xác nhận: «Missing».
            </p>
            <p className="text-on-surface-variant text-sm mb-2">
              Cốt lõi của Day 1 là lần gặp đầu tiên của người chơi với Pierrot trên đường đến chỗ làm — mô tả chính thức trên itch.io xác nhận đây chính là lúc cơn ám ảnh của anh ta bắt đầu. Theo sổ đăng ký các kết thúc của site, kết thúc Day 1 duy nhất đã được xác nhận là kết thúc xấu «Missing», được kích hoạt bằng cách chọn «do nothing» (không làm gì) ở màn đối đầu mở đầu.
            </p>
            <p className="text-on-surface-variant text-xs">
              Phiên bản hiện tại: {CURRENT_VERSION} — đã phát hành {RELEASED_DAYS_LABEL}; Day 3 đang được lên kế hoạch.
              Để biết trạng thái Day 3, hãy xem{" "}
              <Link href="/vi/day-3" className="text-primary hover:underline">
                trang theo dõi phát hành Day 3
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      {/* Verification Sources */}
      <section className="bg-surface py-8 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <p className="text-on-surface-variant text-xs leading-relaxed">
            <strong>Nguồn:</strong> {ITCH_IO_URL} (trang itch.io chính thức) · Devlog chính thức &quot;Almost there!&quot; (tháng 11 năm 2025) · Hai walkthrough độc lập của cộng đồng mô tả cách kích hoạt «Missing» · Nhiều báo cáo độc lập của người chơi. Lần xác minh gần nhất: tháng 11 năm 2026, đối chiếu với sổ dữ kiện của site (nguồn được kiểm tra ngày 2026-09-18).
          </p>
          <p className="text-on-surface-variant text-xs leading-relaxed mt-2">
            Cốt lõi Day 1 (gặp Pierrot trên đường đến chỗ làm, cơn ám ảnh của anh ta bắt đầu, Harlequin với vai «đối thủ sân khấu») được xác nhận bởi mô tả chính thức trên itch.io. Kết thúc «Missing» và cách kích hoạt «do nothing» được xác nhận bởi devlog chính thức cùng hai walkthrough độc lập của cộng đồng. Tất cả chi tiết cảnh và lựa chọn hội thoại còn lại đều đến từ báo cáo của cộng đồng và chưa được xác minh trong file game.
          </p>
        </div>
      </section>

      {/* Verified Core */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">
            ✓ ĐÃ XÁC NHẬN — Cốt lõi chính thức
          </h2>
          <div className="bg-surface-container border border-primary/20 p-6 mb-6">
            <h3 className="font-[JetBrains_Mono] text-xs text-primary uppercase tracking-wider mb-3">
              Mô tả chính thức trên itch.io
            </h3>
            <blockquote className="text-on-surface-variant text-sm leading-relaxed border-l-2 border-primary/40 pl-4 mb-4">
              &quot;You work at a café, and one day, on your way to work, fate leads you to cross paths with Pierrot. That&apos;s when his obsession begins. But he&apos;s not alone, his stage rival decides to join the game...&quot;
            </blockquote>
            <p className="text-on-surface-variant text-sm leading-relaxed border-l-2 border-primary/40 pl-4 mb-4">
              Bản dịch: «Bạn làm việc ở một quán café, và một ngày, trên đường đến chỗ làm, số phận khiến bạn gặp Pierrot. Đó là lúc cơn ám ảnh của anh ta bắt đầu. Nhưng anh ta không một mình: đối thủ sân khấu của anh ta quyết định tham gia vào cuộc chơi…»
            </p>
            <p className="text-on-surface-variant text-xs">
              Nguồn: {ITCH_IO_URL}
            </p>
          </div>
          <div className="bg-surface-container border border-primary/20 p-6">
            <h3 className="font-[JetBrains_Mono] text-xs text-primary uppercase tracking-wider mb-3">
              Devlog chính thức — kết thúc «Missing»
            </h3>
            <blockquote className="text-on-surface-variant text-sm leading-relaxed border-l-2 border-primary/40 pl-4 mb-4">
              &quot;Alongside Pierrot and Harlequin, this update will properly introduce you to Ticket Taker, Jester, and the Doctor — you probably remember them from the &apos;Missing&apos; bad end.&quot;
            </blockquote>
            <p className="text-on-surface-variant text-sm leading-relaxed border-l-2 border-primary/40 pl-4 mb-4">
              Bản dịch: «Cùng với Pierrot và Harlequin, bản cập nhật này sẽ giới thiệu đúng nghĩa đến bạn Ticket Taker, Jester và Doctor — có lẽ bạn còn nhớ họ từ kết thúc xấu &apos;Missing&apos;.»
            </p>
            <p className="text-on-surface-variant text-xs mb-3">
              Nguồn: devlog chính thức &quot;Almost there!&quot; (Garula, tháng 11 năm 2025). Điều này cho thấy kết thúc xấu «Missing» có trước bản phát hành Day 2 — tức đây là một kết thúc của Day 1 — và rằng Ticket Taker, Jester và Doctor xuất hiện trong đó.
            </p>
            <p className="text-on-surface-variant text-sm">
              Cách kích hoạt: hai walkthrough độc lập của cộng đồng mô tả màn đối đầu mở đầu của Day 1, nơi chọn «do nothing» (không làm gì) dẫn đến kết thúc «Missing» (trạng thái theo sổ đăng ký kết thúc: {MISSING_ENDING?.status}).
            </p>
          </div>
          <div className="mt-6 space-y-2 text-on-surface-variant text-sm">
            <p><strong>Dữ kiện đã xác nhận:</strong></p>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li>Cốt lõi Day 1 = người chơi gặp Pierrot trên đường đến chỗ làm và cơn ám ảnh của anh ta bắt đầu (mô tả chính thức trên itch.io)</li>
              <li>Harlequin xuất hiện với vai «đối thủ sân khấu» của Pierrot (mô tả chính thức trên itch.io)</li>
              <li>Kết thúc Day 1 duy nhất đã được xác nhận là kết thúc xấu «Missing», được kích hoạt bằng cách chọn «do nothing» ở màn đối đầu mở đầu (devlog chính thức + hai walkthrough của cộng đồng)</li>
              <li>Ticket Taker, Jester và Doctor xuất hiện trong kết thúc «Missing» (devlog chính thức); họ được giới thiệu chính thức với tư cách nhân vật trong bản cập nhật Day 2</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">
            Trình tự thời gian
          </h2>
          <p className="text-on-surface-variant text-sm mb-8">
            Thứ tự các cảnh dựa trên nhiều báo cáo độc lập của người chơi. Hội thoại cụ thể và ranh giới chính xác của từng cảnh có thể khác nhau.
          </p>
          <div className="relative pl-8 border-l border-outline/20 space-y-8">
            {[
              {
                time: "Buổi sáng",
                title: "Đường phố — Gặp Pierrot",
                desc: "Người chơi đang trên đường đến chỗ làm và gặp Pierrot — được xác nhận bởi mô tả chính thức trên itch.io. Các walkthrough của cộng đồng mô tả một màn đối đầu mở đầu kèm lựa chọn: người chơi chọn «do nothing» (không làm gì) tại đây sẽ kích hoạt kết thúc xấu «Missing».",
                status: "✓ Chính thức + ◐ Cộng đồng",
              },
              {
                time: "↓",
                title: "Quán café",
                desc: "Nếu người chơi đã giúp Pierrot, các báo cáo của cộng đồng mô tả anh ta đi theo họ đến quán café cho một cuộc tương tác ngắn. Các khẳng định về hội thoại cụ thể (ví dụ: anh ta không thể nói trong lúc biểu diễn) chưa được xác minh.",
                status: "◐ Báo cáo cộng đồng",
              },
              {
                time: "↓",
                title: "Nhà",
                desc: "Các báo cáo của cộng đồng mô tả người chơi đóng cửa quán café và về nhà, một bóng dáng (có thể là Pierrot) được thấy ngoài cửa sổ, rồi một đoạn mơ. Nội dung chính xác chưa được xác minh.",
                status: "◐ Báo cáo cộng đồng",
              },
              {
                time: "↓",
                title: "Cổng rạp xiếc",
                desc: "Người chơi đến rạp xiếc với một tấm vé. Các báo cáo của cộng đồng đặt Ticket Taker ở cổng để soát vé; devlog chính thức xác nhận Ticket Taker xuất hiện trong kết thúc xấu «Missing».",
                status: "◐ Báo cáo cộng đồng",
              },
              {
                time: "↓",
                title: "Các lều trại",
                desc: "Các báo cáo của cộng đồng mô tả người chơi khám phá các lều khác nhau, với các nhân vật và tuyến cốt truyện khác nhau.",
                status: "◐ Báo cáo cộng đồng",
              },
              {
                time: "↓",
                title: "Màn biểu diễn của Pierrot",
                desc: "Các báo cáo của cộng đồng mô tả người chơi xem Pierrot biểu diễn trong một trong các lều.",
                status: "◐ Báo cáo cộng đồng",
              },
              {
                time: "↓",
                title: "Điểm rẽ nhánh",
                desc: "Các báo cáo của cộng đồng mô tả việc nhận đồ ăn từ rạp xiếc như một điểm rẽ nhánh; cơ chế chính xác và các kết quả có thể xảy ra chưa được xác minh (xem mục Chưa xác minh bên dưới).",
                status: "◐ Báo cáo cộng đồng",
              },
              {
                time: "Ban đêm",
                title: "Kết thúc Day 1",
                desc: "Kết thúc Day 1 duy nhất đã được xác nhận là «Missing» (kết thúc xấu, được kích hoạt bằng cách chọn «do nothing» ở màn đối đầu mở đầu). Các báo cáo của cộng đồng mô tả những hướng kết thúc Day 1 khác, nhưng chưa có hướng nào khác được xác nhận chính thức.",
                status: "✓ Chính thức (Missing) / ◐ Cộng đồng (các hướng khác)",
              },
            ].map((step, i) => (
              <div key={i} className="relative">
                <div className="absolute -left-[37px] top-1 w-3 h-3 bg-primary rounded-full" />
                <span className="font-[JetBrains_Mono] text-xs text-primary uppercase tracking-widest block mb-1">
                  {step.time}
                </span>
                <h3 className="text-foreground text-sm font-bold mb-1">
                  {step.title}
                </h3>
                <p className="text-on-surface-variant text-sm mb-1">
                  {step.desc}
                </p>
                <span className="text-on-surface-variant text-xs">
                  Trạng thái: {step.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Characters */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">
            Các nhân vật xuất hiện ở Day 1
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              {
                name: "Pierrot",
                role: "Nhân vật trung tâm — nhân vật chính của Day 1",
                desc: "Lần gặp đầu tiên của người chơi với Pierrot là sự kiện trung tâm của Day 1. Cơn ám ảnh của anh ta bắt đầu tại đây.",
                href: "/vi/characters/pierrot",
                status: "✓ ĐÃ XÁC NHẬN",
              },
              {
                name: "Harlequin",
                role: "Đối thủ sân khấu của Pierrot",
                desc: "Xuất hiện với vai đối thủ của Pierrot. Mô tả chính thức đề cập rằng «đối thủ sân khấu của anh ta quyết định tham gia vào cuộc chơi».",
                href: "/vi/characters/harlequin",
                status: "✓ ĐÃ XÁC NHẬN",
              },
              {
                name: "Ticket Taker",
                role: "Xuất hiện trong kết thúc «Missing»; được báo cáo ở cổng rạp xiếc",
                desc: "Các báo cáo của cộng đồng đặt anh ta ở cổng rạp xiếc để soát vé. Devlog chính thức xác nhận anh ta xuất hiện trong kết thúc xấu «Missing» và được giới thiệu chính thức trong bản cập nhật Day 2.",
                href: "/vi/characters/ticket-taker",
                status: "◐ Báo cáo cộng đồng",
              },
            ].map((char) => (
              <Link
                key={char.name}
                href={char.href}
                className="archive-card group hover:border-circus-red/50 transition-colors"
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-[Epilogue] text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                    {char.name}
                  </h3>
                  <span className="font-[JetBrains_Mono] text-[10px] text-on-surface-variant px-2 py-0.5 border border-outline/20">
                    {char.status}
                  </span>
                </div>
                <p className="text-primary text-xs mb-2">{char.role}</p>
                <p className="text-on-surface-variant text-sm">{char.desc}</p>
              </Link>
            ))}
          </div>
          <div className="mt-6 bg-surface-container border border-outline/20 p-4">
            <p className="text-on-surface-variant text-sm">
              <strong>Ghi chú:</strong> theo devlog chính thức &quot;Almost there!&quot;, Doctor — cùng với Jester và Ticket Taker — xuất hiện trong kết thúc xấu «Missing» của Day 1, có trước bản phát hành Day 2. Bản cập nhật Day 2 giới thiệu chính thức cả ba nhân vật này. Xem <Link href="/vi/characters/doctor" className="text-primary hover:underline">trang nhân vật Doctor</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* Unverified */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">
            △ CHƯA XÁC MINH — Đang chờ xác nhận
          </h2>
          <div className="space-y-4">
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase tracking-wider mb-2">
                Các lựa chọn hội thoại cụ thể
              </h3>
              <p className="text-on-surface-variant text-sm">
                Các lựa chọn hội thoại chính xác (ví dụ: &quot;Ask / Ignore / Stay Silent&quot; — hỏi / phớt lờ / im lặng) và cơ chế flag cụ thể của chúng chưa được xác minh trong file game. Các báo cáo của cộng đồng mô tả hướng lựa chọn chung, nhưng văn bản chính xác và các hướng kết thúc chưa được xác nhận.
              </p>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase tracking-wider mb-2">
                Nội dung đoạn mơ
              </h3>
              <p className="text-on-surface-variant text-sm">
                Nhiều người chơi báo cáo một đoạn mơ sau cảnh ở nhà, nhưng nội dung chính xác và việc nó có thay đổi theo lựa chọn hay không vẫn chưa được xác minh.
              </p>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase tracking-wider mb-2">
                Chi tiết điểm rẽ nhánh đồ ăn
              </h3>
              <p className="text-on-surface-variant text-sm">
                Các báo cáo của cộng đồng đề cập việc nhận đồ ăn từ rạp xiếc như một điểm rẽ nhánh, nhưng cơ chế chính xác và tất cả các kết quả có thể xảy ra vẫn chưa được xác minh.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            Hướng dẫn liên quan
          </h2>
          <div className="flex flex-wrap gap-4">
            <Link href="/vi/characters/pierrot" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Nhân vật Pierrot →</Link>
            <Link href="/vi/characters/harlequin" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Nhân vật Harlequin →</Link>
            <Link href="/vi/characters/ticket-taker" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Ticket Taker →</Link>
            <Link href="/vi/walkthroughs/day-2" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Walkthrough Day 2 →</Link>
            <Link href="/vi/endings" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Tất cả kết thúc →</Link>
          </div>
        </div>
      </section>

      {/* Footer note */}
      <section className="bg-surface py-8 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-on-surface-variant text-xs leading-relaxed">
            {VI_FOOTER_NOTE} Rà soát lần cuối: 8 tháng 12 năm 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/vi/" className="text-primary hover:underline">
              ← QUAY LẠI TRANG CHỦ VI
            </Link>
            <Link href="/walkthroughs/day-1" className="text-on-surface-variant hover:underline">
              BẢN TIẾNG ANH
            </Link>
          </div>
        </div>
      </section>

      <ContinueExploring lang="vi" />
      <Footer />
    </main>
  );
}
