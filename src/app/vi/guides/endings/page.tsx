import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { VI_FOOTER_NOTE } from "@/i18n/vi";
import {
  ENDING_REGISTRY,
  ENDINGS_CONFIRMED,
  ENDINGS_PLANNED,
} from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Kết Thúc & Tuyến — The Freak Circus: Đã Xác Nhận vs Dự Kiến | Tiếng Việt",
  description:
    "Mọi kết thúc trong The Freak Circus kèm trạng thái: 1 kết thúc đã xác nhận (“Missing”, Day 1) và 4 kết thúc dự kiến được nhà phát triển liệt kê chính thức. Mỗi thẻ hiển thị nhân vật liên quan, bằng chứng kích hoạt và nguồn.",
  keywords: [
    "kết thúc The Freak Circus",
    "hướng dẫn kết thúc The Freak Circus",
    "tuyến The Freak Circus",
    "kết thúc Missing The Freak Circus",
    "The Freak Circus có bao nhiêu kết thúc",
  ],
  openGraph: {
    title: "Kết Thúc & Tuyến — The Freak Circus: Đã Xác Nhận vs Dự Kiến",
    description:
      "1 kết thúc đã xác nhận (“Missing”, Day 1) + 4 kết thúc dự kiến. Mỗi thẻ hiển thị trạng thái, nhân vật, bằng chứng kích hoạt và nguồn.",
    type: "website",
    url: "https://freak-circus.com/vi/guides/endings",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kết Thúc & Tuyến — The Freak Circus: Đã Xác Nhận vs Dự Kiến",
    description:
      "1 kết thúc đã xác nhận (“Missing”, Day 1) + 4 kết thúc dự kiến, mỗi thẻ kèm trạng thái, nhân vật, bằng chứng kích hoạt và nguồn.",
  },
  alternates: { canonical: "https://freak-circus.com/vi/guides/endings" },
};

const statusStyle: Record<string, string> = {
  CONFIRMED: "text-status-confirmed border-status-confirmed/40 bg-status-confirmed/10",
  PLANNED: "text-status-likely border-status-likely/40 bg-status-likely/10",
  UNVERIFIED: "text-status-unverified border-status-unverified/40 bg-status-unverified/10",
  UNKNOWN: "text-faint-paper border-dark-border bg-dark-border/20",
};

const statusLabel: Record<string, string> = {
  CONFIRMED: "✓ ĐÃ XÁC NHẬN",
  PLANNED: "△ Chưa xác nhận",
  UNVERIFIED: "△ CHƯA XÁC MINH",
  UNKNOWN: "KHÔNG XÁC ĐỊNH",
};

const characterLinks: Record<string, string> = {
  pierrot: "/vi/characters/pierrot",
  harlequin: "/vi/characters/harlequin",
  mc: "/vi/characters",
};

function characterHref(id: string): string | null {
  if (characterLinks[id]) return characterLinks[id];
  const ids = id.split("+").filter((c) => characterLinks[c]);
  return ids.length ? characterLinks[ids[0]] : null;
}

const endingsStatusSentence = `Bản build hiện tại có ${ENDINGS_CONFIRMED} kết thúc đã xác nhận (“Missing”). Nhà phát triển đã liệt kê ${ENDINGS_PLANNED} kết thúc dự kiến trên itch.io, nhưng chưa kết thúc nào được triển khai.`;

export default function ViGuidesEndingsPage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      {/* Hero + Quick Answer */}
      <section className="px-4 md:px-12 pt-32 md:pt-40 pb-12 max-w-6xl mx-auto">
        <div className="font-label text-circus-red text-[0.6rem] mb-4 flex items-center gap-3">
          <span className="inline-block w-6 h-px bg-circus-red" />
          HƯỚNG DẪN NGƯỜI CHƠI / KẾT THÚC &amp; TUYẾN
        </div>
        <h1 className="font-heading text-4xl md:text-5xl text-paper font-bold leading-tight mb-6">
          Kết thúc nào tồn tại — và kết thúc nào là thật?
        </h1>
        <div className="glass-card p-6 max-w-3xl">
          <div className="font-label text-[0.55rem] tracking-[0.25em] text-circus-red mb-2">TRẢ LỜI NHANH</div>
          <p className="text-paper text-sm md:text-base leading-relaxed">{endingsStatusSentence}</p>
        </div>
      </section>

      {/* Ending cards (§11) */}
      <section className="px-4 md:px-12 pb-16 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {ENDING_REGISTRY.map((e) => (
            <div key={e.id} className="archive-card flex flex-col">
              <div className="flex items-start justify-between gap-3 mb-4">
                <h2 className="font-heading text-xl md:text-2xl text-paper">
                  {e.name ?? "Kết thúc chưa có tên"}
                </h2>
                <span className={`font-label text-[0.55rem] px-2 py-0.5 border whitespace-nowrap ${statusStyle[e.status]}`}>
                  {statusLabel[e.status] ?? e.status}
                </span>
              </div>

              <dl className="space-y-3 text-sm flex-1">
                <div>
                  <dt className="font-label text-[0.55rem] tracking-[0.2em] text-faint-paper mb-1">NHÂN VẬT LIÊN QUAN</dt>
                  <dd className="text-paper/85">
                    {e.characterId && characterHref(e.characterId) ? (
                      <Link href={characterHref(e.characterId)!} className="hover:text-circus-red transition-colors">
                        {e.characterId}
                      </Link>
                    ) : (
                      (e.characterId ?? "Không liên quan")
                    )}
                  </dd>
                </div>
                <div>
                  <dt className="font-label text-[0.55rem] tracking-[0.2em] text-faint-paper mb-1">CÁCH KÍCH HOẠT</dt>
                  <dd className="text-paper/85 leading-relaxed">
                    {e.id === "missing"
                      ? "Các walkthrough của cộng đồng cho biết kết thúc này được kích hoạt khi bạn chọn “Do nothing” (không làm gì) trong cuộc đối đầu mở đầu của Day 1."
                      : "Chưa được xác minh độc lập."}
                  </dd>
                </div>
                <div>
                  <dt className="font-label text-[0.55rem] tracking-[0.2em] text-faint-paper mb-1">BẰNG CHỨNG</dt>
                  <dd className="text-paper/85 leading-relaxed">
                    {e.id === "missing"
                      ? "Devlog chính thức (trước Day 2) + hai walkthrough Day 1 độc lập. Ngày nội dung: Day 1."
                      : "Được nhà phát triển liệt kê trong mục “What is planned?” chính thức trên trang itch.io. Chưa được triển khai trong bản build hiện tại."}
                  </dd>
                </div>
              </dl>

              {e.id === "missing" && (
                <Link
                  href="/vi/endings"
                  className="mt-5 inline-block font-label text-[0.55rem] text-circus-red"
                >
                  KHO LƯU TRỮ ĐẦY ĐỦ CÁC KẾT THÚC →
                </Link>
              )}
            </div>
          ))}
        </div>

        <p className="text-faint-paper text-xs mt-8 leading-relaxed max-w-3xl">
          Kho đăng ký kết thúc của chúng tôi theo dõi {ENDING_REGISTRY.length} kết thúc. Các kết thúc dự kiến không có dữ liệu kích hoạt
          hay dữ liệu tuyến vì chúng chưa tồn tại — chúng tôi sẽ không bịa ra chúng.
        </p>
      </section>

      {/* Ending → Character → Route → Evidence chain (§11) */}
      <section className="bg-archive-black py-16 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-circus-red text-[0.6rem] mb-3 flex items-center gap-3">
            <span className="inline-block w-6 h-px bg-circus-red" />
            CÁCH CÁC KẾT THÚC LIÊN KẾT
          </div>
          <h2 className="font-heading text-2xl md:text-3xl text-paper font-bold mb-8">
            Kết thúc → Nhân vật → Tuyến → Bằng chứng
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-dark-border">
            {[
              { step: "KẾT THÚC", desc: "Những kết thúc nào tồn tại và trạng thái của chúng", href: "/vi/guides/endings", current: true },
              { step: "NHÂN VẬT", desc: "Ai gắn với từng kết thúc", href: "/vi/characters" },
              { step: "TUYẾN", desc: "Cách đạt được chúng trong Day 1 và Day 2", href: "/vi/walkthroughs" },
              { step: "BẰNG CHỨNG", desc: "Nguồn nào đứng sau mỗi khẳng định", href: "/vi/endings" },
            ].map((s) => (
              <Link key={s.step} href={s.href} className="group">
                <div className={`h-full p-5 transition-colors ${s.current ? "bg-void-black" : "bg-void-black group-hover:bg-dark-border/20"}`}>
                  <div className={`font-label text-[0.6rem] tracking-[0.25em] mb-3 ${s.current ? "text-circus-red" : "text-muted-paper group-hover:text-circus-red"}`}>
                    {s.step}
                  </div>
                  <p className="text-faint-paper text-xs leading-relaxed">{s.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Footer bar */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-10">
        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {VI_FOOTER_NOTE} Rà soát lần cuối: 8 tháng 12 năm 2026.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/vi/guides" className="text-circus-red hover:opacity-80">
              ← QUAY LẠI HƯỚNG DẪN (VI)
            </Link>
            <Link href="/guides/endings" className="text-faint-paper hover:text-paper">
              BẢN TIẾNG ANH →
            </Link>
          </div>
        </div>
      </section>

      <ContinueExploring lang="vi" />
      <Footer />
    </main>
  );
}
