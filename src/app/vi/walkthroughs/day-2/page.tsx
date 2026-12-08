import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import { VI_FOOTER_NOTE } from "@/i18n/vi";
import {
  CURRENT_VERSION,
  DAY2_RELEASE_DATE,
  LAST_VERIFIED_LABEL,
  PLAYTIME_LABEL,
  RELEASED_DAYS_LABEL,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Hướng dẫn Day 2 | The Freak Circus — The Doctor, Jester & Nhân vật mới",
  description:
    "Hướng dẫn Day 2 của The Freak Circus. The Doctor, Jester và vai trò mở rộng của Ticket Taker. Nội dung các lều, cảnh Mirror Hall, màn kịch rối của lều tím và tiền truyện của Columbina.",
  keywords: [
    "The Freak Circus Day 2",
    "hướng dẫn Day 2",
    "The Doctor xuất hiện",
    "Jester xuất hiện",
    "lều tím",
    "tiền truyện Columbina",
    "Mirror Hall",
  ],
  openGraph: {
    title: "Hướng dẫn Day 2 | The Freak Circus — The Doctor, Jester & Nhân vật mới",
    description:
      "Hướng dẫn Day 2. The Doctor, Jester, mở rộng Ticket Taker. Nội dung các lều và tiền truyện của Columbina.",
    type: "article",
    url: "https://freak-circus.com/vi/walkthroughs/day-2",
    siteName: "Freak Circus Hub",
  },
  alternates: {
    canonical: "https://freak-circus.com/vi/walkthroughs/day-2",
  },
};

export default function ViDay2Page() {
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
              MỘT PHẦN ĐÃ XÁC NHẬN
            </span>
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">
              HƯỚNG DẪN
            </span>
          </div>
          <h1 className="font-[Creepster] text-4xl md:text-6xl text-primary mb-6">
            Hướng dẫn Day 2
          </h1>
          <p className="text-on-surface-variant text-lg max-w-2xl mb-8">
            Day 2 giới thiệu ba nhân vật mới — The Doctor, Jester và vai trò mở rộng của Ticket Taker. Nội dung do cộng đồng báo cáo bao gồm các cảnh trong lều, các lần xuất hiện trong Mirror Hall và những yếu tố tiền truyện của Columbina.
          </p>
          <div className="bg-surface-container border-2 border-primary/40 p-6 max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="font-[JetBrains_Mono] text-xs text-primary">TRẢ LỜI NHANH</span>
            </div>
            <p className="text-foreground text-lg font-bold mb-2">
              Day 2 bổ sung The Doctor, Jester và mở rộng vai trò Ticket Taker.
            </p>
            <p className="text-on-surface-variant text-sm">
              Day 2 là bản cập nhật nội dung đã giới thiệu The Doctor (bác sĩ của rạp xiếc), Jester (kẻ lừa đảo/người quan sát) và mở rộng vai trò của Ticket Taker. Các báo cáo từ cộng đồng mô tả những cảnh trong lều, các lần xuất hiện trong Mirror Hall và một màn kịch rối ở lều tím được cho là tiết lộ các yếu tố tiền truyện của Columbina.
            </p>
          </div>
        </div>
      </section>

      {/* Verification Sources */}
      <section className="bg-surface py-8 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <p className="text-on-surface-variant text-xs leading-relaxed">
            <strong>Nguồn:</strong> Devlog chính thức &quot;Almost there!&quot; (Garula, tháng 11/2025) · Nhất quán với các trang /vi/characters/doctor và /vi/characters/jester · Báo cáo lượt chơi từ cộng đồng. Day 2 phát hành ngày {DAY2_RELEASE_DATE}. Lần xác minh cuối: {LAST_VERIFIED_LABEL}. Bản hiện tại: {CURRENT_VERSION} — {RELEASED_DAYS_LABEL} khả dụng ; Day 3 đã được lên kế hoạch.
          </p>
          <p className="text-on-surface-variant text-xs leading-relaxed mt-2">
            Việc giới thiệu The Doctor, Jester và Ticket Taker trong bản cập nhật Day 2 được xác nhận bởi devlog chính thức của nhà phát triển và nhất quán trên nhiều trang của trang web này. Các chi tiết cảnh cụ thể đến từ báo cáo của cộng đồng và chưa được xác minh từng dòng với file game.
          </p>
          <p className="text-on-surface-variant text-xs leading-relaxed mt-2">
            Chú thích bằng chứng: ✓ Đã xác nhận · ◐ Được hỗ trợ · ◐ Cộng đồng báo cáo · △ Chưa xác minh · 🧠 Thuyết
          </p>
        </div>
      </section>

      {/* Verified Core */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">
            ✓ Đã xác nhận — Các nhân vật mới được xác nhận
          </h2>
          <div className="bg-surface-container border border-primary/20 p-6 mb-6">
            <h3 className="font-[JetBrains_Mono] text-xs text-primary uppercase tracking-wider mb-3">
              Nhân vật được thêm vào Day 2
            </h3>
            <p className="text-on-surface-variant text-sm leading-relaxed mb-4">
              Devlog chính thức của nhà phát triển (Garula, tháng 11/2025 — &quot;Almost there!&quot;) xác nhận bản cập nhật Day 2 giới thiệu chính thức ba nhân vật, nhất quán với các trang nhân vật của trang web này:
            </p>
            <ul className="space-y-2 text-on-surface-variant text-sm">
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">✓</span>
                <span><strong>The Doctor</strong> — bác sĩ của rạp xiếc ; xuất hiện trong nội dung các lều</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">✓</span>
                <span><strong>Jester</strong> — kẻ lừa đảo/người quan sát ; xuất hiện trong các cảnh phụ</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">✓</span>
                <span><strong>Ticket Taker</strong> — được giới thiệu chính thức trong Day 2 sau khi xuất hiện trong kết thúc xấu « Missing » của Day 1</span>
              </li>
            </ul>
          </div>
          <div className="bg-surface-container border border-primary/20 p-6">
            <h3 className="font-[JetBrains_Mono] text-xs text-primary uppercase tracking-wider mb-3">
              Nhất quán giữa các trang
            </h3>
            <p className="text-on-surface-variant text-sm leading-relaxed">
              Thông tin này nhất quán trên:
            </p>
            <ul className="space-y-1 text-on-surface-variant text-sm mt-2">
              <li>• Devlog chính thức &quot;Almost there!&quot; (tháng 11/2025) — « this update will properly introduce you to Ticket Taker, Jester, and the Doctor » (bản cập nhật này sẽ giới thiệu chính thức Ticket Taker, Jester và The Doctor)</li>
              <li>• /vi/characters/doctor — « The Doctor là một trong ba nhân vật được thêm vào trong bản cập nhật Day 2 »</li>
              <li>• /vi/characters/jester — « Các lần xuất hiện trong Day 2 &amp; các cảnh đã biết »</li>
              <li>• /vi/characters/ticket-taker — Ticket Taker xuất hiện trong nội dung Day 2</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Doctor Content */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">
            The Doctor — Nội dung Day 2
          </h2>
          <p className="text-on-surface-variant text-sm mb-6">
            Trạng thái: △ Chưa xác minh — chi tiết cảnh cụ thể đang chờ xác nhận
          </p>
          <div className="bg-surface-container border border-outline/20 p-6">
            <p className="text-on-surface-variant text-sm leading-relaxed">
              The Doctor xuất hiện trong các cảnh kinh dị trong lều của nội dung Day 2. Việc The Doctor có một tuyến chơi riêng với các kết thúc cụ thể hay không vẫn chưa được xác minh. Các thành viên cộng đồng suy đoán về các cơ chế ẩn, nhưng hiện không có xác minh độc lập nào.
            </p>
            <p className="text-on-surface-variant text-sm leading-relaxed mt-3">
              Để xem phân tích nhân vật đầy đủ, hãy xem <Link href="/vi/characters/doctor" className="text-primary hover:underline">trang The Doctor</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* Jester Content */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">
            Jester — Các lần xuất hiện trong Day 2
          </h2>
          <p className="text-on-surface-variant text-sm mb-6">
            Trạng thái: ◐ Cộng đồng báo cáo — nhiều báo cáo độc lập của người chơi, chưa được xác minh với bản hiện tại
          </p>
          <div className="bg-surface-container border border-primary/20 p-6 mb-6">
            <p className="text-on-surface-variant text-sm leading-relaxed">
              <strong>✓ Đã xác nhận</strong> — Devlog chính thức &quot;Almost there!&quot; (tháng 11/2025): bản cập nhật Day 2 giới thiệu chính thức Ticket Taker, Jester và The Doctor, với Jester được liệt kê là nhân vật tương tác mới. Day 2 phát hành ngày {DAY2_RELEASE_DATE}. Đã kiểm tra ngày 2026-09-18.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              {
                title: "Xuất hiện trong Mirror Hall",
                status: "CỘNG ĐỒNG BÁO CÁO",
                desc: "Người chơi báo cáo rằng hình phản chiếu của Jester xuất hiện trong Mirror Hall ngay cả khi không có mặt về mặt vật lý. Các báo cáo mô tả hình phản chiếu chuyển động độc lập với nhân vật của người chơi, nhưng hành vi chính xác chưa được xác minh.",
              },
              {
                title: "Lỗi văn bản giao diện",
                status: "CỘNG ĐỒNG BÁO CÁO",
                desc: "Người chơi đã báo cáo văn bản hội thoại hiển thị các ký tự lộn xộn hoặc mất khung hình khi Jester xuất hiện trên màn hình. Chưa xác minh liệu đây là thiết kế có chủ đích hay lỗi kết xuất.",
              },
              {
                title: "Lều tím — Màn kịch rối",
                status: "CỘNG ĐỒNG BÁO CÁO",
                desc: "Các báo cáo cộng đồng mô tả một màn kịch rối trong lều tím tiết lộ các yếu tố tiền truyện liên quan đến Columbina, với Jester dường như là người điều khiển rối. Một số người chơi báo cáo có thể bỏ lỡ màn này tùy thời điểm vào lều. Chưa được xác minh với bản hiện tại.",
              },
            ].map((scene) => (
              <div key={scene.title} className="archive-card">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-[Epilogue] text-sm font-bold text-foreground">
                    {scene.title}
                  </h3>
                  <span className="font-[JetBrains_Mono] text-[10px] text-on-surface-variant px-2 py-0.5 border border-outline/20">
                    {scene.status}
                  </span>
                </div>
                <p className="text-on-surface-variant text-sm">{scene.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 bg-surface-container border border-outline/20 p-4">
            <p className="text-on-surface-variant text-sm">
              ⚠️ Nội dung trên đến từ nhiều báo cáo độc lập của người chơi và chưa được xác minh với bản game hiện tại. Để xem phân tích nhân vật đầy đủ, hãy xem <Link href="/vi/characters/jester" className="text-primary hover:underline">trang Jester</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* Columbina Backstory */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">
            Tiền truyện của Columbina — Được đề cập trong Day 2
          </h2>
          <p className="text-on-surface-variant text-sm mb-6">
            Trạng thái: ◐ Cộng đồng báo cáo — các lượt chơi YouTube và báo cáo cộng đồng ; nhất quán với /vi/characters/columbina
          </p>
          <div className="bg-surface-container border border-primary/20 p-6">
            <p className="text-on-surface-variant text-sm leading-relaxed mb-4">
              Nội dung Day 2 được cho là đề cập đến tiền truyện của Columbina. Các báo cáo cộng đồng và lượt chơi YouTube mô tả những yếu tố sau:
            </p>
            <ul className="space-y-2 text-on-surface-variant text-sm">
              <li>• Columbina là bạn diễn cũ của Pierrot</li>
              <li>• Harlequin đã đầu độc và ăn thịt Columbina</li>
              <li>• Lời nói cuối cùng của cô là &quot;save me&quot; (« cứu tôi »), bị Harlequin hiểu lầm thành sự cho phép ăn thịt cô</li>
              <li>• MC có ngoại hình giống Columbina, đó là lý do Pierrot chuyển sự ám ảnh của mình sang MC</li>
            </ul>
            <p className="text-on-surface-variant text-xs mt-4">
              Nguồn: lượt chơi YouTube, báo cáo cộng đồng — nhất quán với trang /vi/characters/columbina. Chưa được xác minh từng dòng với file game.
            </p>
          </div>
        </div>
      </section>

      {/* Ticket Taker */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">
            Ticket Taker — Mở rộng trong Day 2
          </h2>
          <p className="text-on-surface-variant text-sm mb-6">
            Trạng thái: △ Chưa xác minh — các cơ chế cụ thể đang chờ xác nhận
          </p>
          <div className="bg-surface-container border border-outline/20 p-6">
            <p className="text-on-surface-variant text-sm leading-relaxed">
              Devlog chính thức (Garula, tháng 11/2025) xác nhận bản cập nhật Day 2 giới thiệu chính thức Ticket Taker cùng với Jester và The Doctor — một nhân vật mà trước đó người chơi đã thấy trong kết thúc xấu « Missing » của Day 1. Các cơ chế và cảnh cụ thể của Day 2 đang chờ xác minh. Các thành viên cộng đồng đã báo cáo những tương tác liên quan đến gương, nhưng chi tiết chính xác vẫn chưa được xác minh.
            </p>
            <p className="text-on-surface-variant text-sm leading-relaxed mt-3">
              Để xem phân tích nhân vật đầy đủ, hãy xem <Link href="/vi/characters/ticket-taker" className="text-primary hover:underline">trang Ticket Taker</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">
            Câu hỏi thường gặp
          </h2>
          <div className="space-y-4">
            {[
              {
                q: "Điều gì xảy ra trong Day 2?",
                a: "Day 2 giới thiệu The Doctor, Jester và mở rộng vai trò của Ticket Taker. Nội dung do cộng đồng báo cáo bao gồm các cảnh liên quan đến Jester (hình phản chiếu trong Mirror Hall, lỗi văn bản giao diện được báo cáo, màn kịch rối ở lều tím) và các yếu tố tiền truyện của Columbina. Thứ tự từng cảnh vẫn đang được xác minh.",
              },
              {
                q: "Day 2 kéo dài bao lâu?",
                a: `Các báo cáo cộng đồng ước tính ${PLAYTIME_LABEL} cho Day 1 + Day 2 gộp lại. Hiện chưa có thời lượng riêng đã xác minh cho Day 2.`,
              },
              {
                q: "The Doctor có tuyến riêng trong Day 2 không?",
                a: "Việc The Doctor có một tuyến chơi riêng với các kết thúc cụ thể hay không vẫn chưa được xác minh. Các thành viên cộng đồng suy đoán về các cơ chế ẩn, nhưng hiện không có xác minh độc lập nào. Điều này nhất quán với trang nhân vật The Doctor.",
              },
              {
                q: "Jester có phải là Ticket Taker không?",
                a: "Tranh luận trong cộng đồng vẫn tiếp diễn. Một số người theo thuyết tin rằng họ là cùng một thực thể. Số khác cho rằng họ là hai thực thể riêng biệt. Hiện không có xác nhận chính thức theo bất kỳ hướng nào. Xem các trang Jester và Ticket Taker để biết thảo luận đầy đủ.",
              },
            ].map((faq) => (
              <details key={faq.q} className="bg-surface-container border border-outline/20 p-6 group">
                <summary className="font-[Epilogue] text-lg text-foreground cursor-pointer list-none flex items-center justify-between">
                  {faq.q}
                  <span className="material-symbols-outlined text-on-surface-variant group-open:rotate-180 transition-transform text-xl">
                    expand_more
                  </span>
                </summary>
                <p className="text-on-surface-variant text-sm leading-relaxed mt-4">
                  {faq.a}
                </p>
              </details>
            ))}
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
            <Link href="/vi/characters/doctor" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">The Doctor →</Link>
            <Link href="/vi/characters/jester" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Jester →</Link>
            <Link href="/vi/characters/ticket-taker" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Ticket Taker →</Link>
            <Link href="/vi/characters/columbina" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Columbina →</Link>
            <Link href="/vi/characters" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Tất cả nhân vật →</Link>
            <Link href="/vi/walkthroughs/day-1" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Day 1 →</Link>
            <Link href="/vi/day-3/" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Day 3 →</Link>
          </div>
        </div>
      </section>

      {/* Footer bar */}
      <section className="max-w-4xl mx-auto px-4 md:px-16 pb-12">
        <div className="border border-outline/20 p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-on-surface-variant text-xs leading-relaxed">
            {VI_FOOTER_NOTE} Rà soát lần cuối: 8 tháng 12 năm 2026.
          </p>
          <div className="flex gap-5 font-[JetBrains_Mono] text-xs">
            <Link href="/vi/" className="text-primary hover:opacity-80">
              ← QUAY LẠI /VI/
            </Link>
            <Link href="/walkthroughs/day-2" className="text-on-surface-variant hover:text-foreground">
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
