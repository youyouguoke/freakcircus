import { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import UnverifiedBanner from "@/components/UnverifiedBanner";
import ContinueExploring from "@/components/ContinueExploring";
import { JA_FOOTER_NOTE } from "@/i18n/ja";
import {
  CURRENT_VERSION,
  RELEASED_DAYS_LABEL,
  PLAYTIME_VALUE,
  ENDINGS_CONFIRMED,
  ENDINGS_BAD,
  ENDINGS_PLANNED,
} from "@/lib/site-facts";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title:
    "The Freak Circus 攻略センター — デイ別ガイド、ルート、エンディング | 日本語",
  description:
    "Neko Bueno 作 The Freak Circus の日本語攻略センター：Day 1・Day 2 ウォークスルー、キャラクタールート情報、確認済みエンディング \"Missing\" の詳細、コミュニティのヒント。",
  keywords: [
    "The Freak Circus 攻略",
    "The Freak Circus ウォークスルー",
    "Day 1 攻略",
    "Day 2 攻略",
    "ルートガイド",
    "エンディングガイド",
  ],
  alternates: {
    canonical: "https://freak-circus.com/ja/walkthroughs",
  },
  openGraph: {
    title:
      "The Freak Circus 攻略センター — デイ別ガイド、ルート、エンディング",
    description:
      "The Freak Circus の攻略 — Day 1・Day 2 ウォークスルー、キャラクタールート情報、確認済みエンディングの詳細。",
    type: "website",
    url: "https://freak-circus.com/ja/walkthroughs",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "The Freak Circus 攻略センター — デイ別ガイド、ルート、エンディング",
    description:
      "The Freak Circus の攻略 — Day 1・Day 2 ウォークスルー、キャラクタールート情報、確認済みエンディングの詳細。",
  },
};

export default function JaWalkthroughsPage() {
  return (
    <main className="min-h-screen bg-void-black text-paper">
      <Navigation />

      {/* Hero */}
      <section className="pt-28 pb-16 px-4 md:px-16 border-b border-outline/10 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="/hero-walkthroughs.webp" alt="" className="w-full h-full object-cover opacity-40" aria-hidden="true" />
          <div className="absolute inset-0 bg-gradient-to-b from-surface/50 via-surface/30 to-surface" />
        </div>
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="mb-6">
            <span className="font-mono text-[10px] text-primary uppercase tracking-[0.3em]">
              攻略センター
            </span>
          </div>
          <h1 className="font-display text-4xl md:text-5xl text-on-surface mb-6 uppercase tracking-tight">
            The Freak Circus 攻略センター
          </h1>
          <p className="text-on-surface/60 text-lg max-w-2xl mb-10 leading-relaxed">
            The Freak Circus（ザ・フリーク・サーカス）— Neko Bueno による
            18+ 心理ホラー・ビジュアルノベルのコミュニティガイド。現在の
            バージョン {CURRENT_VERSION} — {RELEASED_DAYS_LABEL}{" "}
            公開中。Day 3 は計画中。
          </p>
          <div className="flex flex-wrap gap-6">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] text-on-surface/40 uppercase tracking-widest">
                バージョン
              </span>
              <span className="font-display text-primary">{CURRENT_VERSION}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] text-on-surface/40 uppercase tracking-widest">
                公開済みデイ
              </span>
              <span className="font-display text-primary">{RELEASED_DAYS_LABEL}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] text-on-surface/40 uppercase tracking-widest">
                推定プレイ時間
              </span>
              <span className="font-display text-primary">
                {PLAYTIME_VALUE}（コミュニティ報告）
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Unverified Content Banner */}
      <div className="max-w-6xl mx-auto px-4 md:px-16 pt-4">
        <UnverifiedBanner level="medium" />
      </div>

      {/* Quick Navigation */}
      <section className="py-12 px-4 md:px-16">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
          {[
            {
              title: "デイ別ガイド",
              desc: "公開済みの Day 1・Day 2 コミュニティガイド",
              href: "#day-guides",
              icon: "calendar_today",
            },
            {
              title: "ルートガイド",
              desc: "ピエロとハーレクインのルート — ドクター・ルートは開発中",
              href: "#route-guides",
              icon: "route",
            },
            {
              title: "エンディング情報",
              desc: "確認済みのエンディング \"Missing\" と、計画中のエンディングについてわかっていること",
              href: "#ending-guides",
              icon: "flag",
            },
          ].map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className="glass-card p-8 hover:border-primary transition-colors group"
            >
              <span className="material-symbols-outlined text-primary text-3xl mb-4 group-hover:scale-110 transition-transform">
                {card.icon}
              </span>
              <h3 className="font-display text-xl text-on-surface mb-2">
                {card.title}
              </h3>
              <p className="text-on-surface/60 text-sm">{card.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Day Guides — Only Day 1 & 2 */}
      <section className="py-16 px-4 md:px-16 border-t border-outline/10" id="day-guides">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-10">
            <h2 className="font-display text-2xl md:text-3xl text-primary uppercase tracking-widest">
              デイ別ガイド
            </h2>
            <span className="text-primary">★★★★★</span>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                day: "DAY 1",
                title: "通りと最初の出会い",
                image: "/ticket-taker-cafe.png",
                chars: ["チケットテイカー", "ドクター", "ピエロ"],
                events: ["カフェのシーン", "ピンクのチケット", "ピエロとハーレクインとの最初の出会い", "チケットテイカーの登場"],
                href: "/ja/walkthroughs/day-1",
                cta: "ガイドを始める →",
                verified: true,
              },
              {
                day: "DAY 2",
                title: "屋台とルート",
                image: "/ticket-taker-mirror-scene.png",
                chars: ["ピエロ", "ハーレクイン", "ジェスター", "ドクター", "チケットテイカー"],
                events: ["屋台のルート", "コルンビーナの伝説", "鏡のシーン", "ジェスター／ドクター／チケットテイカーの物語"],
                href: "/ja/walkthroughs/day-2",
                cta: "続きを読む →",
                verified: true,
              },
              {
                day: "DAY 3",
                title: "計画中 — まだ未公開",
                image: "/ticket-taker-entrance.png",
                chars: ["未定"],
                events: ["より大きな賭け", "ルートの分岐", "エンディングの結末"],
                href: "/ja/day-3",
                cta: "リリース後に公開",
                verified: false,
              },
            ].map((d) => (
              <Link
                key={d.day}
                href={d.href}
                className={`glass-card overflow-hidden hover:border-primary transition-colors group ${!d.verified ? 'opacity-60' : ''}`}
              >
                <div className="relative h-40 overflow-hidden">
                  <img
                    src={d.image}
                    alt={`${d.day} — ${d.title}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-surface/90 px-3 py-1">
                    <span className="font-mono text-[10px] text-primary uppercase tracking-widest">
                      {d.day}
                    </span>
                  </div>
                  {!d.verified && (
                    <div className="absolute top-3 right-3 bg-red-900/80 px-2 py-1">
                      <span className="font-mono text-[9px] text-red-300 uppercase">
                        未公開
                      </span>
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl text-on-surface mb-2">
                    {d.title}
                  </h3>
                  <div className="space-y-3 mb-4">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[9px] text-on-surface/40 uppercase tracking-widest">
                        登場キャラクター
                      </span>
                      <span className="text-xs text-on-surface/60">
                        {d.chars.join("、")}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[9px] text-on-surface/40 uppercase tracking-widest">
                        主なイベント
                      </span>
                      <span className="text-xs text-on-surface/60">
                        {d.events.join("、")}
                      </span>
                    </div>
                  </div>
                  <span className="text-primary font-mono text-xs uppercase hover:underline">
                    {d.cta}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Route Guides — Only confirmed routes */}
      <section className="py-16 px-4 md:px-16 border-t border-outline/10" id="route-guides">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-10">
            <h2 className="font-display text-2xl md:text-3xl text-primary uppercase tracking-widest">
              ルートガイド
            </h2>
            <span className="text-primary">★★★</span>
          </div>
          <p className="text-on-surface/50 text-sm mb-8 max-w-2xl">
            The Freak Circus には、選択によって分岐するキャラクター
            ベースのルートがあります。ピエロとハーレクインが2本の
            メインルートです。ドクターとジェスターは Day 2 のコンテンツに
            登場します。以下に示す具体的なルート仕様はコミュニティの報告に
            基づくもので、完全には正確でない可能性があります。
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                name: "ピエロ・ルート",
                desc: "悲しげな道化師。Day 1 で彼の儚さが描かれ、Day 2 で関係が深まります。コミュニティの報告では、エンディングへ複数分岐するとされています。",
                href: "/ja/walkthroughs/pierrot-main-route",
                verified: true,
              },
              {
                name: "ハーレクイン・ルート",
                desc: "魅惑のライバル。攻撃的かつ滑稽な会話の分岐を含みます。バッドエンド \"Missing\" はこのルートに関連付けられています。",
                href: "/ja/walkthroughs/harlequin-true-route",
                verified: true,
              },
            ].map((route) => (
              <Link
                key={route.name}
                href={route.href}
                className="glass-card p-6 hover:border-primary transition-colors"
              >
                <h3 className="font-display text-lg text-on-surface mb-2">
                  {route.name}
                </h3>
                <p className="text-on-surface/60 text-sm mb-3">{route.desc}</p>
                <span className="font-mono text-[9px] text-secondary uppercase tracking-widest">
                  ◐コミュニティ · ガイド公開中
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Ending Info */}
      <section className="py-16 px-4 md:px-16 border-t border-outline/10" id="ending-guides">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-10">
            <h2 className="font-display text-2xl md:text-3xl text-primary uppercase tracking-widest">
              エンディング情報
            </h2>
            <span className="text-primary">★★★</span>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <Link
              href="/ja/endings"
              className="glass-card p-6 hover:border-primary transition-colors"
            >
              <h3 className="font-display text-lg text-on-surface mb-2">
                &quot;Missing&quot; — 確認済みバッドエンド (EN)
              </h3>
              <p className="text-on-surface/60 text-sm mb-3">
                名前が確認されている唯一のエンディング。ハーレクイン・
                ルートに関連付けられています。多くのプレイヤーが初回プレイで
                到達するエンディングです。
              </p>
              <span className="font-mono text-[9px] text-green-500 uppercase tracking-widest">
                ✓確認済み
              </span>
            </Link>
            <Link
              href="/ja/walkthroughs/all-endings-guide"
              className="glass-card p-6 hover:border-primary transition-colors"
            >
              <h3 className="font-display text-lg text-on-surface mb-2">
                全エンディングガイド
              </h3>
              <p className="text-on-surface/60 text-sm mb-3">
                {ENDINGS_BAD} 件が確認済み · {ENDINGS_PLANNED} 件が計画中（
                ゲームにはまだ未実装）— 各エンディングの内容と見つけ方について。
              </p>
              <span className="font-mono text-[9px] text-secondary uppercase tracking-widest">
                ガイドを見る
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Tips — Only verified tips */}
      <section className="py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-10">
            <h2 className="font-display text-2xl md:text-3xl text-on-surface uppercase tracking-widest">
              コミュニティのヒント
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "こまめにセーブ",
                desc: "重要な選択肢の前にセーブしてください。分岐によっては他のルートが閉ざされることがあります。",
              },
              {
                title: "全員と話す",
                desc: "Day 2 ではジェスター、ドクター、チケットテイカーが登場します。それぞれのコンテンツを見るために、全員と話しましょう。",
              },
              {
                title: "複数周回",
                desc: `現在のビルドではエンディングが ${ENDINGS_CONFIRMED} 件（"Missing"）確認されています。開発者は itch.io で ${ENDINGS_PLANNED} 件のエンディングを計画中としていますが、まだどれも実装されていません。異なるルートを探索するために複数周回するのもおすすめです。`,
              },
            ].map((tip) => (
              <div key={tip.title} className="glass-card p-6">
                <h3 className="font-display text-lg text-on-surface mb-2">
                  {tip.title}
                </h3>
                <p className="text-on-surface/60 text-sm">{tip.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Guides */}
      <section className="py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-display text-2xl text-primary uppercase tracking-widest mb-8">
            関連ガイド
          </h2>
          <div className="flex flex-wrap gap-4">
            {[
              { label: "キャラクター", href: "/ja/characters" },
              { label: "エンディング", href: "/ja/endings" },
              { label: "理論", href: "/ja/theories" },
              { label: "ロアアーカイブ", href: "/ja/lore" },
            ].map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="glass-card px-5 py-3 text-sm text-on-surface hover:text-primary hover:border-primary transition-colors"
              >
                {link.label} →
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* フッターバー */}
      <section className="max-w-6xl mx-auto px-4 md:px-12 pb-12">
        <div className="border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {JA_FOOTER_NOTE} 検証日：2026年10月16日。
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/ja/" className="text-circus-red hover:opacity-80">
              ← /JA/ 日本語トップへ戻る
            </Link>
            <Link href="/walkthroughs" className="text-faint-paper hover:text-paper">
              ENGLISH VERSION →
            </Link>
          </div>
        </div>
      </section>

      <ContinueExploring lang="ja" />

      <Footer />
    </main>
  );
}
