import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { VI_FOOTER_NOTE } from "@/i18n/vi";
import {
  CURRENT_VERSION,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
  ITCH_IO_URL,
  PLAYTIME_VALUE,
  RELEASED_DAYS_LABEL,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "FAQ về The Freak Circus | Tiếng Việt",
  description:
    "FAQ tiếng Việt: đây là game (không phải phim), nơi tải miễn phí, nền tảng, thời gian chơi, các kết thúc, lưu game, bản dịch và khi nào Day 3 ra mắt.",
  keywords: [
    "The Freak Circus câu hỏi",
    "The Freak Circus FAQ",
    "The Freak Circus miễn phí",
    "The Freak Circus phim hay game",
  ],
  alternates: { canonical: "https://freak-circus.com/vi/faq" },
};

const faqs = [
  {
    q: "The Freak Circus có phải là một bộ phim không?",
    a: "Không. Đây là một game: một visual novel kinh dị tâm lý 18+, do Neko Bueno phát triển. Nếu bạn đang tìm “phim”, thứ bạn cần tìm chính là game chính thức trên itch.io.",
  },
  {
    q: "Game có miễn phí không?",
    a: "Có. Game được tải miễn phí trên trang itch.io chính thức, kèm tùy chọn tự nguyện ủng hộ nhà phát triển. Bất kỳ trang nào thu phí hoặc bắt buộc đăng ký đều không cần thiết — và đáng ngờ.",
  },
  {
    q: "Game có trên những nền tảng nào?",
    a: "Windows, macOS, Linux và Android (APK chính thức), tất cả qua itch.io. Ngoài ra còn có phiên bản chơi trực tiếp trên trình duyệt ngay trên trang itch.io. Hướng dẫn Android: /vi/android-installation.",
  },
  {
    q: "Phiên bản hiện tại của game là gì?",
    a: `✓ Bản build công khai hiện tại là ${CURRENT_VERSION}, với ${RELEASED_DAYS_LABEL} đã phát hành và Day 3 đã lên kế hoạch (chưa có ngày).`,
  },
  {
    q: "The Freak Circus có giới hạn 18+ không?",
    a: "✓ Có. Game được xếp hạng 18+ vì kinh dị tâm lý, chủ đề trưởng thành, hình ảnh gây ám ảnh và các nội dung liên quan.",
  },
  {
    q: "Chơi game mất bao lâu?",
    a: `◐ Khoảng ${PLAYTIME_VALUE} cho cả Day 1 + Day 2, theo báo cáo của cộng đồng. Đây là ước tính, không phải con số chính thức.`,
  },
  {
    q: "Có chương 2 (Day 2) không?",
    a: "Có. Bản build công khai hiện tại bao gồm trọn vẹn Day 1 và Day 2; Day 3 đang được phát triển. Để tiến qua Day 2, walkthrough từng bước bằng tiếng Việt nằm tại /vi/walkthroughs/day-2.",
  },
  {
    q: "Các lựa chọn hoạt động thế nào?",
    a: "◐ Game đưa ra các lựa chọn hội thoại và tuyến. Báo cáo của cộng đồng cho thấy một số lựa chọn ảnh hưởng đến các cảnh và kết quả tuyến, nhưng cơ chế chính xác và các điều kiện kích hoạt ẩn vẫn chưa được xác minh đầy đủ trong bản build hiện tại.",
  },
  {
    q: "Các lựa chọn có ảnh hưởng đến kết thúc không?",
    a: `◐ Bản build hiện tại có ${ENDINGS_CONFIRMED} kết thúc được xác nhận (“Missing”). Báo cáo của cộng đồng cho thấy các lựa chọn có thể ảnh hưởng đến kết quả tuyến, nhưng điều kiện kích hoạt kết thúc chính xác vẫn chưa được xác minh.`,
  },
  {
    q: "Có bao nhiêu kết thúc?",
    a: `Trong phiên bản hiện tại có ${ENDINGS_CONFIRMED} kết thúc đã triển khai (“Missing” — một kết thúc xấu của Day 1, đạt được bằng cách chọn “Do nothing” (không làm gì) ngay từ đầu). Nhà phát triển đã thông báo ${ENDINGS_PLANNED} kết thúc bổ sung, nhưng chưa kết thúc nào có mặt trong game.`,
  },
  {
    q: "Những kết thúc nào đã được lên kế hoạch?",
    a: `✓ ${ENDINGS_PLANNED} kết thúc được nhà phát triển liệt kê là đã lên kế hoạch: kết thúc của Harlequin; kết thúc của Pierrot; kết thúc của Protagonist; và “tất cả cùng nhau” (MC với cả Pierrot và Harlequin). Chưa kết thúc nào được triển khai trong bản build hiện tại.`,
  },
  {
    q: "Pierrot là ai?",
    a: "✓ Trầm lặng, quan sát kỹ và chiếm hữu sâu sắc. Pierrot hiếm khi nói nhiều hơn mức cần thiết, nhưng sự hiện diện của anh không thể phớt lờ. Anh là một trong hai nhân vật chính của game.",
  },
  {
    q: "Harlequin là ai?",
    a: "✓ Một đối thủ đầy sức cuốn hút, biến mọi tương tác thành một phép thử nguy hiểm. Anh là đối thủ trên sân khấu của Pierrot. Nội dung tuyến của anh đã có trong bản build hiện tại, dù một số chi tiết cảnh do cộng đồng báo cáo (◐) vẫn chưa được xác minh.",
  },
  {
    q: "Jester là ai?",
    a: "△ Jester là nhân vật lừa dối/quan sát, liên quan đến các cảnh ngoài lề của Day 2. Cơ chế cụ thể, tư cách tuyến và ý nghĩa siêu tự sự vẫn chưa được xác minh.",
  },
  {
    q: "Ticket Taker là ai?",
    a: "✓ Ticket Taker là ngừi gác cổng vào của rạp xiếc, xuất hiện từ Day 1 và được mở rộng ở Day 2. Việc nhân vật này có tuyến riêng hay kết thúc riêng hay không vẫn chưa được xác minh (△).",
  },
  {
    q: "Chức năng lưu game hoạt động thế nào?",
    a: "◐ Cộng đồng báo cáo: trên trình duyệt, game dùng bộ nhớ cục bộ (local storage); trên PC, các tệp lưu nằm trong thư mục game (engine Ren'Py). Chi tiết chính xác (số ô lưu, khả năng tương thích giữa các phiên bản) chưa được xác nhận. Hướng dẫn chi tiết: /vi/guides/save-resume.",
  },
  {
    q: "Có bản dịch tiếng Việt không?",
    a: "△ Không. Tiếng Việt không phải là ngôn ngữ chính thức của game — các ngôn ngữ chính thức là tiếng Anh, tiếng Bồ Đào Nha (BR) và tiếng Trung. Trang này là một bản dịch fan. Ngoài ra còn có các bản dịch fan cho tiếng Tây Ban Nha, tiếng Nga và tiếng Indonesia.",
  },
  {
    q: "Khi nào Day 3 ra mắt?",
    a: "Chưa có ngày chính thức. AMA ngày 28-08-2026: nhà phát triển hy vọng phát hành bản cập nhật “trước cuối năm”, như một nguyện vọng. Cập nhật hằng tuần ngày 18-09-2026: một tuyến đã gần như hoàn chỉnh. Trạng thái đầy đủ: /vi/day-3.",
  },
  {
    q: "Tải APK từ các trang khác có an toàn không?",
    a: `Không. Nguồn chính thức duy nhất là ${ITCH_IO_URL}. Các bản APK mirror có thể chứa phiên bản cũ hoặc đã bị chỉnh sửa. Nếu bạn đã tải ở nơi khác, hãy so sánh tên tệp với tên trên trang chính thức.`,
  },
  {
    q: "Trang này có chứa spoiler không?",
    a: "✓ Có. Kho lưu trữ này dành cho những ngừi đã bắt đầu chơi game hoặc đang muốn xem spoiler và phân tích thuyết một cách rõ ràng.",
  },
];

export default function ViFaq() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      <section className="relative overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-12">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            CÂU HỎI THƯỜNG GẶP · RÀ SOÁT NGÀY 8 THÁNG 12 NĂM 2026
          </p>
          <h1 className="font-archive text-4xl md:text-6xl leading-[0.9] mb-4">FAQ</h1>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed">
            Câu trả lời trực tiếp, kèm nhãn bằng chứng: <span className="text-circus-red">✓ Đã xác nhận</span>,{" "}
            <span className="text-circus-red">◐ Cộng đồng báo cáo</span>.
          </p>
          <p className="text-faint-paper text-sm max-w-2xl leading-relaxed mt-4">
            <span className="text-circus-red">△ Chưa xác minh</span>: Trang này là bản dịch fan. Ngôn ngữ
            chính thức của game là tiếng Anh, tiếng Bồ Đào Nha và tiếng Trung; chỉ văn bản gốc mới có giá trị.
          </p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 md:px-12 py-12">
        <div className="space-y-4 mb-12">
          {faqs.map((faq) => (
            <details key={faq.q} className="group border border-dark-border open:border-circus-red/50">
              <summary className="cursor-pointer list-none p-5 font-archive text-base flex items-center justify-between gap-4">
                {faq.q}
                <span className="text-circus-red text-xs font-label tracking-widest group-open:rotate-45 transition-transform">
                  +
                </span>
              </summary>
              <p className="px-5 pb-5 text-faint-paper text-sm leading-relaxed">{faq.a}</p>
            </details>
          ))}
        </div>

        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">{VI_FOOTER_NOTE} Rà soát lần cuối: 8 tháng 12 năm 2026.</p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/vi/" className="text-circus-red hover:opacity-80">
              ← VỀ TRANG CHỦ (VI)
            </Link>
            <Link href="/faq" className="text-faint-paper hover:text-paper">
              ENGLISH VERSION
            </Link>
          </div>
        </div>
      </section>

      <ContinueExploring lang="vi" />
      <Footer />
    </main>
  );
}
