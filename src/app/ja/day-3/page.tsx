import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import Day3Subscribe from "@/components/Day3Subscribe";
import { JA_FOOTER_NOTE } from "@/i18n/ja";
import { CURRENT_VERSION, ENDINGS_PLANNED, RELEASED_DAYS_LABEL } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "The Freak Circus Day 3 リリース追跡 — 日付未発表（検証済み） | 日本語",
  description:
    "The Freak Circus Day 3 の検証済み追跡ページ：公式リリース日は未発表、公開ビルドは存在しない。公式ソースに対する最終確認日、確認済みアップデート、誤情報の否定、公式ニュースの確認先を掲載。",
  keywords: [
    "The Freak Circus Day 3 発売日",
    "The Freak Circus Day 3 release date",
    "Freak Circus v0.3",
    "Day 3 リリース",
    "The Freak Circus アップデート",
    "Day 3 確認",
    "The Freak Circus 開発状況",
    "Day 3 ステータス",
  ],
  openGraph: {
    title: "The Freak Circus Day 3 リリース追跡 — 日付未発表（検証済み）",
    description:
      "The Freak Circus Day 3 の検証済み追跡ページ：公式リリース日は未発表、公開ビルドは存在しない。確認済みアップデート、誤情報の否定、公式ソースを掲載。",
    type: "article",
    url: "https://freak-circus.com/ja/day-3",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Freak Circus Day 3 リリース追跡 — 日付未発表（検証済み）",
    description:
      "The Freak Circus Day 3 の検証済み追跡ページ：公式リリース日は未発表、公開ビルドは存在しない。確認済みアップデート、誤情報の否定、公式ソースを掲載。",
  },
  alternates: {
    canonical: "https://freak-circus.com/ja/day-3",
  },
};

const LAST_VERIFIED = "2026-12-30";

/* 検証状態バッジ：全サイト共通（src/lib/site-facts の分類と一致） */
const badge = {
  confirmed: "bg-primary/15 text-primary border-primary/40",
  unknown: "bg-surface-container text-on-surface-variant border-outline/30",
  unverified: "bg-blood/10 text-blood border-blood/40",
  theory: "bg-tertiary/10 text-tertiary border-tertiary/40",
} as const;

type BadgeKind = keyof typeof badge;

function StatusBadge({ kind, children }: { kind: BadgeKind; children: React.ReactNode }) {
  return (
    <span className={`font-[JetBrains_Mono] text-[11px] px-2 py-0.5 border whitespace-nowrap ${badge[kind]}`}>
      {children}
    </span>
  );
}

const faqData = [
  {
    q: "The Freak Circus Day 3 のリリース日はいつ？",
    a: "公式のリリース日は発表されていない。開発者は具体的な日付、ベータアクセス期間、Day 3 のプレイ可能ビルドのいずれも提示していない。",
  },
  {
    q: "Day 3 は確定している？",
    a: "Day 3 は積極的に開発中 — 開発者の公開ロードマップと週次ブログアップデートで確認済み。ただし「開発中」は「リリース済み」や「日付発表済み」とは同じではない。",
  },
  {
    q: "Day 3 にベータはある？",
    a: "クローズドベータが進行中：開発者は 2026-10-29 に最初のベータテストが開始したと確認し、2026-10-30 の週報ではベータ各部分の修正が説明されている。公開ベータの申し込み、期間、ビルドは存在しない。",
  },
  {
    q: "今すぐ Day 3 をプレイできる？",
    a: `できない。公開の Day 3 ビルド、ベータ、早期アクセスは存在しない。現在の公開バージョンは ${CURRENT_VERSION}。Day 3 のダウンロード、APK、リークビルドを提供すると主張するサイトは未検証で、危険な可能性がある。`,
  },
  {
    q: "セーブは Day 3 に引き継がれる？",
    a: "開発者はセーブ互換性の詳細を確認していない。一般的なビジュアルノベルの運用ではセーブが引き継がれる場合があるが、保証はない。",
  },
  {
    q: "Day 3 にはどんなコンテンツが含まれる？",
    a: "公式のコンテンツ一覧は公開されていない。コミュニティの憶測では新しいエンディング、拡張されたキャラクタールート、チケット・テイカーのストーリーラインなどが挙げられるが、いずれも未確認。",
  },
  {
    q: "YouTube の Day 3 動画は本物？",
    a: "いいえ。最終確認時点では公開の Day 3 ビルドは存在しない。Day 3 のコンテンツ、リーク、解除済みシーンを表示すると主張する YouTube 動画は、偽造・改造・憶測のコンテンツを使用している。",
  },
  {
    q: "Day 3 を待つ間に何をすべき？",
    a: `現在の ${CURRENT_VERSION} ビルドをプレイする。現在のビルドには確認済みエンディングが 1 つ（「Missing」）。開発者は ${ENDINGS_PLANNED} つの追加エンディングを計画しているが、いずれも未実装。設定アーカイブを読み、重要な選択肢の前には必ずセーブしておくこと。`,
  },
];

/* リリース状態表：項目／状態／根拠 */
const releaseStatusRows: { item: string; kind: BadgeKind; status: string; note: string }[] = [
  { item: "Day 3 リリース日", kind: "unknown", status: "未発表", note: "開発者はいかなる時点でも日付を提示していない" },
  { item: "公開プレイ可能ビルド", kind: "unknown", status: "なし", note: `itch.io は ${CURRENT_VERSION}（${RELEASED_DAYS_LABEL}）を提供中` },
  { item: "公式リリース発表", kind: "unknown", status: "なし", note: "公式チャネルにリリース告知は存在しない" },
  { item: "開発進捗", kind: "confirmed", status: "Day 3 ベータ テスト中（2026年10月〜）", note: "ベータ開始の投稿 2026-10-29＋開発者週報 2026-11-27（1ルートの映像・会話・音が連動、追加エンディング1つ完成）＋2026-12-11 プログラミング進捗（プログラミングのみ半数に接近）＋2026-12-19 全体進捗（更新「実際に半分完成」— すべて動作、残り少数アート；バッドエンディング 2 つ収録）" },
  { item: "公開ベータ", kind: "unknown", status: "利用不可", note: "クローズドベータのみ；申し込みや期間は未発表" },
  { item: "「チャプター 3」の可用性", kind: "unknown", status: "未確認", note: "「チャプター 3」はコミュニティが同じ Day 3 アップデートに使う呼称" },
];

const officiallyConfirmed = [
  "このアップデートは唯一のクリエイターによって積極的に開発中（正典に関する声明、2026-10-05）。",
  "アップデートの脚本は完成；残る作業はプログラミングと美術（ロードマップ＋2026年の半ば以降の週報）。",
  "クローズドベータが進行中：最初のベータテストは 2026-10-29 より前に開始；2026-10-30 の週はベータ各部分の正確性と提示のための修正に充てられた（公式投稿、2026-10-29 / 2026-10-30）。",
  "Day 3 のベータは、アップデートに含まれる内容のおよそ 30〜40% をカバーする — これは開発者自身の範囲の見積もりであって、スケジュールではない（週報、2026-10-16）。",
  "開発者は今年中のどこかでアップデートをリリースしたいと考えているが、日付を約束できないと明言している（公式 AMA、2026-08-28）。",
  `現在の公開ビルドは ${CURRENT_VERSION} で、確認済みエンディングは 1 つ（「Missing」）；${ENDINGS_PLANNED} つの追加エンディングが計画されているが、いずれも未実装（公式 FAQ の計画＋ゲーム内検証）。`,
  "正典の確認が有効なのは公式ブログと公式 SNS のみで、モデレーターの個人ブログは対象外（開発者声明、2026-10-05）。",
];

/* デマ・誤情報ウォッチ：主張に対して証拠を示し、どのサイトにも言及しない */
const misinformationWatch = [
  {
    claim: "「Day 3 完全版ダウンロード」や Day 3 の APK ファイル",
    evidence: `公開されている Day 3 ビルドは存在せず、唯一の正当な配布元である公式 itch.io ページは ${CURRENT_VERSION} を提供している（${LAST_VERIFIED} 確認）。無許可のコピーには広告ソフトウェアが同梱されることが多い。`,
    verdict: "unverified" as BadgeKind,
    verdictLabel: "偽／危険",
  },
  {
    claim: "Day 3 のリーク実機プレイや未公開シーンの動画",
    evidence: "公開・リークいずれのビルドも存在しない状況では、Day 3 とされる映像は実際のゲームから来るはずがない。この分野では、偽造・改造・憶測に基づくコンテンツが一般的である。",
    verdict: "unverified" as BadgeKind,
    verdictLabel: "真のゲーム映像ではない",
  },
  {
    claim: "SNS で共有される具体的な Day 3 リリース日",
    evidence: "開発者は時期が決まっておらず、日付を約束できないと明言している（公式 AMA、2026-08-28）。公式チャネル以外で投稿された具体的な日付は、開発者からのものではない。",
    verdict: "unverified" as BadgeKind,
    verdictLabel: "公式ではない",
  },
  {
    claim: "詳細な Day 3 の仕組み・数値・エンディング攻略",
    evidence: "クローズドベータはアップデート内容の約 30〜40% しかカバーしておらず（開発者の見積もり、2026-10-16）、会話もまだ確定段階ではない（2026-10-30）。リリース前に出現する「完全な仕組み」の攻略は検証ではなく憶測である。",
    verdict: "theory" as BadgeKind,
    verdictLabel: "憶測",
  },
  {
    claim: "「Day 3 は中止／開発放棄された」",
    evidence: "2026-12-19 まで継続している週次開発アップデートと、進行中のクローズドベータと矛盾する（公式投稿）。",
    verdict: "unverified" as BadgeKind,
    verdictLabel: "否定済み",
  },
];

const officialSources = [
  {
    name: "公式 itch.io ページ",
    url: "https://garula.itch.io/the-freak-circus",
    note: "現在の公開ビルド、ファイル、唯一の正当なダウンロード元。",
  },
  {
    name: "公式 itch.io devlog",
    url: "https://garula.itch.io/the-freak-circus/devlog",
    note: "開発者から直接のリリース投稿とバージョン告知。",
  },
  {
    name: "公式 TFC ブログ",
    url: "https://freakcircusofhorrors.tumblr.com",
    note: "Day 3 の週次開発アップデートと開発者声明。クリエイターの公式 Tumblr（@freakcircusofhorrors）で公開。",
  },
  {
    name: "開発者の SNS アカウント",
    url: null,
    note: "クリエイターの Tumblr ロードマップと公式 X アカウント。開発者の声明（2026-10-05）によると、これらが正典の確認チャネル。",
  },
];

const changeLog = [
  {
    date: "2026-12-30",
    change: "ソース確認：2026-12-23「Quick note about Lolja!」（Lolja が海外注文を個別にメール確認、2 枚買うと 1 枚無料+ポスターは 2027-01-07 まで）、2026-12-25 ホリデー投稿（チームの祝辞、開発情報なし）、2026-12-26 作者 Patreon「Sorry guys」（週報を 12 月 30 日水曜へ延期、「たっぷり見せる」約束）、2026-12-29「Last call before the curtain falls~」（公式デスクマット企画 12 月 31 日締切）を追加。Patreon sitemap も確認：最新は 2026-12-24「Echoes of the past - Doctor」番外と 2026-12-29「Echoes of the Past - vote」投票で、開発投稿なし。公式 itch.io は引き続き v0.2（4 ファイル）；devlog 変更なし；作者 Bluesky 最新投稿 2026-12-16。ステータス不変：リリース日なし、公開ビルドなし。",
    source: "公式 TFC Blog（2026-12-23、2026-12-25、2026-12-29）、作者 Patreon（2026-12-26）、Patreon sitemap、公式 itch.io ページと devlog",
    reason: "公式チャンネルに対する定期的な週次確認。",
  },
  {
    date: "2026-12-23",
    change: "ソース確認：公式ブログ週報 2026-12-19（「More update - Day 3」：更新が全体として「実際に半分完成」— すべて動作、残り少数アート；バッドエンディング 2 つ、新トランジション・テキストエフェクト；コード最低 2,314 行・新規画像 30 枚超；AMA はショップ問題解決まで保留）、2026-12-18 Harlequin「Echoes of the past」番外（Patreon 投票勝者）、2026-12-21「Official translators results #2」（ベンガル語・韓国語・スペイン語・トルコ語追加 — 公式翻訳 17 言語、残り言語は受付継続）、2026-12-21「Prorrogação!」（Lolja グッズ企画 2027-01-07 まで延長）を追加。公式 itch.io は引き続き v0.2（4 ファイル）；devlog 変更なし；作者 Bluesky の最新投稿は 2026-12-16。ステータス不変：リリース日なし、公開ビルドなし。",
    source: "公式 TFC Blog（2026-12-18、2026-12-19、2026-12-21 2 件）、作者 Bluesky（2026-12-16）、公式 itch.io ページと devlog",
    reason: "公式チャンネルに対する定期的な週次確認。",
  },
  {
    date: "2026-12-16",
    change: "ソース確認：公式ブログ 2026-11-27 週報（1ルートの映像・会話・音が連動；追加エンディング1つが100%完成；次のルートへ移行；Day 2風の導入と名前入力が動作）と、2026-12-04 投稿（隔週更新を再確認、ショップはテスト中、ハーレクインが Patreon 投票で次回「Echoes of the Past」に選出、プレゼント企画準備中）、2026-12-11 短報（プログラミングのみ全体の半数に接近；アートより先に会話を実装するため現状は黒画面中心）、作者のBluesky 2026-12-13 デスクマット抽選会（6名当選、無料参加、ブラジル時間12月20日締切）を追加。itch.io は v0.2 の4ファイルのままで devlog に変更なし。状態は変わらず：リリース日なし、公開ビルドなし。",
    source: "公式 TFC ブログ（2026-11-27、2026-12-04、2026-12-11）、作者のBluesky（2026-12-13）、公式 itch.io ページ＆devlog",
    reason: "公式チャネルに対する週次の定期確認。",
  },
  {
    date: "2026-11-25",
    change: "ソース確認：公式ブログ 2026-11-20 速報（アップデートの進捗はかなりのもの；グッズストアの決済連携に問題がありテスト中；翌週に画像付き詳細アップデートを約束）と、作者のBluesky 2026-11-24 復帰（EpicDesk・SnowDay Media との公式TFCデスクマットを発表 — 2種展開、12月31日まで販売、2点同時購入で20%オフ；毎週金曜の定期投稿を再開）を追加。状態は変わらず：リリース日なし、公開ビルドなし。",
    source: "公式 TFC ブログ（2026-11-20 速報）、作者のBluesky（2026-11-24）",
    reason: "公式チャネルに対する週次の定期確認。",
  },
  {
    date: "2026-11-18",
    change: "ソース確認：公式ブログのペース項目を追加 — 2026-11-13（停電／通信遅延の告知）、2026-11-17（Patreon キャラクター投票番外編「Echoes of the Past」で遅延を補完；進捗週報は未発表のまま）。状態は変わらず：リリース日なし、公開ビルドなし。",
    source: "公式 TFC ブログ（2026-11-13 告知、2026-11-17 投稿）",
    reason: "公式チャネルに対する週次の定期確認。",
  },
  {
    date: "2026-11-07",
    change: "ソースを確認：公式 TFC ブログ 2026-11-06 週報を追加 — Day 3 のベータテスト開始、最初のベータビルドの問題修正、新しい Columbina シーン追加、激しい揺れの新しいシーン遷移アニメーション（後で調整予定）。状態は変わらず：リリース日なし、公開ビルドなし。",
    source: "公式 TFC ブログ（2026-11-06 週報）",
    reason: "公式チャネルに対する週次の定期確認。",
  },
  {
    date: "2026-11-05",
    change: "ページをリリース追跡形式に再構成：検証ステータスのヘッダー、リリース状態表、逆順の検証済み更新、デマ・誤情報ウォッチ、およびこの変更ログ。",
    source: "編集（このサイト）",
    reason: "検証状態と更新履歴を明示するため。前回のソース確認以降、新しい公式事実はない。",
  },
  {
    date: "2026-11-04",
    change: "ソースを確認；状態は変わらず：リリース日なし、公開ビルドなし。2026-10-29 のクローズドベータ声明と 2026-10-30 の週報を追加。",
    source: "公式 TFC ブログ（2026-10-29 投稿、2026-10-30 週報）",
    reason: "公式チャネルに対する週次の定期確認。",
  },
];

const timelineEvents = [
  {
    date: "2025年初頭",
    signal: "公式 itch.io ページに、物語はあと 1 つのゲーム内日数にわたって続き、現在も開発中であると記載",
    source: "公式 itch.io ページ",
    status: "公式 — 開発方針を確認",
  },
  {
    date: "2025年中頃",
    signal: "コミュニティの議論が活発化；プレイヤーが itch.io のコメントや SNS で Day 3 について質問し始める",
    source: "itch.io コメント、Reddit、Tumblr",
    status: "コミュニティ観察 — リリース信号ではない",
  },
  {
    date: "2025年末",
    signal: "クリエイター関連のメモが、新しいアップデート脚本の進捗に言及",
    source: "クリエイター Tumblr",
    status: "進捗信号 — 公開ビルドや日付ではない",
  },
  {
    date: "2026年初頭",
    signal: "クリエイターが新アップデート脚本の完成を確認；コード修正と軽微なバグの整理が進行中",
    source: "クリエイター Tumblr／コミュニティ報告",
    status: "進捗信号 — 無報告よりは確かだが、リリース日ではない",
  },
  {
    date: "2026年中頃",
    signal: "YouTube の動画やショートが「Day 3 リーク」「解除済みシーン」系のタイトルを使用",
    source: "YouTube",
    status: "未検証のコミュニティコンテンツ — プレイ可能ビルドの証拠にならない",
  },
  {
    date: "2026-07-08",
    signal: `公式 itch.io ページ、devlog、クリエイター Tumblr を確認。itch.io は公開 ${CURRENT_VERSION} ファイルのまま；最新の devlog は中国語の言語アップデートで、Day 3 のリリース告知ではない`,
    source: "公式 itch.io + devlog + クリエイター Tumblr",
    status: "公式公開 Day 3 ビルドは確認されず",
  },
  {
    date: "2026-07-10",
    signal: "公式 TFC ブログ：コード整理を経て次回アップデートの開発が開始されたと発表；初回の Day 3 開発週報が Patreon で公開",
    source: "公式 TFC ブログ",
    status: "開発進捗を確認 — プレイ可能ビルドの発表ではない",
  },
  {
    date: "2026-07-17",
    signal: "公開週報：Day 3 脚本はまだ序盤付近の作業が続いており、新規立ち絵を複数追加、背景を 2 点更新、長編のカフェシーンが制作中",
    source: "公式 TFC ブログ",
    status: "公開開発の詳細を確認 — プレイ可能ビルドの発表ではない",
  },
  {
    date: "2026-07-24",
    signal: "公開週報：カフェシーンの相当部分がすでにプログラミング済み；あと数枚の簡単な立ち絵が必要で、仮のプレースホルダーを使う可能性があり、これらの立ち絵はベータテスト後に完成するかもしれない",
    source: "公式 TFC ブログ",
    status: "プログラミング進捗を確認 — 公開ベータやリリース日ではない",
  },
  {
    date: "2026-08-03（確認日）",
    signal: "クリエイターのロードマップチェックリスト：脚本執筆、脚本改訂、旧コード／バグ修正が完了とマーク；「アップデートのプログラミング開始」が次の未完了マイルストーン",
    source: "クリエイター Tumblr ロードマップ",
    status: "マイルストーンの確認 — 進捗のみで、リリースや日付ではない",
  },
  {
    date: "2026-08-07",
    signal: "週報：さらに小さなセクションを追加；分岐シーンが動作することを確認するための粗いテストビルドを使用；ぼかし処理された分岐マップが拡大中 — 選択肢がシーンを変え、時には会話自体を変えることも；カフェシーンには複数のバリエーションが存在",
    source: "公式 TFC ブログ",
    status: "プログラミング進捗を確認 — プレイ可能ビルドの発表ではない",
  },
  {
    date: "2026-08-14",
    signal: "週報：会話のプログラミングが順調に進捗；次のステップは新規素材の選定 — 少なくとも 2 点の新しい美術に加えて背景の変更；開発者がお気に入りの今後のシーンを予告し、スクリーンショットの公開を約束",
    source: "公式 TFC ブログ",
    status: "プログラミング進捗を確認 — プレイ可能ビルドの発表ではない",
  },
  {
    date: "2026-08-22",
    signal: "週報：カフェの会話をすべて調整し、テンポのためにシーンを磨き上げ；壊れていた選択肢分岐を再構築し、他の選択肢に影響せず動作するように；開発者はまだ「カフェで最も面白い部分」に到達していないと述べる",
    source: "公式 TFC ブログ",
    status: "磨き上げ・再構築の進捗を確認 — プレイ可能ビルドの発表ではない",
  },
  {
    date: "2026-08-28",
    signal: "AMA 投稿：開発者はアップデートのベータテストにかなり時間がかかっていると述べ、今年中のどこかでリリースしたいと語るが、明確に何も約束できないと表明",
    source: "公式 TFC ブログ（AMA 2、パート 24）",
    status: "公式のリリース時期に関する発言 — 抱負であり、日付や保証ではない",
  },
  {
    date: "2026-08-29",
    signal: "週報：開発者は店舗とゲーム本体だけに取り組み、冒頭部分が順調に進捗；会話の翻訳と設定が大量に発生；ハーレクイン、ピエロ、ジェスターの新規立ち絵が決定し、スクリーンショットが公開される",
    source: "公式 TFC ブログ",
    status: "美術・プログラミング進捗を確認 — プレイ可能ビルドの発表ではない",
  },
  {
    date: "2026-09-04",
    signal: "ブログ告知：その週は AMA も週報もなし（ブログチームの告知であって、開発上のマイルストーンではない）",
    source: "公式 TFC ブログ告知",
    status: "公開ペースの注意書きのみ — どちら向きの信号でもない",
  },
  {
    date: "2026-09-12",
    signal: "週報：数日の休暇から復帰；コーディング、調整、修正が順調に進捗；選択肢と分岐が非常に多い複雑なセクションに取り組んでおり、テストに時間がかかる可能性があると説明；開発者のお気に入りの部分のひとつに到達（翌週のスクリーンショットを約束）；背景と立ち絵を修正；ドクターの立ち絵修正は、本人のシーンに到達してから予定",
    source: "公式 TFC ブログ",
    status: "プログラミング進捗を確認 — プレイ可能ビルドの発表ではない",
  },
  {
    date: "2026-09-18",
    signal: "週報：ルートのひとつがほぼ完全に機能する状態に；視覚バグと会話の誤りを修正；新しいプレースホルダーの下絵を少なくとも 3〜4 点開始し、一部のシーンにはバリエーションあり；単一のバグ（例：特定のボス立ち絵が表示されない）が数日かかる理由を開発者が解説",
    source: "公式 TFC ブログ",
    status: "プログラミング・美術進捗を確認 — プレイ可能ビルドやリリース日の発表ではない",
  },
  {
    date: "2026-09-25",
    signal: "週報：カフェシーンの選択肢にさらなる磨き上げが必要となり、プログラミングは次のシーンへ進んだ；さらなる下絵と新しい背景を計画 — 背景は共同制作者が担当する可能性があり、開発者は立ち絵とコーディングに専念；開発者はベータテスト向けに計画したコンテンツの半分程度まで来ていると述べる（自己評価の見積もりであって、スケジュールではない）；週は別の Google Play への違法アップロードの影響で遅延 — 開発者は公式の有料 Google Play モバイル版を計画しており、公開時に告知するとのこと",
    source: "公式 TFC ブログ",
    status: "進捗＋ベータ範囲の発言を確認 — 半分の見積もりはベータでもリリース日でもない",
  },
  {
    date: "2026-10-03",
    signal: "週報の代わりに開発者メモ：仕事に追われ今週は更新を省略；新シーンに必要な新規美術があるにもかかわらず、コーディングは順調に進捗；新しい公式日韓 X アカウント（@FreakCircusJPKR）を発表；ブラジルファン向けの取り組みは不確実として言及；新しい公式漫画を公開（開発者は「悲しいもの」と説明）",
    source: "公式 TFC ブログ（「Just a Hi!」）",
    status: "公開ペースの注意書き＋進捗の発言 — プレイ可能ビルドやリリース日の発表ではない",
  },
  {
    date: "2026-10-05",
    signal: "開発者声明：TFC の唯一のクリエイター兼開発者であり続けることを確認；正典の境界を明確化 — 正典の確認は公式ブログと公式 SNS のみとし、モデレーターの個人ブログは公式ではない；サーカスのメンバーは家族のように接するが血縁関係はなく、MC を含まないキャラクター同士のカップルは存在しないと説明；サポートメールを公開（support@garulastudio.com）",
    source: "公式 TFC ブログ（「Neko here」）",
    status: "公式の正典に関する声明 — 唯一のアクティブな開発者を確認するもので、リリース信号ではない",
  },
  {
    date: "2026-10-09",
    signal: "週報：開発者は今週をコーディングとショップに費やし、新しい美術はなし（プレースホルダー使用中）；「先に荒く作る」プログラミング手法を解説（シーンは下絵の状態でプログラミングし、美術と磨き上げはシーンが決定された後）；コルンビーナに軽く触れる非常に短いシーンを追加することを決定；コルンビーナは近日中にデザインし、フラッシュバックシーンのシルエットを適切に定義しつつ、詳細の開示を抑える予定；ブラジルファンコミュニティ向けの何かも準備中",
    source: "公式 TFC ブログ（「Weekly Quick Update - Day3」）",
    status: "プログラミング・コンテンツ進捗を確認 — プレイ可能ビルドやリリース日の発表ではない",
  },
  {
    date: "2026-10-16",
    signal: "週報（短め）：開発者はストレスの多い期間の後、健康のために数日休んだ；Day 3 ベータの一部が完成 — テスト可能になるまで残る作業は、もう 1 つの選択肢ルートとプレイヤー名入力オプションの有効化のみ；ベータはこのアップデートに含まれる内容の約 30〜40% をカバー；ピエロのぬいぐるみの偽物を通報 — 公式ストアは Gimme Swag のまま",
    source: "公式 TFC ブログ（「Weekly Update! - Day3」）",
    status: "ベータ進捗の発言を確認 — ベータの一部がテスター向けに近づいているが、公開ベータやリリース日ではない",
  },
  {
    date: "2026-10-23",
    signal: "週報：プレイヤー名入力のバグは未解決だが、今のところ該当部分をスキップして回避；ベータに含まれる大部分のコンテンツはすでに完成して動作中；あと少しの調整のみ残り、その後に Day 2 と Day 3 の過去の選択肢を引き継ぐ変数が後日追加される；開発者は、ベータ準備（すべてが完成する前に選択肢を動作させること）が最も時間のかかる部分のひとつだと強調；雰囲気のために背景にインタラクションを追加",
    source: "公式 TFC ブログ（「Weekly Update! - Day3」）",
    status: "ベータ進捗の発言を確認 — ベータコンテンツの大半が動作中だが、公開ベータやリリース日ではない",
  },
  {
    date: "2026-10-29",
    signal: "開発者のコミュニティ投稿（「Hellu!」）：最初のベータテストはすでに進行中であり、開発者はまもなくゲームの残りの部分に進めると述べ — アップデートに向けたさらなる大きな一歩として説明；投稿には、いじめへの反対というコミュニティ行動に関する声明も含まれる",
    source: "公式 TFC ブログ（クリエイター投稿）",
    status: "クローズドベータの発言を確認 — ベータテスト進行中は、公開ベータやリリース日ではない",
  },
  {
    date: "2026-10-30",
    signal: "週報：今週はベータのさまざまな部分を修正し、すべてが正しく動作し、明確に提示されるようにすることに費やされた；一部のプレースホルダーは後の作業のために残されるが、ベータの基盤が整ったため、開発者は残りの作業がはるかに速く進むと予想；一部のキャラクターの会話はまだ完全に確定しておらず、変更される可能性がある",
    source: "公式 TFC ブログ（「Weekly Update! - Day3」）",
    status: "ベータの磨き上げの発言を確認 — クローズドベータ進行中で、公開ベータやリリース日ではない",
  },
  {
    date: "2026-11-06",
    signal: "週報：Day 3 のベータテストが開始；開発者は最初のベータビルドの問題を修正中；新しい Columbina のシーンが追加された；激しい揺れを伴う新しいシーン遷移アニメーションが導入された（開発者は後で控えめに調整すると述べている）",
    source: "公式 TFC ブログ（「Weekly Update」）",
    status: "検証済み — 公式ソース；ベータテストの進捗であって、公開ベータやリリース日ではない",
  },
  {
    date: "2026-11-13",
    signal: "ブログ告知（運営チーム）：開発者が通信の問題（停電）に見舞われ、今週の投稿 — 週報を含む — が遅れる見込みと発表",
    source: "公式 TFC ブログ（告知）",
    status: "ペースに関する告知のみ — 開発上の信号ではない",
  },
  {
    date: "2026-11-17",
    signal: "公式ブログが停電による遅延を埋めるため、Patreon キャラクター投票シリーズのキャラクター回想番外編「Echoes of the Past」を公開；投稿には遅れた投稿が翌日出される見込みと記載；11月分の進捗週報は未発表のまま",
    source: "公式 TFC ブログ",
    status: "番外コンテンツ＋ペース告知 — 進捗週報ではなく、リリースの信号でもない",
  },
  {
    date: "2026-11-20",
    signal: "公式ブログ「Quick Update!」速報：アップデートの進捗はかなりのもの；グッズストアの決済連携に問題がありテスト中；ブラジルファン向けメッセージを予告；週末にもう1本「Echoes of the Past」を予定；画像付きの詳細アップデートは「来週」と約束",
    source: "公式 TFC ブログ（Quick Update!）",
    status: "速報／ペース案内 — 詳細な週報はまだ未公開；リリースシグナルではない",
  },
  {
    date: "2026-11-24",
    signal: "作者のBlueskyが約5か月ぶりに投稿再開（3連投）：EpicDesk・SnowDay Mediaとの公式TFCデスクマットコラボを発表 — 2種展開、12月31日まで販売、2点同時購入で20%オフ；初回実物サンプルが到着；作者は毎週金曜の定期投稿を再開すると発言",
    source: "作者のBluesky（@nekoblackcat）",
    status: "公式グッズニュース＋SNS復帰 — Day 3のリリースシグナルなし",
  },
  {
    date: "2026-11-27",
    signal: "週報（Bluesky では 2026-11-28 UTC に連投）：今週は1つのルートを仕上げることに集中；映像・会話・音がついに連動；脚本に追加された新しいエンディングが1つ100%完成；次のルートへ移行；Day 2同様の導入と名前入力が動作；更新版ルートマップの公開を近日予告",
    source: "公式 TFC ブログ（「Weekly Update 💚」）",
    status: "ルート／エンディング進捗を確認 — エンディング1つの完成は全体完成・公開ビルド・リリース日ではない",
  },
  {
    date: "2026-12-04",
    signal: "公式ブログ投稿（「Hello again everyone!」）：隔週更新の方針を再確認し翌週に新情報を予告；グッズショップはテスト段階で問題を修正中；ハーレクインが Patreon 投票に勝利し次回「Echoes of the Past」を担当；EpicDesk/SnowDay の抽選会を準備中",
    source: "公式 TFC ブログ",
    status: "公開ペース＋コミュニティ／グッズ案内 — Day 3 のリリースシグナルではない",
  },
  {
    date: "2026-12-11",
    signal: "「Small update」：今週はつまずきがあり例年より多忙；アートより先に会話をプログラミングするため新規画像なし（現状は黒画面に会話文が中心）；来週はもう少し見せられる見込み；「プログラミングの面ではゲーム全体の半分にかなり近づいている」と発言；日曜日に何か用意すると予告",
    source: "公式 TFC ブログ（「Small update」）",
    status: "プログラミング進捗を確認 — 半数の見積もりはプログラミングのみで、全体完成度・公開ビルド・リリース日ではない",
  },
  {
    date: "2026-12-13",
    signal: "作者のBluesky（3連投）：EpicDesk × SnowDay Media のデスクマット抽選会を発表 — 6名が公式デスクマット／プレイマット（「Welcome to the Show」または「Double Trouble」）を1つ選択；Gleam で無料参加可能、ブラジル時間12月20日23:59締切（12-11 投稿の日曜予告に該当）",
    source: "作者のBluesky（@nekoblackcat）",
    status: "公式グッズ／コミュニティ活動 — Day 3 の進捗やリリースシグナルではない",
  },
  {
    date: "2026-12-18",
    signal: "公式ブログが Patreon 投票で選ばれた番外編「Echoes of the past - Harlequin」（2026-12-05 に発表された勝者）を公開。本編に影響しないキャラクター過去編シリーズの続き",
    source: "公式 TFC Blog",
    status: "番外コンテンツ — Day 3 の進捗やリリースシグナルではない",
  },
  {
    date: "2026-12-19",
    signal: "週報（「More update - Day 3」）：開発者が更新全体について「実際に半分完成した」と初めて表明 — すべて正常に動作しており、残りは少数のアートのみ；今回の更新にはバッドエンディングが 2 つ、新しいトランジションとテキストエフェクトを収録；コードはすでに最低 2,314 行、新規画像は 30 枚超；すべてのルートと選択にそれぞれの結果がある；AMA はショップ問題の解決まで引き続き保留（「全体で半分」は今回が初出 — 12-11 の半分発言はプログラミングのみが対象）",
    source: "公式 TFC Blog（「More update - Day 3」）",
    status: "全体進捗の確認 — 半分完成は全体完成・公開ビルド・リリース日ではない",
  },
  {
    date: "2026-12-21",
    signal: "公式ブログが「Official translators results #2」を発表：ベンガル語・韓国語・スペイン語・トルコ語の公式翻訳者 4 名が追加され、公式翻訳者対応言語は計 17 言語に；残りの言語の応募は引き続き受付中（翻訳体制の拡充は多言語対応の Day 3 への準備とみられるが、日付のシグナルではない）",
    source: "公式 TFC Blog（mod yucu）",
    status: "公式チーム/コミュニティのニュース — Day 3 の進捗やリリースシグナルではない",
  },
  {
    date: "2026-12-21",
    signal: "公式ブログ投稿（「Prorrogação!」）：Lolja 公式グッズ企画（T シャツ 2 枚購入で 1 枚プレゼント + ポスター）を 2027 年 1 月 7 日まで延長（グッズ運営）",
    source: "公式 TFC Blog",
    status: "公式グッズのニュース — Day 3 の進捗やリリースシグナルではない",
  },
  {
    date: "2026-12-23",
    signal: "公式ブログの通知（「Quick note about Lolja!」）：Lolja が海外注文を発送前に一件ずつメールで確認（名前・配送先住所・書類）；2 枚購入で 1 枚無料の T シャツ企画（コード GANHECAMISETA）+ポスター特典は 2027-01-07 まで（グッズ物流）",
    source: "公式 TFC Blog",
    status: "公式グッズのニュース — Day 3 の進捗やリリースシグナルではない",
  },
  {
    date: "2026-12-25",
    signal: "公式ブログのホリデー投稿（「As the year draws to a close…」）：チームからの祝辞とコミュニティへの感謝；開発・リリース情報なし（チーム投稿、mod darth）",
    source: "公式 TFC Blog（mod darth）",
    status: "ホリデー/コミュニティ投稿 — 開発やリリースのシグナルではない",
  },
  {
    date: "2026-12-26",
    signal: "作者の Patreon 投稿（「Sorry guys」）：週報を延期 — 作者が多忙で当日まとめられず、12 月 30 日水曜日に変更、「たっぷり見せるものがある」と約束（発帖の延期で、ゲーム更新自体の延期ではない）",
    source: "作者 Patreon（Neko Bueno）",
    status: "投稿ペースに関する注記 — 週報は 12-30 へ延期；リリースや延期のシグナルではない",
  },
  {
    date: "2026-12-29",
    signal: "公式ブログ投稿（「Last call before the curtain falls~」）：EpicDesk・SnowDay Media との公式デスクマット/プレイマット企画（「Welcome to the Show」/「Double Trouble」）が 12 月 31 日で終了、以降同デザインは再販なしという最終案内（グッズ締切）",
    source: "公式 TFC Blog",
    status: "公式グッズのニュース — Day 3 の進捗やリリースシグナルではない",
  },
];

export default function JaDay3ReleaseTrackerPage() {
  return (
    <main className="min-h-screen bg-surface">
      <Navigation />

      {/* Hero + 検証ステータス */}
      <section className="bg-surface min-h-[50vh] flex flex-col justify-center pt-8 pb-16 px-4 md:px-16 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-surface" />
        </div>
        <div className="max-w-4xl mx-auto w-full relative z-10">
          <div className="flex flex-wrap gap-3 mb-6">
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">ステータス確認</span>
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">ファン運営</span>
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-primary/50 text-primary">検証優先</span>
          </div>
          <h1 className="font-[Creepster] text-4xl md:text-6xl text-primary mb-6">
            Day 3 リリース追跡
          </h1>
          <p className="text-on-surface-variant text-lg max-w-2xl mb-8">
            Freak Circus の Day 3 は出た？リリース日はある？最新の検証済みニュースは？ 3 つの質問に 1 ページで回答 — 確認済みの事実とコミュニティの憶測を厳密に分ける。
          </p>

          {/* 検証ステータスカード */}
          <div className="bg-surface-container border-2 border-primary/40 p-6 max-w-2xl">
            <div className="flex items-center justify-between gap-3 mb-4 flex-wrap">
              <span className="font-[JetBrains_Mono] text-xs text-primary">検証ステータス</span>
              <span className="font-[JetBrains_Mono] text-xs text-on-surface-variant">
                最終確認：{LAST_VERIFIED}
              </span>
            </div>
            <p className="text-foreground text-2xl font-bold mb-2">
              公式発表なし。
            </p>
            <p className="text-on-surface-variant text-sm mb-4">
              リリース日なし、公開ベータなし、プレイ可能な Day 3 ビルドなし。現在の公開バージョンは {CURRENT_VERSION}（{RELEASED_DAYS_LABEL}）のまま。クローズドベータが進行中。
            </p>
            <p className="text-on-surface-variant text-xs border-t border-outline/20 pt-3">
              公式発表を追跡し、確認済みの情報とコミュニティの憶測を分けている。上記の日付は、公式ソースを実際に確認したときだけ更新される — 新鮮さを演出するための更新は一切行わない。
            </p>
          </div>
        </div>
      </section>

      {/* Day 3 通知の購読 */}
      <section className="bg-surface py-12 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-2xl mx-auto">
          <Day3Subscribe />
        </div>
      </section>

      {/* リリース状態 */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">リリース状態</h2>
          <p className="text-on-surface-variant text-sm mb-8">
            各行が 1 つの具体的な質問に答える。公式ソースに裏付けられないものはすべて <StatusBadge kind="unknown">未発表</StatusBadge> または <StatusBadge kind="theory">憶測</StatusBadge> とマークする — 空白を推測で埋めたりはしない。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-outline/20">
              <thead>
                <tr className="border-b border-outline/20 bg-surface-container/70">
                  <th className="p-4 text-left font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase tracking-wider">項目</th>
                  <th className="p-4 text-left font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase tracking-wider">状態</th>
                  <th className="p-4 text-left font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase tracking-wider">根拠</th>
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

      {/* 日付がない？次にできること */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">日付がない？次にできること</h2>
          <p className="text-on-surface-variant text-sm mb-8">
            ほとんどの訪問者が知りたいのは 1 つの答え：Day 3 は公式にプレイ可能と確認されていない。噂のページを探し続けるのではなく、目的に合った行動を選ぼう。
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            <Link href="/ja/play-online" className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors group">
              <div className="font-[JetBrains_Mono] text-xs text-primary mb-2">今すぐプレイ</div>
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground group-hover:text-primary transition-colors mb-2">現在のビルドをプレイ</h3>
              <p className="text-on-surface-variant text-sm">公式ルート経由で {CURRENT_VERSION}（{RELEASED_DAYS_LABEL}）をプレイ。APK、ミラーサイト、転載ダウンロードは避けること。</p>
            </Link>
            <Link href="/ja/endings" className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors group">
              <div className="font-[JetBrains_Mono] text-xs text-primary mb-2">コンプリート</div>
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground group-hover:text-primary transition-colors mb-2">全エンディングを解除</h3>
              <p className="text-on-surface-variant text-sm">確認済みエンディングは 1 つ（「Missing」）。開発者は {ENDINGS_PLANNED} つの追加エンディングを計画しているが、いずれも未実装。将来のアップデートに備え、重要な選択肢の前にセーブしておこう。</p>
            </Link>
            <Link href="/ja/guides/save-resume" className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors group">
              <div className="font-[JetBrains_Mono] text-xs text-primary mb-2">準備</div>
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground group-hover:text-primary transition-colors mb-2">セーブファイルを作成</h3>
              <p className="text-on-surface-variant text-sm">ルートごとに個別のセーブを作成。コミュニティにはプレイ履歴を追跡する隠しカウンターの憶測があるが、これは未検証。</p>
            </Link>
          </div>
        </div>
      </section>

      {/* 公式に確認されている内容 */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">公式に確認されている内容</h2>
          <p className="text-on-surface-variant text-sm mb-8">
            公式ソースに遡れる陳述のみ。各項目にその根拠を記す。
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

      {/* 最新の検証済みアップデート（逆順） */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">最新の検証済みアップデート</h2>
          <p className="text-on-surface-variant text-sm mb-8">
            逆順 — 最新が先。各項目は日付、信号、出典、およびその重みを記録する。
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
                  <span className="text-on-surface-variant text-xs">出典：{event.source}</span>
                  <span className="text-on-surface-variant text-xs">状態：{event.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* デマ・誤情報ウォッチ */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">デマ・誤情報ウォッチ</h2>
          <p className="text-on-surface-variant text-sm mb-8">
            流通している一般的な主張を、検証可能な証拠と照合する。私たちは主張そのものを検証し、他のサイトに言及することはない。
          </p>
          <div className="space-y-4">
            {misinformationWatch.map((item, i) => (
              <div key={i} className="bg-surface-container border border-outline/20 p-6">
                <div className="flex items-start justify-between gap-3 flex-wrap mb-3">
                  <h3 className="font-[Epilogue] text-foreground font-bold text-sm">{item.claim}</h3>
                  <StatusBadge kind={item.verdict}>{item.verdictLabel}</StatusBadge>
                </div>
                <p className="text-on-surface-variant text-sm leading-relaxed">
                  <span className="font-[JetBrains_Mono] text-xs text-primary block mb-1">証拠</span>
                  {item.evidence}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 公式ニュースの確認先 */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">公式ニュースの確認先</h2>
          <p className="text-on-surface-variant text-sm mb-8">
            私たちが「確認済み」と扱うのは、これらのチャネルの発表のみ。ここへ遡れない主張はすべて未検証のまま。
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

      {/* 変更ログ */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">変更ログ</h2>
          <p className="text-on-surface-variant text-sm mb-8">
            このページに何が、いつ、なぜ変更されたか。上部の「最終確認」日付は、実際の出典確認がここに記録されたときだけ変わる。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-outline/20">
              <thead>
                <tr className="border-b border-outline/20 bg-surface-container/70">
                  <th className="p-3 text-left font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase">日付</th>
                  <th className="p-3 text-left font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase">変更</th>
                  <th className="p-3 text-left font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase">出典</th>
                  <th className="p-3 text-left font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase">理由</th>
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

      {/* よくある質問 */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">よくある質問</h2>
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

      {/* 関連ガイド */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">関連ガイド</h2>
          <div className="flex flex-wrap gap-4">
            <Link href="/ja/walkthroughs/day-2" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Day 2 攻略 →</Link>
            <Link href="/day-3" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Day 3 プレビュー →</Link>
            <Link href="/ja/endings" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">全エンディング →</Link>
            <Link href="/ja/characters" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">キャラクター →</Link>
            <Link href="/ja/characters/ticket-taker" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">チケット・テイカー →</Link>
          </div>
        </div>
      </section>

      {/* フッターノートバー */}
      <section className="py-8 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {JA_FOOTER_NOTE} 2026-11-04 に確認。
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/ja/" className="text-circus-red hover:opacity-80">
              ← 日本語トップ (JA)
            </Link>
            <Link
              href="/day-3-release-date"
              className="text-faint-paper hover:text-paper"
            >
              ENGLISH VERSION
            </Link>
          </div>
        </div>
      </section>

      <ContinueExploring lang="ja" />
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
