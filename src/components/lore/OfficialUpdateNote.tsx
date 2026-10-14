/**
 * Official progress note for the Lore page.
 * Verified item only: AMA 2 Part 22 (Aug 15, 2026) — canonical Columbina
 * circus outfit design announced as planned. No artwork released yet.
 */
export default function OfficialUpdateNote() {
  return (
    <section className="bg-void-black px-4 md:px-12 pb-16">
      <div className="max-w-4xl mx-auto archive-card" style={{ borderLeft: "3px solid #4ade80" }}>
        <div className="font-label text-[0.55rem] mb-2 text-green-400">✅ OFFICIAL UPDATE · AMA 2, PART 22 (AUG 15, 2026)</div>
        <p className="text-faint-paper text-sm leading-relaxed">
          Developer Neko announced plans to design <strong className="text-paper">Columbina&apos;s canonical circus outfit</strong> — along with casual outfits for the rest of the cast, now that players know them better. No artwork has been released yet; treat any &quot;official design&quot; circulating as fan art until posted on the official blog.
        </p>
        <p className="text-muted-paper text-xs mt-3">Source: official blog — freakcircusofhorrors.tumblr.com (AMA 2 – Answers Part 22)</p>
      </div>
    </section>
  );
}
