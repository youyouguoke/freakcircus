import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import { JA_FOOTER_NOTE } from "@/i18n/ja";
import { CURRENT_VERSION, DAY2_RELEASE_DATE, LAST_VERIFIED_LABEL, PLAYTIME_LABEL } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Day 2ガイド | The Freak Circus — Doctor、Jester＆新キャラクター",
  description:
    "The Freak CircusのDay 2ガイド。Doctor、Jester、Ticket Takerの役割拡大。テント内コンテンツ、Mirror Hallのシーン、紫のテントのマリオネットショー、Columbinaの過去。",
  keywords: [
    "The Freak Circus Day 2",
    "Day 2 ガイド",
    "Doctor 登場",
    "Jester 目撃情報",
    "紫のテント",
    "Columbinaの過去",
    "Mirror Hall",
  ],
  openGraph: {
    title: "Day 2ガイド | The Freak Circus — Doctor、Jester＆新キャラクター",
    description:
      "Day 2ガイド。Doctor、Jester、Ticket Takerの役割拡大。テント内コンテンツとColumbinaの過去。",
    type: "article",
    url: "https://freak-circus.com/ja/walkthroughs/day-2",
    siteName: "Freak Circus Hub",
  },
  alternates: {
    canonical: "https://freak-circus.com/ja/walkthroughs/day-2",
  },
};

export default function JaDay2Page() {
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
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">
              部分的に検証済み
            </span>
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">
              ガイド
            </span>
          </div>
          <h1 className="font-[Creepster] text-4xl md:text-6xl text-primary mb-6">
            Day 2ガイド
          </h1>
          <p className="text-on-surface-variant text-lg max-w-2xl mb-8">
            Day 2 では 3 人の新キャラクター — Doctor、Jester、そして Ticket Taker の役割拡大 — が導入されます。コミュニティ報告のコンテンツには、テント内のシーン、Mirror Hall での登場、そして Columbina の過去に関する要素が含まれます。
          </p>
          <div className="bg-surface-container border-2 border-primary/40 p-6 max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="font-[JetBrains_Mono] text-xs text-primary">クイックアンサー</span>
            </div>
            <p className="text-foreground text-lg font-bold mb-2">
              Day 2ではDoctorとJesterが追加され、Ticket Takerの役割が拡大されます。
            </p>
            <p className="text-on-surface-variant text-sm">
              Day 2 は、Doctor（サーカスの医師）と Jester（トリックスター／監視者）を導入し、Ticket Taker の役割を拡大したコンテンツアップデートです。コミュニティ報告は、テント内のシーン、Mirror Hall での登場、Columbina の過去の要素を明かす紫のテントのマリオネットショーについて記述しています。
            </p>
          </div>
        </div>
      </section>

      {/* Verification Sources */}
      <section className="bg-surface py-8 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <p className="text-on-surface-variant text-xs leading-relaxed">
            <strong>出典:</strong> 公式 devlog「Almost there!」（Garula、2025年11月）· /ja/characters/doctor および /ja/characters/jester のページと一致 · コミュニティのプレイ報告。Day 2は{DAY2_RELEASE_DATE}にリリース。最終確認：{LAST_VERIFIED_LABEL}。現在のビルド: {CURRENT_VERSION} — Day 1 と Day 2 が利用可能。Day 3 は計画中。
          </p>
          <p className="text-on-surface-variant text-xs leading-relaxed mt-2">
            Day 2 が Doctor、Jester、Ticket Taker の拡大を導入したことは、公式の開発者 devlog により確認されており、このサイトの複数のページでも一貫しています。シーンの具体的な詳細はコミュニティ報告に基づき、ゲームファイルと1行ずつ照合済みではありません。
          </p>
          <p className="text-on-surface-variant text-xs leading-relaxed mt-2">
            証拠の凡例: ✓ 確認済み · ◐ ベースあり · ◐ コミュニティ · △ 未確認 · 🧠 理論
          </p>
        </div>
      </section>

      {/* Verified Core */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">
            ✓ 確認済み — 確認された新キャラクター
          </h2>
          <div className="bg-surface-container border border-primary/20 p-6 mb-6">
            <h3 className="font-[JetBrains_Mono] text-xs text-primary uppercase tracking-wider mb-3">
              Day 2で追加されたキャラクター
            </h3>
            <p className="text-on-surface-variant text-sm leading-relaxed mb-4">
              公式の開発者 devlog（Garula、2025年11月 —「Almost there!」）が、Day 2 アップデートで 3 人のキャラクターが正式に導入されることを確認しており、このサイトのキャラクターページとも一致しています：
            </p>
            <ul className="space-y-2 text-on-surface-variant text-sm">
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">✓</span>
                <span><strong>Doctor</strong> — サーカスの医師。テント内コンテンツに登場</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">✓</span>
                <span><strong>Jester</strong> — トリックスター／監視者。周辺シーンに登場</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">✓</span>
                <span><strong>Ticket Taker</strong> — Day 1 の「Missing」バッドエンドに登場した後、Day 2 アップデートで正式に導入</span>
              </li>
            </ul>
          </div>
          <div className="bg-surface-container border border-primary/20 p-6">
            <h3 className="font-[JetBrains_Mono] text-xs text-primary uppercase tracking-wider mb-3">
              ページ間の一貫性
            </h3>
            <p className="text-on-surface-variant text-sm leading-relaxed">
              この情報は以下のページで一貫しています：
            </p>
            <ul className="space-y-1 text-on-surface-variant text-sm mt-2">
              <li>• 公式 devlog「Almost there!」（2025年11月）— 「this update will properly introduce you to Ticket Taker, Jester, and the Doctor」</li>
              <li>• /ja/characters/doctor — 「DoctorはDay 2アップデートで追加された3人のキャラクターの1人」</li>
              <li>• /ja/characters/jester — 「Day 2の目撃情報＆既知のシーン」</li>
              <li>• /ja/characters/ticket-taker — Ticket TakerがDay 2のコンテンツに登場</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Doctor Content */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">
            Doctor — Day 2のコンテンツ
          </h2>
          <p className="text-on-surface-variant text-sm mb-6">
            ステータス： △ 未確認 — シーンの具体的な詳細は確認待ち
          </p>
          <div className="bg-surface-container border border-outline/20 p-6">
            <p className="text-on-surface-variant text-sm leading-relaxed">
              DoctorはDay 2のコンテンツで、テント内のホラーシーンに登場します。Doctorに専用のプレイ可能なルートや特定のエンディングがあるかどうかは未確認です。コミュニティメンバーは隠しメカニクスについて憶測していますが、独立した検証はありません。
            </p>
            <p className="text-on-surface-variant text-sm leading-relaxed mt-3">
              キャラクターの完全な分析は<Link href="/ja/characters/doctor" className="text-primary hover:underline">Doctorのページ</Link>をご覧ください。
            </p>
          </div>
        </div>
      </section>

      {/* Jester Content */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">
            Jester — Day 2の目撃情報
          </h2>
          <p className="text-on-surface-variant text-sm mb-6">
            ステータス： ◐ コミュニティ報告 — 複数の独立したプレイヤー報告。現行ビルドでは未検証
          </p>
          <div className="bg-surface-container border border-primary/20 p-6 mb-6">
            <p className="text-on-surface-variant text-sm leading-relaxed">
              <strong>✓ 確認済み</strong> — 公式Devlog「Almost there!」（2025年11月）：Day 2アップデートはTicket Taker、Jester、Doctorを正式に導入し、Jesterは新しいインタラクティブキャラクターとして記載。Day 2は{DAY2_RELEASE_DATE}にリリース。2026-09-18確認。
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              {
                title: "Mirror Hallでの登場",
                status: "◐ コミュニティ報告",
                desc: "プレイヤーは、Jester が物理的に不在の場合でも Jester の鏡像が Mirror Hall に出現すると報告している。鏡像がプレイヤーキャラクターから独立して動くと報告されているが、正確な挙動は未検証。",
              },
              {
                title: "UIテキストの破損",
                status: "◐ コミュニティ報告",
                desc: "プレイヤーは、Jester が画面にいる間にダイアログテキストが時折文字化けしたり、フレームが落ちたりすると報告している。意図的な演出かレンダリングの問題かは未検証。",
              },
              {
                title: "紫のテント — マリオネットショー",
                status: "◐ コミュニティ報告",
                desc: "コミュニティ報告は、Columbina に関わる過去の要素を明かす紫のテントのマリオネットショーについて記述しており、Jester が操り人形師と思われるとされる。一部のプレイヤーは、入場する時間によって見逃す可能性があると報告している。現行ビルドでは未検証。",
              },
            ].map((scene) => (
              <div key={scene.title} className="archive-card">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-[Epilogue] text-sm font-bold text-foreground">
                    {scene.title}
                  </h3>
                  <span className="font-[JetBrains_Mono] text-[10px] text-on-surface-variant px-2 py-0.5 border border-outline/20">
                    {scene.status}
                  </span>
                </div>
                <p className="text-on-surface-variant text-sm">{scene.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 bg-surface-container border border-outline/20 p-4">
            <p className="text-on-surface-variant text-sm">
              ⚠️ 上記のコンテンツは複数の独立したプレイヤー報告に基づき、現行バージョンのゲームで検証済みではありません。キャラクターの完全な分析は<Link href="/ja/characters/jester" className="text-primary hover:underline">Jesterのページ</Link>をご覧ください。
            </p>
          </div>
        </div>
      </section>

      {/* Columbina Backstory */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">
            Columbinaの過去 — Day 2で言及
          </h2>
          <p className="text-on-surface-variant text-sm mb-6">
            ステータス： ◐ コミュニティ報告 — YouTube のプレイ動画とコミュニティ報告。/ja/characters/columbina と一致
          </p>
          <div className="bg-surface-container border border-primary/20 p-6">
            <p className="text-on-surface-variant text-sm leading-relaxed mb-4">
              報告によると、Day 2 のコンテンツは Columbina の過去に言及している。コミュニティ報告と YouTube のプレイ動画は、次の要素を記述している：
            </p>
            <ul className="space-y-2 text-on-surface-variant text-sm">
              <li>• ColumbinaはかつてPierrotのパートナーだった</li>
              <li>• HarlequinがColumbinaを毒殺して食べた</li>
              <li>• 彼女の最後の言葉は&quot;save me&quot;であり、Harlequinはそれを食べる許可として誤解した</li>
              <li>• MCはColumbinaに似ており、それがPierrotの執着がMCに移る理由</li>
            </ul>
            <p className="text-on-surface-variant text-xs mt-4">
              出典: YouTube のプレイ動画、コミュニティ報告 — /ja/characters/columbina のページと一致。ゲームファイルと1行ずつ照合済みではありません。
            </p>
          </div>
        </div>
      </section>

      {/* Ticket Taker */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">
            Ticket Taker — Day 2での役割拡大
          </h2>
          <p className="text-on-surface-variant text-sm mb-6">
            ステータス： △ 未確認 — 具体的なメカニクスは確認待ち
          </p>
          <div className="bg-surface-container border border-outline/20 p-6">
            <p className="text-on-surface-variant text-sm leading-relaxed">
              公式 devlog（Garula、2025年11月）は、Day 2 アップデートが Jester と Doctor と共に Ticket Taker を正式に導入することを確認している —— プレイヤーが以前に Day 1 の「Missing」バッドエンドで目にしたキャラクターだ。Day 2 での Ticket Taker の具体的なメカニクスやシーンは検証待ちです。コミュニティメンバーは鏡に関連するインタラクションについて報告しているが、正確な詳細は未確認です。
            </p>
            <p className="text-on-surface-variant text-sm leading-relaxed mt-3">
              キャラクターの完全な分析は<Link href="/ja/characters/ticket-taker" className="text-primary hover:underline">Ticket Takerのページ</Link>をご覧ください。
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">
            よくある質問
          </h2>
          <div className="space-y-4">
            {[
              {
                q: "Day 2で何が起こるの？",
                a: "Day 2ではDoctor、Jesterが導入され、Ticket Takerの役割が拡大されます。コミュニティ報告のコンテンツには、Jester関連のシーン（Mirror Hallの鏡像、報告されているUIテキストの破損、紫のテントのマリオネットショー）とColumbinaの過去の要素が含まれます。シーンごとの順番は現在も検証中です。",
              },
              {
                q: "Day 2のプレイ時間はどのくらい？",
                a: `コミュニティの報告では、Day 1＋Day 2の合計で${PLAYTIME_LABEL}と見積もられています。Day 2単独の検証済みの時間はありません。`,
              },
              {
                q: "DoctorにはDay 2でルートがあるの？",
                a: "Doctorに専用のプレイ可能なルートや特定のエンディングがあるかどうかは未確認です。コミュニティメンバーは隠しメカニクスについて憶測していますが、独立した検証はありません。Doctorのキャラクターページとも一致しています。",
              },
              {
                q: "JesterとTicket Takerは同じ？",
                a: "コミュニティでの議論は続いています。ある论者は同一の存在だと考え、別の论者は別の存在だと主張しています。どちらの方向でも公式の確認はありません。詳しい議論はJesterとTicket Takerのページをご覧ください。",
              },
            ].map((faq) => (
              <details key={faq.q} className="bg-surface-container border border-outline/20 p-6 group">
                <summary className="font-[Epilogue] text-lg text-foreground cursor-pointer list-none flex items-center justify-between">
                  {faq.q}
                  <span className="material-symbols-outlined text-on-surface-variant group-open:rotate-180 transition-transform text-xl">
                    expand_more
                  </span>
                </summary>
                <p className="text-on-surface-variant text-sm leading-relaxed mt-4">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            関連ガイド
          </h2>
          <div className="flex flex-wrap gap-4">
            <Link href="/ja/characters/doctor" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Doctor →</Link>
            <Link href="/ja/characters/jester" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Jester →</Link>
            <Link href="/ja/characters/ticket-taker" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Ticket Taker →</Link>
            <Link href="/ja/characters/columbina" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Columbina →</Link>
            <Link href="/ja/characters" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">すべてのキャラクター →</Link>
            <Link href="/ja/walkthroughs/day-1" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Day 1  →</Link>
            <Link href="/ja/day-3/" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Day 3 →</Link>
          </div>
        </div>
      </section>

      {/* Footer bar */}
      <section className="max-w-4xl mx-auto px-4 md:px-16 pb-12">
        <div className="border border-outline/20 p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-on-surface-variant text-xs leading-relaxed">
            {JA_FOOTER_NOTE} 2026年10月12日にレビュー。
          </p>
          <div className="flex gap-5 font-[JetBrains_Mono] text-xs">
            <Link href="/ja/" className="text-primary hover:opacity-80">
              ← /JA/ に戻る
            </Link>
            <Link href="/walkthroughs/day-2" className="text-on-surface-variant hover:text-foreground">
              英語版 →
            </Link>
          </div>
        </div>
      </section>

      <ContinueExploring lang="ja" />
      <Footer />
    </main>
  );
}
