import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { VI_FOOTER_NOTE } from "@/i18n/vi";
import { CURRENT_VERSION } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Lưu và tiếp tục — Tệp lưu, sao lưu và chuyển dữ liệu của The Freak Circus | Tiếng Việt",
  description:
    "Cách hoạt động của tính năng lưu trong The Freak Circus: lưu trên trình duyệt và sao lưu bằng Export Saves, thư mục lưu Ren'Py tiêu chuẩn trên desktop và vị trí lưu trên Android. Mọi khẳng định đều được gắn nhãn đã xác nhận, cộng đồng báo cáo hoặc chưa biết.",
  keywords: [
    "The Freak Circus lưu game",
    "The Freak Circus vị trí tệp lưu",
    "The Freak Circus sao lưu",
    "The Freak Circus export saves",
    "The Freak Circus tiếp tục",
  ],
  alternates: { canonical: "https://freak-circus.com/vi/guides/save-resume" },
  openGraph: {
    title: "Lưu và tiếp tục — Tệp lưu, sao lưu và chuyển dữ liệu của The Freak Circus",
    description:
      "Lưu trên trình duyệt, thư mục lưu trên desktop và vị trí lưu trên Android — kèm nhãn bằng chứng trên từng khẳng định và nêu rõ những điều chưa biết.",
    type: "website",
    url: "https://freak-circus.com/vi/guides/save-resume",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Lưu và tiếp tục — Tệp lưu, sao lưu và chuyển dữ liệu của The Freak Circus",
    description:
      "Lưu trên trình duyệt, thư mục lưu trên desktop và vị trí lưu trên Android — kèm nhãn bằng chứng trên từng khẳng định.",
  },
};

const statusBadge: Record<string, string> = {
  VERIFIED: "text-status-confirmed border-status-confirmed/30 bg-status-confirmed/8",
  SUPPORTED: "text-status-likely border-status-likely/30 bg-status-likely/8",
  COMMUNITY: "text-status-unverified border-status-unverified/30 bg-status-unverified/8",
  UNKNOWN: "text-faint-paper border-dark-border bg-dark-border/20",
};

const statusKeyByLabel: Record<string, string> = {
  "Đã xác nhận": "VERIFIED",
  "Khả năng cao": "SUPPORTED",
  "Cộng đồng báo cáo": "COMMUNITY",
  "Chưa xác minh": "UNKNOWN",
};

function StatusTag({ label }: { label: string }) {
  const key = statusKeyByLabel[label] ?? "UNKNOWN";
  return (
    <span className={`font-label text-[0.55rem] px-2 py-0.5 border ${statusBadge[key] ?? statusBadge.UNKNOWN}`}>
      {label}
    </span>
  );
}

const confirmed = [
  {
    claim: "Trò chơi được phát hành dưới dạng bản chơi trên trình duyệt (HTML5) cùng các bản tải độc lập cho Windows, macOS, Linux và Android trên trang itch.io chính thức.",
    status: "Đã xác nhận",
    source: "Trang itch.io chính thức",
  },
  {
    claim: "Trò chơi sử dụng engine Ren'Py, nên hành vi lưu game tuân theo các quy ước của Ren'Py (menu save/load trong game và một tệp dữ liệu persistent đi kèm các bản lưu).",
    status: "Khả năng cao",
    source: "Nhất quán giữa nhiều nguồn cộng đồng; không được nêu trên trang chính thức",
  },
];

const browser = [
  "Tiến trình của bạn nằm trong bộ nhớ trình duyệt — không có tài khoản hay đồng bộ đám mây. Xóa dữ liệu trang web hoặc đổi trình duyệt sẽ mất các bản lưu, trừ khi bạn xuất chúng ra.",
  "Dùng menu Save trong game để ghi các slot lưu vào bất kỳ thờ điểm nào.",
  "Để sao lưu: mở menu ngăn kéo ở góc trên bên trái trong bản chơi trình duyệt và chọn Export Saves. Thao tác này tải xuống một tệp savegames.zip chứa các tệp .save của bạn cùng tệp persistent (văn bản đã xem và trạng thái mở khóa).",
  "Để khôi phục hoặc chuyển trình duyệt: dùng Import Saves với tệp savegames.zip của bạn.",
];

const desktop = [
  "Các bản độc lập lưu game trong thư mục Ren'Py tiêu chuẩn của hệ điều hành: Windows — %APPDATA%/RenPy/<thư mục game>/ ; macOS — ~/Library/Application Support/RenPy/<thư mục game>/ ; Linux — ~/.local/share/RenPy/<thư mục game>/.",
  "Tên thư mục con chính xác thay đổi theo bản build — hãy tìm thư mục được chỉnh sửa gần nhất trong RenPy/.",
  "Sao lưu bằng cách sao chép toàn bộ thư mục (gồm cả tệp persistent) đến một nơi an toàn. Khôi phục bằng cách sao chép lại và dùng menu Load trong game.",
  "Chuyển bản lưu từ trình duyệt sang bản desktop: xuất savegames.zip từ trình duyệt, đặt các tệp .save và persistent vào thư mục lưu RenPy trên desktop, rồi tải qua menu Load.",
];

const android = [
  "Bản lưu Android được báo cáo tại /Android/data/garula.thefreakcircus/files/saves/ (tên package khớp với APK itch.io chính thức).",
  "Lưu ý: trên Android 11 trở lên, đường dẫn này khó truy cập nếu không có biện pháp lách do scoped storage. Việc xuất/sao lưu trên Android chưa được xác minh.",
];

const unknowns = [
  "Số slot lưu thủ công và tự động chính thức (không được nhà phát triển tài liệu hóa).",
  "Bản lưu trình duyệt có chuyển đổi đáng tin cậy sang bản desktop giữa các phiên bản game hay không.",
  `Bản build Day 3 trong tương lai có đọc được bản lưu của bản build hiện tại (${CURRENT_VERSION}) hay không.`,
];

export default function ViSaveResumeGuide() {
  return (
    <main className="min-h-screen bg-void-black">
      <Navigation />

      {/* Hero + Quick Answer */}
      <section className="px-4 md:px-12 pt-32 md:pt-40 pb-12 max-w-4xl mx-auto">
        <div className="font-label text-circus-red text-[0.6rem] mb-4 flex items-center gap-3">
          <span className="inline-block w-6 h-px bg-circus-red" />
          HƯỚNG DẪN NGƯỜI CHƠI / LƯU VÀ TIẾP TỤC
        </div>
        <h1 className="font-heading text-4xl md:text-5xl text-paper font-bold leading-tight mb-6">
          Làm sao để bạn giữ tiến trình của mình an toàn?
        </h1>
        <div className="glass-card p-6 mb-6">
          <div className="font-label text-[0.55rem] tracking-[0.25em] text-circus-red mb-2">TRẢ LỜI NHANH</div>
          <p className="text-paper text-sm md:text-base leading-relaxed">
            Trong bản chơi trên trình duyệt, các bản lưu của bạn nằm trong bộ nhớ trình duyệt —
            hãy dùng <strong>Export Saves</strong> (menu ngăn kéo góc trên bên trái) để tải xuống
            một bản sao lưu. Trong các bản desktop, bản lưu nằm trong thư mục Ren&rsquo;Py tiêu
            chuẩn của hệ điều hành. Đường dẫn Android và số slot là do cộng đồng báo cáo, chưa
            được tài liệu hóa chính thức.
          </p>
        </div>
        <p className="text-faint-paper text-xs leading-relaxed">
          Ghi chú sửa chữa: một phiên bản trước của hướng dẫn lưu game do ngườn hâm mộ thực hiện
          (bao gồm cả phiên bản trước của chúng tôi) từng mô tả một «bộ đếm ẩn tại offset 0x4A20
          của tệp» và số lượng slot lưu cụ thể. Chúng tôi không thể kiểm chứng các khẳng định này
          với bất kỳ nguồn nào, nên chúng đã được gỡ bỏ theo chính sách bằng chứng của chúng tôi.
        </p>
      </section>

      <article className="px-4 md:px-12 pb-8 max-w-4xl mx-auto space-y-12">
        {/* Confirmed */}
        <section>
          <h2 className="font-heading text-2xl text-paper font-bold mb-5">
            Điều đã được xác nhận
          </h2>
          <div className="space-y-3">
            {confirmed.map((f) => (
              <div key={f.claim} className="glass-card p-5">
                <p className="text-paper/90 text-sm leading-relaxed mb-3">{f.claim}</p>
                <div className="flex flex-wrap items-center gap-3">
                  <StatusTag label={f.status} />
                  <span className="text-faint-paper text-xs">Nguồn: {f.source}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Browser */}
        <section>
          <div className="flex items-center gap-3 mb-5">
            <h2 className="font-heading text-2xl text-paper font-bold">Trình duyệt (HTML5)</h2>
            <StatusTag label="Cộng đồng báo cáo" />
          </div>
          <div className="glass-card p-6">
            <ol className="space-y-4">
              {browser.map((step, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-circus-red font-label text-[0.6rem] mt-1">{String(i + 1).padStart(2, "0")}</span>
                  <p className="text-paper/80 text-sm leading-relaxed">{step}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Desktop */}
        <section>
          <div className="flex items-center gap-3 mb-5">
            <h2 className="font-heading text-2xl text-paper font-bold">Desktop (Windows / macOS / Linux)</h2>
            <StatusTag label="Cộng đồng báo cáo" />
          </div>
          <div className="glass-card p-6">
            <ol className="space-y-4">
              {desktop.map((step, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-circus-red font-label text-[0.6rem] mt-1">{String(i + 1).padStart(2, "0")}</span>
                  <p className="text-paper/80 text-sm leading-relaxed">{step}</p>
                </li>
              ))}
            </ol>
            <p className="text-faint-paper text-xs mt-5 leading-relaxed">
              Cơ sở: hành vi tiêu chuẩn của engine Ren&rsquo;Py, do cộng đồng quan sát trên trò
              chơi này (kiểm tra 2026-06). Nhà phát triển chưa công bố tài liệu chính thức nào.
            </p>
          </div>
        </section>

        {/* Android */}
        <section>
          <div className="flex items-center gap-3 mb-5">
            <h2 className="font-heading text-2xl text-paper font-bold">Android</h2>
            <StatusTag label="Cộng đồng báo cáo" />
          </div>
          <div className="glass-card p-6">
            <ul className="space-y-3">
              {android.map((step, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-circus-red font-label text-[0.6rem] mt-1">{String(i + 1).padStart(2, "0")}</span>
                  <p className="text-paper/80 text-sm leading-relaxed">{step}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Unknowns */}
        <section>
          <div className="flex items-center gap-3 mb-5">
            <h2 className="font-heading text-2xl text-paper font-bold">Điều chúng tôi không biết</h2>
            <StatusTag label="Chưa xác minh" />
          </div>
          <div className="glass-card p-6">
            <ul className="space-y-3">
              {unknowns.map((u) => (
                <li key={u} className="flex items-start gap-2 text-paper/70 text-sm leading-relaxed">
                  <span className="text-faint-paper mt-0.5">—</span>
                  <span>{u}</span>
                </li>
              ))}
            </ul>
            <p className="text-faint-paper text-xs mt-5">
              Chúng tôi không lấp đầy những khoảng trống này bằng phỏng đoán. Nếu bạn có bằng
              chứng có thể kiểm chứng,{" "}
              <Link href="/contribute" className="text-circus-red hover:underline">hãy gửi cho chúng tôi (EN) →</Link>
            </p>
          </div>
        </section>

        {/* Sources */}
        <section>
          <h2 className="font-label text-[0.6rem] tracking-[0.25em] text-faint-paper mb-3">NGUỒN VÀ LẦN RÀ SOÁT</h2>
          <div className="text-faint-paper text-xs space-y-1 leading-relaxed">
            <p>• Trang itch.io chính thức (bản build và nền tảng) — đã xác minh</p>
            <p>• Hướng dẫn lưu và sao lưu của thefreakcircus.my (cộng đồng, 2026-05) — các bước xuất/nhập trên trình duyệt</p>
            <p>• Tài liệu tham khảo vị trí bản lưu của freakcircusguide.click (cộng đồng quan sát, kiểm tra 2026-06) — đường dẫn chuẩn của Ren&rsquo;Py</p>
            <p>• Hướng dẫn tải xuống của freakcircus.online (cộng đồng) — đường dẫn Android</p>
            <p>• Rà soát lần cuối: 2026-09-21</p>
          </div>
        </section>

        {/* VI footer bar */}
        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {VI_FOOTER_NOTE} Rà soát lần cuối: 8 tháng 12 năm 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/vi/guides" className="text-circus-red hover:opacity-80">
              ← QUAY LẠI HƯỚNG DẪN (VI)
            </Link>
            <Link href="/guides/save-resume" className="text-faint-paper hover:text-paper">
              ENGLISH VERSION
            </Link>
          </div>
        </div>
      </article>

      <ContinueExploring lang="vi" />
      <Footer />
    </main>
  );
}
