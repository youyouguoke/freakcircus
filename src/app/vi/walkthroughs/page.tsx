import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import UnverifiedBanner from "@/components/UnverifiedBanner";
import ContinueExploring from "@/components/ContinueExploring";
import { VI_FOOTER_NOTE, VI_STATUS_LABELS } from "@/i18n/vi";
import {
  CURRENT_VERSION,
  RELEASED_DAYS_LABEL,
  PLAYTIME_VALUE,
  ENDINGS_CONFIRMED,
  ENDINGS_BAD,
  ENDINGS_PLANNED,
} from "@/lib/site-facts";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title:
    "Hub hướng dẫn The Freak Circus — Giải từng ngày, tuyến nhân vật & ending | Tiếng Việt",
  description:
    "Hướng dẫn The Freak Circus của Neko Bueno bằng tiếng Việt: giải Day 1 và Day 2, thông tin tuyến nhân vật, chi tiết đã xác nhận về ending \"Missing\" và mẹo từ cộng đồng.",
  keywords: [
    "The Freak Circus walkthrough",
    "The Freak Circus guide",
    "hướng dẫn Day 1",
    "hướng dẫn Day 2",
    "hướng dẫn tuyến nhân vật",
    "hướng dẫn ending",
  ],
  alternates: {
    canonical: "https://freak-circus.com/vi/walkthroughs",
  },
  openGraph: {
    title:
      "Hub hướng dẫn The Freak Circus — Giải từng ngày, tuyến nhân vật & ending",
    description:
      "Hướng dẫn The Freak Circus — giải Day 1 và Day 2, thông tin tuyến nhân vật và chi tiết đã xác nhận về các ending.",
    type: "website",
    url: "https://freak-circus.com/vi/walkthroughs",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Hub hướng dẫn The Freak Circus — Giải từng ngày, tuyến nhân vật & ending",
    description:
      "Hướng dẫn The Freak Circus — giải Day 1 và Day 2, thông tin tuyến nhân vật và chi tiết đã xác nhận về các ending.",
  },
};

export default function ViWalkthroughsPage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      {/* Hero */}
      <section className="pt-28 pb-16 px-4 md:px-16 border-b border-outline/10 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="/hero-walkthroughs.webp" alt="" className="w-full h-full object-cover opacity-40" aria-hidden="true" />
          <div className="absolute inset-0 bg-gradient-to-b from-surface/50 via-surface/30 to-surface" />
        </div>
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="mb-6">
            <span className="font-mono text-[10px] text-primary uppercase tracking-[0.3em]">
              Hub hướng dẫn
            </span>
          </div>
          <h1 className="font-display text-4xl md:text-5xl text-on-surface mb-6 uppercase tracking-tight">
            Hub hướng dẫn The Freak Circus
          </h1>
          <p className="text-on-surface/60 text-lg max-w-2xl mb-10 leading-relaxed">
            Hướng dẫn từ cộng đồng cho The Freak Circus — một visual novel
            kinh dị tâm lý 18+ của Neko Bueno. Phiên bản hiện tại{" "}
            {CURRENT_VERSION} — đã có {RELEASED_DAYS_LABEL}. Day 3
            đang được lên kế hoạch.
          </p>
          <div className="flex flex-wrap gap-6">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] text-on-surface/40 uppercase tracking-widest">
                Phiên bản
              </span>
              <span className="font-display text-primary">{CURRENT_VERSION}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] text-on-surface/40 uppercase tracking-widest">
                Ngày đã phát hành
              </span>
              <span className="font-display text-primary">{RELEASED_DAYS_LABEL}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] text-on-surface/40 uppercase tracking-widest">
                Thởi lượng ước tính
              </span>
              <span className="font-display text-primary">
                {PLAYTIME_VALUE} (cộng đồng báo cáo)
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Unverified Content Banner */}
      <div className="max-w-6xl mx-auto px-4 md:px-16 pt-4">
        <UnverifiedBanner level="medium" />
      </div>

      {/* Quick Navigation */}
      <section className="py-12 px-4 md:px-16">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
          {[
            {
              title: "Hướng dẫn theo ngày",
              desc: "Hướng dẫn cộng đồng cho Day 1 và Day 2 (đã phát hành)",
              href: "#day-guides",
              icon: "calendar_today",
            },
            {
              title: "Hướng dẫn tuyến nhân vật",
              desc: "Tuyến Pierrot và Harlequin — tuyến Doctor đang phát triển",
              href: "#route-guides",
              icon: "route",
            },
            {
              title: "Thông tin ending",
              desc: "Ending đã xác nhận \"Missing\" và những gì chúng ta biết về các ending được lên kế hoạch",
              href: "#ending-guides",
              icon: "flag",
            },
          ].map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className="glass-card p-8 hover:border-primary transition-colors group"
            >
              <span className="material-symbols-outlined text-primary text-3xl mb-4 group-hover:scale-110 transition-transform">
                {card.icon}
              </span>
              <h3 className="font-display text-xl text-on-surface mb-2">
                {card.title}
              </h3>
              <p className="text-on-surface/60 text-sm">{card.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Day Guides — Only Day 1 & 2 */}
      <section className="py-16 px-4 md:px-16 border-t border-outline/10" id="day-guides">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-10">
            <h2 className="font-display text-2xl md:text-3xl text-primary uppercase tracking-widest">
              Hướng dẫn theo ngày
            </h2>
            <span className="text-primary">★★★★★</span>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                day: "DAY 1",
                title: "Con phố và cuộc gặp đầu tiên",
                image: "/ticket-taker-cafe.png",
                chars: ["Ticket Taker", "Doctor", "Pierrot"],
                events: ["Cảnh quán café", "Tấm vé hồng", "Cuộc gặp đầu tiên với Pierrot và Harlequin", "Giới thiệu Ticket Taker"],
                href: "/vi/walkthroughs/day-1",
                cta: "Bắt đầu hướng dẫn →",
                verified: true,
              },
              {
                day: "DAY 2",
                title: "Các gian hàng và tuyến nhân vật",
                image: "/ticket-taker-mirror-scene.png",
                chars: ["Pierrot", "Harlequin", "Jester", "Doctor", "Ticket Taker"],
                events: ["Tuyến gian hàng", "Truyền thuyết Columbina", "Cảnh tấm gương", "Câu chuyện của Jester / Doctor / Ticket Taker"],
                href: "/vi/walkthroughs/day-2",
                cta: "Tiếp tục →",
                verified: true,
              },
              {
                day: "DAY 3",
                title: "Đã lên kế hoạch — chưa phát hành",
                image: "/ticket-taker-entrance.png",
                chars: ["Chưa xác định"],
                events: ["Cược đặt cao hơn", "Khóa tuyến", "Cái kết của các ending"],
                href: "/vi/day-3",
                cta: "Sẽ có sau khi phát hành",
                verified: false,
              },
            ].map((d) => (
              <Link
                key={d.day}
                href={d.href}
                className={`glass-card overflow-hidden hover:border-primary transition-colors group ${!d.verified ? 'opacity-60' : ''}`}
              >
                <div className="relative h-40 overflow-hidden">
                  <img
                    src={d.image}
                    alt={`${d.day} — ${d.title}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-surface/90 px-3 py-1">
                    <span className="font-mono text-[10px] text-primary uppercase tracking-widest">
                      {d.day}
                    </span>
                  </div>
                  {!d.verified && (
                    <div className="absolute top-3 right-3 bg-red-900/80 px-2 py-1">
                      <span className="font-mono text-[9px] text-red-300 uppercase">
                        Chưa phát hành
                      </span>
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl text-on-surface mb-2">
                    {d.title}
                  </h3>
                  <div className="space-y-3 mb-4">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[9px] text-on-surface/40 uppercase tracking-widest">
                        Nhân vật
                      </span>
                      <span className="text-xs text-on-surface/60">
                        {d.chars.join(", ")}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[9px] text-on-surface/40 uppercase tracking-widest">
                        Sự kiện chính
                      </span>
                      <span className="text-xs text-on-surface/60">
                        {d.events.join(", ")}
                      </span>
                    </div>
                  </div>
                  <span className="text-primary font-mono text-xs uppercase hover:underline">
                    {d.cta}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Route Guides — Only confirmed routes */}
      <section className="py-16 px-4 md:px-16 border-t border-outline/10" id="route-guides">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-10">
            <h2 className="font-display text-2xl md:text-3xl text-primary uppercase tracking-widest">
              Hướng dẫn tuyến nhân vật
            </h2>
            <span className="text-primary">★★★</span>
          </div>
          <p className="text-on-surface/50 text-sm mb-8 max-w-2xl">
            The Freak Circus có các tuyến dựa trên nhân vật, rẽ nhánh theo
            lựa chọn của bạn. Pierrot và Harlequin là hai tuyến chính.
            Doctor và Jester xuất hiện trong nội dung Day 2. Các cơ chế
            tuyến cụ thể bên dưới đến từ báo cáo của cộng đồng và có thể
            chưa hoàn toàn chính xác.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                name: "Tuyến Pierrot",
                desc: "Chú hề trầm buồn. Day 1 giới thiệu sự dễ tổn thương của anh ấy; Day 2 làm sâu sắc thêm mối quan hệ. Báo cáo từ cộng đồng cho thấy có nhiều hướng kết thúc.",
                href: "/vi/walkthroughs/pierrot-main-route",
                verified: true,
              },
              {
                name: "Tuyến Harlequin",
                desc: "Đối thủ quyến rũ. Có các nhánh hội thoại hung hăng lẫn hài hước. Ending xấu \"Missing\" gắn với tuyến này.",
                href: "/vi/walkthroughs/harlequin-true-route",
                verified: true,
              },
            ].map((route) => (
              <Link
                key={route.name}
                href={route.href}
                className="glass-card p-6 hover:border-primary transition-colors"
              >
                <h3 className="font-display text-lg text-on-surface mb-2">
                  {route.name}
                </h3>
                <p className="text-on-surface/60 text-sm mb-3">{route.desc}</p>
                <span className="font-mono text-[9px] text-secondary uppercase tracking-widest">
                  ◐ {VI_STATUS_LABELS.community_reported.toUpperCase()} · Có hướng dẫn
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Ending Info */}
      <section className="py-16 px-4 md:px-16 border-t border-outline/10" id="ending-guides">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-10">
            <h2 className="font-display text-2xl md:text-3xl text-primary uppercase tracking-widest">
              Thông tin ending
            </h2>
            <span className="text-primary">★★★</span>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <Link
              href="/vi/endings"
              className="glass-card p-6 hover:border-primary transition-colors"
            >
              <h3 className="font-display text-lg text-on-surface mb-2">
                &quot;Missing&quot; — Ending xấu đã xác nhận
              </h3>
              <p className="text-on-surface/60 text-sm mb-3">
                Ending duy nhất được xác nhận theo tên. Gắn với tuyến
                Harlequin. Đây là ending mà hầu hết người chơi gặp
                đầu tiên.
              </p>
              <span className="font-mono text-[9px] text-green-500 uppercase tracking-widest">
                ✓ {VI_STATUS_LABELS.confirmed.toUpperCase()}
              </span>
            </Link>
            <Link
              href="/vi/walkthroughs/all-endings-guide"
              className="glass-card p-6 hover:border-primary transition-colors"
            >
              <h3 className="font-display text-lg text-on-surface mb-2">
                Hướng dẫn tất cả ending
              </h3>
              <p className="text-on-surface/60 text-sm mb-3">
                {ENDINGS_BAD} đã xác nhận · {ENDINGS_PLANNED} đã lên kế hoạch
                (chưa có trong game) — Những gì chúng ta biết về từng
                ending và cách tìm ra chúng.
              </p>
              <span className="font-mono text-[9px] text-secondary uppercase tracking-widest">
                Xem hướng dẫn
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Tips — Only verified tips */}
      <section className="py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-10">
            <h2 className="font-display text-2xl md:text-3xl text-on-surface uppercase tracking-widest">
              Mẹo từ cộng đồng
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Lưu thường xuyên",
                desc: "Lưu trước các lựa chọn hội thoại quan trọng. Một số nhánh sẽ khóa bạn khỏi các con đường khác.",
              },
              {
                title: "Nói chuyện với tất cả mọi người chơi",
                desc: "Day 2 giới thiệu Jester, Doctor và Ticket Taker — hãy nói chuyện với từng người chơi để xem nội dung của họ.",
              },
              {
                title: "Nhiều lượt chơi",
                desc: `Bản build hiện tại có ${ENDINGS_CONFIRMED} ending đã xác nhận ("Missing"). Nhà phát triển đã liệt kê ${ENDINGS_PLANNED} ending dự kiến trên itch.io, nhưng chưa ending nào được đưa vào game. Bạn có thể muốn chơi nhiều lượt để khám phá các tuyến khác nhau.`,
              },
            ].map((tip) => (
              <div key={tip.title} className="glass-card p-6">
                <h3 className="font-display text-lg text-on-surface mb-2">
                  {tip.title}
                </h3>
                <p className="text-on-surface/60 text-sm">{tip.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Guides */}
      <section className="py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-display text-2xl text-primary uppercase tracking-widest mb-8">
            Hướng dẫn liên quan
          </h2>
          <div className="flex flex-wrap gap-4">
            {[
              { label: "Nhân vật", href: "/vi/characters" },
              { label: "Ending", href: "/vi/endings" },
              { label: "Thuyết", href: "/vi/theories" },
              { label: "Hồ sơ lore", href: "/vi/lore" },
            ].map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="glass-card px-5 py-3 text-sm text-on-surface hover:text-primary hover:border-primary transition-colors"
              >
                {link.label} →
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Hồ sơ lore */}
      <section className="py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-display text-2xl text-primary uppercase tracking-widest mb-8">
            Hồ sơ lore
          </h2>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/vi/lore"
              className="glass-card px-5 py-3 text-sm text-on-surface hover:text-primary hover:border-primary transition-colors"
            >
              Hồ sơ lore →
            </Link>
            <Link
              href="/vi/lore/mirror-hall"
              className="glass-card px-5 py-3 text-sm text-on-surface hover:text-primary hover:border-primary transition-colors"
            >
              Sảnh gương →
            </Link>
          </div>
        </div>
      </section>

      {/* Thanh chân trang */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-12">
        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {VI_FOOTER_NOTE} Rà soát lần cuối: 8 tháng 12 năm 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/vi" className="text-circus-red hover:opacity-80">
              ← VỀ TRANG CHỦ VI /VI/
            </Link>
            <Link href="/walkthroughs" className="text-faint-paper hover:text-paper">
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
