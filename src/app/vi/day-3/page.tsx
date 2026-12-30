import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import Day3Subscribe from "@/components/Day3Subscribe";
import { VI_FOOTER_NOTE, VI_STATUS_LABELS } from "@/i18n/vi";
import { CURRENT_VERSION, ENDINGS_PLANNED, RELEASED_DAYS_LABEL } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Theo dõi phát hành Day 3 của The Freak Circus — Chưa có ngày công bố (đã xác minh) | Tiếng Việt",
  description:
    "Trang theo dõi đã xác minh cho The Freak Circus Day 3: chưa có ngày phát hành chính thức, chưa có bản build công khai. Xác minh lần cuối theo các nguồn chính thức — cập nhật đã xác nhận, bác bỏ tin đồn và nơi xem tin tức chính thức.",
  keywords: [
    "The Freak Circus Day 3 ngày phát hành",
    "Freak Circus v0.3",
    "phát hành Day 3",
    "cập nhật Freak Circus",
    "Day 3 đã xác nhận",
    "phát triển Freak Circus",
    "trạng thái Day 3",
    "roadmap Freak Circus",
  ],
  openGraph: {
    title: "Theo dõi phát hành Day 3 của The Freak Circus — Chưa có ngày công bố (đã xác minh)",
    description:
      "Trang theo dõi đã xác minh cho The Freak Circus Day 3: chưa có ngày phát hành chính thức, chưa có bản build công khai. Cập nhật đã xác nhận, bác bỏ tin đồn và nguồn chính thức.",
    type: "article",
    url: "https://freak-circus.com/vi/day-3",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Theo dõi phát hành Day 3 của The Freak Circus — Chưa có ngày công bố (đã xác minh)",
    description:
      "Trang theo dõi đã xác minh cho The Freak Circus Day 3: chưa có ngày phát hành chính thức, chưa có bản build công khai. Cập nhật đã xác nhận, bác bỏ tin đồn và nguồn chính thức.",
  },
  alternates: {
    canonical: "https://freak-circus.com/vi/day-3",
  },
};

const LAST_VERIFIED = "2026-12-30";

/* Huy hiệu trạng thái xác minh: bốn màu, nhãn tiếng Việt
   (khớp với VI_STATUS_LABELS trong src/i18n/vi.ts) */
const badge = {
  confirmed: "bg-primary/15 text-primary border-primary/40",
  unknown: "bg-surface-container text-on-surface-variant border-outline/30",
  unverified: "bg-blood/10 text-blood border-blood/40",
  theory: "bg-tertiary/10 text-tertiary border-tertiary/40",
} as const;

type BadgeKind = keyof typeof badge;

const badgeLabels: Record<BadgeKind, string> = {
  confirmed: VI_STATUS_LABELS.confirmed, // "Đã xác nhận"
  unknown: "Chưa công bố",
  unverified: VI_STATUS_LABELS.unverified, // "Chưa xác minh"
  theory: VI_STATUS_LABELS.theory, // "Thuyết"
};

function StatusBadge({ kind, children }: { kind: BadgeKind; children?: React.ReactNode }) {
  return (
    <span className={`font-[JetBrains_Mono] text-[11px] px-2 py-0.5 border whitespace-nowrap ${badge[kind]}`}>
      {children ?? badgeLabels[kind]}
    </span>
  );
}

const faqData = [
  {
    q: "Khi nào thì Day 3 của The Freak Circus phát hành?",
    a: "Chưa có ngày phát hành chính thức nào được công bố. Nhà phát triển chưa đưa ra ngày cụ thể, thời điểm truy cập beta hay bản build chơi được nào cho Day 3.",
  },
  {
    q: "Day 3 đã được xác nhận chưa?",
    a: "Day 3 đang được phát triển tích cực — được xác nhận qua roadmap công khai và các bản cập nhật hàng tuần của nhà phát triển. Tuy nhiên, «đang phát triển» không đồng nghĩa với «đã phát hành» hay «đã có ngày phát hành».",
  },
  {
    q: "Day 3 có đang trong giai đoạn beta không?",
    a: "Một bản beta kín đang diễn ra: nhà phát triển xác nhận ngày 29 tháng 10 năm 2026 rằng các bài kiểm thử beta đầu tiên đã bắt đầu, và bản cập nhật tuần ngày 30 tháng 10 mô tả việc sửa các phần của beta. Không có đăng ký beta công khai, khung thời gian hay bản build beta nào.",
  },
  {
    q: "Tôi có thể chơi Day 3 ngay bây giờ không?",
    a: `Không. Không tồn tại bản build, beta hay early access công khai nào của Day 3. Phiên bản công khai hiện tại là ${CURRENT_VERSION}. Bất kỳ trang nào tuyên bố cung cấp bản tải Day 3, APK hay bản build rò rỉ đều chưa được xác minh và có thể không an toàn.`,
  },
  {
    q: "File lưu của tôi có được chuyển sang Day 3 không?",
    a: "Nhà phát triển chưa xác nhận chi tiết về khả năng tương thích của file lưu. Theo thông lệ thường gặp của visual novel, file lưu có thể được giữ lại, nhưng điều này không được đảm bảo.",
  },
  {
    q: "Day 3 sẽ bao gồm nội dung gì?",
    a: "Chưa có danh sách nội dung chính thức nào được công bố. Suy đoán của cộng đồng bao gồm các ending mới, tuyến nhân vật mở rộng và câu chuyện của Ticket Taker — nhưng không có gì trong số đó được xác nhận.",
  },
  {
    q: "Các video Day 3 trên YouTube có thật không?",
    a: "Không. Tính đến lần xác minh gần nhất, không tồn tại bản build Day 3 công khai nào. Các video YouTube tuyên bố cho thấy nội dung Day 3, rò rỉ hay cảnh đã mở khóa đều sử dụng nội dung dựng giả, mod hoặc suy đoán.",
  },
  {
    q: "Tôi nên làm gì trong lúc chờ Day 3?",
    a: `Hãy chơi bản build ${CURRENT_VERSION} hiện tại. Bản build hiện tại có 1 ending đã xác nhận («Missing»). Nhà phát triển đã lên kế hoạch ${ENDINGS_PLANNED} ending bổ sung, nhưng chưa có ending nào được triển khai. Hãy đọc kho lore và lưu trước mỗi lựa chọn quan trọng.`,
  },
];

/* Bảng trạng thái phát hành: mục / trạng thái / cơ sở */
const releaseStatusRows: { item: string; kind: BadgeKind; status: string; note: string }[] = [
  { item: "Ngày phát hành Day 3", kind: "unknown", status: "Chưa công bố", note: "Nhà phát triển chưa từng đưa ra ngày nào" },
  { item: "Bản build công khai chơi được", kind: "unknown", status: "Không có", note: `itch.io vẫn phục vụ ${CURRENT_VERSION} (${RELEASED_DAYS_LABEL})` },
  { item: "Thông báo phát hành chính thức", kind: "unknown", status: "Chưa có", note: "Không có bài đăng phát hành trên các kênh chính thức" },
  { item: "Tiến độ phát triển", kind: "confirmed", status: "Beta Day 3 đang được kiểm thử (từ tháng 10 năm 2026)", note: "Bài đăng bắt đầu beta 2026-10-29 + bản cập nhật tuần 2026-11-27 (hình ảnh, hội thoại và âm thanh của một tuyến chạy đồng bộ; một kết thúc bổ sung đã hoàn thành) + bản cập nhật lập trình 2026-12-11 (riêng lập trình gần nửa chặng) + bản cập nhật tiến độ tổng thể 2026-12-19 (\"thực sự hoàn thành một nửa\" — mọi thứ chạy, chỉ còn vài artwork; gồm hai bad endings)" },
  { item: "Beta công khai", kind: "unknown", status: "Chưa có", note: "Chỉ có beta kín; chưa công bố đăng ký hay khung thời gian" },
  { item: "Khả năng có của «Chapter 3»", kind: "unknown", status: "Chưa xác nhận", note: "«Chapter 3» là tên cộng đồng đặt cho cùng bản cập nhật Day 3" },
];

const officiallyConfirmed = [
  "Bản cập nhật đang được phát triển tích cực bởi nhà sáng tạo duy nhất (bài đăng làm rõ canon, 2026-10-05).",
  "Kịch bản của bản cập nhật đã hoàn thành; phần việc còn lại là lập trình và art (roadmap + các bản cập nhật tuần từ giữa năm 2026).",
  "Một bản beta kín đang diễn ra: các bài kiểm thử beta đầu tiên bắt đầu trước ngày 2026-10-29; tuần của 2026-10-30 dành cho việc sửa các phần của beta về độ chính xác và trình bày (bài đăng chính thức, 2026-10-29 / 2026-10-30).",
  "Beta Day 3 bao phủ khoảng 30–40% những gì bản cập nhật sẽ bao gồm — ước tính phạm vi do chính nhà phát triển đưa ra, không phải lịch trình (bản cập nhật tuần, 2026-10-16).",
  "Nhà phát triển muốn phát hành bản cập nhật trong năm nay nhưng nói rõ không thể hứa ngày (AMA chính thức, 2026-08-28).",
  `Bản build công khai hiện tại là ${CURRENT_VERSION} với một ending đã xác nhận («Missing»); ${ENDINGS_PLANNED} ending tiếp theo đã được lên kế hoạch nhưng chưa được triển khai (kế hoạch từ FAQ chính thức + xác minh trong game).`,
  "Chỉ blog chính thức và mạng xã hội chính thức mới được tính là xác nhận canon; blog cá nhân của moderator thì không (tuyên bố của nhà phát triển, 2026-10-05).",
];

/* Theo dõi tin sai lệch: phản hồi các tuyên bố, không nêu tên trang nào */
const misinformationWatch = [
  {
    claim: "«Tải trọn bộ Day 3» hoặc file APK Day 3",
    evidence: `Không tồn tại bản build Day 3 công khai nào; kênh phân phối hợp lệ duy nhất là trang itch.io chính thức, vẫn đang phục vụ ${CURRENT_VERSION} (kiểm tra ngày ${LAST_VERIFIED}). Các bản sao chép trái phép thường kèm adware.`,
    verdict: "unverified" as BadgeKind,
    verdictLabel: "SAI / KHÔNG AN TOÀN",
  },
  {
    claim: "Gameplay Day 3 bị rò rỉ hoặc video cảnh đã mở khóa",
    evidence: "Khi không có bản build công khai hay bản rò rỉ nào, footage được trình bày như Day 3 không thể đến từ game thật. Nội dung dựng giả, mod hoặc suy đoán rất phổ biến trong mảng này.",
    verdict: "unverified" as BadgeKind,
    verdictLabel: "KHÔNG PHẢI GAMEPLAY THẬT",
  },
  {
    claim: "Ngày phát hành Day 3 cụ thể được chia sẻ trên mạng xã hội",
    evidence: "Nhà phát triển tuyên bố không có mốc thời gian cố định và không thể hứa ngày (AMA chính thức, 2026-08-28). Bất kỳ ngày cụ thể nào không được đăng qua kênh chính thức đều không đến từ nhà phát triển.",
    verdict: "unverified" as BadgeKind,
    verdictLabel: "KHÔNG CHÍNH THỨC",
  },
  {
    claim: "Guide chi tiết về cơ chế, chỉ số và ending của Day 3",
    evidence: "Beta kín chỉ bao phủ ~30–40% bản cập nhật (ước tính của nhà phát triển, 2026-10-16) và dialogue vẫn đang được hoàn thiện (2026-10-30). Các guide toàn bộ cơ chế trước khi phát hành là suy đoán, không phải xác minh.",
    verdict: "theory" as BadgeKind,
    verdictLabel: "SUY ĐOÁN",
  },
  {
    claim: "«Day 3 đã bị hủy / bị bỏ rơi»",
    evidence: "Bị bác bởi các bản cập nhật phát triển hàng tuần đến 2026-12-19 và bản beta kín đang diễn ra (bài đăng chính thức).",
    verdict: "unverified" as BadgeKind,
    verdictLabel: "BỊ BÁC BỎ",
  },
];

const officialSources = [
  {
    name: "Trang itch.io chính thức",
    url: "https://garula.itch.io/the-freak-circus",
    note: "Bản build công khai hiện tại, các file và kênh tải hợp lệ duy nhất.",
  },
  {
    name: "Devlog itch.io chính thức",
    url: "https://garula.itch.io/the-freak-circus/devlog",
    note: "Các bài đăng phát hành và thông báo phiên bản, trực tiếp từ nhà phát triển.",
  },
  {
    name: "Blog TFC chính thức",
    url: "https://freakcircusofhorrors.tumblr.com",
    note: "Các bản cập nhật phát triển Day 3 hàng tuần và tuyên bố của nhà phát triển, đăng trên Tumblr chính thức của nhà sáng tạo (@freakcircusofhorrors).",
  },
  {
    name: "Tài khoản mạng xã hội của nhà phát triển",
    url: null,
    note: "Roadmap trên Tumblr của nhà sáng tạo và các tài khoản X chính thức. Theo nhà phát triển (2026-10-05), đây là các kênh xác nhận canon.",
  },
];

const changeLog = [
  {
    date: "2026-12-30",
    change: "Đã kiểm tra nguồn: thêm ghi chú ngày 2026-12-23 \"Quick note about Lolja!\" (Lolja kiểm tra từng đơn quốc tế qua email; khuyến mãi 2+1 kèm poster đến 07-01-2027), bài lễ hội ngày 2026-12-25 (lời chúc của đội ngũ — không có thông tin phát triển), bài Patreon của nhà sáng tạo ngày 2026-12-26 (\"Sorry guys\": bản cập nhật tuần dời sang thứ Tư 30 tháng 12, hứa \"rất nhiều thứ để показ\") và bài ngày 2026-12-29 \"Last call before the curtain falls~\" (chiến dịch deskmat chính thức với EpicDesk và SnowDay Media kết thúc 31-12-2026). Sitemap Patreon cũng đã kiểm: hoạt động mới nhất là phần bổ sung \"Echoes of the past - Doctor\" ngày 24-12-2026 và bình chọn \"Echoes of the Past - vote\" ngày 29-12-2026 — không có bài phát triển. Trang itch.io chính thức vẫn phục vụ v0.2 (bốn tệp); devlog không đổi; bài Bluesky mới nhất của nhà sáng tạo là 2026-12-16. Trạng thái không đổi: không có ngày phát hành, không có bản build công khai.",
    source: "Blog TFC chính thức (2026-12-23, 2026-12-25, 2026-12-29), Patreon của nhà sáng tạo (2026-12-26), sitemap Patreon, trang và devlog itch.io chính thức",
    reason: "Kiểm tra định kỳ hằng tuần với các kênh chính thức.",
  },
  {
    date: "2026-12-23",
    change: "Đã kiểm tra nguồn: thêm bản cập nhật tuần của blog chính thức 2026-12-19 (\"More update - Day 3\": bản cập nhật \"thực sự hoàn thành một nửa\" về tổng thể — mọi thứ chạy, chỉ còn vài artwork; hai bad endings, chuyển cảnh và hiệu ứng chữ mới; ít nhất 2.314 dòng mã và hơn 30 hình mới; AMA tạm ngừng đến khi xử lý xong cửa hàng), phần bổ sung \"Echoes of the past\" của Harlequin ngày 2026-12-18 (người thắng bình chọn Patreon), \"Official translators results #2\" ngày 2026-12-21 (thêm tiếng Bengal, Hàn, Tây Ban Nha, Thổ Nhĩ Kỳ — 17 ngôn ngữ có phiên dịch viên chính thức; tiếp tục nhận đơn) và bài \"Prorrogação!\" ngày 2026-12-21 (khuyến mãi Lolja kéo dài đến 07-01-2027). Trang itch.io chính thức vẫn phục vụ v0.2 (bốn tệp); devlog không đổi; bài Bluesky mới nhất của nhà sáng tạo là 2026-12-16. Trạng thái không đổi: không có ngày phát hành, không có bản build công khai.",
    source: "Blog TFC chính thức (2026-12-18, 2026-12-19, 2026-12-21 ×2), Bluesky của nhà sáng tạo (2026-12-16), trang itch.io và devlog chính thức",
    reason: "Kiểm tra định kỳ hằng tuần với các kênh chính thức.",
  },
  {
    date: "2026-12-16",
    change: "Đã kiểm tra nguồn: thêm bản cập nhật tuần của blog chính thức 2026-11-27 (hình ảnh, hội thoại và âm thanh của một tuyến cuối cùng đã chạy đồng bộ; một kết thúc bổ sung trong kịch bản đã hoàn thành 100%; chuyển sang tuyến khác; phần mở đầu và nhập tên kiểu Day 2 đã hoạt động), bài đăng 2026-12-04 (xác nhận nhịp cập nhật hai tuần/lần, cửa hàng merch đang thử nghiệm, Harlequin thắng bình chọn Patreon cho phần \"Echoes of the Past\" tiếp theo, chuẩn bị giveaway EpicDesk/SnowDay) và bản cập nhật ngắn 2026-12-11 (riêng về lập trình đang rất gần nửa trò chơi; hội thoại được lập trình trước artwork nên hiện chủ yếu là màn hình đen có thoại), cùng giveaway trên Bluesky của nhà sáng tạo 2026-12-13 với EpicDesk/SnowDay (6 ngưởi thắng, tham gia miễn phí, đóng ngày 20/12 giờ Brasília). Trang itch.io chính thức vẫn phục vụ bốn tệp v0.2; devlog không đổi. Trạng thái không đổi: không có ngày phát hành, không có bản build công khai.",
    source: "Blog TFC chính thức (2026-11-27, 2026-12-04, 2026-12-11), Bluesky của nhà sáng tạo (2026-12-13), trang itch.io và devlog chính thức",
    reason: "Kiểm tra định kỳ hằng tuần với các kênh chính thức.",
  },
  {
    date: "2026-11-25",
    change: "Đã kiểm tra nguồn: thêm bản cập nhật nhanh trên blog chính thức 2026-11-20 (tiến độ đáng kể trên bản cập nhật; tích hợp thanh toán của cửa hàng merch đang gặp vấn đề và đang được thử nghiệm; hứa một bản cập nhật chi tiết kèm hình ảnh cho tuần sau) và sự trở lại của Bluesky nhà sáng tạo 2026-11-24 (công bố desk mat chính thức The Freak Circus hợp tác với EpicDesk và SnowDay Media — hai thiết kế, có sẵn đến ngày 31 tháng 12, giảm 20% khi mua cả hai; các bài đăng thứ Sáu đều đặn sẽ trở lại). Trạng thái không đổi: không ngày phát hành, không bản build công khai.",
    source: "Blog TFC chính thức (bản cập nhật nhanh 2026-11-20), Bluesky nhà sáng tạo (2026-11-24)",
    reason: "Xác minh hàng tuần theo lịch trên các kênh chính thức.",
  },
  {
    date: "2026-11-18",
    change: "Đã kiểm tra nguồn: thêm các mục nhịp đăng trên blog chính thức — 2026-11-13 (thông báo trễ do mất điện/sự cố kết nối) và 2026-11-17 (ngoại truyện «Echoes of the Past» từ loạt bình chọn nhân vật trên Patreon, lấp khoảng trống do trễ; bản cập nhật tuần về tiến độ vẫn đang chờ). Trạng thái không đổi: không ngày phát hành, không bản build công khai.",
    source: "Blog TFC chính thức (thông báo 2026-11-13, bài đăng 2026-11-17)",
    reason: "Xác minh hàng tuần theo lịch trên các kênh chính thức.",
  },
  {
    date: "2026-11-07",
    change: "Đã kiểm tra nguồn: thêm bản cập nhật tuần 2026-11-06 từ Blog TFC chính thức — kiểm thử beta Day 3 đã bắt đầu, đang sửa các vấn đề từ bản build beta đầu tiên, thêm cảnh Columbina mới, animation chuyển cảnh rung mạnh mới (sẽ được giảm nhẹ). Trạng thái không đổi: không ngày phát hành, không bản build công khai.",
    source: "Blog TFC chính thức (bản cập nhật tuần 2026-11-06)",
    reason: "Xác minh hàng tuần theo lịch trên các kênh chính thức.",
  },
  {
    date: "2026-11-05",
    change: "Trang được tái cấu trúc thành Release Tracker: đầu trang trạng thái xác minh, bảng trạng thái phát hành, các cập nhật đã xác minh theo thứ tự thời gian đảo ngược, mục theo dõi tin sai lệch và nhật ký thay đổi này.",
    source: "Biên tập (trang này)",
    reason: "Làm rõ trạng thái xác minh và lịch sử cập nhật; không có dữ kiện chính thức mới kể từ lần kiểm tra nguồn gần nhất.",
  },
  {
    date: "2026-11-04",
    change: "Đã kiểm tra nguồn; trạng thái không đổi: không ngày phát hành, không bản build công khai. Thêm tuyên bố beta kín 2026-10-29 và bản cập nhật tuần 2026-10-30.",
    source: "Blog TFC chính thức (bài đăng 2026-10-29, bản cập nhật tuần 2026-10-30)",
    reason: "Xác minh hàng tuần theo lịch trên các kênh chính thức.",
  },
];

const timelineEvents = [
  {
    date: "Đầu năm 2025",
    signal: "Trang itch.io chính thức cho biết câu chuyện tiếp tục thêm một ngày trong game nữa, vẫn đang được phát triển",
    source: "Trang itch.io chính thức",
    status: "Chính thức — xác nhận hướng phát triển",
  },
  {
    date: "Giữa năm 2025",
    signal: "Thảo luận cộng đồng tăng lên; người chơi bắt đầu hỏi về Day 3 trong phần bình luận itch.io và trên các nền tảng mạng xã hội",
    source: "Bình luận itch.io, Reddit, Tumblr",
    status: "Quan sát từ cộng đồng — không phải tín hiệu phát hành",
  },
  {
    date: "Cuối năm 2025",
    signal: "Các ghi chú liên quan đến nhà sáng tạo đề cập tiến độ kịch bản của bản cập nhật mới",
    source: "Tumblr nhà sáng tạo",
    status: "Tín hiệu tiến độ — không phải bản build công khai hay ngày phát hành",
  },
  {
    date: "Đầu năm 2026",
    signal: "Nhà sáng tạo xác nhận kịch bản bản cập nhật mới đã hoàn thành; việc sửa code và dọn dẹp bug nhỏ đang diễn ra",
    source: "Tumblr nhà sáng tạo / báo cáo cộng đồng",
    status: "Tín hiệu tiến độ — tốt hơn là không có tin, nhưng không phải ngày phát hành",
  },
  {
    date: "Giữa năm 2026",
    signal: "Các video và Shorts trên YouTube dùng tiêu đề kiểu «rò rỉ Day 3» hoặc «cảnh đã mở khóa»",
    source: "YouTube",
    status: "Nội dung cộng đồng chưa xác minh — không phải bằng chứng về một bản build chơi được",
  },
  {
    date: "2026-07-08",
    signal: `Đã kiểm tra trang itch.io chính thức, devlog và Tumblr nhà sáng tạo. itch.io vẫn hiển thị các file công khai ${CURRENT_VERSION}; mục devlog mới nhất hiển thị là bản cập nhật ngôn ngữ tiếng Trung, không phải thông báo phát hành Day 3`,
    source: "itch.io chính thức + devlog + Tumblr nhà sáng tạo",
    status: "Chưa xác nhận bản build Day 3 công khai chính thức nào",
  },
  {
    date: "2026-07-10",
    signal: "Blog TFC chính thức cho biết việc phát triển bản cập nhật tiếp theo đang diễn ra sau khi dọn dẹp code; bản cập nhật phát triển Day 3 hàng tuần đầu tiên có trên Patreon",
    source: "Blog TFC chính thức",
    status: "Tiến độ phát triển đã xác nhận — không phải thông báo bản build chơi được",
  },
  {
    date: "2026-07-17",
    signal: "Bản cập nhật tuần công khai cho biết công việc vẫn đang ở giai đoạn đầu của kịch bản Day 3, với vài sprite mới được thêm, hai background được cập nhật và một cảnh quán cà phê dài đang thực hiện",
    source: "Blog TFC chính thức",
    status: "Chi tiết phát triển công khai đã xác nhận — không phải thông báo bản build chơi được",
  },
  {
    date: "2026-07-24",
    signal: "Bản cập nhật tuần công khai cho biết một phần lớn cảnh quán cà phê đã được lập trình; vẫn cần vài sprite đơn giản, có thể dùng placeholder tạm thời, và các sprite này có thể hoàn thành sau khi kiểm thử beta",
    source: "Blog TFC chính thức",
    status: "Tiến độ lập trình đã xác nhận — không phải beta công khai hay ngày phát hành",
  },
  {
    date: "Kiểm tra ngày 2026-08-03",
    signal: "Checklist roadmap của nhà sáng tạo đánh dấu hoàn thành viết kịch bản, chỉnh sửa kịch bản và sửa code cũ/bug; «Begin programming the update» là cột mốc tiếp theo chưa được tick",
    source: "Roadmap Tumblr nhà sáng tạo",
    status: "Checklist cột mốc đã xác nhận — chỉ là tiến độ, không phải phát hành hay ngày phát hành",
  },
  {
    date: "2026-08-07",
    signal: "Bản cập nhật tuần: thêm một phần nhỏ khác; các bản build thử thô được dùng để kiểm tra các cảnh rẽ nhánh hoạt động; bản đồ các đường rẽ nhánh bị làm mờ đang mở rộng — lựa chọn có thể thay đổi cảnh và đôi khi cả dialogue; tồn tại nhiều biến thể của cảnh quán cà phê",
    source: "Blog TFC chính thức",
    status: "Tiến độ lập trình đã xác nhận — không phải thông báo bản build chơi được",
  },
  {
    date: "2026-08-14",
    signal: "Bản cập nhật tuần: tiến triển tốt trong việc lập trình dialogue; bước tiếp theo là xác định các asset mới — ít nhất hai artwork mới cùng các thay đổi background; một cảnh sắp tới yêu thích của nhà phát triển đã được hé lộ, hứa kèm ảnh chụp màn hình",
    source: "Blog TFC chính thức",
    status: "Tiến độ lập trình đã xác nhận — không phải thông báo bản build chơi được",
  },
  {
    date: "2026-08-22",
    signal: "Bản cập nhật tuần: toàn bộ dialogue quán cà phê đã được chỉnh và các cảnh được polish về nhịp độ; các nhánh lựa chọn bị hỏng đã được dựng lại để hoạt động mà không ảnh hưởng lựa chọn khác; nhà phát triển lưu ý vẫn chưa đến «phần thú vị nhất của quán cà phê»",
    source: "Blog TFC chính thức",
    status: "Tiến độ polish/tái cấu trúc đã xác nhận — không phải thông báo bản build chơi được",
  },
  {
    date: "2026-08-28",
    signal: "Bài đăng AMA: nhà phát triển cho biết việc kiểm thử beta của bản cập nhật đang tốn nhiều thời gian; muốn phát hành bản cập nhật trong năm nay nhưng nói rõ không thể hứa điều gì",
    source: "Blog TFC chính thức (AMA 2, Phần 24)",
    status: "Tuyên bố chính thức về khung phát hành — mang tính nguyện vọng, không phải ngày hay cam kết",
  },
  {
    date: "2026-08-29",
    signal: "Bản cập nhật tuần: nhà phát triển chỉ làm việc trên cửa hàng và game, với tiến độ tốt ở phần đầu; lượng lớn công việc dịch và thiết lập dialogue; quyết định sprite mới cho Harlequin, Pierrot và Jester, kèm ảnh chụp màn hình chia sẻ",
    source: "Blog TFC chính thức",
    status: "Tiến độ art/lập trình đã xác nhận — không phải thông báo bản build chơi được",
  },
  {
    date: "2026-09-04",
    signal: "Thông báo blog: tuần đó không có AMA hay bản cập nhật tuần (thông báo của nhóm blog, không phải cột mốc phát triển)",
    source: "Thông báo Blog TFC chính thức",
    status: "Chỉ là ghi chú nhịp đăng — không có tín hiệu theo hướng nào",
  },
  {
    date: "2026-09-12",
    signal: "Bản cập nhật tuần: trở lại sau vài ngày nghỉ; tiến độ tốt về code, chỉnh sửa và sửa lỗi; đang xử lý một đoạn phức tạp với nhiều lựa chọn và nhánh rẽ nên việc kiểm thử có thể lâu hơn; đã đến một trong những phần yêu thích của nhà phát triển (hứa ảnh chụp cho tuần sau); đã sửa background và sprite; dự kiến sửa sprite của Doctor khi đến các cảnh của ông ấy",
    source: "Blog TFC chính thức",
    status: "Tiến độ lập trình đã xác nhận — không phải thông báo bản build chơi được",
  },
  {
    date: "2026-09-18",
    signal: "Bản cập nhật tuần: một trong các tuyến đã gần như hoàn toàn hoạt động; đã sửa bug hình ảnh và lỗi dialogue; đã bắt đầu ít nhất 3 hoặc 4 sketch placeholder mới, với các biến thể cho một số cảnh; nhà phát triển giải thích vì sao một bug đơn lẻ (ví dụ một sprite boss không chịu xuất hiện) có thể mất nhiều ngày để sửa",
    source: "Blog TFC chính thức",
    status: "Tiến độ lập trình/art đã xác nhận — không phải thông báo bản build chơi được hay ngày phát hành",
  },
  {
    date: "2026-09-25",
    signal: "Bản cập nhật tuần: các lựa chọn của cảnh quán cà phê cần thêm polish nên việc lập trình chuyển sang cảnh tiếp theo; dự kiến thêm sketch và background mới, phần background có thể do cộng tác viên phụ trách trong khi nhà phát triển làm sprite và code; nhà phát triển nói đã gần đến một nửa nội dung dự kiến cho đợt kiểm thử beta (ước tính tự đưa ra, không phải lịch trình); tuần bị trễ vì thêm một vụ tải lên Google Play bất hợp pháp nữa — nhà phát triển dự kiến phát hành mobile trả phí chính thức trên Google Play và sẽ thông báo khi lên sóng",
    source: "Blog TFC chính thức",
    status: "Tiến độ đã xác nhận + tuyên bố về phạm vi beta — ước tính một nửa không phải beta hay ngày phát hành",
  },
  {
    date: "2026-10-03",
    signal: "Ghi chú của nhà phát triển thay cho bản cập nhật tuần: bản cập nhật tuần này bị bỏ qua vì quá tải công việc; việc code vẫn tiến triển tốt dù các cảnh mới cần thêm art mới; công bố tài khoản X chính thức mới cho Nhật & Hàn (@FreakCircusJPKR); đề cập khả năng sắp xếp cho fan Brazil nhưng chưa chắc; phát hành comic canon mới (nhà phát triển mô tả là một câu chuyện buồn)",
    source: "Blog TFC chính thức («Just a Hi!»)",
    status: "Ghi chú nhịp đăng + tuyên bố tiến độ — không phải thông báo bản build chơi được hay ngày phát hành",
  },
  {
    date: "2026-10-05",
    signal: "Tuyên bố của nhà phát triển: xác nhận vẫn là nhà sáng tạo và phát triển duy nhất của TFC; làm rõ ranh giới canon — chỉ blog chính thức và mạng xã hội chính thức được tính là xác nhận canon, blog cá nhân của moderator không phải chính thức; các thành viên rạp xiếc xem nhau như gia đình, không có quan hệ máu mủ, và không có cặp đôi nào giữa các nhân vật không liên quan đến MC; cung cấp email hỗ trợ (support@garulastudio.com)",
    source: "Blog TFC chính thức («Neko here»)",
    status: "Tuyên bố chính thức làm rõ canon — xác nhận việc phát triển độc lập đang diễn ra tích cực, không phải tín hiệu phát hành",
  },
  {
    date: "2026-10-09",
    signal: "Bản cập nhật tuần: nhà phát triển dành cả tuần cho code và cửa hàng nên không có art mới để show (đang dùng placeholder); giải thích quy trình lập trình «thô trước» (lập trình cảnh như sketch, art và polish đến sau khi quyết định xong cảnh); quyết định thêm một cảnh mới rất ngắn nhắc ngắn gọn đến Columbina; sẽ thiết kế Columbina sớm để các cảnh hồi tưởng có silhouette được định nghĩa đúng mà không tiết lộ quá nhiều chi tiết; cũng đang chuẩn bị một điều bất ngờ cho cộng đồng fan Brazil",
    source: "Blog TFC chính thức («Weekly Quick Update - Day3»)",
    status: "Tiến độ lập trình/nội dung đã xác nhận — không phải thông báo bản build chơi được hay ngày phát hành",
  },
  {
    date: "2026-10-16",
    signal: "Bản cập nhật tuần (ngắn hơn): nhà phát triển nghỉ vài ngày vì sức khỏe sau một giai đoạn căng thẳng; một phần của beta Day 3 đã hoàn thành — chỉ còn một đường lựa chọn nữa và bật tùy chọn nhập tên người chơi trước khi sẵn sàng kiểm thử; beta bao phủ khoảng 30-40% những gì bản cập nhật sẽ bao gồm; cảnh báo hàng giả của thú nhồi bông Pierrot, cửa hàng chính thức vẫn là Gimme Swag",
    source: "Blog TFC chính thức («Weekly Update! - Day3»)",
    status: "Tuyên bố tiến độ beta đã xác nhận — một phần beta gần sẵn sàng cho tester, không phải beta công khai hay ngày phát hành",
  },
  {
    date: "2026-10-23",
    signal: "Bản cập nhật tuần: bug nhập tên người chơi vẫn chưa được sửa nhưng đã có cách lách bằng cách bỏ qua phần đó tạm thời; phần lớn nội dung sẽ có trong beta đã hoàn thành và hoạt động; chỉ còn vài chỉnh sửa nữa, sau đó sẽ thêm biến cho các lựa chọn trước từ Day 2 và Day 3; nhà phát triển nhấn mạnh việc chuẩn bị beta (làm cho các lựa chọn hoạt động trước khi mọi thứ sẵn sàng) là một trong những phần tốn thời gian nhất; thêm tương tác background cho không khí",
    source: "Blog TFC chính thức («Weekly Update! - Day3»)",
    status: "Tuyên bố tiến độ beta đã xác nhận — phần lớn nội dung beta đã hoạt động, không phải beta công khai hay ngày phát hành",
  },
  {
    date: "2026-10-29",
    signal: "Bài đăng cộng đồng của nhà phát triển («Hellu!»): các bài kiểm thử beta đầu tiên đã bắt đầu, và nhà phát triển nói sẽ sớm có thể chuyển sang phần còn lại của game — được mô tả là một bước lớn nữa tiến tới bản cập nhật; bài đăng cũng kèm tuyên bố về ứng xử cộng đồng chống lại bullying",
    source: "Blog TFC chính thức (bài đăng của nhà sáng tạo)",
    status: "Tuyên bố beta kín đã xác nhận — việc kiểm thử beta đang diễn ra không phải beta công khai hay ngày phát hành",
  },
  {
    date: "2026-10-30",
    signal: "Bản cập nhật tuần: cả tuần dành để sửa các phần khác nhau của beta để mọi thứ hoạt động đúng và được trình bày rõ ràng; một số placeholder sẽ được giữ lại để làm sau, nhưng với nền tảng beta đã có, nhà phát triển kỳ vọng phần việc còn lại sẽ nhanh hơn nhiều; một số dialogue nhân vật vẫn chưa hoàn toàn hoàn thiện và có thể thay đổi",
    source: "Blog TFC chính thức («Weekly Update! - Day3»)",
    status: "Tuyên bố polish beta đã xác nhận — beta kín đang diễn ra, không phải beta công khai hay ngày phát hành",
  },
  {
    date: "2026-11-06",
    signal: "Bản cập nhật tuần: kiểm thử beta Day 3 đã bắt đầu; nhà phát triển đang sửa các vấn đề từ bản build beta đầu tiên; thêm một cảnh Columbina mới; giới thiệu animation chuyển cảnh rung mạnh mới (nhà phát triển nói sẽ giảm nhẹ)",
    source: "Blog TFC chính thức («Weekly Update»)",
    status: "ĐÃ XÁC MINH — nguồn chính thức; tiến độ kiểm thử beta, không phải beta công khai hay ngày phát hành",
  },
  {
    date: "2026-11-13",
    signal: "Thông báo blog (nhóm mod): nhà phát triển gặp vấn đề kết nối (mất điện), nên các bài đăng tuần này — bao gồm bản cập nhật tuần — bị trễ",
    source: "Thông báo Blog TFC chính thức",
    status: "Chỉ là ghi chú nhịp đăng — không có tín hiệu phát triển theo hướng nào",
  },
  {
    date: "2026-11-17",
    signal: "Blog chính thức đăng một ngoại truyện ký ức nhân vật («Echoes of the Past», từ loạt bình chọn nhân vật trên Patreon) để lấp khoảng trống do sự cố mất điện; bài đăng lưu ý các bài bị trễ dự kiến đến vào ngày hôm sau; bản cập nhật tiến độ tuần của tháng 11 vẫn đang chờ",
    source: "Blog TFC chính thức",
    status: "Nội dung ngoại truyện + ghi chú nhịp đăng — không phải bản tin tiến độ tuần, không phải tín hiệu phát hành",
  },
  {
    date: "2026-11-20",
    signal: "Cập nhật nhanh (blog chính thức): tiến độ trên bản cập nhật đã đáng kể; tích hợp thanh toán của cửa hàng merch đang gặp vấn đề và đang được thử nghiệm; đã hé lộ một thông điệp cho fandom Brazil; thêm một ngoại truyện «Echoes of the Past» nữa dự kiến vào cuối tuần; một bản cập nhật chi tiết kèm hình ảnh đã được hứa «vào tuần tới»",
    source: "Blog TFC chính thức («Quick Update!»)",
    status: "Ghi chú ngắn về nhịp đăng/tiến độ — bản cập nhật tuần chi tiết vẫn đang chờ; không phải tín hiệu phát hành",
  },
  {
    date: "2026-11-24",
    signal: "Bluesky của nhà sáng tạo đăng trở lại sau ~5 tháng vắng mặt (3 bài): công bố desk mat chính thức The Freak Circus hợp tác với EpicDesk và SnowDay Media — hai thiết kế, có sẵn đến ngày 31 tháng 12, giảm 20% khi mua cả hai; đã nhận mẫu vật lý đầu tiên; nhà sáng tạo nói các bài đăng thứ Sáu đều đặn sẽ trở lại",
    source: "Bluesky nhà sáng tạo (@nekoblackcat)",
    status: "Tin merch chính thức + trở lại mạng xã hội — không có tín hiệu phát hành Day 3",
  },
  {
    date: "2026-11-27",
    signal: "Bản cập nhật tuần (đăng đồng bộ trên Bluesky 2026-11-28 UTC): cả tuần gấp rút hoàn thiện một trong các tuyến; hình ảnh, hội thoại và âm thanh cuối cùng đã chạy đồng bộ; kịch bản mở rộng thêm một kết thúc mới đã hoàn thành 100%; chuyển sang làm tuyến khác; phần giới thiệu và tùy chọn nhập tên giống Day 2 đã hoạt động; hứa sớm công bố lại bản đồ tuyến đã cập nhật",
    source: "Blog TFC chính thức (\"Weekly Update 💚\")",
    status: "Xác nhận tiến độ tuyến/kết thúc — một kết thúc hoàn thành không đồng nghĩa với toàn bộ bản cập nhật hoàn thành, bản build công khai hay ngày phát hành",
  },
  {
    date: "2026-12-04",
    signal: "Bài đăng trên blog chính thức (\"Hello again everyone!\"): xác nhận đăng cập nhật hai tuần một lần, hứa tin mới vào tuần tới; cửa hàng merch đã vào giai đoạn thử nghiệm, đang xử lý các vấn đề; Harlequin thắng bình chọn Patreon cho phần \"Echoes of the Past\" tiếp theo; đang chuẩn bị các giveaway EpicDesk/SnowDay",
    source: "Blog TFC chính thức",
    status: "Ghi chú nhịp đăng + tin cộng đồng/merch — không có tín hiệu phát hành Day 3",
  },
  {
    date: "2026-12-11",
    signal: "Bản cập nhật ngắn (\"Small update\"): tuần này có trục trặc và bận hơn bình thường; chưa có hình ảnh mới vì hội thoại được lập trình trước artwork (hiện chủ yếu là màn hình đen có thoại); tuần tới sẽ có thêm điều để chia sẻ; \"riêng về lập trình, đang rất gần nửa trò chơi\"; hẹn có điều bất ngờ vào Chủ nhật",
    source: "Blog TFC chính thức (\"Small update\")",
    status: "Xác nhận tiến độ lập trình — ước tính nửa chặng chỉ nói về lập trình, không phải tiến độ tổng thể, bản build công khai hay ngày phát hành",
  },
  {
    date: "2026-12-13",
    signal: "Bluesky của nhà sáng tạo (3 bài đăng): công bố giveaway EpicDesk × SnowDay Media — sáu ngưởi thắng mỗi ngưởi chọn một deskmat/playmat chính thức (\"Welcome to the Show\" hoặc \"Double Trouble\"); tham gia miễn phí qua Gleam, đóng nhận bài ngày 20/12 lúc 23:59 giờ Brasília (thực hiện lời hẹn Chủ nhật từ bài 11-12)",
    source: "Bluesky của nhà sáng tạo (@nekoblackcat)",
    status: "Hoạt động merch/cộng đồng chính thức — không có tiến độ Day 3 hay tín hiệu phát hành",
  },
  {
    date: "2026-12-18",
    signal: "Blog chính thức đăng phần bổ sung được Patreon bình chọn \"Echoes of the past - Harlequin\" (người thắng được công bố 2026-12-05), tiếp nối loạt chuyện quá khứ nhân vật không ảnh hưởng cốt truyện chính",
    source: "Blog TFC chính thức",
    status: "Nội dung bổ sung — không có tiến độ Day 3 hay tín hiệu phát hành",
  },
  {
    date: "2026-12-19",
    signal: "Bản cập nhật tuần (\"More update - Day 3\"): nhà phát triển lần đầu nói bản cập nhật \"thực sự đã hoàn thành một nửa\" về tổng thể — mọi thứ đều chạy, chỉ còn vài artwork chưa xong; bản cập nhật hiện có hai bad endings, chuyển cảnh mới và hiệu ứng chữ mới; đã đạt ít nhất 2.314 dòng mã và hơn 30 hình mới; mỗi tuyến và lựa chọn đều có hậu quả riêng; AMA tiếp tục tạm ngừng đến khi xử lý xong vấn đề cửa hàng (\"một nửa tổng thể\" là lần đầu xuất hiện — phát biểu 11-12 chỉ nói riêng lập trình)",
    source: "Blog TFC chính thức (\"More update - Day 3\")",
    status: "Xác nhận tiến độ tổng thể — hoàn thành một nửa không phải hoàn tất toàn bộ, bản build công khai hay ngày phát hành",
  },
  {
    date: "2026-12-21",
    signal: "Blog chính thức công bố \"Official translators results #2\": thêm 4 phiên dịch viên chính thức cho tiếng Bengal, Hàn, Tây Ban Nha và Thổ Nhĩ Kỳ, nâng tổng số ngôn ngữ có phiên dịch viên chính thức lên 17; đơn ứng tuyển cho các ngôn ngữ còn lại vẫn mở (mở rộng đội ngũ dịch thuật, nhiều khả năng chuẩn bị cho Day 3 đa ngôn ngữ — không phải tín hiệu ngày phát hành)",
    source: "Blog TFC chính thức (mod yucu)",
    status: "Tin chính thức về đội ngũ/cộng đồng — không có tiến độ Day 3 hay tín hiệu phát hành",
  },
  {
    date: "2026-12-21",
    signal: "Bài đăng blog chính thức (\"Prorrogação!\"): chương trình khuyến mãi chính thức của Lolja (mua 2 áo nhận 1 miễn phí + poster) kéo dài đến ngày 7 tháng 1 năm 2027 (vận hành merch)",
    source: "Blog TFC chính thức",
    status: "Tin merch chính thức — không có tiến độ Day 3 hay tín hiệu phát hành",
  },
  {
    date: "2026-12-23",
    signal: "Ghi chú của blog chính thức (\"Quick note about Lolja!\"): Lolja đang kiểm tra từng đơn quốc tế qua email (tên, địa chỉ giao hàng, giấy tờ) trước khi gửi; khuyến mãi mua 2 áo được 1 miễn phí (mã GANHECAMISETA) kèm poster tiếp tục đến ngày 7 tháng 1 năm 2027 (vận hành merch)",
    source: "Blog TFC chính thức",
    status: "Tin merch chính thức — không có tiến độ Day 3 hay tín hiệu phát hành",
  },
  {
    date: "2026-12-25",
    signal: "Bài đăng lễ hội của blog chính thức (\"As the year draws to a close…\"): lời chúc của đội ngũ và lời cảm ơn cộng đồng; không có thông tin phát triển hay phát hành (bài của đội ngũ, mod darth)",
    source: "Blog TFC chính thức (mod darth)",
    status: "Bài lễ hội/cộng đồng — không có tín hiệu phát triển hay phát hành",
  },
  {
    date: "2026-12-26",
    signal: "Bài Patreon của nhà sáng tạo (\"Sorry guys\"): bản cập nhật tuần bị hoãn — nhà sáng tạo quá bận và không thể hoàn thiện kịp ngày hôm đó, dời sang thứ Tư 30 tháng 12, hứa hẹn \"rất nhiều thứ để показ\" (hoãn bài đăng, không phải hoãn bản cập nhật trò chơi)",
    source: "Patreon của nhà sáng tạo (Neko Bueno)",
    status: "Ghi chú lịch đăng — bản cập nhật tuần dời sang 30-12; không phải tín hiệu phát hành hay trì hoãn",
  },
  {
    date: "2026-12-29",
    signal: "Bài đăng blog chính thức (\"Last call before the curtain falls~\"): nhắc lần cuối rằng chiến dịch deskmat/playmat chính thức với EpicDesk và SnowDay Media (thiết kế \"Welcome to the Show\" / \"Double Trouble\") kết thúc ngày 31 tháng 12 năm 2026 — sau đó các thiết kế sẽ không quay lại (hạn merch)",
    source: "Blog TFC chính thức",
    status: "Tin merch chính thức — không có tiến độ Day 3 hay tín hiệu phát hành",
  },
];

export default function ViDay3ReleaseTrackerPage() {
  return (
    <main className="min-h-screen bg-surface">
      <Navigation />

      {/* Hero + Trạng thái xác minh */}
      <section className="bg-surface min-h-[50vh] flex flex-col justify-center pt-8 pb-16 px-4 md:px-16 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-surface" />
        </div>
        <div className="max-w-4xl mx-auto w-full relative z-10">
          <div className="flex flex-wrap gap-3 mb-6">
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">KIỂM TRA TRẠNG THÁI</span>
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">DO FAN DUY TRÌ</span>
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-primary/50 text-primary">ƯU TIÊN XÁC MINH</span>
          </div>
          <h1 className="font-[Creepster] text-4xl md:text-6xl text-primary mb-6">
            Theo dõi phát hành Day 3
          </h1>
          <p className="text-on-surface-variant text-lg max-w-2xl mb-8">
            The Freak Circus Day 3 đã ra mắt chưa? Có ngày phát hành không? Tin mới nhất đã xác minh là gì? Ba câu hỏi, một trang — sự thật đã xác nhận, tách biệt khỏi suy đoán của cộng đồng.
          </p>

          {/* Thẻ trạng thái xác minh */}
          <div className="bg-surface-container border-2 border-primary/40 p-6 max-w-2xl">
            <div className="flex items-center justify-between gap-3 mb-4 flex-wrap">
              <span className="font-[JetBrains_Mono] text-xs text-primary">TRẠNG THÁI XÁC MINH</span>
              <span className="font-[JetBrains_Mono] text-xs text-on-surface-variant">
                Xác minh lần cuối: {LAST_VERIFIED}
              </span>
            </div>
            <p className="text-foreground text-2xl font-bold mb-2">
              Chưa được công bố chính thức.
            </p>
            <p className="text-on-surface-variant text-sm mb-4">
              Không có ngày phát hành, không có beta công khai, không có bản build Day 3 chơi được. Phiên bản công khai hiện tại vẫn là {CURRENT_VERSION} ({RELEASED_DAYS_LABEL}). Một bản beta kín đang diễn ra.
            </p>
            <p className="text-on-surface-variant text-xs border-t border-outline/20 pt-3">
              Chúng tôi theo dõi các thông báo chính thức và tách biệt thông tin đã xác nhận khỏi suy đoán của cộng đồng. Ngày ở trên chỉ thay đổi khi chúng tôi hoàn tất một lần kiểm tra thực sự các nguồn chính thức — không bao giờ để tạo cảm giác mới mẻ giả.
            </p>
          </div>
        </div>
      </section>

      {/* Đăng ký nhận thông báo Day 3 */}
      <section className="bg-surface py-12 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-2xl mx-auto">
          <Day3Subscribe />
        </div>
      </section>

      {/* Trạng thái phát hành */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">Trạng thái phát hành</h2>
          <p className="text-on-surface-variant text-sm mb-8">
            Mỗi dòng trả lời một câu hỏi cụ thể. Bất cứ điều gì không có nguồn chính thức đều được đánh dấu <StatusBadge kind="unknown" /> hoặc <StatusBadge kind="theory" /> — chúng tôi không lấp chỗ trống bằng phỏng đoán.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-outline/20">
              <thead>
                <tr className="border-b border-outline/20 bg-surface-container/70">
                  <th className="p-4 text-left font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase tracking-wider">Mục</th>
                  <th className="p-4 text-left font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase tracking-wider">Trạng thái</th>
                  <th className="p-4 text-left font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase tracking-wider">Cơ sở</th>
                </tr>
              </thead>
              <tbody>
                {releaseStatusRows.map((row) => (
                  <tr key={row.item} className="border-b border-outline/10">
                    <td className="p-4 text-foreground font-bold">{row.item}</td>
                    <td className="p-4">
                      <StatusBadge kind={row.kind}>{row.status}</StatusBadge>
                    </td>
                    <td className="p-4 text-on-surface-variant text-xs">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Chưa có ngày? Chọn việc cần làm tiếp theo */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">Chưa có ngày? Chọn việc cần làm tiếp theo</h2>
          <p className="text-on-surface-variant text-sm mb-8">
            Đa số khách truy cập đến đây chỉ vì một câu trả lời: Day 3 chưa được xác nhận công khai là chơi được. Đừng tiếp tục lùng các trang tin đồn — hãy chọn hành động phù hợp với mục tiêu của bạn.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            <Link href="/vi/play-online" className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors group">
              <div className="font-[JetBrains_Mono] text-xs text-primary mb-2">CHƠI NGAY</div>
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground group-hover:text-primary transition-colors mb-2">Chơi bản build hiện tại</h3>
              <p className="text-on-surface-variant text-sm">Chơi bản build chính thức {CURRENT_VERSION} ({RELEASED_DAYS_LABEL}) qua kênh chính thức. Tránh APK, mirror và các bản tải đăng lại.</p>
            </Link>
            <Link href="/vi/endings" className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors group">
              <div className="font-[JetBrains_Mono] text-xs text-primary mb-2">HOÀN THÀNH</div>
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground group-hover:text-primary transition-colors mb-2">Mở khóa mọi ending</h3>
              <p className="text-on-surface-variant text-sm">1 ending đã xác nhận («Missing»). Nhà phát triển đã lên kế hoạch {ENDINGS_PLANNED} ending bổ sung, nhưng chưa có ending nào được triển khai. Hãy lưu trước mỗi lựa chọn quan trọng để chuẩn bị cho các bản cập nhật tương lai.</p>
            </Link>
            <Link href="/vi/guides/save-resume" className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors group">
              <div className="font-[JetBrains_Mono] text-xs text-primary mb-2">CHUẨN BỊ</div>
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground group-hover:text-primary transition-colors mb-2">Thiết lập file lưu</h3>
              <p className="text-on-surface-variant text-sm">Tạo các file lưu riêng cho từng tuyến. Một số thành viên cộng đồng suy đoán về một bộ đếm ẩn theo dõi lịch sử người chơi, nhưng điều này chưa được xác minh.</p>
            </Link>
          </div>
        </div>
      </section>

      {/* Những gì đã được xác nhận chính thức? */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">Những gì đã được xác nhận chính thức?</h2>
          <p className="text-on-surface-variant text-sm mb-8">
            Chỉ những tuyên bố truy vết được đến nguồn chính thức. Mỗi mục đều nêu rõ cơ sở của nó.
          </p>
          <ul className="space-y-3">
            {officiallyConfirmed.map((fact, i) => (
              <li key={i} className="flex items-start gap-3 bg-surface-container border border-outline/20 p-4">
                <span className="text-primary mt-0.5">✓</span>
                <span className="text-on-surface text-sm leading-relaxed">{fact}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Các cập nhật mới nhất đã xác minh（thứ tự thời gian đảo ngược） */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">Các cập nhật mới nhất đã xác minh</h2>
          <p className="text-on-surface-variant text-sm mb-8">
            Thứ tự thời gian đảo ngược — mới nhất trước. Mỗi mục ghi lại ngày, tín hiệu, nguồn và mức độ đáng tin của nó.
          </p>
          <div className="relative pl-8 border-l border-outline/20 space-y-8">
            {[...timelineEvents].reverse().map((event, i) => (
              <div key={i} className="relative">
                <div className="absolute -left-[37px] top-1 w-3 h-3 bg-primary rounded-full" />
                <span className="font-[JetBrains_Mono] text-xs text-primary uppercase tracking-widest block mb-1">
                  {event.date}
                </span>
                <h3 className="text-foreground text-sm font-bold mb-1">{event.signal}</h3>
                <div className="flex flex-wrap gap-x-4 gap-y-1">
                  <span className="text-on-surface-variant text-xs">Nguồn: {event.source}</span>
                  <span className="text-on-surface-variant text-xs">Trạng thái: {event.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Theo dõi tin sai lệch */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">Theo dõi tin sai lệch</h2>
          <p className="text-on-surface-variant text-sm mb-8">
            Các tuyên bố phổ biến đang lưu hành, được đối chiếu với bằng chứng kiểm chứng được. Chúng tôi phản hồi các tuyên bố, không phải các trang web khác.
          </p>
          <div className="space-y-4">
            {misinformationWatch.map((item, i) => (
              <div key={i} className="bg-surface-container border border-outline/20 p-6">
                <div className="flex items-start justify-between gap-3 flex-wrap mb-3">
                  <h3 className="font-[Epilogue] text-foreground font-bold text-sm">{item.claim}</h3>
                  <StatusBadge kind={item.verdict}>{item.verdictLabel}</StatusBadge>
                </div>
                <p className="text-on-surface-variant text-sm leading-relaxed">
                  <span className="font-[JetBrains_Mono] text-xs text-primary block mb-1">BẰNG CHỨNG</span>
                  {item.evidence}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Nơi kiểm tra tin tức chính thức */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">Nơi kiểm tra tin tức chính thức</h2>
          <p className="text-on-surface-variant text-sm mb-8">
            Đây là những kênh duy nhất mà chúng tôi coi tuyên bố là đã xác nhận. Nếu một tuyên bố không truy vết được về đây, nó vẫn là chưa xác minh.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {officialSources.map((s) => (
              <div key={s.name} className="bg-surface-container border border-outline/20 p-6">
                <h3 className="font-[Epilogue] text-foreground font-bold mb-2">
                  {s.url ? (
                    <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                      {s.name} ↗
                    </a>
                  ) : (
                    s.name
                  )}
                </h3>
                <p className="text-on-surface-variant text-sm">{s.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Nhật ký thay đổi */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">Nhật ký thay đổi</h2>
          <p className="text-on-surface-variant text-sm mb-8">
            Những gì đã thay đổi trên trang này, khi nào và tại sao. Ngày «xác minh lần cuối» ở trên chỉ thay đổi khi một lần kiểm tra nguồn thực sự được ghi lại tại đây.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-outline/20">
              <thead>
                <tr className="border-b border-outline/20 bg-surface-container/70">
                  <th className="p-3 text-left font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase">Ngày</th>
                  <th className="p-3 text-left font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase">Thay đổi</th>
                  <th className="p-3 text-left font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase">Nguồn</th>
                  <th className="p-3 text-left font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase">Lý do</th>
                </tr>
              </thead>
              <tbody>
                {[...changeLog].reverse().map((row, i) => (
                  <tr key={i} className="border-b border-outline/10 align-top">
                    <td className="p-3 font-[JetBrains_Mono] text-xs text-primary whitespace-nowrap">{row.date}</td>
                    <td className="p-3 text-on-surface text-xs">{row.change}</td>
                    <td className="p-3 text-on-surface-variant text-xs">{row.source}</td>
                    <td className="p-3 text-on-surface-variant text-xs">{row.reason}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">FAQ</h2>
          <div className="space-y-4">
            {faqData.map((faq, i) => (
              <details key={i} className="bg-surface-container border border-outline/20 p-6 group">
                <summary className="font-[Epilogue] text-lg text-foreground cursor-pointer list-none flex items-center justify-between">
                  {faq.q}
                  <span className="material-symbols-outlined text-on-surface-variant group-open:rotate-180 transition-transform text-xl">expand_more</span>
                </summary>
                <p className="text-on-surface-variant text-sm leading-relaxed mt-4">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Guide liên quan */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">Guide liên quan</h2>
          <div className="flex flex-wrap gap-4">
            <Link href="/vi/walkthroughs/day-2" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Walkthrough Day 2 →</Link>
            <Link href="/vi/play-online" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Chơi trực tuyến →</Link>
            <Link href="/vi/endings" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Mọi ending →</Link>
            <Link href="/vi/characters" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Nhân vật →</Link>
            <Link href="/vi/characters/ticket-taker" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Ticket Taker →</Link>
          </div>
        </div>
      </section>

      {/* Thanh ghi chú cuối trang */}
      <section className="py-8 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {VI_FOOTER_NOTE} Rà soát lần cuối: 8 tháng 12 năm 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/vi/" className="text-circus-red hover:opacity-80">
              ← QUAY LẠI TRANG CHỦ /VI/
            </Link>
            <Link href="/day-3-release-date" className="text-faint-paper hover:text-paper">
              ENGLISH VERSION →
            </Link>
          </div>
        </div>
      </section>

      <ContinueExploring lang="vi" />
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "FAQPage",
                mainEntity: faqData.map((f) => ({
                  "@type": "Question",
                  name: f.q,
                  acceptedAnswer: { "@type": "Answer", text: f.a },
                })),
              },
            ],
          }),
        }}
      />

    </main>
  );
}
