import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import { VI_FOOTER_NOTE } from "@/i18n/vi";
import { CURRENT_VERSION, ITCH_IO_URL, LAST_VERIFIED_LABEL, PLATFORMS } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "The Freak Circus Android — Tải xuống và cài đặt APK | Tiếng Việt",
  description:
    "Cài đặt The Freak Circus trên Android. Tải APK chính thức từ itch.io, bật nguồn không xác định và làm theo hướng dẫn cài đặt từng bước. Bao gồm các sự cố đã biết và cảnh báo an toàn.",
  keywords: [
    "The Freak Circus Android",
    "tải APK",
    "cài đặt",
    "Android",
    "itch.io",
    "di động",
    "visual novel",
  ],
  openGraph: {
    title: "The Freak Circus Android — Tải xuống và cài đặt APK",
    description:
      "Tải xuống và cài đặt APK chính thức của The Freak Circus trên Android từ itch.io.",
    type: "website",
    url: "https://freak-circus.com/vi/android-installation",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Freak Circus Android — Tải xuống và cài đặt APK",
    description: "Tải xuống và cài đặt APK chính thức trên Android.",
  },
  alternates: {
    canonical: "https://freak-circus.com/vi/android-installation",
  },
};

const fileInfo = [
  { label: "Nguồn chính thức", value: "itch.io", href: ITCH_IO_URL },
  { label: "Bản build hiện tại", value: CURRENT_VERSION },
  { label: "Nền tảng", value: PLATFORMS.join(", ") },
  { label: "Xác minh lần cuối", value: LAST_VERIFIED_LABEL },
];

const steps = [
  {
    step: "01",
    title: "Tải APK xuống",
    description:
      "Truy cập trang chính thức trên itch.io và tải tệp APK Android về điện thoại của bạn.",
  },
  {
    step: "02",
    title: "Cho phép nguồn không xác định",
    description:
      "Mở Cài đặt → Bảo mật (hoặc Ứng dụng) → bật «Cài đặt ứng dụng từ nguồn không xác định». Đường dẫn chính xác thay đổi tùy theo nhà sản xuất.",
  },
  {
    step: "03",
    title: "Cài đặt APK",
    description:
      "Mở tệp đã tải xuống từ thanh thông báo hoặc thư mục Tải xuống, sau đó làm theo hướng dẫn để cài đặt.",
  },
  {
    step: "04",
    title: "Khởi chạy và cấu hình",
    description:
      "Mở game và chọn ngôn ngữ bạn muốn trong phần cài đặt. Tiến trình của bạn được lưu cục bộ trên thiết bị.",
  },
];

const knownIssues = [
  { issue: "Lỗi nhập tên trên Android", status: "Đã biết" },
  { issue: "Văn bản tràn ra ngoài màn hình trên Android", status: "Đã biết" },
];

const faqs = [
  {
    question: "Phiên bản Android có dung lượng bao nhiêu?",
    answer:
      "Hãy kiểm tra dung lượng tệp hiện tại trên trang chính thức itch.io trước khi tải xuống. Trang này không tự xác minh dung lượng APK sau mỗi bản cập nhật.",
  },
  {
    question: "Tôi có thể chơi trên iOS không?",
    answer:
      "Không. The Freak Circus hiện chưa có mặt trên iOS. Android, Windows, macOS và Linux được hỗ trợ.",
  },
  {
    question: "Phiên bản Android có lỗi không?",
    answer:
      "Có. Bản chuyển thể Android có các sự cố đã biết, bao gồm lỗi nhập tên và lỗi văn bản tràn màn hình trên một số kích thước màn hình. Các vấn đề này đã được nhà phát triển thừa nhận.",
  },
];

export default function ViAndroidInstallationPage() {
  return (
    <main className="min-h-screen">
      <Navigation />

      <section className="bg-surface min-h-[50vh] flex flex-col justify-center py-16 px-4 md:px-16 relative overflow-hidden">
        <div className="max-w-4xl mx-auto w-full relative z-10">
          <div className="font-[JetBrains_Mono] text-xs text-primary mb-4 uppercase tracking-widest">
            {CURRENT_VERSION} | Xác minh lần cuối: {LAST_VERIFIED_LABEL}
          </div>
          <h1 className="font-[Creepster] text-5xl md:text-7xl text-primary mb-6 leading-none">
            The Freak Circus — Phiên bản Android
          </h1>
          <p className="text-on-surface-variant text-lg max-w-2xl mb-8">
            Hướng dẫn cài đặt trên thiết bị di động. Tải APK chính thức từ itch.io và cài đặt trên Android của bạn.
          </p>
          <a
            href={ITCH_IO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-4 bg-primary text-surface font-[JetBrains_Mono] text-sm uppercase hover:bg-primary/90 transition-colors"
          >
            Truy cập trang chính thức itch.io →
          </a>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {fileInfo.map((item) => (
              <div key={item.label} className="bg-surface-container border border-outline/20 p-4">
                <div className="font-[JetBrains_Mono] text-xs text-on-surface-variant mb-1">{item.label}</div>
                {item.href ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-[Epilogue] text-sm font-bold text-primary hover:underline"
                  >
                    {item.value}
                  </a>
                ) : (
                  <div className="font-[Epilogue] text-sm font-bold text-foreground">{item.value}</div>
                )}
              </div>
            ))}
          </div>

          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            Các bước cài đặt
          </h2>
          <div className="space-y-4">
            {steps.map((s) => (
              <div key={s.step} className="bg-surface-container border border-outline/20 p-6">
                <div className="flex items-start gap-4">
                  <div className="font-[JetBrains_Mono] text-2xl text-primary">{s.step}</div>
                  <div>
                    <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-1">{s.title}</h3>
                    <p className="text-on-surface-variant text-sm leading-relaxed">{s.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            Sự cố đã biết trên Android
          </h2>
          <div className="space-y-3 mb-8">
            {knownIssues.map((item) => (
              <div key={item.issue} className="flex justify-between items-center bg-surface-container border border-outline/20 p-4">
                <span className="text-on-surface-variant text-sm">{item.issue}</span>
                <span className="font-[JetBrains_Mono] text-xs text-primary uppercase">{item.status}</span>
              </div>
            ))}
          </div>

          <div className="bg-surface-container border border-outline/20 p-6">
            <div className="font-[JetBrains_Mono] text-xs text-primary mb-2 uppercase tracking-widest">Cảnh báo an toàn</div>
            <p className="text-on-surface-variant text-sm leading-relaxed">
              Chỉ tải APK từ trang chính thức itch.io. Các phiên bản tải từ những trang web khác có thể đã bị chỉnh sửa hoặc chứa phần mềm độc hại.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            FAQ
          </h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <details key={i} className="group bg-surface-container border border-outline/20">
                <summary className="flex justify-between items-center p-6 cursor-pointer font-[Epilogue] text-lg font-semibold text-foreground list-none">
                  <span>{faq.question}</span>
                  <span className="material-symbols-outlined transition-transform group-open:rotate-180">expand_more</span>
                </summary>
                <div className="p-6 pt-0 text-on-surface-variant text-sm border-t border-outline/10">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            Trang liên quan
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">Tải xuống cho mọi nền tảng</h3>
              <p className="text-on-surface-variant text-sm mb-4">Tải bản demo cho Windows, macOS và Linux.</p>
              <Link href="/vi/download" className="text-primary font-[JetBrains_Mono] text-xs uppercase hover:underline">Hướng dẫn tải xuống →</Link>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">Chơi trong trình duyệt</h3>
              <p className="text-on-surface-variant text-sm mb-4">Chạy bản demo ngay lập tức mà không cần cài đặt gì.</p>
              <Link href="/vi/play-online" className="text-primary font-[JetBrains_Mono] text-xs uppercase hover:underline">Chơi trực tuyến →</Link>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">FAQ</h3>
              <p className="text-on-surface-variant text-sm mb-4">Các câu hỏi chung về game và trang web.</p>
              <Link href="/vi/faq" className="text-primary font-[JetBrains_Mono] text-xs uppercase hover:underline">Xem FAQ →</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">
            Cài đặt trên Android
          </h2>
          <p className="text-on-surface-variant text-sm mb-8 max-w-2xl mx-auto">
            Tải APK chính thức từ itch.io và làm theo các bước ở trên. Miễn phí, không cần tài khoản.
          </p>
          <a
            href={ITCH_IO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-4 bg-primary text-surface font-[JetBrains_Mono] text-sm uppercase hover:bg-primary/90 transition-colors"
          >
            Truy cập trang chính thức itch.io →
          </a>
        </div>
      </section>

      {/* Thanh chân trang VI */}
      <section className="max-w-4xl mx-auto px-4 md:px-16 pb-12">
        <div className="border border-outline/20 p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-on-surface-variant text-xs leading-relaxed">
            {VI_FOOTER_NOTE} Rà soát lần cuối: 8 tháng 12 năm 2026.
          </p>
          <div className="flex gap-5 font-[JetBrains_Mono] text-xs uppercase tracking-widest">
            <Link href="/vi/" className="text-primary hover:underline">
              ← QUAY VỀ TRANG CHỦ TIẾNG VIỆT /VI/
            </Link>
            <Link href="/android-installation" className="text-on-surface-variant hover:text-foreground">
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
