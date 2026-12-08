import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import { VI_FOOTER_NOTE } from "@/i18n/vi";
import {
  ENDING_REGISTRY,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Kết Thúc của Pierrot — Những Gì Chúng Ta Biết | The Freak Circus Tiếng Việt",
  description:
    "Những gì chúng ta biết về các kết thúc gắn với Pierrot trong The Freak Circus. Chỉ có “Missing” được xác nhận (kết thúc xấu của Day 1). Bốn kết thúc được liệt kê là đã lên kế hoạch nhưng chưa có kết thúc nào được triển khai — không tồn tại danh mục “các kết thúc mở không tên”.",
  keywords: [
    "kết thúc của Pierrot",
    "The Freak Circus kết thúc Pierrot",
    "kết thúc tuyến của Pierrot",
  ],
  alternates: {
    canonical: "https://freak-circus.com/vi/characters/pierrot-endings",
  },
  openGraph: {
    title: "Kết Thúc của Pierrot — Những Gì Chúng Ta Biết | The Freak Circus Tiếng Việt",
    description:
      "Những gì chúng ta biết về các kết thúc gắn với Pierrot trong The Freak Circus. Chỉ có “Missing” được xác nhận (kết thúc xấu của Day 1). Bốn kết thúc được liệt kê là đã lên kế hoạch nhưng chưa có kết thúc nào được triển khai — không tồn tại danh mục “các kết thúc mở không tên”.",
    type: "website",
    url: "https://freak-circus.com/vi/characters/pierrot-endings",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kết Thúc của Pierrot — Những Gì Chúng Ta Biết | The Freak Circus Tiếng Việt",
    description:
      "Những gì chúng ta biết về các kết thúc gắn với Pierrot trong The Freak Circus. Chỉ có “Missing” được xác nhận (kết thúc xấu của Day 1). Bốn kết thúc được liệt kê là đã lên kế hoạch nhưng chưa có kết thúc nào được triển khai — không tồn tại danh mục “các kết thúc mở không tên”.",
  },
};

export default function ViPierrotEndingsPage() {
  const plannedEndings = ENDING_REGISTRY.filter((e) => e.status === "PLANNED");

  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />
      <article className="bg-surface py-16 px-4 md:px-16">
        <div className="max-w-4xl mx-auto">
          <div className="font-mono text-xs text-on-surface-variant mb-4">
            KẾT_THÚC_NHÂN_VẬT // PIERROT
          </div>
          <h1 className="font-display text-4xl md:text-6xl text-primary mb-4 uppercase">
            Kết thúc của Pierrot
          </h1>
          <p className="text-on-surface-variant text-lg mb-8">
            Những gì chúng ta biết về các kết thúc gắn với Pierrot trong The Freak Circus.
          </p>

          <div className="bg-red-950/30 border-circus-red/40 border rounded-lg px-4 py-3 mb-6">
            <p className="font-[JetBrains_Mono] text-xs font-bold text-paper mb-1">
              🔴 Nội dung chưa được xác minh
            </p>
            <p className="text-paper/70 text-xs leading-relaxed">
              Trang này chứa dữ liệu game chưa được xác nhận bởi các nguồn chính thức hay cơ sở dữ liệu đối chiếu. Tên kết thúc, chi tiết tuyến truyện và thông tin nhân vật hiển thị bên dưới có thể là suy đoán, báo cáo từ cộng đồng hoặc chứa sai sót. Hiện tại, chỉ có kết thúc xấu “Missing” (Day 1) được xác minh độc lập.
            </p>
            <p className="text-paper/50 text-[10px] mt-2 font-[JetBrains_Mono]">
              Nguồn: VNDB · itch.io · YouTube · Xác minh lần cuối: tháng 8 năm 2026
            </p>
          </div>

          <div className="space-y-12 mt-8">
            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Những gì chúng ta biết</h2>
              <div className="glass-card p-6">
                <ul className="space-y-3 text-on-surface/60 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-green-500 mt-1">✓</span>
                    <span>
                      Phiên bản hiện tại có {ENDINGS_CONFIRMED} kết thúc được xác nhận (“Missing”, kết thúc xấu của Day 1, được kích hoạt khi bạn không làm gì trong màn đối đầu mở đầu — nguồn: devlog “Almost there!”). Nhà phát triển đã công bố {ENDINGS_PLANNED} kết thúc đã lên kế hoạch trên itch.io, trong đó có “Pierrot&apos;s ending”, nhưng chưa có kết thúc nào được triển khai.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-yellow-500 mt-1">?</span>
                    <span>Chưa có điều kiện mở khóa hay ngày phát hành nào được công bố cho các kết thúc đã lên kế hoạch</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-yellow-500 mt-1">?</span>
                    <span>Chưa rõ liệu có thêm kết thúc nào của Pierrot được lên kế hoạch hay không — không tồn tại danh mục “các kết thúc mở không tên”</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-400 mt-1">✗</span>
                    <span>Các tên kết thúc từng được liệt kê (&quot;Open Ending B&quot;, &quot;Open Ending C&quot;) và cách diễn đạt “các kết thúc mở không tên” đều chưa được xác minh và đã bị xóa</span>
                  </li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Các kết thúc đã lên kế hoạch (danh mục chính thức)</h2>
              <div className="glass-card p-6">
                <p className="text-on-surface/60 text-sm leading-relaxed mb-4">
                  Nhà phát triển đã liệt kê các kết thúc sau trên trang itch.io chính thức. Chúng chưa được triển khai trong bản build hiện tại. Tên các kết thúc giữ nguyên tiếng Anh, đúng như trong danh mục.
                </p>
                <ul className="space-y-2 text-on-surface/60 text-sm">
                  {plannedEndings.map((e) => (
                    <li key={e.id} className="flex items-start gap-2">
                      <span className="text-amber-400 mt-1">◌</span>
                      <span>
                        <strong className="text-paper/80">{e.name}</strong>
                        <span className="text-on-surface/40"> — đã lên kế hoạch, chưa có trong game</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Báo cáo từ cộng đồng (chưa xác minh)</h2>
              <div className="glass-card p-6 border-l-4 border-l-yellow-500">
                <ul className="space-y-3 text-on-surface/50 text-sm">
                  <li>• Một số người chơi báo cáo rằng các lựa chọn thoại khác nhau trong tuyến của Pierrot dẫn đến các kết cục khác nhau</li>
                  <li>• Các thành viên cộng đồng mô tả những lựa chọn kiểu “an ủi” và “thú nhận”, nhưng các chi tiết chưa được xác minh</li>
                  <li>• Chưa biết liệu có một kết thúc “bí mật” gắn với các điều kiện cụ thể hay không</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl text-on-surface/40 uppercase tracking-widest mb-4">Nguồn</h2>
              <div className="text-on-surface/40 text-xs space-y-1">
                <p>• Xác minh lần cuối: tháng 8 năm 2026</p>
              </div>
            </section>
          </div>

          <div className="mt-12 flex gap-4">
            <Link href="/vi/characters/pierrot" className="font-mono text-xs text-primary uppercase hover:underline">← Nhân vật Pierrot</Link>
            <Link href="/vi/endings" className="font-mono text-xs text-secondary uppercase hover:underline">Tất cả các kết thúc →</Link>
          </div>

          <div className="mt-12 border-t border-dark-border pt-6 flex flex-col md:flex-row md:items-center gap-4 justify-between">
            <p className="text-on-surface/40 text-xs leading-relaxed">
              {VI_FOOTER_NOTE} Rà soát lần cuối: 8 tháng 12 năm 2026.
            </p>
            <div className="flex gap-5 font-mono text-xs">
              <Link href="/vi/" className="text-primary hover:underline">
                ← QUAY LẠI /VI/
              </Link>
              <Link href="/characters/pierrot-endings" className="text-on-surface/40 hover:text-paper">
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
