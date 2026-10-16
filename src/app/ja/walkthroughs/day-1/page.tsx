import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import { JA_FOOTER_NOTE } from "@/i18n/ja";
import { ITCH_IO_URL } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Day 1 攻略 | The Freak Circus — ピエロとの出会い、カフェとサーカス",
  description:
    "The Freak Circus の Day 1 攻略：ピエロとの街角の出会い、カフェのシーン、サーカスへの入場、そして Day 1 の結末。公式ソースとコミュニティ報告に基づく。",
  keywords: [
    "The Freak Circus Day 1",
    "Day 1 攻略",
    "ピエロとの出会い",
    "カフェのシーン",
    "サーカス入場",
    "初日ガイド",
  ],
  openGraph: {
    title: "Day 1 攻略 | The Freak Circus — ピエロとの出会い、カフェとサーカス",
    description:
      "The Freak Circus の Day 1 攻略：ピエロとの街角の出会い、カフェのシーン、サーカスへの入場。",
    type: "article",
    url: "https://freak-circus.com/ja/walkthroughs/day-1",
    siteName: "Freak Circus Hub",
  },
  alternates: {
    canonical: "https://freak-circus.com/ja/walkthroughs/day-1",
  },
};

export default function JaDay1Page() {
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
              部分確認済み
            </span>
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">
              攻略ガイド
            </span>
          </div>
          <h1 className="font-[Creepster] text-4xl md:text-6xl text-primary mb-6">
            Day 1 攻略
          </h1>
          <p className="text-on-surface-variant text-lg max-w-2xl mb-8">
            The Freak Circus の Day 1 —— プレイヤーとピエロの初めての出会い、カフェのシーン、そして彼の執着の始まり。公式の itch.io 説明文とコミュニティ報告に基づく。
          </p>
          <div className="bg-surface-container border-2 border-primary/40 p-6 max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="font-[JetBrains_Mono] text-xs text-primary">クイックアンサー</span>
            </div>
            <p className="text-foreground text-lg font-bold mb-2">
              Day 1 はピエロとの出会いが核心。
            </p>
            <p className="text-on-surface-variant text-sm">
              Day 1 の中心は、プレイヤーがピエロと初めて出会う場面——彼が嫌がらせを受けるのを目撃し、助けるかどうかを選び、彼の執着の標的になること。Day 1 は、プレイヤーがピエロに誘拐されるか、初めてサーカスを後にするかで終了する。
            </p>
          </div>
        </div>
      </section>

      {/* Verification Sources */}
      <section className="bg-surface py-8 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <p className="text-on-surface-variant text-xs leading-relaxed">
            <strong>ソース：</strong> {ITCH_IO_URL}（公式）· 複数の独立したプレイヤー報告 · コミュニティのプレイ動画との相互検証。最終検証：2026年8月。
          </p>
          <p className="text-on-surface-variant text-xs leading-relaxed mt-2">
            Day 1 の全体的な流れは公式の itch.io 説明文で確認済み。シーンの具体的な詳細や選択肢の文言は、複数の独立したプレイヤー報告に基づいており、ゲームファイルとの一行ごとの照合は行われていない。
          </p>
        </div>
      </section>

      {/* Verified Core */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">
            ✓ 確認済み — 公式の核心
          </h2>
          <div className="bg-surface-container border border-primary/20 p-6 mb-6">
            <h3 className="font-[JetBrains_Mono] text-xs text-primary uppercase tracking-wider mb-3">
              公式の itch.io 説明文
            </h3>
            <blockquote className="text-on-surface-variant text-sm leading-relaxed border-l-2 border-primary/40 pl-4 mb-4">
              &quot;You work at a café, and one day, on your way to work, fate leads you to cross paths with Pierrot. That&apos;s when his obsession begins. But he&apos;s not alone, his stage rival decides to join the game...&quot;
            </blockquote>
            <p className="text-on-surface-variant text-sm leading-relaxed border-l-2 border-primary/40 pl-4 mb-4">
              日本語訳：「あなたはカフェで働いている。ある日、通勤途中に運命があなたをピエロと交わらせる。彼の執着はそこから始まる。しかし彼は一人ではない。ステージ上のライバルもこのゲームに加わることを決める…」
            </p>
            <p className="text-on-surface-variant text-xs">
              ソース: {ITCH_IO_URL}
            </p>
          </div>
          <div className="bg-surface-container border border-primary/20 p-6">
            <h3 className="font-[JetBrains_Mono] text-xs text-primary uppercase tracking-wider mb-3">
              公式コメント — Day 1 の終了条件
            </h3>
            <blockquote className="text-on-surface-variant text-sm leading-relaxed border-l-2 border-primary/40 pl-4 mb-4">
              &quot;Day 1 ends when you are kidnapped by Pierrot or leave the circus for the first time.&quot;
            </blockquote>
            <p className="text-on-surface-variant text-sm leading-relaxed border-l-2 border-primary/40 pl-4 mb-4">
              日本語訳：「Day 1 は、ピエロに誘拐されるか、初めてサーカスを後にするかで終了する。」
            </p>
            <p className="text-on-surface-variant text-xs">
              ソース: itch.io の公式コメント
            </p>
          </div>
          <div className="mt-6 space-y-2 text-on-surface-variant text-sm">
            <p><strong>確認済みの事実：</strong></p>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li>Day 1 の核心 ＝ プレイヤーがピエロと出会い、彼の執着が始まること</li>
              <li>ハーレクインがピエロの「ステージ上のライバル」として登場</li>
              <li>Day 1 の終了：ピエロに誘拐される、またはサーカスを後にする</li>
              <li>ドクターは Day 1 には登場しない（Day 2 の追加キャラクターと確認済み）</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">
            タイムライン
          </h2>
          <p className="text-on-surface-variant text-sm mb-8">
            シーンの順序は複数の独立したプレイヤー報告に基づく。具体的な台詞や各シーンの正確な区切りは異なる場合がある。
          </p>
          <div className="relative pl-8 border-l border-outline/20 space-y-8">
            {[
              {
                time: "朝",
                title: "街 — ピエロとの出会い",
                desc: "プレイヤーは通勤途中。ピエロが通行人から嫌がらせを受けているのを目撃する。選択肢：助けるか、見て見ぬふりをするか。",
                status: "◐ 複数ソース",
              },
              {
                time: "↓",
                title: "カフェ",
                desc: "プレイヤーがピエロを助けた場合、彼はカフェまでついてくる。短いやり取り——ピエロは出演中は話せないと示唆する。プレイヤーに感謝する。",
                status: "◐ 複数ソース",
              },
              {
                time: "↓",
                title: "自宅",
                desc: "プレイヤーはカフェを閉めて家に帰る。窓の外に人影（おそらくピエロ）が見える。続いて夢のシーケンス——ピエロが自分の執着を語る。",
                status: "◐ コミュニティ報告",
              },
              {
                time: "↓",
                title: "サーカスの入口",
                desc: "プレイヤーはチケットを持ってサーカスに到着。チケット・テイカーが入口でチケットを確認し、門番として振る舞っている。",
                status: "◐ 複数ソース",
              },
              {
                time: "↓",
                title: "テント",
                desc: "プレイヤーは色の異なるテントを探索できる。それぞれのテントには異なるキャラクターと物語の筋が含まれている。",
                status: "◐ コミュニティ報告",
              },
              {
                time: "↓",
                title: "ピエロの出演",
                desc: "プレイヤーはテントの一つでピエロの演技を観る。",
                status: "◐ コミュニティ報告",
              },
              {
                time: "↓",
                title: "分岐点",
                desc: "サーカスの食べ物を受け取るかどうかが結末に影響する。一方のルートは薬を盛られて誘拐され、Day 2 に繋がる。",
                status: "◐ コミュニティ報告",
              },
              {
                time: "夜",
                title: "Day 1 の終了",
                desc: "プレイヤーはピエロに誘拐されるか、自主的にサーカスを後にするかのどちらか。Day 2 のコンテンツに繋がる。",
                status: "✓ 確認済み",
              },
            ].map((step, i) => (
              <div key={i} className="relative">
                <div className="absolute -left-[37px] top-1 w-3 h-3 bg-primary rounded-full" />
                <span className="font-[JetBrains_Mono] text-xs text-primary uppercase tracking-widest block mb-1">
                  {step.time}
                </span>
                <h3 className="text-foreground text-sm font-bold mb-1">
                  {step.title}
                </h3>
                <p className="text-on-surface-variant text-sm mb-1">
                  {step.desc}
                </p>
                <span className="text-on-surface-variant text-xs">
                  ステータス: {step.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Characters */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">
            Day 1 に登場するキャラクター
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              {
                name: "ピエロ",
                role: "中心的キャラクター — Day 1 の主役",
                desc: "プレイヤーとピエロの初めての出会いが Day 1 の中心的なイベント。彼の執着はここから始まる。",
                href: "/ja/characters/pierrot",
                status: "✓ 確認済み",
              },
              {
                name: "ハーレクイン",
                role: "ピエロのステージ上のライバル",
                desc: "ピエロの競争相手として登場。公式の説明文には「ステージ上のライバルもこのゲームに加わる」とある。",
                href: "/ja/characters/harlequin",
                status: "✓ 確認済み",
              },
              {
                name: "チケット・テイカー",
                role: "サーカス入り口の門番",
                desc: "サーカスの入口でチケットを確認するために登場。カフェのシーンにはいない。",
                href: "/ja/characters/ticket-taker",
                status: "◐ 複数ソース",
              },
            ].map((char) => (
              <Link
                key={char.name}
                href={char.href}
                className="archive-card group hover:border-circus-red/50 transition-colors"
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-[Epilogue] text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                    {char.name}
                  </h3>
                  <span className="font-[JetBrains_Mono] text-[10px] text-on-surface-variant px-2 py-0.5 border border-outline/20">
                    {char.status}
                  </span>
                </div>
                <p className="text-primary text-xs mb-2">{char.role}</p>
                <p className="text-on-surface-variant text-sm">{char.desc}</p>
              </Link>
            ))}
          </div>
          <div className="mt-6 bg-surface-container border border-outline/20 p-4">
            <p className="text-on-surface-variant text-sm">
              <strong>注：</strong> ドクターは Day 1 には登場しない。ドクターは Day 2 アップデートで追加された3人のキャラクターの一人で、ジェスターとチケット・テイカーと並んでテントのコンテンツに登場する。これは<Link href="/ja/characters/doctor" className="text-primary hover:underline">ドクターのキャラクターページ</Link>で確認済み。
            </p>
          </div>
        </div>
      </section>

      {/* Unverified */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">
            △ 未確認 — 確認待ち
          </h2>
          <div className="space-y-4">
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase tracking-wider mb-2">
                具体的な会話の選択肢
              </h3>
              <p className="text-on-surface-variant text-sm">
                正確な会話の選択肢（例：&quot;Ask / Ignore / Stay Silent&quot;——尋ねる／無視する／黙っている）やその具体的なフラグの仕組みは、ゲームファイルに対して検証されていない。コミュニティ報告は選択肢の大まかな方向性を示しているが、正確な文言と結末は未確認。コミュニティメンバーはまた、&quot;comfort&quot;（なぐさめる）vs &quot;confess&quot;（告白する）のような選択肢についても言及しているが、詳細は未検証のまま。
              </p>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase tracking-wider mb-2">
                夢のシーケンスの内容
              </h3>
              <p className="text-on-surface-variant text-sm">
                複数のプレイヤーが自宅のシーンの後に夢のシーケンスがあると報告しているが、正確な内容、および選択肢によって変化するかどうかは未検証。
              </p>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase tracking-wider mb-2">
                食べ物の分岐点の詳細
              </h3>
              <p className="text-on-surface-variant text-sm">
                コミュニティ報告は、サーカスの食べ物を受け取ることを分岐点として言及しているが、正確な仕組みと可能な結末のすべては未検証。
              </p>
            </div>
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
            <Link href="/ja/characters/pierrot" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">ピエロのキャラクター →</Link>
            <Link href="/ja/characters/harlequin" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">ハーレクインのキャラクター →</Link>
            <Link href="/ja/characters/ticket-taker" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">チケット・テイカー →</Link>
            <Link href="/ja/walkthroughs/day-2" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Day 2 攻略 →</Link>
            <Link href="/ja/endings" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">全エンディング →</Link>
          </div>
        </div>
      </section>

      {/* Footer note */}
      <section className="bg-surface py-8 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-on-surface-variant text-xs leading-relaxed">
            {JA_FOOTER_NOTE} 2026年10月12日にレビュー済み。
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/ja/" className="text-primary hover:underline">
              ← トップ（JA）
            </Link>
            <Link href="/walkthroughs/day-1" className="text-on-surface-variant hover:underline">
              ENGLISH VERSION
            </Link>
          </div>
        </div>
      </section>

      <ContinueExploring lang="ja" />
      <Footer />
    </main>
  );
}
