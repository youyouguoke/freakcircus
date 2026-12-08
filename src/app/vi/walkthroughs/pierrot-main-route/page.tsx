import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import UnverifiedBanner from "@/components/UnverifiedBanner";
import { VI_FOOTER_NOTE } from "@/i18n/vi";
import ContinueExploring from "@/components/ContinueExploring";
import {
  CHARACTERS_COUNT,
  CURRENT_VERSION,
  ENDING_REGISTRY,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  LAST_VERIFIED_LABEL,
  MAIN_CHARACTERS,
  PIERROT_ARCHETYPE,
  PLANNED_ENDINGS_LIST,
} from "@/lib/site-facts";

const pierrotEnding = ENDING_REGISTRY.find((e) => e.id === "pierrot-ending");
const missingEnding = ENDING_REGISTRY.find((e) => e.id === "missing");

export const dynamic = "force-static";

const pierrotArchetypeVi =
  PIERROT_ARCHETYPE === "Silent Yandere" ? "Yandere câm lặng" : PIERROT_ARCHETYPE;

export const metadata: Metadata = {
  title: "Hướng dẫn tuyến Pierrot — Walkthrough cộng đồng | The Freak Circus Tiếng Việt",
  description:
    `Hướng dẫn cộng đồng cho tuyến của Pierrot trong The Freak Circus (${CURRENT_VERSION}). Kết thúc riêng của Pierrot được nhà phát triển liệt kê là đã lên kế hoạch nhưng CHƯA được đưa vào game — bản build hiện tại chỉ có ${ENDINGS_CONFIRMED} kết thúc đã xác nhận («Missing»).`,
  keywords: [
    "hướng dẫn tuyến Pierrot",
    "walkthrough Pierrot",
    "The Freak Circus Pierrot",
  ],
  alternates: {
    canonical: "https://freak-circus.com/vi/walkthroughs/pierrot-main-route",
  },
  openGraph: {
    title: "Hướng dẫn tuyến Pierrot — Walkthrough cộng đồng | The Freak Circus Tiếng Việt",
    description:
      `Hướng dẫn cộng đồng cho tuyến của Pierrot trong The Freak Circus. Kết thúc của Pierrot đã lên kế hoạch nhưng chưa được đưa vào ${CURRENT_VERSION}; chỉ có «Missing» được xác nhận.`,
    type: "website",
    url: "https://freak-circus.com/vi/walkthroughs/pierrot-main-route",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hướng dẫn tuyến Pierrot — Walkthrough cộng đồng | The Freak Circus Tiếng Việt",
    description:
      "Hướng dẫn cộng đồng cho tuyến của Pierrot. Kết thúc của Pierrot đã lên kế hoạch, chưa được đưa vào game — chỉ có «Missing» được xác nhận.",
  },
};

export default function ViPierrotMainRoutePage() {
  return (
    <main className="min-h-screen bg-surface">
      <Navigation />
      <article className="py-16 px-4 md:px-16">
        <div className="max-w-4xl mx-auto">
          <div className="font-mono text-xs text-on-surface-variant mb-4">
            ROUTE_GUIDE // PIERROT
          </div>
          <h1 className="font-display text-4xl md:text-6xl text-primary mb-4 uppercase">
            Tuyến Pierrot
          </h1>
          <p className="text-on-surface-variant text-lg mb-4">
            Chú hề u sầu — một trong {CHARACTERS_COUNT} nhân vật chính của The Freak Circus.
          </p>

          {/* Tình trạng bản build hiện tại — theo ENDING_REGISTRY */}
          <div className="glass-card p-4 border-l-4 border-l-primary mb-6">
            <p className="text-on-surface-variant text-sm">
              <strong className="text-primary">Bản build hiện tại ({CURRENT_VERSION}):</strong> chỉ có{" "}
              {ENDINGS_CONFIRMED} kết thúc tồn tại trong game — «{missingEnding?.name}» (Day 1,
              kết thúc xấu). Kết thúc riêng của Pierrot được nhà phát triển liệt kê là{" "}
              <strong>đã lên kế hoạch nhưng chưa được đưa vào game</strong>. Xem{" "}
              <Link href="/vi/endings" className="text-primary hover:underline">
                trang kết thúc
              </Link>{" "}
              hoặc{" "}
              <Link href="/vi/day-3" className="text-primary hover:underline">
                điều gì sắp ra mắt
              </Link>{" "}
              để biết thêm chi tiết.
            </p>
          </div>

          <UnverifiedBanner level="medium" />

          <div className="space-y-12 mt-8">
            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Tổng quan</h2>
              <p className="text-on-surface-variant text-sm">
                Pierrot là một trong {CHARACTERS_COUNT} nhân vật chính của The Freak Circus (
                {MAIN_CHARACTERS.join(", ")}). Nguyên mẫu của anh ta là «{pierrotArchetypeVi}» —{" "}
                câm lặng, dõi theo và chiếm hữu sâu sắc; Pierrot hiếm khi nói nhiều hơn mức cần
                thiết, nhưng sự hiện diện của anh ta không thể phớt lờ. Nhà phát triển đã liệt kê
                «{pierrotEnding?.name}» trong số {ENDINGS_PLANNED} kết thúc đã lên kế hoạch trên
                trang itch.io chính thức, đó là lý do các hướng dẫn của cộng đồng xem Pierrot là
                một trong hai tuyến nhân vật chính (tuyến còn lại là Harlequin). Lưu ý rằng cấu
                trúc tuyến theo ngày với các nhánh nhân vật là chính thức, nhưng bố cục nhánh chính
                xác chưa được nhà phát triển mô tả chi tiết một cách chính thức.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Những gì chúng tôi biết (đã xác minh)</h2>
              <ul className="space-y-3 text-on-surface-variant text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>
                    Pierrot là một trong {CHARACTERS_COUNT} nhân vật chính của game (nguồn: trang
                    chính thức/itch.io)
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>
                    Nguyên mẫu chính thức của anh ta là «{pierrotArchetypeVi}» — &quot;quiet, watchful, and
                    deeply possessive&quot; (câm lặng, dõi theo và chiếm hữu sâu sắc) (nguồn: thefreakcircus.my)
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>
                    Nhà phát triển đã liệt kê «{pierrotEnding?.name}» là ĐÃ LÊN KẾ HOẠCH trên trang
                    itch.io chính thức — nó CHƯA được đưa vào bản build hiện tại
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>
                    Kết thúc duy nhất được xác nhận tồn tại trong {CURRENT_VERSION} là «{missingEnding?.name}
                    » ({missingEnding?.day}, kết thúc xấu) — và Sổ đăng ký kết thúc (Ending Registry)
                    gắn nó với Harlequin, không phải Pierrot
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>
                    Anh ta xuất hiện cùng Harlequin trong câu chuyện Day 1 (nguồn: devlog chính thức
                    &quot;Almost there!&quot;, tháng 11 năm 2025)
                  </span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Các kết thúc đã lên kế hoạch (chưa được đưa vào game)</h2>
              <div className="glass-card p-6 border-l-4 border-l-yellow-500">
                <p className="text-on-surface/60 text-sm mb-4">
                  Trang itch.io chính thức liệt kê {ENDINGS_PLANNED} kết thúc đã lên kế hoạch trong mục
                  «What is planned?». Không kết thúc nào trong số này có trong bản build {CURRENT_VERSION}{" "}
                  hiện tại — nhà phát triển lưu ý rằng kịch bản vẫn đang được viết.
                </p>
                <ul className="space-y-2 text-on-surface/50 text-sm">
                  {PLANNED_ENDINGS_LIST.map((name) => (
                    <li key={name}>• {name} — ĐÃ LÊN KẾ HOẠCH</li>
                  ))}
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Báo cáo từ cộng đồng (chưa xác minh)</h2>
              <div className="glass-card p-6 border-l-4 border-l-yellow-500">
                <p className="text-on-surface/60 text-sm mb-4">
                  Các chi tiết sau đây do thành viên cộng đồng báo cáo, nhưng chưa được xác minh độc
                  lập. Các lựa chọn thoại cụ thể, tên cảnh và cơ chế có thể không chính xác.
                </p>
                <ul className="space-y-2 text-on-surface/50 text-sm">
                  <li>• Các thành viên cộng đồng mô tả các cảnh ở Day 2 liên quan đến truyền thuyết Columbina, cung cấp bối cảnh cho mối quan hệ giữa Pierrot và Harlequin — chưa được xác nhận chính thức</li>
                  <li>• Một số người chơi báo cáo các lựa chọn kiểu &quot;comfort&quot; (an ủi) vs &quot;confess&quot; (thú nhận) ở Day 1</li>
                  <li>• Day 2 được báo cáo có các cảnh trong lều liên quan đến Pierrot</li>
                  <li>• Số lượng chính xác các điểm quyết định và nhánh rẽ là chưa biết</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Mẹo</h2>
              <div className="glass-card p-6">
                <ul className="space-y-3 text-on-surface/60 text-sm">
                  <li>• Giữ lại file save của bạn — nhà phát triển đã liệt kê kết thúc của Pierrot là đã lên kế hoạch, nên các bản build tương lai có thể rẽ nhánh khác đi</li>
                  <li>• Bản build hiện tại chỉ chứa nội dung Day 1 và Day 2; mọi thứ ngoài đó đều là kế hoạch, chưa thể chơi</li>
                  <li>• Nếu bạn muốn kết thúc duy nhất đã được xác nhận («Missing», Day 1), hãy xem trang kết thúc để biết điều kiện kích hoạt mà cộng đồng báo cáo</li>
                  <li>• Hãy thận trọng với các walkthrough chi tiết từng lựa chọn — cơ chế tuyến ngoài cấu trúc theo ngày đều từ báo cáo của cộng đồng</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Nguồn</h2>
              <div className="text-on-surface/40 text-xs space-y-1">
                <p>• Trang itch.io chính thức (Garula) — tình trạng bản build {CURRENT_VERSION}, {ENDINGS_CONFIRMED} kết thúc đã xác nhận, {ENDINGS_PLANNED} kết thúc đã lên kế hoạch</p>
                <p>• Devlog chính thức &quot;Almost there!&quot; (tháng 11 năm 2025) — sự xuất hiện của Pierrot và Harlequin trong câu chuyện Day 1</p>
                <p>• Báo cáo từ người chơi cộng đồng — chi tiết tuyến chưa xác minh (lựa chọn thoại, các cảnh trong lều)</p>
                <p>• Xác minh lần cuối: {LAST_VERIFIED_LABEL}</p>
              </div>
            </section>
          </div>

          <div className="mt-12 flex gap-4">
            <Link href="/vi/walkthroughs" className="font-mono text-xs text-primary uppercase hover:underline">
              ← Trung tâm walkthrough
            </Link>
            <Link href="/vi/characters/pierrot" className="font-mono text-xs text-secondary uppercase hover:underline">
              Trang nhân vật Pierrot →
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
              <Link href="/walkthroughs/pierrot-main-route" className="text-faint-paper hover:text-paper">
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
