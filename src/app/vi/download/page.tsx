import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ContinueExploring from "@/components/ContinueExploring";
import { VI_FOOTER_NOTE } from "@/i18n/vi";
import {
  CURRENT_VERSION,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  ITCH_IO_URL,
  RELEASED_DAYS_LABEL,
} from "@/lib/site-facts";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Tải The Freak Circus — Windows, macOS, Linux và Android | Hướng dẫn tiếng Việt",
  description:
    "Cách tải The Freak Circus an toàn: trang itch.io chính thức, bản Windows, macOS, Linux và Android (APK), hướng dẫn cài đặt từng bước và cảnh báo về các mirror không chính thức.",
  keywords: [
    "The Freak Circus tải về",
    "The Freak Circus APK",
    "The Freak Circus Android",
    "The Freak Circus itch.io",
    "The Freak Circus miễn phí",
    "The Freak Circus tiếng Việt",
  ],
  alternates: { canonical: "https://freak-circus.com/vi/download" },
};

const platforms = [
  {
    name: "Windows",
    note: "Tải bản Windows từ trang itch.io chính thức. Nếu Windows Defender hiện cảnh báo SmartScreen, hãy kiểm tra file có đến từ garula.itch.io hay không.",
  },
  {
    name: "macOS",
    note: "Bản macOS có trên itch.io. Nếu macOS báo nhà phát triển không xác định, hãy xác minh nguồn trước khi mở.",
  },
  {
    name: "Linux",
    note: "Bản Linux có trên itch.io. Kiểm tra quyền thực thi sau khi tải về.",
  },
  {
    name: "Android (APK)",
    note: "APK chính thức trên itch.io. Cách cài: bật «cài ứng dụng từ nguồn không xác định» chỉ cho file này, cài xong rồi tắt lại. Không bao giờ dùng APK bên thứ ba.",
    guideHref: "/vi/android-installation",
    guideLabel: "HƯỚNG DẪN CÀI ANDROID →",
  },
];

const steps = [
  "Truy cập trang game chính thức trên itch.io (link bên dưới). Đây là nguồn chính thức duy nhất.",
  "Nhấn «Download» và chọn nền tảng của bạn: Windows, macOS, Linux hoặc Android.",
  "Game miễn phí (có tùy chọn ủng hộ nhà phát triển). Không cần tài khoản để tải.",
  "Chạy file vừa tải. Trên Windows/macOS có thể hiện cảnh báo bảo mật — rất phổ biến với game indie, nhưng luôn kiểm tra nguồn là itch.io.",
  "Trên Android, tạm bật «nguồn không xác định» để cài APK chính thức, rồi tắt lại.",
];

const warnings = [
  "Không tồn tại mirror chính thức nào. Mọi trang cung cấp «The Freak Circus APK» hoặc bộ cài có thể chứa bản cũ, bản đã chỉnh sửa hoặc mã độc.",
  "Game xếp hạng 18+ vì nội dung kinh dị tâm lý.",
  `Phiên bản hiện tại là ${CURRENT_VERSION}: Day 1 và Day 2. Day 3 chưa ra mắt — cảnh giác với mọi trang hứa «Day 3 full».`,
];

const faqs = [
  {
    question: "Đây có phải nguồn tải chính thức không?",
    answer: `Không. Trang này dẫn bạn đến trang chính thức trên itch.io (${ITCH_IO_URL}). Chúng tôi không lưu trữ, mirror hay phân phối lại game.`,
  },
  {
    question: "Tải game có mất tiền không?",
    answer:
      "Không. Bản public chính thức miễn phí trên itch.io. Nếu hiện tùy chọn «name your price», bạn có thể nhập $0.",
  },
  {
    question: "Làm sao biết tôi đã tải đúng game thật?",
    answer:
      "Chỉ tải từ trang itch.io chính thức, kiểm tra tên nhà phát triển, và tránh APK, mirror, bản đăng lại hoặc các trang hứa nội dung Day 3 bị rò rỉ.",
  },
  {
    question: "Bản hiện tại có những gì?",
    answer: `Bản hiện tại là ${CURRENT_VERSION} với ${RELEASED_DAYS_LABEL} đã có sẵn. Game có ${ENDINGS_CONFIRMED} ending được xác nhận và ${ENDINGS_PLANNED} ending đã lên kế hoạch nhưng chưa được cài đặt.`,
  },
];

export default function ViDownload() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <section className="relative overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-12">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            NGUỒN CHÍNH THỨC DUY NHẤT · ITCH.IO
          </p>
          <h1 className="font-archive text-4xl md:text-6xl leading-[0.9] mb-4">TẢI THE FREAK CIRCUS</h1>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed mb-8">
            Windows, macOS, Linux và Android (APK chính thức). Miễn phí. Chỉ qua{" "}
            <a href={ITCH_IO_URL} target="_blank" rel="noopener noreferrer" className="text-circus-red hover:opacity-80">
              garula.itch.io
            </a>{" "}
            — trang chính thức của nhà phát triển Neko Bueno.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href={ITCH_IO_URL} target="_blank" rel="noopener noreferrer" className="btn-archive btn-archive--filled">
              MỞ ITCH.IO CHÍNH THỨC
            </a>
            <Link href="/vi/faq/" className="btn-archive btn-archive--ghost">
              CÂU HỎI THƯỜNG GẶP
            </Link>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <p className="font-label text-circus-red mb-8">NỀN TẢNG</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
          {platforms.map((p) => (
            <div key={p.name} className="border border-dark-border p-6">
              <h2 className="font-archive text-xl mb-3">{p.name}</h2>
              <p className="text-faint-paper text-sm leading-relaxed mb-4">{p.note}</p>
              {p.guideHref ? (
                <Link
                  href={p.guideHref}
                  className="font-label text-[0.6rem] tracking-widest text-circus-red hover:opacity-80 block mb-2"
                >
                  {p.guideLabel}
                </Link>
              ) : null}
              <a
                href={ITCH_IO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-label text-[0.6rem] tracking-widest text-circus-red hover:opacity-80"
              >
                TẢI TRÊN ITCH.IO ↗
              </a>
            </div>
          ))}
        </div>

        <p className="font-label text-circus-red mb-8">CÀI ĐẶT TỪNG BƯỚC</p>
        <ol className="max-w-3xl space-y-4 mb-12">
          {steps.map((step, i) => (
            <li key={i} className="flex gap-4 border border-dark-border p-5">
              <span className="font-archive text-circus-red text-xl shrink-0">{String(i + 1).padStart(2, "0")}</span>
              <p className="text-faint-paper text-sm leading-relaxed">{step}</p>
            </li>
          ))}
        </ol>

        <p className="font-label text-circus-red mb-8">TRƯỚC KHI TẢI — HÃY ĐỌC</p>
        <div className="max-w-3xl space-y-3 mb-12">
          {warnings.map((w) => (
            <p key={w} className="border border-circus-red/40 bg-circus-red/5 p-4 text-sm text-faint-paper leading-relaxed">
              ⚠ {w}
            </p>
          ))}
        </div>

        <p className="font-label text-circus-red mb-8">CÂU HỎI THƯỜNG GẶP</p>
        <div className="max-w-3xl space-y-3 mb-12">
          {faqs.map((faq, i) => (
            <details key={i} className="group border border-dark-border p-5">
              <summary className="flex justify-between items-center cursor-pointer font-medium text-paper hover:text-circus-red transition-colors list-none">
                <span className="pr-4">{faq.question}</span>
                <span className="font-label text-[0.55rem] text-faint-paper group-open:hidden shrink-0">[+]</span>
                <span className="font-label text-[0.55rem] text-circus-red hidden group-open:inline shrink-0">[−]</span>
              </summary>
              <div className="mt-4 text-faint-paper text-sm leading-relaxed border-t border-dark-border pt-4">
                {faq.answer}
              </div>
            </details>
          ))}
        </div>

        <p className="font-label text-circus-red mb-8">TRƯỚC KHI CHƠI</p>
        <div className="grid md:grid-cols-3 gap-4 max-w-5xl mb-12">
          <div className="border border-dark-border p-6" style={{ borderLeft: "3px solid var(--pierrot)" }}>
            <h2 className="font-archive text-lg mb-3">Route gợi ý cho lần chơi đầu</h2>
            <p className="text-faint-paper text-sm mb-4 leading-relaxed">
              Bắt đầu với route của Pierrot: route này giới thiệu các cơ chế cốt lõi và có nhiều tài liệu nhất trong cộng đồng.
            </p>
            <Link href="/vi/characters/pierrot" className="font-label text-[0.6rem] tracking-widest text-circus-red hover:opacity-80">
              GUIDE PIERROT →
            </Link>
          </div>
          <div className="border border-dark-border p-6" style={{ borderLeft: "3px solid var(--harlequin)" }}>
            <h2 className="font-archive text-lg mb-3">Mẹo lưu game</h2>
            <p className="text-faint-paper text-sm mb-4 leading-relaxed">
              Lưu trước mỗi lựa chọn quan trọng. Một số lựa chọn hội thoại chỉ xuất hiện một lần và ảnh hưởng đến nhiều ending.
            </p>
            <Link href="/vi/walkthroughs" className="font-label text-[0.6rem] tracking-widest text-circus-red hover:opacity-80">
              GUIDE TỪNG BƯỚC →
            </Link>
          </div>
          <div className="border border-dark-border p-6" style={{ borderLeft: "3px solid var(--blood-red)" }}>
            <h2 className="font-archive text-lg mb-3">Cảnh báo nội dung</h2>
            <p className="text-faint-paper text-sm leading-relaxed">
              The Freak Circus chứa chủ đề kinh dị tâm lý, hình ảnh gây sốc và nội dung người lớn. Xếp hạng 18+.
            </p>
          </div>
        </div>

        <p className="font-label text-circus-red mb-8">BƯỚC TIẾP THEO</p>
        <div className="grid md:grid-cols-3 gap-4 max-w-5xl mb-12">
          <Link href="/vi/characters" className="group block">
            <div className="border border-dark-border p-6 h-full text-center transition-all duration-300 group-hover:border-circus-red/40">
              <div className="text-3xl mb-3">📋</div>
              <h2 className="font-archive text-lg mb-3 group-hover:text-circus-red transition-colors">Guide nhân vật</h2>
              <p className="text-faint-paper text-sm leading-relaxed">
                Walkthrough từng route, phân tích tính cách, trigger ẩn và ending của mọi nhân vật.
              </p>
            </div>
          </Link>
          <Link href="/vi/endings" className="group block">
            <div className="border border-dark-border p-6 h-full text-center transition-all duration-300 group-hover:border-circus-red/40">
              <div className="text-3xl mb-3">🎭</div>
              <h2 className="font-archive text-lg mb-3 group-hover:text-circus-red transition-colors">Hoàn thành câu chuyện</h2>
              <p className="text-faint-paper text-sm leading-relaxed">
                Tất cả ending, route bí mật và nội dung ẩn được giải thích kèm điều kiện mở khóa.
              </p>
            </div>
          </Link>
          <Link href="/vi/theories" className="group block">
            <div className="border border-dark-border p-6 h-full text-center transition-all duration-300 group-hover:border-circus-red/40">
              <div className="text-3xl mb-3">🧩</div>
              <h2 className="font-archive text-lg mb-3 group-hover:text-circus-red transition-colors">Thuyết từ cộng đồng</h2>
              <p className="text-faint-paper text-sm leading-relaxed">
                Điều tra của fan, thuyết âm mưu và phần phân tích lore sâu nhất từ cộng đồng.
              </p>
            </div>
          </Link>
        </div>

        <div className="border border-dark-border p-8 text-center max-w-3xl mx-auto mb-12">
          <h2 className="font-archive text-2xl md:text-3xl mb-4">Tải bản demo chính thức</h2>
          <p className="text-faint-paper text-sm mb-8 leading-relaxed">
            Tải phiên bản mới nhất an toàn từ trang itch.io chính thức. Miễn phí, không cần tài khoản.
          </p>
          <a
            href={ITCH_IO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-archive btn-archive--filled text-base py-3 px-8"
          >
            ĐẾN TRANG ITCH.IO CHÍNH THỨC →
          </a>
        </div>

        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {VI_FOOTER_NOTE} Rà soát lần cuối: 8 tháng 12 năm 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/vi/" className="text-circus-red hover:opacity-80">
              ← VỀ TRANG CHỦ (VI)
            </Link>
            <Link href="/download" className="text-faint-paper hover:text-paper">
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
