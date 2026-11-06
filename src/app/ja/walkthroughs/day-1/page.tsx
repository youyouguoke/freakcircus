import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import { JA_FOOTER_NOTE } from "@/i18n/ja";
import { CURRENT_VERSION, ENDING_REGISTRY, ITCH_IO_URL, LAST_VERIFIED_LABEL } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

const MISSING_ENDING = ENDING_REGISTRY.find((e) => e.id === "missing");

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
              Day 1 はピエロとの出会いが核心 —— そして 1 つの確認済みエンディング「Missing」があります。
            </p>
            <p className="text-on-surface-variant text-sm mb-2">
              Day 1 の中心は、通勤途中でのプレイヤーとピエロの初対面 —— 公式の itch.io 説明文は、ここから彼の執着が始まることを確認しています。サイトのエンディング・レジストリによれば、Day 1 で唯一確認済みのエンディングはバッドエンド「Missing」で、冒頭の対峙で「do nothing」（何もしない）を選ぶと発動します。
            </p>
            <p className="text-on-surface-variant text-xs">
              現在のビルド: {CURRENT_VERSION} — Day 1 と Day 2 が利用可能。Day 3 は計画中。Day 3 の状況は{" "}
              <Link href="/ja/day-3" className="text-primary hover:underline">
                Day 3 リリーストラッカー
              </Link>
              をご覧ください。
            </p>
          </div>
        </div>
      </section>

      {/* Verification Sources */}
      <section className="bg-surface py-8 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <p className="text-on-surface-variant text-xs leading-relaxed">
            <strong>ソース：</strong> {ITCH_IO_URL}（公式 itch.io ページ）· 公式 devlog「Almost there!」（2025年11月）· 「Missing」の発動条件を記述する 2 本の独立したコミュニティ攻略 · 複数の独立したプレイヤー報告。最終検証: {LAST_VERIFIED_LABEL}。
          </p>
          <p className="text-on-surface-variant text-xs leading-relaxed mt-2">
            Day 1 の核心の流れ（通勤途中でピエロと出会うこと、彼の執着の始まり、ハーレクインがステージ上のライバルとして登場すること）は公式の itch.io 説明文で確認済み。「Missing」エンディングとその「do nothing」発動条件は、公式 devlog と 2 本の独立したコミュニティ攻略で確認済み。それ以外のシーンの詳細や選択肢の文言はコミュニティ報告に基づき、ゲームファイルとの照合は行われていません。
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
              公式 devlog — 「Missing」エンディング
            </h3>
            <blockquote className="text-on-surface-variant text-sm leading-relaxed border-l-2 border-primary/40 pl-4 mb-4">
              &quot;Alongside Pierrot and Harlequin, this update will properly introduce you to Ticket Taker, Jester, and the Doctor — you probably remember them from the &apos;Missing&apos; bad end.&quot;
            </blockquote>
            <p className="text-on-surface-variant text-sm leading-relaxed border-l-2 border-primary/40 pl-4 mb-4">
              日本語訳：「ピエロとハーレクインに加えて、このアップデートではチケット・テイカー、ジェスター、ドクターを正式に紹介する——おそらく彼らのことは『Missing』のバッドエンドで覚えているだろう。」
            </p>
            <p className="text-on-surface-variant text-xs mb-3">
              ソース: 公式 devlog「Almost there!」（Garula、2025年11月）。これにより「Missing」バッドエンドは Day 2 リリース以前から存在していた —— つまり Day 1 のエンディング —— こと、そしてチケット・テイカー、ジェスター、ドクターがこのエンディングに登場することが確認できる。
            </p>
            <p className="text-on-surface-variant text-sm">
              発動条件: 2 本の独立したコミュニティ攻略は、Day 1 冒頭の対峙で「do nothing」（何もしない）を選ぶと「Missing」エンディングに至ると記述している（エンディング・レジストリ上のステータス: {MISSING_ENDING?.status}）。
            </p>
          </div>
          <div className="mt-6 space-y-2 text-on-surface-variant text-sm">
            <p><strong>確認済みの事実：</strong></p>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li>Day 1 の核心 ＝ プレイヤーが通勤途中でピエロと出会い、彼の執着が始まること（公式 itch.io 説明文）</li>
              <li>ハーレクインがピエロの「ステージ上のライバル」として登場（公式 itch.io 説明文）</li>
              <li>Day 1 で唯一確認済みのエンディングはバッドエンド「Missing」で、冒頭の対峙で「do nothing」を選ぶと発動（公式 devlog + 2 本のコミュニティ攻略）</li>
              <li>チケット・テイカー、ジェスター、ドクターは「Missing」エンディングに登場する（公式 devlog）。3 人は Day 2 アップデートでキャラクターとして正式に導入される</li>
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
                desc: "プレイヤーは通勤途中にピエロと交わる —— 公式の itch.io 説明文で確認済み。コミュニティ攻略は、選択肢のある冒頭の対峙を記述している：ここで「do nothing」（何もしない）を選んだプレイヤーは「Missing」バッドエンドに至る。",
                status: "✓ 公式 + ◐ コミュニティ",
              },
              {
                time: "↓",
                title: "カフェ",
                desc: "プレイヤーがピエロを助けた場合、コミュニティ報告は彼がカフェまでついてきて短いやり取りをすることを記述している。具体的な台詞の主張（例：出演中は話せないという示唆）は未検証。",
                status: "◐ コミュニティ報告",
              },
              {
                time: "↓",
                title: "自宅",
                desc: "コミュニティ報告は、プレイヤーがカフェを閉めて家に帰り、窓の外に人影（おそらくピエロ）が見え、夢のシーケンスが続くことを記述している。正確な内容は未検証。",
                status: "◐ コミュニティ報告",
              },
              {
                time: "↓",
                title: "サーカスの入口",
                desc: "プレイヤーはチケットを持ってサーカスに到着。コミュニティ報告はチケット・テイカーが入口でチケットを確認していると記述しており、公式 devlog はチケット・テイカーが「Missing」バッドエンドに登場することを確認している。",
                status: "◐ コミュニティ報告",
              },
              {
                time: "↓",
                title: "テント",
                desc: "コミュニティ報告は、プレイヤーが色の異なるテントを探索でき、それぞれに異なるキャラクターと物語の筋が含まれることを記述している。",
                status: "◐ コミュニティ報告",
              },
              {
                time: "↓",
                title: "ピエロの出演",
                desc: "コミュニティ報告は、プレイヤーがテントの一つでピエロの演技を観ることを記述している。",
                status: "◐ コミュニティ報告",
              },
              {
                time: "↓",
                title: "分岐点",
                desc: "コミュニティ報告は、サーカスの食べ物を受け取ることを分岐点として記述している。正確なメカニクスと結末は未検証（下記「未確認」セクションを参照）。",
                status: "◐ コミュニティ報告",
              },
              {
                time: "夜",
                title: "Day 1 の終了",
                desc: "Day 1 で唯一確認済みのエンディングは「Missing」（バッドエンド、冒頭の対峙で「do nothing」を選択して発動）。コミュニティ報告は Day 1 に他の結末も記述しているが、「Missing」以外はどれも公式に確認されていない。",
                status: "✓ 公式（Missing）/ ◐ コミュニティ（その他の結末）",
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
                role: "「Missing」エンディングに登場。報告ではサーカス入り口に配置",
                desc: "コミュニティ報告は彼を入口でチケットを確認していると記述している。公式 devlog は「Missing」エンディングに登場し、Day 2 アップデートで正式に導入されることを確認している。",
                href: "/ja/characters/ticket-taker",
                status: "◐ コミュニティ報告",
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
              <strong>注：</strong> 公式 devlog「Almost there!」によると、ドクターはジェスターとチケット・テイカーと共に、Day 2 リリース以前から存在した Day 1 のエンディング「Missing」にすでに登場している。Day 2 アップデートでは 3 人全員がキャラクターとして正式に導入される。<Link href="/ja/characters/doctor" className="text-primary hover:underline">ドクターのキャラクターページ</Link>も参照。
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
