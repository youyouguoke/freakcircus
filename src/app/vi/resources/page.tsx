import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { VI_FOOTER_NOTE } from "@/i18n/vi";
import { CURRENT_VERSION, ENDINGS_CONFIRMED, ENDINGS_PLANNED } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Tài nguyên Freak Circus | Đồ thị nhúng, hướng dẫn chia sẻ và liên kết",
  description:
    "Tài nguyên nhúng miễn phí dành cho nhà sáng tạo nội dung The Freak Circus: đồ thị kết thúc, hướng dẫn nhân vật, tier list và thẻ mạng xã hội. Liên kết về kho lưu trữ.",
  keywords: [
    "tài nguyên Freak Circus",
    "nhúng Freak Circus",
    "đồ thị Freak Circus",
    "tier list Freak Circus",
    "infographic Freak Circus",
    "tài nguyên visual novel",
    "hướng dẫn có thể nhúng",
  ],
  openGraph: {
    title: "Tài nguyên Freak Circus — Nội dung nhúng miễn phí",
    description:
      "Tài nguyên nhúng miễn phí dành cho nhà sáng tạo nội dung: đồ thị kết thúc, hướng dẫn nhân vật và thẻ mạng xã hội.",
    type: "website",
    url: "https://freak-circus.com/vi/resources",
    siteName: "Freak Circus Hub",
  },
  alternates: {
    canonical: "https://freak-circus.com/vi/resources",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tài nguyên Freak Circus — Nội dung nhúng miễn phí | Freak Circus Hub",
    description:
      "Đồ thị kết thúc, hướng dẫn nhân vật và thẻ mạng xã hội. Liên kết về kho lưu trữ.",
  },
};

const endingsStatusVi = `Bản build hiện tại có ${ENDINGS_CONFIRMED} kết thúc đã xác nhận («Missing»). Nhà phát triển đã liệt kê ${ENDINGS_PLANNED} kết thúc đã lên kế hoạch trên itch.io, nhưng chưa có kết thúc nào được triển khai.`;

const embeddableCharts = [
  {
    title: "Tổng quan tất cả kết thúc",
    description: `Thông tin đã xác minh về các kết thúc của The Freak Circus. ${ENDINGS_CONFIRMED} kết thúc đã xác nhận (Missing) cùng ${ENDINGS_PLANNED} kết thúc đã lên kế hoạch do nhà phát triển liệt kê.`,
    url: "https://freak-circus.com/endings",
    pageHref: "/vi/endings",
    embedCode: `<a href=\"https://freak-circus.com/endings\" title=\"Freak Circus Endings Guide\">Freak Circus Endings Guide</a> — <a href=\"https://freak-circus.com\">Freak Circus Hub</a>`,
    tags: ["kết thúc", "hướng dẫn", "đã xác minh"],
  },
  {
    title: "Bản đồ tuyến nhân vật",
    description: "Bản đồ tương tác về mối quan hệ giữa các nhân vật, hiển thị mọi tuyến, sự phụ thuộc và những kết nối ẩn.",
    url: "https://freak-circus.com/characters",
    pageHref: "/vi/characters",
    embedCode: `<a href=\"https://freak-circus.com/characters\" title=\"Freak Circus Character Guide\">Freak Circus Characters</a> — <a href=\"https://freak-circus.com\">Freak Circus Hub</a>`,
    tags: ["nhân vật", "tuyến", "bản đồ"],
  },
  {
    title: "Tier list độ khó kết thúc",
    description: "Thông tin các kết thúc kèm trạng thái xác minh. Chỉ có «Missing» được xác nhận — các kết thúc đã lên kế hoạch được gắn nhãn rõ ràng.",
    url: "https://freak-circus.com/endings",
    pageHref: "/vi/endings",
    embedCode: `<a href=\"https://freak-circus.com/endings\" title=\"Freak Circus Ending Guide\">Ending Verification Guide</a> — <a href=\"https://freak-circus.com\">Freak Circus Hub</a>`,
    tags: ["kết thúc", "xác minh", "hướng dẫn"],
  },
  {
    title: "Hướng dẫn điểm lưu",
    description: "Các vị trí lưu thiết yếu cho mọi tuyến, kèm giải thích về các bộ đếm ẩn.",
    url: "https://freak-circus.com/guides/save-resume",
    pageHref: "/vi/guides/save-resume",
    embedCode: `<a href=\"https://freak-circus.com/guides/save-resume\" title=\"Freak Circus Save Guide\">Save Points Guide</a> — <a href=\"https://freak-circus.com\">Freak Circus Hub</a>`,
    tags: ["lưu", "hướng dẫn", "thiết yếu"],
  },
];

const socialCards = [
  {
    platform: "Reddit",
    title: "Các kết thúc của The Freak Circus — điều gì thực sự được xác nhận so với đã lên kế hoạch",
    body: `Tôi đã theo dõi tình hình các kết thúc trong The Freak Circus. ${endingsStatusVi}\n\nHướng dẫn đã xác minh: https://freak-circus.com/endings\n\nĐây là kho lưu trữ do fan duy trì, không liên kết với nhà phát triển. Rất hoan nghênh góp ý chỉnh sửa!`,
    subreddit: "r/visualnovels",
  },
  {
    platform: "Reddit",
    title: "The Freak Circus có theo dõi các lần chơi của bạn không? Quan sát từ cộng đồng",
    body: "Một số ngườ chơi báo cáo rằng hội thoại dường như thay đổi sau khi chơi lại nhiều lần trong The Freak Circus. Liệu đây là thiết kế cố ý hay chỉ là cảm nhận của ngườ chơi vẫn đang được tranh luận.\n\nQuan sát từ cộng đồng: https://freak-circus.com/theories/pierrot-remembers-routes\n\nCó ai khác từng nhận thấy điều này không? Game miễn phí trên itch.io.",
    subreddit: "r/horrorgaming",
  },
  {
    platform: "Reddit",
    title: "The Freak Circus — phân tích cộng đồng về hành vi của Pierrot qua các lần chơi",
    body: "Tôi đã ghi lại hội thoại của Pierrot qua nhiều lần chơi. Một số ngườ chơi báo cáo những thay đổi có tham chiếu đến các lần chơi trước, nhưng điều này chưa được xác minh độc lập.\n\nPhân tích cộng đồng: https://freak-circus.com/theories/pierrot-remembers-routes\n\nGame miễn phí trên itch.io nếu bạn muốn tự kiểm chứng.",
    subreddit: "r/visualnovels",
  },
  {
    platform: "Tumblr",
    title: "Các kết thúc của The Freak Circus — hướng dẫn đã xác minh về điều gì được xác nhận và điều gì đã lên kế hoạch",
    body: `Cho những bạn tò mò về các kết thúc trong The Freak Circus:\n\n✅ ${ENDINGS_CONFIRMED} kết thúc đã xác nhận ('Missing' — kết thúc xấu)\n📋 ${ENDINGS_PLANNED} kết thúc đã lên kế hoạch do nhà phát triển liệt kê (chưa có trong game)\n⚠️ Game vẫn đang ở ${CURRENT_VERSION}\n\nHướng dẫn đã xác minh: https://freak-circus.com/endings\nHướng dẫn nhân vật: https://freak-circus.com/characters\n\n#freakcircus #the-freak-circus #visualnovel #horrorgame #indiegame`,
    tags: ["freakcircus", "visualnovel", "horrorgame"],
  },
  {
    platform: "Tumblr",
    title: "Phân tích nhân vật Pierrot — vì sao anh là nhân vật chính phức tạp nhất trong horror VN",
    body: "Pierrot trong The Freak Circus không chỉ là một chú hề buồn — anh là nhân vật dường như GHI NHỚ lựa chọn của bạn qua các lần chơi. Cộng đồng đã ghi lại những thay đổi hội thoại có tham chiếu đến các lần chơi trước.\n\nPhân tích đầy đủ: https://freak-circus.com/characters/pierrot\n\nYếu tố siêu truyện (meta-narrative) trong game này thực sự đáng lo ngại. Game miễn phí trên itch.io.\n\n#freakcircus #pierrot #visualnovel #horrorgame #characteranalysis",
    tags: ["freakcircus", "pierrot", "characteranalysis"],
  },
];

const quickLinks = [
  { label: "Hướng dẫn kết thúc", href: "/vi/endings", description: `${ENDINGS_CONFIRMED} đã xác nhận + ${ENDINGS_PLANNED} đã lên kế hoạch` },
  { label: "Hướng dẫn nhân vật", href: "/vi/characters", description: "Walkthrough từng tuyến cho mọi nhân vật" },
  { label: "Walkthroughs", href: "/vi/walkthroughs", description: "Hướng dẫn theo từng ngày cho mọi tuyến" },
  { label: "Lưu trữ lore", href: "/vi/lore", description: "Dòng thờ gian, biểu tượng và ý nghĩa ẩn" },
  { label: "Thuyết cộng đồng", href: "/vi/theories", description: "Điều tra và phân tích của fan" },
  { label: "Hướng dẫn lưu", href: "/vi/guides/save-resume", description: "Điểm lưu quan trọng và bộ đếm ẩn" },
];

export default function ViResourcesPage() {
  return (
    <main className="min-h-screen bg-surface">
      <Navigation />

      {/* Hero */}
      <section className="bg-surface min-h-[40vh] flex flex-col justify-center pt-8 pb-16 px-4 md:px-16 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-surface" />
        </div>
        <div className="max-w-4xl mx-auto w-full relative z-10">
          <div className="flex flex-wrap gap-3 mb-6">
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">NHÚNG</span>
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">CHIA SẺ</span>
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">LIÊN KẾT</span>
          </div>
          <h1 className="font-[Creepster] text-4xl md:text-6xl text-primary mb-6">
            Tài nguyên để liên kết và chia sẻ
          </h1>
          <p className="text-on-surface-variant text-lg max-w-2xl mb-8">
            Nội dung nhúng miễn phí dành cho nhà sáng tạo nội dung, biên tập viên wiki và thành viên cộng đồng. Liên kết về kho lưu trữ và giúp ngườ chơi tìm thấy thông tin họ cần.
          </p>
        </div>
      </section>

      {/* Đồ thị và hướng dẫn có thể nhúng */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">Đồ thị và hướng dẫn có thể nhúng</h2>
          <p className="text-on-surface-variant text-sm mb-8 max-w-2xl">
            Sao chép đoạn HTML để nhúng các tài nguyên này vào wiki, blog hoặc bài viết trên diễn đàn của bạn. Các đoạn mã bên dưới giữ nguyên văn bản neo tiếng Anh để liên kết hoạt động trên các trang web bên thứ ba; chúng tôi chỉ yêu cầu một liên kết ngược về Freak Circus Hub.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {embeddableCharts.map((chart) => (
              <div key={chart.title} className="bg-surface-container border border-outline/20 p-6">
                <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">{chart.title}</h3>
                <p className="text-on-surface-variant text-sm mb-4">{chart.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {chart.tags.map((tag) => (
                    <span key={tag} className="font-[JetBrains_Mono] text-xs px-2 py-1 border border-outline/30 text-on-surface-variant">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="bg-surface border border-outline/20 p-3 mb-4">
                  <code className="text-xs text-on-surface-variant break-all">{chart.embedCode}</code>
                </div>
                <Link href={chart.pageHref} className="font-[JetBrains_Mono] text-xs text-primary hover:underline">
                  XEM TRANG →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bài viết dựng sẵn */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">Bài viết dựng sẵn</h2>
          <p className="text-on-surface-variant text-sm mb-8 max-w-2xl">
            Các bài viết dựng sẵn cho Reddit, Tumblr và các nền tảng khác. Sao chép, tùy chỉnh và đăng — chỉ cần thêm trải nghiệm của riêng bạn.
          </p>
          <div className="space-y-6">
            {socialCards.map((card) => (
              <div key={card.title} className="bg-surface-container border border-outline/20 p-6">
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-[JetBrains_Mono] text-xs px-3 py-1 bg-primary text-surface">{card.platform}</span>
                  {card.subreddit && (
                    <span className="font-[JetBrains_Mono] text-xs text-on-surface-variant">{card.subreddit}</span>
                  )}
                </div>
                <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-3">{card.title}</h3>
                <div className="bg-surface border border-outline/20 p-4 mb-4">
                  <pre className="text-sm text-on-surface-variant whitespace-pre-wrap font-sans">{card.body}</pre>
                </div>
                {card.tags && (
                  <div className="flex flex-wrap gap-2">
                    {card.tags.map((tag) => (
                      <span key={tag} className="font-[JetBrains_Mono] text-xs text-primary">#{tag}</span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Danh mục liên kết nhanh */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">Danh mục liên kết nhanh</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {quickLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="bg-surface-container border border-outline/20 p-4 hover:border-primary transition-colors group"
              >
                <div className="font-[JetBrains_Mono] text-xs text-primary mb-1">LIÊN KẾT TRỰC TIẾP</div>
                <div className="font-[Epilogue] text-base font-bold text-foreground group-hover:text-primary transition-colors">
                  {link.label}
                </div>
                <div className="text-on-surface-variant text-sm mt-1">{link.description}</div>
                <div className="font-[JetBrains_Mono] text-xs text-on-surface-variant mt-2 break-all">
                  freak-circus.com{link.href}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Thanh chân trang */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-12">
        <div className="border border-outline/20 p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-on-surface-variant text-xs leading-relaxed">
            {VI_FOOTER_NOTE} Rà soát lần cuối: 8 tháng 12 năm 2026.
          </p>
          <div className="flex gap-5 font-[JetBrains_Mono] text-xs">
            <Link href="/vi/" className="text-primary hover:underline">
              ← VỀ /VI/
            </Link>
            <Link href="/resources" className="text-on-surface-variant hover:text-primary">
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
