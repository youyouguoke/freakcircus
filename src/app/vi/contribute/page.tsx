import { Metadata } from "next";
import Link from "next/link";
import { CURRENT_VERSION, LAST_VERIFIED_LABEL } from "@/lib/site-facts";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { VI_FOOTER_NOTE } from "@/i18n/vi";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Đóng góp cho Freak Circus Hub | Thuyết, hướng dẫn và chỉnh sửa từ cộng đồng",
  description:
    "Giúp mở rộng kho lưu trữ của The Freak Circus. Gửi thuyết, chỉnh sửa hướng dẫn, chia sẻ những khám phá ẩn hoặc đóng góp walkthrough. Cộng đồng giữ cho rạp xiếc tiếp tục sống.",
  keywords: [
    "The Freak Circus đóng góp",
    "cộng đồng The Freak Circus",
    "gửi thuyết",
    "thuyết của fan",
    "wiki The Freak Circus",
    "chỉnh sửa The Freak Circus",
    "hướng dẫn cộng đồng",
  ],
  openGraph: {
    title: "Đóng góp cho Freak Circus Hub",
    description:
      "Gửi thuyết, chỉnh sửa hướng dẫn, chia sẻ những khám phá ẩn. Cộng đồng giữ cho rạp xiếc tiếp tục sống.",
    type: "website",
    url: "https://freak-circus.com/vi/contribute",
    siteName: "Freak Circus Hub",
  },
  alternates: {
    canonical: "https://freak-circus.com/vi/contribute",
  },
};

const contributionTypes = [
  {
    icon: "🧩",
    title: "Gửi một thuyết",
    description:
      "Bạn có một thuyết về lore của rạp xiếc, mối liên hệ giữa các nhân vật hay những ý nghĩa ẩn? Chúng tôi đăng các thuyết của fan được nghiên cứu kỹ lưỡng với đầy đủ ghi công.",
    examples: [
      "Mối liên hệ của Columbina với Vụ hỏa hoạn rạp xiếc đầu tiên",
      "Thuyết về thân phận thật của The Doctor",
      "Lý do Pierrot ghi nhớ xuyên các vòng lặp",
    ],
    link: "/vi/theories",
  },
  {
    icon: "📝",
    title: "Sửa một hướng dẫn",
    description:
      "Bạn phát hiện lỗi trong walkthrough, điều kiện kết thúc hoặc phân tích nhân vật của chúng tôi? Hãy giúp chúng tôi giữ cho kho lưu trữ chính xác.",
    examples: [
      "Liệt kê sai lựa chọn hội thoại",
      "Điều kiện mở khóa kết thúc đã thay đổi",
      "Thiếu một trigger ẩn",
    ],
    link: "/vi/walkthroughs",
  },
  {
    icon: "🔍",
    title: "Chia sẻ một khám phá",
    description:
      "Bạn tìm thấy điều gì đó ẩn trong file game, một bí mật mới hoặc một tương tác chưa được ghi lại? Chúng tôi sẽ xác minh và thêm vào với đầy đủ ghi công.",
    examples: [
      "Hội thoại ẩn mới trong phiên bản hiện tại",
      "Sprite không dùng đến tìm thấy trong file game",
      "Điều kiện kết thúc mới được phát hiện",
    ],
    link: "/vi/lore",
  },
  {
    icon: "📖",
    title: "Viết walkthrough",
    description:
      "Bạn nắm rõ chi tiết một tuyến cụ thể? Đóng góp walkthrough theo từng ngày cho các tuyến nhân vật mà chúng tôi chưa đề cập.",
    examples: [
      "Tài liệu về truyền thuyết của Columbina",
      "Hướng dẫn các file ẩn của The Doctor",
      "Phỏng đoán về tuyến của Ticket Taker",
    ],
    link: "/vi/walkthroughs",
  },
];

const communityStats = [
  { label: "Thuyết từ cộng đồng", value: "25+" },
  { label: "Biến thể kết thúc", value: "14" },
  { label: "Tuyến nhân vật", value: "8+" },
  { label: "Bí mật ẩn", value: "40+" },
];

export default function ViContributePage() {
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
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">GỬI BÀI</span>
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">XÁC MINH</span>
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">GHI CÔNG</span>
          </div>
          <h1 className="font-[Creepster] text-4xl md:text-6xl text-primary mb-6">
            Rạp xiếc cần bạn
          </h1>
          <p className="text-on-surface-variant text-lg max-w-2xl mb-8">
            Freak Circus Hub được duy trì bởi cộng đồng. Mọi thuyết, chỉnh sửa và khám phá đều đến từ những người chơi như bạn. Gửi phát hiện của bạn và được ghi công trong kho lưu trữ.
          </p>
          <div className="flex flex-wrap gap-8 mb-8">
            {communityStats.map((stat) => (
              <div key={stat.label}>
                <div className="font-[Creepster] text-2xl text-primary">{stat.value}</div>
                <div className="font-[JetBrains_Mono] text-xs text-on-surface-variant">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contribution Types */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">Cách đóng góp</h2>
          <p className="text-on-surface-variant text-sm mb-10 max-w-2xl">
            Chọn loại đóng góp của bạn. Mọi bài gửi đều được xem xét và ghi công.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {contributionTypes.map((type) => (
              <div key={type.title} className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
                <div className="flex items-start gap-4 mb-4">
                  <span className="text-3xl">{type.icon}</span>
                  <div>
                    <h3 className="font-[Epilogue] text-xl font-bold text-foreground">{type.title}</h3>
                    <p className="text-on-surface-variant text-sm mt-1">{type.description}</p>
                  </div>
                </div>
                <div className="mb-4">
                  <div className="font-[JetBrains_Mono] text-xs text-primary mb-2">VÍ DỤ</div>
                  <ul className="space-y-1">
                    {type.examples.map((ex) => (
                      <li key={ex} className="text-on-surface-variant text-sm flex items-start gap-2">
                        <span className="text-primary mt-1">›</span>
                        {ex}
                      </li>
                    ))}
                  </ul>
                </div>
                <Link href={type.link} className="font-[JetBrains_Mono] text-xs text-primary hover:underline">
                  XEM CÁC TRANG LIÊN QUAN →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Submission Guidelines */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">Hướng dẫn gửi bài</h2>
          <div className="space-y-6">
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">Cần có bằng chứng</h3>
              <p className="text-on-surface-variant text-sm">
                Mọi bài gửi phải kèm bằng chứng: ảnh chụp màn hình, dữ liệu file game, mốc thời gian video hoặc các bước có thể tái hiện. Các tuyên bố chưa được xác minh sẽ được đánh dấu «Đang điều tra», với đầy đủ ghi công cho người phát hiện.
              </p>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">Ghi công và quyền tác giả</h3>
              <p className="text-on-surface-variant text-sm">
                Người đóng góp được ghi công bằng tên (hoặc nickname) trên trang liên quan. Các khám phá quan trọng được giới thiệu trong mục Khám Phá Từ Cộng Đồng. Bạn giữ toàn bộ quyền sở hữu đối với phát hiện của mình.
              </p>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">Không tiết lộ nội dung khi thiếu cảnh báo</h3>
              <p className="text-on-surface-variant text-sm">
                Mọi chi tiết về kết thúc, điều kiện bí mật và tình tiết cốt truyện phải đi kèm cảnh báo spoiler. Chúng tôi bảo vệ người chơi lần đầu, đồng thời ghi lại mọi thứ cho những người chơi hoàn thiện.
              </p>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">Phiên bản game</h3>
              <p className="text-on-surface-variant text-sm">
                Luôn ghi rõ phiên bản game khi báo cáo khám phá. Nội dung có thể thay đổi giữa các bản cập nhật. Phiên bản hiện tại đã biết: {CURRENT_VERSION} (xác minh lần cuối {LAST_VERIFIED_LABEL}).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Submit CTA */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">Sẵn sàng gửi bài?</h2>
          <p className="text-on-surface-variant mb-8 max-w-xl mx-auto">
            Gửi khám phá, thuyết hoặc chỉnh sửa của bạn cho đội ngũ của chúng tôi. Chúng tôi xem xét mọi bài gửi trong vòng 48 giờ.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="mailto:hello@freak-circus.com?subject=Community Submission: [Your Topic]"
              className="px-8 py-4 bg-primary text-surface font-[JetBrains_Mono] text-sm uppercase hover:bg-primary/90 transition-colors border-2 border-primary shadow-[4px_4px_0px_#000]"
            >
              Gửi bài qua e-mail
            </a>
            <Link
              href="/vi/faq"
              className="px-8 py-4 border border-outline/30 text-on-surface-variant hover:border-primary hover:text-primary transition-colors font-[JetBrains_Mono] text-sm uppercase"
            >
              Đọc FAQ
            </Link>
          </div>
        </div>
      </section>

      {/* Community Links */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">Tham gia cộng đồng</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">Reddit</h3>
              <p className="text-on-surface-variant text-sm mb-4">
                Tham gia thảo luận trên r/visualnovels và r/horrorgaming. Chia sẻ thuyết và phát hiện của bạn với cộng đồng.
              </p>
              <span className="font-[JetBrains_Mono] text-xs text-primary">r/visualnovels · r/horrorgaming</span>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">Tumblr</h3>
              <p className="text-on-surface-variant text-sm mb-4">
                Theo dõi #freakcircus và #the-freak-circus để xem fan art, thuyết và nội dung cộng đồng.
              </p>
              <span className="font-[JetBrains_Mono] text-xs text-primary">#freakcircus · #visualnovel</span>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">YouTube</h3>
              <p className="text-on-surface-variant text-sm mb-4">
                Xem các video chơi game, video thuyết và tổng hợp kết thúc. Hãy tự tạo video của bạn và liên kết về kho lưu trữ.
              </p>
              <span className="font-[JetBrains_Mono] text-xs text-primary">Let&apos;s Plays · Video thuyết</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer bar */}
      <section className="bg-surface py-12 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <div className="border border-outline/20 p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
            <p className="text-on-surface-variant text-xs leading-relaxed">
              {VI_FOOTER_NOTE} Rà soát lần cuối: 8 tháng 12 năm 2026.
            </p>
            <div className="flex gap-5 font-[JetBrains_Mono] text-xs tracking-widest">
              <Link href="/vi/" className="text-primary hover:underline">
                ← VỀ TRANG CHỦ (VI)
              </Link>
              <Link href="/contribute" className="text-on-surface-variant hover:text-primary">
                ENGLISH VERSION →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ContinueExploring lang="vi" />
      <Footer />
    </main>
  );
}
