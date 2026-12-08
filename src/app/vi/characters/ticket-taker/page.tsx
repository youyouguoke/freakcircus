import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { VI_FOOTER_NOTE } from "@/i18n/vi";
import { ENDINGS_CONFIRMED, ENDINGS_PLANNED, ENDINGS_TOTAL, DAY2_RELEASE_DATE, ENDINGS_STATUS_SENTENCE } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Ticket Taker trong The Freak Circus — Hướng dẫn nhân vật & trạng thái tuyến",
  description:
    "Ticket Taker là người giữ cổng bí ẩn được gặp đầu tiên tại lối vào The Freak Circus. Xem các lần xuất hiện đã xác nhận, thông tin Day 1–2 và trạng thái tuyến hiện tại.",
  keywords: [
    "The Freak Circus Ticket Taker",
    "hướng dẫn Ticket Taker",
    "nhân vật Freak Circus",
    "người giữ cổng",
    "phân tích nhân vật",
  ],
  openGraph: {
    title: "Ticket Taker trong The Freak Circus — Hướng dẫn nhân vật & trạng thái tuyến",
    description:
      "Ticket Taker là người giữ cổng bí ẩn được gặp đầu tiên tại lối vào The Freak Circus. Xem các lần xuất hiện đã xác nhận, thông tin Day 1–2 và trạng thái tuyến hiện tại.",
    type: "article",
    url: "https://freak-circus.com/vi/characters/ticket-taker",
  },
  alternates: { canonical: "https://freak-circus.com/vi/characters/ticket-taker" },
};

const accent = "var(--ticket-taker)";

/* ─── Field Reports ─── */
const fieldReports = [
  {
    scene: "Các lần xuất hiện do cộng đồng báo cáo",
    detail:
      "Người chơi báo cáo đã gặp Ticket Taker tại lối vào rạp xiếc và trong các cảnh liên quan đến gương. Điều này có phải một tuyến riêng hay chỉ là một phần của cấu trúc cốt truyện rộng lớn hơn vẫn chưa được xác minh.",
    confidence: "CHƯA XÁC MINH",
  },
  {
    scene: "Cảnh gương",
    detail:
      "Các thành viên cộng đồng mô tả một cảnh trong đó người chơi nhìn thấy chính mình đeo mặt nạ của Ticket Taker. Đây là cơ chế đã xác nhận của game hay chỉ là cách diễn giải của người chơi vẫn chưa được xác minh trong phiên bản hiện tại.",
    confidence: "CHƯA XÁC MINH",
  },
];

/* ─── Character connections ─── */
const connections = [
  {
    name: "The Doctor",
    href: "/vi/characters/doctor",
    relation: "Liên hệ chưa xác minh",
    detail:
      "Cả hai nhân vật đều xuất hiện trong nội dung Day 2. Liệu họ có chia sẻ một mối liên hệ cốt truyện sâu hơn hay không là suy đoán của cộng đồng chưa được xác minh.",
    confidence: "CHƯA XÁC MINH",
  },
  {
    name: "Jester",
    href: "/vi/characters/jester",
    relation: "Liên hệ được suy đoán",
    detail:
      "Các thành viên cộng đồng đã suy đoán về một liên hệ có thể có giữa Ticket Taker và Jester, vì cả hai đều xuất hiện ở rìa các cảnh của nhân vật khác. Họ là cùng một thực thể, có liên quan hay hoàn toàn khác biệt vẫn chưa được xác minh.",
    confidence: "CHƯA XÁC MINH",
  },
  {
    name: "Tất cả nhân vật",
    href: "/vi/characters",
    relation: "Sự hiện diện cốt truyện",
    detail:
      "Ticket Taker dường như tồn tại ở ranh giới của câu chuyện rạp xiếc. Điều này cấu thành một mối liên hệ với tất cả nhân vật hay một chức năng cốt truyện riêng vẫn chưa được xác minh.",
    confidence: "CHƯA XÁC MINH",
  },
];

/* ─── Evidence matrix rows ─── */
const evidenceRows = [
  {
    fact: `Được giới thiệu chính thức trong bản cập nhật Day 2 (phát hành ${DAY2_RELEASE_DATE})`,
    status: "ĐÃ XÁC NHẬN",
    detail:
      "Devlog chính thức «Almost there!» (tháng 11/2025): bản cập nhật Day 2 giới thiệu chính thức Ticket Taker cùng Jester và The Doctor. Ngày phát hành Day 2 theo dữ kiện của trang. Nguồn: devlog-almost-there, site-facts. Kiểm tra ngày 2026-09-18.",
  },
  {
    fact: "Xuất hiện trong cảnh kết thúc xấu «Missing» của Day 1",
    status: "CÓ CĂN CỨ",
    detail:
      "Devlog trên nhắc đến người chơi «có lẽ còn nhớ» Ticket Taker từ kết thúc xấu Missing; kết thúc Missing là kết thúc Day 1 duy nhất được xác nhận bởi hai hướng dẫn độc lập. Nguồn: devlog-almost-there, guide-day1-missing. Kiểm tra ngày 2026-09-18.",
  },
  {
    fact: "Không có kết thúc nào được xác nhận gắn với tuyến riêng của Ticket Taker",
    status: "ĐÃ XÁC NHẬN",
    detail: `Trang itch.io («Current Features») liệt kê đúng 1 kết thúc xấu trong v0.2; trạng thái kết thúc toàn trang là ${ENDINGS_CONFIRMED} đã xác nhận («Missing», Day 1) + ${ENDINGS_PLANNED} đã lên kế hoạch. Không có kết thúc tuyến của Ticket Taker nào được triển khai. Nguồn: itch-page. Kiểm tra ngày 2026-09-18.`,
  },
  {
    fact: "Được gặp tại lối vào rạp xiếc và trong các cảnh liên quan đến gương",
    status: "CỘNG ĐỒNG",
    detail:
      "Báo cáo của người chơi trên trang này (mục Báo cáo thực địa). Chưa được xác minh độc lập trong phiên bản game hiện tại; nhà phát triển chưa bình luận. Báo cáo của cộng đồng.",
  },
  {
    fact: "Chung danh tính hoặc liên hệ sâu hơn với Jester hoặc The Doctor",
    status: "THUYẾT",
    detail:
      "Suy đoán của cộng đồng được ghi lại trong mục Liên hệ của trang này. Không có tuyên bố chính thức theo hướng nào.",
  },
  {
    fact: "Nhận thức meta về người chơi hoặc cấu trúc game",
    status: "THUYẾT",
    detail:
      "Suy đoán diễn giải dựa trên vị trí ranh giới của nhân vật. Không có tuyên bố chính thức theo hướng nào.",
  },
  {
    fact: "Ticket Taker có tuyến riêng hay không",
    status: "CHƯA RÕ",
    detail:
      "Hồ sơ ghi TUYẾN: CHƯA XÁC NHẬN; không nguồn chính thức nào xác nhận hay phủ nhận một tuyến riêng trong v0.2. Kiểm tra ngày 2026-09-18.",
  },
];

/* ─── FAQ ─── */
const faqData = [
  {
    question: "Ticket Taker là ai trong The Freak Circus?",
    answer:
      "Ticket Taker là một nhân vật bí ẩn gắn với lối vào của The Freak Circus, thường được mô tả như người giữ cổng. Nhân vật được giới thiệu chính thức cùng bản cập nhật Day 2 (tháng 12/2025) và được nhắc đến trong kết thúc xấu 'Missing' của Day 1 theo devlog của nhà phát triển. Người chơi cũng báo cáo các lần xuất hiện tại lối vào và trong cảnh gương, nhưng những điều đó vẫn chưa được xác minh. Không có tuyến hay kết thúc riêng nào được xác nhận.",
  },
  {
    question: "Ticket Taker trông như thế nào?",
    answer:
      "Nhà phát triển chưa công bố mô tả hình ảnh nào được xác nhận chính thức. Sprite trong game cho thấy một hình bóng đeo mặt nạ, mang dáng vẻ người giữ cổng, và mặt nạ của nhân vật là trung tâm của các báo cáo từ người chơi (xem báo cáo cảnh gương ở trên). Các chi tiết ngoại hình cụ thể ngoài điều đó vẫn chưa được xác minh — mô tả từ bên thứ ba mâu thuẫn nhau và không nên được coi là có thẩm quyền.",
  },
  {
    question: "Ticket Taker có tuyến riêng không?",
    answer:
      "Chưa có tuyến chơi riêng nào cho Ticket Taker được xác nhận, và nhà phát triển chưa công bố điều đó. Không kết thúc nào trong số bốn kết thúc đã lên kế hoạch trên itch.io được gán cho Ticket Taker. Các tuyên bố lan truyền trong cộng đồng về tệp dữ liệu tuyến không có nguồn công khai nào kiểm chứng được và không nên được coi là bằng chứng về tiến độ phát triển.",
  },
  {
    question: "Ticket Taker có kết thúc không?",
    answer: `Không có kết thúc đã xác nhận nào thuộc về Ticket Taker. ${ENDINGS_STATUS_SENTENCE} Không kết thúc nào trong số các kết thúc đã lên kế hoạch là kết thúc của Ticket Taker. Xem Lưu trữ kết thúc để có danh sách đầy đủ và mới nhất.`,
  },
  {
    question: "Cảnh gương của Ticket Taker là gì?",
    answer:
      "Một số người chơi báo cáo một cảnh liên quan đến gương, trong đó xuất hiện hình ảnh người chơi đeo mặt nạ của Ticket Taker. Tuy nhiên, báo cáo này chưa được xác minh độc lập đối chiếu với bản game hiện tại. Cách kích hoạt chính xác, khả năng tái hiện và ý nghĩa cốt truyện vẫn chưa rõ, và chưa có bằng chứng ảnh chụp hay video nào được công khai ghi lại.",
  },
  {
    question: "Ticket Taker có phải là Jester không?",
    answer:
      "Một số fan suy đoán rằng Ticket Taker và Jester có thể là hai hình thái của cùng một thực thể, dựa trên các mẫu hội thoại trùng lặp và vị trí cốt truyện đối xứng. Tuy nhiên, hiện chưa có xác nhận chính thức hay bằng chứng trong game kết luận được rằng họ là cùng một nhân vật. Sự thật đã xác nhận duy nhất là cả hai được giới thiệu chính thức trong cùng bản cập nhật Day 2. Xem hướng dẫn nhân vật Jester để biết phía còn lại của cuộc tranh luận.",
  },
  {
    question: "Ticket Taker có liên hệ với The Doctor không?",
    answer:
      "Cả hai nhân vật đều xuất hiện trong nội dung Day 2 và được giới thiệu chính thức trong cùng một bản cập nhật, theo devlog chính thức. Liệu họ có chung cảnh, hội thoại hay bất kỳ mối liên hệ cốt truyện sâu hơn nào hay không là suy đoán của cộng đồng chưa được xác minh — riêng việc cùng xuất hiện trong Day 2 không đủ để chứng minh một mối quan hệ. Xem hướng dẫn nhân vật The Doctor để biết phía còn lại.",
  },
  {
    question: "Vai trò của Ticket Taker trong The Freak Circus là gì?",
    answer:
      "Ticket Taker được mô tả chính xác nhất như một nhân vật ranh giới: gắn với lối vào rạp xiếc, xuất hiện ở các ngưỡng thay vì bên trong các tuyến truyện chính. Liệu vị trí người giữ cổng đó là cách xây dựng nhân vật có chủ đích với một ý nghĩa được xác nhận, hay chỉ là một mô thức người chơi ghép lại từ các báo cáo ngắn, vẫn chưa có kết luận. Phần phân tích vai trò cốt truyện trên trang này trình bày cách đọc đó mà không coi nó là thiết lập chính thức.",
  },
];

export default function ViTicketTakerPage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      {/* ═══ HERO ═══ */}
      <section className="relative min-h-[60vh] flex items-end overflow-hidden">
        <div className="absolute inset-0 z-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/tickettaker-hero-new.webp"
            alt=""
            className="w-full h-full object-cover object-top opacity-45 img-cinematic"
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-void-black via-void-black/60 to-void-black/15" />
          <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-void-black/25" />
          <div className="absolute inset-0 vhs-scanlines opacity-20" />
        </div>
        <div className="relative z-10 max-w-6xl mx-auto w-full px-4 md:px-12 pb-16 pt-32">
          <div className="font-label text-faint-paper text-[0.6rem] mb-4 flex items-center gap-3">
            <span className="inline-block w-8 h-px" style={{ background: accent }} />
            HỒ SƠ 06
          </div>
          <h1
            className="font-archive text-6xl md:text-8xl lg:text-9xl leading-[0.85] mb-2"
            style={{ color: accent }}
          >
            TICKET TAKER
          </h1>
          <p className="font-label text-muted-paper text-sm tracking-[0.2em] mb-8">
            NGƯỜI GIỮ CỔNG
          </p>
          <div className="flex flex-wrap gap-3 mb-8">
            <span className="font-label text-[0.55rem] px-2.5 py-1 text-status-confirmed border border-status-confirmed/30 bg-status-confirmed/8">
              TRẠNG THÁI: ĐÃ RA MẮT (NGÀY 2)
            </span>
            <span className="font-label text-[0.55rem] px-2.5 py-1 text-muted-paper border border-dark-border">
              TUYẾN: CHƯA XÁC NHẬN
            </span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-dark-border max-w-2xl">
            {[
              { label: "VAI TRÒ", value: "Người giữ cổng" },
              { label: "VỊ TRÍ CỐT TRUYỆN", value: "Ranh giới" },
              { label: "TUYẾN RIÊNG", value: "Chưa xác nhận" },
              { label: "KẾT THÚC RIÊNG", value: "Chưa xác nhận" },
            ].map((i) => (
              <div key={i.label} className="bg-void-black p-4">
                <div className="font-label text-[0.5rem] text-faint-paper mb-1">{i.label}</div>
                <div className="text-paper text-sm font-medium">{i.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ TICKET TAKER LÀ AI ═══ */}
      <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto grid md:grid-cols-5 gap-8 md:gap-12">
          <div className="md:col-span-3">
            <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              PHÂN TÍCH NHÂN VẬT
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-6">
              Ticket Taker là ai?
            </h2>
            <div className="archive-card mb-6" style={{ borderLeft: `3px solid ${accent}` }}>
              <div className="font-label text-[0.55rem] mb-2" style={{ color: accent }}>
                TRẢ LỜI NHANH
              </div>
              <p className="text-faint-paper text-sm leading-relaxed">
                <strong className="text-paper">Ticket Taker</strong> là một nhân vật bí ẩn gắn với
                lối vào của The Freak Circus. Thường được mô tả như người giữ cổng, nhân vật thu
                hút sự chú ý nhờ các lần xuất hiện được báo cáo liên quan đến lối vào rạp xiếc và
                một chiếc mặt nạ bí ẩn. Vai trò cốt truyện đầy đủ, tuyến riêng và trạng thái kết
                thúc của nhân vật vẫn chưa được xác nhận.
              </p>
            </div>
            <p className="text-faint-paper text-sm leading-relaxed">
              Ticket Taker được giới thiệu chính thức cùng bản cập nhật Day 2 (Day 2, tháng
              12/2025), bên cạnh{" "}
              <Link href="/vi/characters/jester" className="text-primary hover:underline">
                Jester
              </Link>{" "}
              và{" "}
              <Link href="/vi/characters/doctor" className="text-primary hover:underline">
                The Doctor
              </Link>
              , theo devlog của chính nhà phát triển — devlog cũng đặt nhân vật này trong kết thúc
              xấu «Missing» của Day 1. Người chơi còn báo cáo thêm một lần gặp tại lối vào rạp
              xiếc và một cảnh gương liên quan đến mặt nạ của nhân vật, nhưng cả hai vẫn là những
              báo cáo chưa được xác minh.
            </p>
          </div>
          <div className="md:col-span-2">
            <div className="relative overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/tickettaker-hero-new.webp"
                alt="Chân dung nhân vật Ticket Taker trong The Freak Circus"
                className="w-full object-cover img-cinematic"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-transparent opacity-60" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <div className="font-label text-[0.5rem] text-faint-paper">CHÂN DUNG NHÂN VẬT</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ BÁO CÁO THỰC ĐỊA ═══ */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            BÁO CÁO THỰC ĐỊA
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-3">
            Các cảnh do cộng đồng quan sát
          </h2>
          <p className="text-faint-paper text-sm mb-8 max-w-2xl">
            Các cảnh có Ticket Taker do cộng đồng báo cáo. Chúng đến từ báo cáo của người chơi
            nhưng chưa được xác minh độc lập trong phiên bản game hiện tại.
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            {fieldReports.map((s) => (
              <div key={s.scene} className="archive-card flex flex-col gap-3" style={{ borderLeft: `3px solid ${accent}` }}>
                <div className="flex items-center justify-between gap-2">
                  <div className="font-label text-[0.6rem] text-paper">{s.scene}</div>
                  <span className="font-label text-[0.5rem] px-2 py-0.5 border text-status-unverified border-status-unverified/30 bg-status-unverified/8">
                    {s.confidence}
                  </span>
                </div>
                <p className="text-faint-paper text-sm leading-relaxed flex-1">{s.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ HỒ SƠ NHÂN VẬT ═══ */}
      <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            HỒ SƠ NHÂN VẬT
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            Hồ sơ nhân vật
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="archive-card">
              <div className="font-label text-[0.55rem] text-faint-paper mb-4 pb-2 border-b border-dark-border">
                ĐÁNH GIÁ CỦA CỘNG ĐỒNG
              </div>
              <div className="space-y-3">
                <div>
                  <div className="font-label text-[0.5rem] text-faint-paper mb-1">VAI TRÒ CỐT TRUYỆN</div>
                  <p className="text-faint-paper text-sm">
                    Ticket Taker dường như đóng vai trò một nhân vật ranh giới — xuất hiện ở các
                    ngưỡng thay vì bên trong câu chuyện chính. Liệu vai trò này có ý nghĩa sâu hơn
                    hay không vẫn chưa được xác minh.
                  </p>
                </div>
                <div>
                  <div className="font-label text-[0.5rem] text-faint-paper mb-1">NHẬN THỨC</div>
                  <p className="text-faint-paper text-sm">
                    Một số người chơi diễn giải vị trí của Ticket Taker như một dạng nhận thức meta
                    về người chơi, nhưng điều này vẫn là suy đoán chưa được xác minh.
                  </p>
                </div>
              </div>
            </div>
            <div className="archive-card">
              <div className="font-label text-[0.55rem] text-faint-paper mb-4 pb-2 border-b border-dark-border">
                DỮ LIỆU PHÂN LOẠI
              </div>
              <div className="space-y-4">
                {[
                  { l: "TÊN GỌI", v: "Ticket Taker" },
                  { l: "PHÂN LOẠI", v: "Thực thể của rạp xiếc" },
                  { l: "VAI TRÒ", v: "Người giữ cổng" },
                  { l: "KẾT THÚC ĐÃ XÁC NHẬN", v: "Không có" },
                  { l: "LẦN XUẤT HIỆN ĐÃ BIẾT", v: "Lối vào Day 1, nội dung Day 2" },
                ].map((i) => (
                  <div key={i.l} className="flex items-baseline gap-4">
                    <span className="font-label text-[0.5rem] text-faint-paper w-32 shrink-0">{i.l}</span>
                    <span className="text-paper text-sm">{i.v}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ LIÊN HỆ ═══ */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            BẢN ĐỒ MẠNG LƯỚI
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-3">
            Liên hệ giữa các nhân vật
          </h2>
          <p className="text-faint-paper text-sm mb-8 max-w-2xl">
            Các mối quan hệ được suy đoán giữa Ticket Taker và các nhân vật khác. Tất cả liên hệ
            đều là suy đoán của cộng đồng chưa được xác minh.
          </p>
          <div className="grid md:grid-cols-3 gap-4">
            {connections.map((c) => (
              <Link
                key={c.name}
                href={c.href}
                className="archive-card group hover:border-circus-red/50 transition-colors flex flex-col gap-3"
                style={{ borderLeft: `3px solid ${accent}` }}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="font-label text-[0.65rem] text-paper group-hover:text-circus-red transition-colors">
                    {c.name}
                  </div>
                  <span className="font-label text-[0.5rem] px-2 py-0.5 border text-status-unverified border-status-unverified/30 bg-status-unverified/8">
                    {c.confidence}
                  </span>
                </div>
                <div className="font-label text-[0.55rem] text-faint-paper">{c.relation}</div>
                <p className="text-faint-paper text-sm leading-relaxed flex-1">{c.detail}</p>
                <div className="font-label text-[0.5rem] text-faint-paper group-hover:text-circus-red transition-colors">
                  XEM HỒ SƠ →
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ MA TRẬN BẰNG CHỨNG ═══ */}
      <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            MA TRẬN BẰNG CHỨNG
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            Chúng ta thực sự biết gì?
          </h2>
          <div className="space-y-3">
            {evidenceRows.map((r) => (
              <details key={r.fact} className="group archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
                <summary className="flex justify-between items-center cursor-pointer font-medium text-paper hover:text-circus-red transition-colors list-none gap-4">
                  <span className="pr-4">{r.fact}</span>
                  <span className="font-label text-[0.5rem] px-2 py-0.5 border text-status-unverified border-status-unverified/30 bg-status-unverified/8 shrink-0">
                    {r.status}
                  </span>
                </summary>
                <div className="mt-4 text-faint-paper text-sm leading-relaxed border-t border-dark-border pt-4">
                  {r.detail}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ TẤT CẢ CÁC KẾT THÚC ═══ */}
      <section className="bg-void-black py-16 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            TRẠNG THÁI KẾT THÚC
          </div>
          <h2 className="font-heading text-2xl font-bold text-paper mb-4">Tất cả các kết thúc</h2>
          <div className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
            <div className="flex items-center gap-3 mb-3">
              <span className="font-label text-[0.55rem] px-2 py-0.5 border border-status-unverified/30 text-status-unverified bg-status-unverified/8">
                KHÔNG CÓ KẾT THÚC ĐÃ XÁC NHẬN
              </span>
            </div>
            <p className="text-faint-paper text-sm leading-relaxed">
              Ticket Taker không có kết thúc đã xác nhận nào gắn với một tuyến riêng. Liệu có kết
              thúc nào gắn riêng với Ticket Taker hay không vẫn chưa được xác minh.
            </p>
            <p className="text-muted-paper text-xs mt-3">
              The Freak Circus có {ENDINGS_TOTAL} kết thúc được ghi lại trên tất cả các nhân vật ({ENDINGS_CONFIRMED}{" "}
              đã xác nhận). Xem{" "}
              <Link href="/vi/endings" className="text-paper hover:text-circus-red transition-colors underline underline-offset-2">
                Lưu trữ kết thúc
              </Link>{" "}
              để có danh sách đầy đủ.
            </p>
          </div>
        </div>
      </section>

      {/* ═══ THUYẾT ═══ */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            LIÊN KẾT THUYẾT
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            Thuyết của fan
          </h2>
          <div className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
            <p className="text-faint-paper text-sm leading-relaxed mb-4">
              Các thành viên cộng đồng đã suy đoán về vai trò của Ticket Taker trong câu chuyện,
              bao gồm các thuyết về vòng lặp thời gian, danh tính chung với các nhân vật khác và ý
              nghĩa meta-cốt truyện. Liệu thuyết nào trong số đó đúng hay không vẫn chưa được xác
              minh.
            </p>
            <p className="text-faint-paper text-sm leading-relaxed">
              Để xem danh sách đầy đủ các thuyết của cộng đồng, hãy xem{" "}
              <Link href="/vi/theories" className="text-paper hover:text-circus-red transition-colors underline underline-offset-2">
                Trung tâm thuyết
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      {/* ═══ TỆP LIÊN QUAN ═══ */}
      <section className="bg-void-black py-16 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-4" style={{ color: accent }}>
            TỆP LIÊN QUAN
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              { l: "Tất cả nhân vật", h: "/vi/characters" },
              { l: "The Doctor", h: "/vi/characters/doctor" },
              { l: "Jester", h: "/vi/characters/jester" },
              { l: "Tất cả thuyết", h: "/vi/theories" },
              { l: "Tất cả kết thúc", h: "/vi/endings" },
            ].map((lnk) => (
              <Link
                key={lnk.h}
                href={lnk.h}
                className="font-label text-[0.55rem] px-3 py-1.5 border border-dark-border text-faint-paper hover:border-circus-red hover:text-paper transition-colors"
              >
                {lnk.l}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ BẠN CÓ THỂ LÀM GÌ TIẾP THEO? ═══ */}
      <section className="bg-void-black py-16 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            BẠN CÓ THỂ LÀM GÌ TIẾP THEO?
          </div>
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-paper mb-6">
            Tiếp tục cuộc điều tra của bạn
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              {
                label: "Xem thông tin tuyến",
                href: "/vi/walkthroughs/day-2",
                note: "Nội dung Day 2, nơi Ticket Taker được giới thiệu chính thức",
              },
              {
                label: "Hướng dẫn Day 1",
                href: "/vi/walkthroughs/day-1",
                note: "Bối cảnh của kết thúc xấu «Missing»",
              },
              {
                label: "Xem trạng thái kết thúc",
                href: "/vi/guides/endings",
                note: "Các kết thúc đã xác nhận so với đã lên kế hoạch trong toàn bộ game",
              },
              {
                label: "Gửi bằng chứng",
                href: "/vi/contribute",
                note: "Giúp chúng tôi xác minh các tuyên bố về nhân vật này — các báo cáo về lối vào và cảnh gương đặc biệt cần điều đó",
              },
            ].map((l) => (
              <Link key={l.href + l.label} href={l.href} className="group block">
                <div className="archive-card h-full transition-all duration-300 group-hover:border-circus-red/40">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-heading text-base text-paper group-hover:text-circus-red transition-colors">
                      {l.label}
                    </span>
                    <span className="text-circus-red text-sm">→</span>
                  </div>
                  {l.note && (
                    <p className="text-faint-paper text-xs mt-2 leading-relaxed">{l.note}</p>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ FAQ ═══ */}
      <section className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            CÂU HỎI THƯỜNG GẶP
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">
            Câu hỏi &amp; trả lời
          </h2>
          <div className="space-y-3">
            {faqData.map((f, i) => (
              <details key={i} className="group archive-card">
                <summary className="flex justify-between items-center cursor-pointer font-medium text-paper hover:text-circus-red transition-colors list-none">
                  <span className="pr-4">{f.question}</span>
                  <span className="font-label text-[0.55rem] text-faint-paper group-open:hidden shrink-0">
                    [+]
                  </span>
                  <span
                    className="font-label text-[0.55rem] hidden group-open:inline shrink-0"
                    style={{ color: accent }}
                  >
                    [−]
                  </span>
                </summary>
                <div className="mt-4 text-faint-paper text-sm leading-relaxed border-t border-dark-border pt-4">
                  {f.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ FOOTER BAR ═══ */}
      <section className="bg-void-black px-4 md:px-12 pb-12">
        <div className="max-w-6xl mx-auto border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {VI_FOOTER_NOTE} Rà soát lần cuối: 8 tháng 12 năm 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/vi/" className="text-circus-red hover:opacity-80">
              ← VỀ TRANG CHỦ VI
            </Link>
            <Link href="/characters/ticket-taker" className="text-faint-paper hover:text-paper">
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
