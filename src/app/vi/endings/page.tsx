import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ContinueExploring from "@/components/ContinueExploring";
import { VI_FOOTER_NOTE } from "@/i18n/vi";
import {
  ENDINGS_CONFIRMED,
  ENDINGS_BAD,
  ENDINGS_PLANNED,
  ENDINGS_TOTAL,
  PLANNED_ENDINGS_LIST,
  CURRENT_VERSION,
} from "@/lib/site-facts";

export const dynamic = "force-static";

const endingsFaqData = [
  {
    question: "The Freak Circus có bao nhiêu kết thúc?",
    answer: `Bản build hiện tại có ${ENDINGS_TOTAL} kết thúc được xác nhận: ${ENDINGS_BAD} kết thúc xấu (“Missing”). Nhà phát triển đã lên kế hoạch ${ENDINGS_PLANNED} kết thúc bổ sung (${PLANNED_ENDINGS_LIST.join(", ")}), nhưng chúng CHƯA được triển khai. Nhà phát triển cho biết: "the script is still a work in progress, so no endings are fully planned yet." (kịch bản vẫn đang được hoàn thiện, chưa kết thúc nào được lên kế hoạch trọn vẹn).`,
  },
  {
    question: "Kết thúc thật của The Freak Circus là gì?",
    answer:
      "Không có kết thúc nào được công nhận rộng rãi là kết thúc thật. Nhà phát triển chưa xác nhận kết thúc canon nào.",
  },
  {
    question: "Kết thúc xấu được xác nhận là gì?",
    answer:
      "“Missing” là kết thúc duy nhất được xác nhận tồn tại trong bản build hiện tại. Đây là một kết thúc xấu (Bad Ending). Cách kích hoạt đã xác nhận: chọn “Do nothing” (không làm gì) trong màn đối đầu mở đầu của Day 1.",
  },
  {
    question: "Các kết thúc đã lên kế hoạch có trong demo không?",
    answer: `Không. ${ENDINGS_PLANNED} kết thúc đã lên kế hoạch (Pierrot's, Harlequin's, Protagonist's và “All together”) xuất hiện trong mục "What is planned?" trên trang itch.io chính thức. Chúng chưa được triển khai trong phiên bản hiện tại ${CURRENT_VERSION}.`,
  },
  {
    question: "Liệu có thêm kết thúc nào trong tương lai?",
    answer:
      'Có. Nhà phát triển đã liệt kê 4 kết thúc cụ thể cùng nội dung Day 3. Nhưng nhà phát triển cũng cảnh báo: "the script is still a work in progress, so no endings are fully planned yet." (kịch bản vẫn đang được hoàn thiện, chưa kết thúc nào được lên kế hoạch trọn vẹn).',
  },
];

const endingsJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "FAQPage",
      mainEntity: endingsFaqData.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
  ],
};

export const metadata: Metadata = {
  title: "Các kết thúc của The Freak Circus — Hướng dẫn mọi kết thúc, tuyến và điều kiện | Tiếng Việt",
  description:
    "Hướng dẫn các kết thúc của The Freak Circus bằng tiếng Việt: 1 kết thúc được xác nhận (“Missing”, kết thúc xấu) và 4 kết thúc do nhà phát triển lên kế hoạch nhưng chưa được triển khai. Kèm phân tích tuyến, khám phá từ cộng đồng và niên biểu.",
  keywords: [
    "The Freak Circus kết thúc",
    "hướng dẫn kết thúc The Freak Circus",
    "kết thúc Missing The Freak Circus",
    "các kết thúc The Freak Circus",
    "tuyến The Freak Circus",
    "kết thúc thật",
    "cách mở khóa kết thúc",
    "kết thúc của Pierrot",
    "kết thúc của Harlequin",
    "kết thúc bí mật",
  ],
  alternates: { canonical: "https://freak-circus.com/vi/endings" },
};

const tocSections = [
  { name: "Kết thúc được xác nhận", href: "#confirmed" },
  { name: "Kết thúc đã lên kế hoạch (chưa triển khai)", href: "#planned" },
  { name: "Phân tích kết thúc", href: "#explained" },
];

const discoveries = [
  {
    title: "“Missing” được xác nhận là kết thúc",
    desc: "Cộng đồng đã kiểm chứng rằng “Missing” là kết thúc duy nhất được đặt tên trong game.",
    tags: ["✓ ĐÃ XÁC NHẬN", "Kết thúc xấu"],
    source: "Gameplay YouTube",
  },
  {
    title: "1 đã xác nhận + 4 đã lên kế hoạch",
    desc: 'Bản build hiện tại có 1 kết thúc xấu được xác nhận (“Missing”). Nhà phát triển dự kiến 4 kết thúc bổ sung (Pierrot\'s, Harlequin\'s, Protagonist\'s, All together), nhưng cho biết "the script is still a work in progress, so no endings are fully planned yet."',
    tags: ["✓ ĐÃ XÁC NHẬN", "Tuyên bố của nhà phát triển"],
    source: "itch.io",
  },
  {
    title: "Cảnh Sảnh Gương (Day 2)",
    desc: "Nhiều video gameplay trên YouTube xác nhận Day 2 có cảnh Sảnh Gương (Mirror Scene), dường như là một khoảnh khắc then chốt của cốt truyện.",
    tags: ["◐ CỘNG ĐỒNG", "Day 2"],
    source: "YouTube (hơn 240 nghìn lượt xem)",
  },
  {
    title: "Columbina đã qua đời",
    desc: "Các nguồn cộng đồng xác nhận Columbina là một nhân vật đã chết (bị Harlequin sát hại), chứ không phải một tuyến truyện khả dụng.",
    tags: ["◐ CÓ CƠ SỞ", "Bối cảnh"],
    source: "Gameplay YouTube",
  },
];

const timelineEvents = [
  { date: "2024", event: "The Freak Circus phát hành — nội dung Day 1 khả dụng" },
  { date: "2024–25", event: "Cập nhật Day 2 — các tuyến rạp xiếc, nhân vật mới (Jester, The Doctor, Ticket Taker) và câu chuyện của Columbina" },
  { date: "2025", event: "Cộng đồng xác nhận “Missing” là tên của kết thúc xấu" },
  { date: "2025–26", event: "Nhà phát triển liệt kê 4 kết thúc đã lên kế hoạch trên itch.io (Pierrot's, Harlequin's, Protagonist's, All together)" },
  { date: "2026", event: "Day 3 đã được lên kế hoạch nhưng chưa phát hành" },
];

const routeConfirmed = [
  <>“<strong>Missing</strong>” — kết thúc xấu, gắn với tuyến của Harlequin</>,
  <><strong>4 kết thúc đã lên kế hoạch</strong> do nhà phát triển liệt kê (chưa được triển khai)</>,
  <>Các tuyến chính là tuyến của <strong>Pierrot và Harlequin</strong></>,
  <><strong>Day 1</strong> giới thiệu các nhân vật chính</>,
  <><strong>Day 2</strong> bao gồm các tuyến rạp xiếc và câu chuyện của Columbina</>,
];

const routeUnverified = [
  <>Kết thúc cụ thể nào tương ứng với từng tuyến</>,
  <>Liệu có “kết thúc thật” đòi hỏi hoàn thành 100% hay không</>,
  <>Tổ hợp lựa chọn chính xác cho từng kết thúc</>,
  <>Liệu The Doctor và Jester có kết thúc riêng hay không</>,
  <>Day 3 sẽ thêm gì vào cấu trúc kết thúc</>,
];

const guides = [
  { name: "Hướng dẫn mở khóa mọi kết thúc", href: "/vi/walkthroughs/all-endings-guide" },
  { name: `Tất cả ${ENDINGS_TOTAL} kết thúc trong một cái nhìn`, href: "/vi/endings" },
  { name: "Walkthrough Day 1", href: "/vi/walkthroughs/pierrot-main-route" },
  { name: "Walkthrough Day 2", href: "/vi/walkthroughs/day-2" },
  { name: "Hướng dẫn lưu game và dữ liệu", href: "/vi/guides/save-resume" },
];

export default function ViEndingsPage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(endingsJsonLd) }} />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12 pt-28 md:pt-36 pb-12">
          <p className="font-label text-circus-red mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-circus-red" />
            {ENDINGS_CONFIRMED} kết thúc đã xác nhận + {ENDINGS_PLANNED} đã lên kế hoạch
          </p>
          <h1 className="font-archive text-4xl md:text-6xl leading-[0.9] mb-4">
            Hướng dẫn các kết thúc
          </h1>
          <h2 className="font-label text-faint-paper text-sm tracking-widest mb-6 uppercase">
            The Freak Circus Endings — What We Know So Far
          </h2>
          <p className="text-faint-paper text-lg max-w-2xl leading-relaxed">
            The Freak Circus, của Neko Bueno, hiện có {ENDINGS_CONFIRMED} kết thúc được xác nhận:
            “Missing” (kết thúc xấu). Nhà phát triển đã lên kế hoạch {ENDINGS_PLANNED} kết thúc bổ sung
            (Pierrot&apos;s, Harlequin&apos;s, Protagonist&apos;s và &quot;All together&quot;),
            nhưng chưa kết thúc nào được triển khai. Nhà phát triển cho biết:
            &quot;the script is still a work in progress, so no endings are fully planned yet.&quot;
            (kịch bản vẫn đang được hoàn thiện, chưa kết thúc nào được lên kế hoạch trọn vẹn).
          </p>
        </div>
      </section>

      {/* Unverified banner */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-4">
        <div className="border border-circus-red/40 p-4">
          <p className="text-faint-paper text-xs leading-relaxed">
            <span className="text-circus-red font-label tracking-widest">⚠ Nội dung phần lớn chưa được xác minh · rủi ro cao</span>
            <span className="mx-2">—</span>
            Ngoài “Missing”, các tên kết thúc lưu hành trên internet chưa được xác nhận chính thức. Trang này phân tách nghiêm ngặt giữa đã kiểm chứng và suy đoán.
          </p>
        </div>
      </section>

      {/* Step-by-step guides banner */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-8">
        <div className="flex flex-wrap gap-4">
          <Link href="/vi/walkthroughs/all-endings-guide" className="flex-1 min-w-[260px] border border-dark-border p-5 hover:border-circus-red/60 transition-colors group">
            <div className="font-label text-[0.6rem] tracking-widest text-circus-red mb-1">TỪNG BƯỚC</div>
            <div className="font-archive text-lg text-paper group-hover:text-circus-red transition-colors">Hướng dẫn mở khóa mọi kết thúc</div>
            <p className="text-faint-paper text-sm mt-1">Walkthrough chi tiết từng kết thúc, theo từng bước</p>
          </Link>
          <Link href="/vi/guides/save-resume" className="flex-1 min-w-[260px] border border-dark-border p-5 hover:border-circus-red/60 transition-colors group">
            <div className="font-label text-[0.6rem] tracking-widest text-circus-red mb-1">CẦN THIẾT</div>
            <div className="font-archive text-lg text-paper group-hover:text-circus-red transition-colors">Hướng dẫn lưu game và dữ liệu</div>
            <p className="text-faint-paper text-sm mt-1">Các điểm lưu then chốt, bộ đếm ẩn và chiến lược chơi nhiều lượt</p>
          </Link>
        </div>
      </section>

      {/* Table of contents */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-8">
        <h2 className="font-label text-xs tracking-widest text-faint-paper mb-4">Trên trang này</h2>
        <div className="flex flex-wrap gap-3">
          {tocSections.map((s) => (
            <Link key={s.name} href={s.href} className="font-label text-[0.6rem] tracking-widest text-circus-red hover:opacity-80 px-3 py-1 border border-dark-border transition-colors">
              {s.name}
            </Link>
          ))}
        </div>
      </section>

      {/* Confirmed ending comparison table */}
      <section id="confirmed" className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-4">Kết thúc được xác nhận</h2>
        <p className="text-faint-paper text-sm mb-8">
          Hiện tại, chỉ có {ENDINGS_CONFIRMED} kết thúc được kiểm chứng qua nhiều nguồn độc lập.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-dark-border">
                <th className="text-left p-3 text-paper">Kết thúc</th>
                <th className="text-left p-3 text-paper">Loại</th>
                <th className="text-left p-3 text-paper">Điều kiện</th>
                <th className="text-left p-3 text-paper">Nguồn</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-dark-border">
                <td className="p-3 text-paper font-bold">Missing</td>
                <td className="p-3">
                  <span className="font-label text-[0.6rem] tracking-widest px-2 py-1 border border-circus-red text-circus-red">Kết thúc xấu</span>
                </td>
                <td className="p-3 text-faint-paper text-xs">
                  Gắn với tuyến của Harlequin. Nhân vật của bạn biến mất. Cách kích hoạt đã xác nhận:
                  chọn “Do nothing” (không làm gì) trong màn đối đầu mở đầu của Day 1
                  (devlog chính thức &quot;Almost there!&quot;, tháng 11/2025, cùng hai walkthrough độc lập từ cộng đồng).
                </td>
                <td className="p-3 text-faint-paper text-xs">YouTube</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="mt-6 border border-dark-border p-4">
          <p className="text-faint-paper text-xs leading-relaxed">
            <strong className="text-paper">Lưu ý:</strong> nhà phát triển liệt kê 4 kết thúc đã lên kế hoạch trên itch.io
            (Pierrot&apos;s, Harlequin&apos;s, Protagonist&apos;s, All together), nhưng chưa kết thúc nào được triển khai trong
            phiên bản hiện tại. Nhà phát triển cho biết
            &quot;the script is still a work in progress, so no endings are fully planned yet.&quot;
            Mọi tên kết thúc khác ngoài “Missing” xuất hiện trên internet đều là suy đoán chưa được xác minh.
          </p>
        </div>
      </section>

      {/* Ending archive grid */}
      <section id="archive" className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <div className="font-label text-[0.6rem] tracking-widest text-faint-paper mb-8">
          // HỒ SƠ KẾT THÚC — {ENDINGS_TOTAL} ĐÃ XÁC NHẬN
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          <div className="border border-dark-border p-6 hover:border-circus-red/60 transition-colors">
            <div className="font-label text-[0.6rem] tracking-widest text-circus-red mb-2">Kết thúc đã xác nhận</div>
            <h3 className="font-archive text-lg text-paper mb-2">Missing</h3>
            <div className="font-label text-[0.6rem] tracking-widest text-faint-paper mb-3">Kết thúc xấu</div>
            <p className="text-faint-paper text-sm mb-4">
              Nhân vật của bạn biến mất và không bao giờ được tìm thấy. Gắn với tuyến của Harlequin.
              Cách kích hoạt đã xác nhận: chọn “Do nothing” (không làm gì) trong màn đối đầu mở đầu
              của Day 1 (devlog chính thức + hai walkthrough độc lập từ cộng đồng).
            </p>
            <div className="border-t border-dark-border pt-4">
              <div className="font-label text-[0.6rem] tracking-widest text-circus-red mb-1">Nguồn</div>
              <p className="text-faint-paper text-xs">Gameplay YouTube (đã kiểm chứng tháng 5 năm 2026)</p>
            </div>
          </div>
        </div>

        <div id="planned" className="border border-dark-border p-6">
          <div className="font-label text-[0.6rem] tracking-widest text-circus-red mb-2">⚠ {ENDINGS_PLANNED} KẾT THÚC ĐÃ LÊN KẾ HOẠCH — CHƯA ĐƯỢC TRIỂN KHAI</div>
          <p className="text-faint-paper text-sm leading-relaxed">
            Nhà phát triển liệt kê 4 kết thúc đã lên kế hoạch trên itch.io: <strong>Pierrot&apos;s ending</strong>, <strong>Harlequin&apos;s ending</strong>,
            <strong> Protagonist&apos;s ending</strong> và <strong>&quot;All together&quot;</strong> (nhân vật chính với cả Pierrot và Harlequin cùng lúc).
            Nhưng nhà phát triển cũng cảnh báo: &quot;the script is still a work in progress, so no endings are fully planned yet.&quot;
            <strong>Không kết thúc nào trong số này tồn tại trong phiên bản hiện tại {CURRENT_VERSION}.</strong>
          </p>
          <p className="text-faint-paper text-xs mt-3">
            Tình trạng theo nhân vật: Pierrot — 0 đã xác nhận (1 đã lên kế hoạch); Harlequin — 1 đã xác nhận (“Missing”) + 1 đã lên kế hoạch; Protagonist — 0 đã xác nhận (1 đã lên kế hoạch); “All together” — đã lên kế hoạch.
          </p>
          <p className="text-faint-paper text-xs mt-3">
            Nguồn: itch.io (garula.itch.io/the-freak-circus) — mục &quot;What is planned?&quot;
          </p>
        </div>
      </section>

      {/* Ending analysis */}
      <section id="explained" className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-4">Phân tích kết thúc</h2>
        <p className="text-faint-paper text-sm mb-8 max-w-2xl">
          Bản build hiện tại xác nhận một kết thúc duy nhất, “Missing”, và có 4 kết thúc đã lên kế hoạch chưa được triển khai.
        </p>

        <div className="space-y-6 mb-12">
          <div className="border border-dark-border p-6">
            <div className="flex items-center gap-3 mb-3">
              <h3 className="font-archive text-lg text-paper">Missing (kết thúc xấu)</h3>
              <span className="font-label text-[0.55rem] tracking-widest text-green-500">✓ ĐÃ XÁC NHẬN</span>
            </div>
            <div className="font-label text-[0.6rem] tracking-widest text-faint-paper mb-3">
              Nhân vật liên quan: Harlequin
            </div>
            <p className="text-faint-paper text-sm mb-3">
              Đây là kết thúc duy nhất được xác nhận tồn tại trong bản build hiện tại. Các tường thuật từ cộng đồng mô tả nó như một kết cục đen tối của câu chuyện Harlequin: nhân vật của bạn biến mất. Chi tiết cụ thể của cốt truyện chưa được kiểm chứng độc lập.
            </p>
            <p className="text-faint-paper text-xs italic">
              Đây là kết thúc mà hầu hết người chơi gặp phải trong lượt đầu tiên trên tuyến của Harlequin.
            </p>
          </div>
        </div>

        <div className="border border-dark-border p-6">
          <div className="font-label text-[0.6rem] tracking-widest text-circus-red mb-3">⚠ KẾT THÚC ĐÃ LÊN KẾ HOẠCH — CHƯA CÓ TRONG GAME</div>
          <p className="text-faint-paper text-sm mb-4">
            Nhà phát triển liệt kê 4 kết thúc đã lên kế hoạch trong mục &quot;What is planned?&quot; trên trang itch.io chính thức.
            Nhà phát triển cũng cảnh báo: &quot;the script is still a work in progress, so no endings are fully planned yet.&quot;
          </p>
          <ul className="space-y-2">
            {PLANNED_ENDINGS_LIST.map((name) => (
              <li key={name} className="flex items-center gap-3 text-faint-paper text-sm">
                <span className="font-label text-[0.55rem] tracking-widest text-circus-red">ĐÃ LÊN KẾ HOẠCH</span>
                {name}
              </li>
            ))}
          </ul>
          <p className="text-faint-paper text-xs mt-4">
            Nguồn: itch.io (garula.itch.io/the-freak-circus) — mục &quot;What is planned?&quot;
          </p>
        </div>
      </section>

      {/* Route graph */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-4">Những gì chúng tôi biết về các tuyến kết thúc</h2>
        <p className="text-faint-paper text-sm mb-8">
          Mối tương ứng chính xác giữa các tuyến và kết thúc chưa được kiểm chứng đầy đủ. Dưới đây là những gì các nguồn cộng đồng xác nhận:
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="border border-dark-border p-6">
            <h3 className="font-archive text-lg text-green-500 mb-3">✓ ĐÃ XÁC NHẬN</h3>
            <ul className="space-y-3 text-faint-paper text-sm">
              {routeConfirmed.map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-dark-border p-6">
            <h3 className="font-archive text-lg text-yellow-500 mb-3">△ CHƯA ĐƯỢC XÁC MINH</h3>
            <ul className="space-y-3 text-faint-paper text-sm">
              {routeUnverified.map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-yellow-500 mt-1">?</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 border border-dark-border border-l-circus-red p-6">
          <h3 className="font-archive text-lg text-paper mb-2">Vì sao chúng tôi không có bản đồ tuyến</h3>
          <p className="text-faint-paper text-sm leading-relaxed">
            Khác với nhiều visual novel, cây tuyến đầy đủ của The Freak Circus chưa bao giờ được
            tài liệu hóa công khai. Game đang được phát triển tích cực (phiên bản hiện tại {CURRENT_VERSION}) và
            Day 3 chưa được phát hành. Một số thành viên cộng đồng đã chia sẻ những khám phá từng phần, nhưng
            chưa có bảng «tuyến → kết thúc» đầy đủ nào được kiểm chứng độc lập.
          </p>
        </div>
      </section>

      {/* Community discoveries */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-8">Khám phá từ cộng đồng</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {discoveries.map((d, i) => (
            <div key={i} className="border border-dark-border p-6">
              <h3 className="font-archive text-lg text-paper mb-2">{d.title}</h3>
              <p className="text-faint-paper text-sm mb-3">{d.desc}</p>
              <div className="flex items-center justify-between">
                <div className="flex gap-2">
                  {d.tags.map((tag) => (
                    <span key={tag} className="font-label text-[0.55rem] tracking-widest text-green-500 border border-dark-border px-2 py-0.5">
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="font-label text-[0.55rem] text-faint-paper">{d.source}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-8">Niên biểu</h2>
        <div className="space-y-4">
          {timelineEvents.map((e, i) => (
            <div key={i} className="flex items-start gap-4">
              <span className="font-label text-xs text-circus-red shrink-0 w-20">{e.date}</span>
              <span className="text-faint-paper text-sm">{e.event}</span>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-4xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-8">Câu hỏi thường gặp về các kết thúc</h2>
        <div className="space-y-4">
          {endingsFaqData.map((faq, i) => (
            <details key={i} className="border border-dark-border p-6 group">
              <summary className="font-archive text-lg text-paper cursor-pointer list-none flex items-center justify-between">
                {faq.question}
                <span className="text-circus-red text-sm group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="text-faint-paper text-sm leading-relaxed mt-3">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Popular guides */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <h2 className="font-archive text-2xl md:text-3xl mb-4">Hướng dẫn kết thúc</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {guides.map((guide, i) => (
            <Link key={i} href={guide.href} className="border border-dark-border p-4 hover:border-circus-red/60 transition-colors">
              <div className="font-label text-[0.6rem] tracking-widest text-circus-red mb-1">HƯỚNG DẪN</div>
              <div className="text-paper text-sm font-medium">{guide.name}</div>
            </Link>
          ))}
        </div>
      </section>

      {/* Archive index */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-12">
        <div className="mb-8">
          <div className="font-label text-[0.6rem] tracking-widest text-circus-red mb-3 flex items-center gap-3">
            <span className="inline-block w-6 h-px bg-circus-red" />
            CHỈ MỤC ĐẦY ĐỦ
          </div>
          <h2 className="font-archive text-2xl md:text-3xl text-paper">Chỉ mục hồ sơ</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h3 className="font-archive text-sm text-paper mb-4 pb-2 border-b border-dark-border">NHÂN VẬT</h3>
            <ul className="space-y-2">
              <li><Link href="/vi/characters/pierrot" className="text-faint-paper text-sm hover:text-paper transition-colors">Pierrot</Link></li>
              <li><Link href="/vi/characters/harlequin" className="text-faint-paper text-sm hover:text-paper transition-colors">Harlequin</Link></li>
              <li><Link href="/vi/characters/doctor" className="text-faint-paper text-sm hover:text-paper transition-colors">The Doctor</Link></li>
              <li><Link href="/vi/characters/jester" className="text-faint-paper text-sm hover:text-paper transition-colors">Jester</Link></li>
              <li><Link href="/vi/characters/ticket-taker" className="text-faint-paper text-sm hover:text-paper transition-colors">Ticket Taker</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-archive text-sm text-paper mb-4 pb-2 border-b border-dark-border">KẾT THÚC</h3>
            <ul className="space-y-2">
              <li><Link href="/vi/endings" className="text-faint-paper text-sm hover:text-paper transition-colors">“Missing” (đã xác nhận)</Link></li>
              <li><Link href="/vi/endings" className="text-faint-paper text-sm hover:text-paper transition-colors">Tổng quan mọi kết thúc</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-archive text-sm text-paper mb-4 pb-2 border-b border-dark-border">LORE</h3>
            <ul className="space-y-2">
              <li><Link href="/vi/lore/mirror-hall" className="text-faint-paper text-sm hover:text-paper transition-colors">Sảnh Gương</Link></li>
              <li><Link href="/vi/lore" className="text-faint-paper text-sm hover:text-paper transition-colors">Tổng quan lore</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-archive text-sm text-paper mb-4 pb-2 border-b border-dark-border">THUYẾT</h3>
            <ul className="space-y-2">
              <li><Link href="/vi/theories/pierrot-remembers-routes" className="text-faint-paper text-sm hover:text-paper transition-colors">Pierrot ghi nhớ</Link></li>
              <li><Link href="/vi/theories" className="text-faint-paper text-sm hover:text-paper transition-colors">Tất cả thuyết</Link></li>
            </ul>
          </div>
        </div>
      </section>

      {/* Continue exploring */}
      <ContinueExploring lang="vi" />

      {/* Footer bar */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-12">
        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {VI_FOOTER_NOTE} Rà soát lần cuối: 8 tháng 12 năm 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/vi/" className="text-circus-red hover:opacity-80">
              ← QUAY LẠI TRANG CHỦ /VI/
            </Link>
            <Link href="/endings" className="text-faint-paper hover:text-paper">
              ENGLISH VERSION →
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
