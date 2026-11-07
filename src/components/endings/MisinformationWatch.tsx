const claims = [
  {
    claim: "\u201cMultiple endings are already unlockable in the current build.\u201d",
    verdict: "FALSE",
    verdictClass: "text-red-400 bg-red-900/20",
    evidence:
      "Only \u201cMissing\u201d is confirmed implemented (Day 1 bad ending, trigger: do nothing at the opening confrontation, source: developer devlog \u201cAlmost there!\u201d). No playthrough evidence exists of any other ending triggering in v0.2.",
  },
  {
    claim: "\u201cThe game has unnamed / open endings beyond \u2018Missing\u2019.\u201d",
    verdict: "FALSE",
    verdictClass: "text-red-400 bg-red-900/20",
    evidence:
      "No official source names or describes any \u201copen ending.\u201d The developer lists exactly 4 planned endings (Pierrot's, Harlequin's, Protagonist's, \u201cAll together\u201d) under \u201cWhat is planned?\u201d on itch.io — none implemented. The \u201cunnamed open endings\u201d category does not exist in official material.",
  },
  {
    claim: "\u201cAffinity points / hidden meters gate the endings.\u201d",
    verdict: "UNVERIFIED",
    verdictClass: "text-amber-400 bg-amber-900/20",
    evidence:
      "No official source describes point values, meters, or thresholds. Community spreadsheets quote specific numbers (e.g. \u201c+5 affection\u201d) that no patch note or dev statement confirms. Treat all numeric affinity claims as fan theory.",
  },
  {
    claim: "\u201cCharacter birthdays are officially confirmed (specific dates circulating on fan wikis).\u201d",
    verdict: "NOT EXPLICITLY CONFIRMED",
    verdictClass: "text-amber-400 bg-amber-900/20",
    evidence:
      "The official blog has reblogged birthday fan art on character birthdays (Doctor: art reblogged 10-30; Jester: 09-29), but no official post states a date in text. We list all character birthdays as \u201cnot officially disclosed\u201d until a source names the date explicitly.",
  },
  {
    claim: "\u201cPierrot's / Harlequin's ending can be unlocked via route choices now.\u201d",
    verdict: "FALSE",
    verdictClass: "text-red-400 bg-red-900/20",
    evidence:
      "Both are listed as planned on itch.io. The developer states \u201cthe script is still a work in progress, so no endings are fully planned yet.\u201d No unlock conditions, flags, or dates have been published.",
  },
];

export default function MisinformationWatch() {
  return (
    <section className="py-16 px-4 md:px-16 border-t border-outline/10">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-display text-2xl text-primary uppercase tracking-widest mb-2">
          Misinformation Watch
        </h2>
        <p className="text-on-surface/60 text-sm mb-8 max-w-3xl">
          Common claims about Freak Circus endings, checked against official sources
          (itch.io page, developer devlog, official blog). We name claims, not websites.
        </p>
        <div className="space-y-4">
          {claims.map((c, i) => (
            <div key={i} className="glass-card p-6">
              <div className="flex flex-wrap items-start gap-3 mb-3">
                <span className="font-[JetBrains_Mono] text-xs text-on-surface/50">{c.claim}</span>
                <span className={`font-mono text-[9px] px-2 py-0.5 uppercase ${c.verdictClass}`}>
                  {c.verdict}
                </span>
              </div>
              <p className="text-on-surface/70 text-sm leading-relaxed">{c.evidence}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
