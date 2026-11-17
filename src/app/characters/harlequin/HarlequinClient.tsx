"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import EvidenceMatrix from "@/components/character/EvidenceMatrix";
import DecisionLinks from "@/components/character/DecisionLinks";
import CharacterPageNav from "@/components/archive/CharacterPageNav";
import { HARLEQUIN_HEIGHT, HARLEQUIN_EYES, HARLEQUIN_GENDER, HARLEQUIN_ARCHETYPE, BIRTHDAY_STATUS_LABEL, ENDINGS_STATUS_SENTENCE } from "@/lib/site-facts";

const accent = "var(--harlequin)";

const charNavItems = [
  { label: "Profile", href: "#profile" },
  { label: "Route", href: "#route" },
  { label: "Endings", href: "#endings" },
  { label: "Personality", href: "#personality" },
  { label: "Relationship", href: "#relationship" },
  { label: "Tips", href: "#tips" },
  { label: "Theories", href: "#theories" },
  { label: "FAQ", href: "#faq" },
];

const profile = {
  role: "THE PERFORMER", status: "ACTIVE", route: "PARTIAL",
  firstEncounter: "Day 1",
  endings: "1 confirmed (Missing) + 1 planned",
};

const endings = [
  { name: "Missing (Bad Ending)", type: "CONFIRMED", desc: "The only ending confirmed by name in the current build. The ending registry classifies it as a Day 1 bad ending, triggered by \u201cdo nothing\u201d at the Day 1 opening confrontation. Community playthroughs associate it with Harlequin's route, but no official source states the link — see the Evidence Matrix below." },
  { name: "Harlequin's ending (planned)", type: "PLANNED", desc: "Listed by the developer on itch.io under 'What is planned?'. Not yet implemented in the current build. The developer also notes the script is still a work in progress." },
];

const routeStatus = [
  { label: "CHARACTER", value: "Harlequin" },
  { label: "DEBUT", value: "Day 1" },
  { label: "MAIN RIVAL", value: "Pierrot", href: "/characters/pierrot" as string | undefined },
  { label: "DAY 2 CONTENT", value: "Tent scenes" },
  { label: "CONFIRMED ENDING", value: "Missing (Day 1)" },
  { label: "PLANNED ENDING", value: "Not yet implemented" },
];

const personalityTraits = [
  { title: "Charming and Manipulative", text: "Official material describes Harlequin as \u201ca charismatic rival who turns every interaction into a dangerous test.\u201d His charm works as a tool: jokes, provocation, and flattery pull the player toward him while keeping every exchange off-balance. He competes with Pierrot for the player's attention — openly, and on his own terms." },
  { title: "Playful but Dangerous", text: "Harlequin's dialogue shifts unpredictably between playful comedy and genuine menace. Players can never be sure which version of him they are talking to, and the game treats that uncertainty as the point of the character." },
  { title: "Jealous and Competitive", text: "The rivalry with Pierrot runs through both days. Harlequin positions himself against Pierrot in front of the player, turning attention into a contest. Day 2's Columbina legend adds a personal history to that competition." },
  { title: "The Dark Side of Harlequin", text: "The Columbina legend in Day 2 reveals that Harlequin poisoned and ate Columbina, Pierrot's former partner. The same charm that makes him entertaining also conceals a capacity for real violence — see The Columbina Connection below." },
];

const routeVerified = [
  "Debut in Day 1, introduced alongside Pierrot as one of the two main character routes",
  "Day 2 tent-based scenes are confirmed to exist",
  "The Day 2 Columbina legend frames his conflict with Pierrot",
];

const routeUnverified = [
  "Whether dialogue choices shift his route's tone or outcomes (community members report playful-vs-aggressive options)",
  "Whether his route has multiple ending paths in the current build",
  "His dedicated ending (\u201cHarlequin's ending\u201d) is planned but not implemented — route content is present, a complete route is not",
];

const tips = [
  "Save before major dialogue choices — some choices may lock you into specific paths",
  "Pay attention to Day 1 dialogue choices; they set up the rivalry framing that shapes later scenes",
  "Watch how Harlequin interacts with Pierrot — their competition is a running thread, not background noise",
  "Don't skip the Columbina legend in Day 2; it is the key to the rivalry's origin",
  "Explore the Day 2 tent scenes — specific triggers and branches are not fully documented, see the route walkthrough",
];

const theories = [
  { title: "Harlequin Remembers Previous Playthroughs", status: "UNVERIFIED", desc: "Some players report dialogue changes on repeated playthroughs. Whether Harlequin has 'replay awareness' similar to what's reported for Pierrot is unverified." },
  { title: "Columbina's Death Drives Everything", status: "PARTIALLY VERIFIED", desc: "The Columbina legend is confirmed to appear in Day 2. Harlequin killed Columbina, which explains the central rivalry with Pierrot. This is the most supported theory about the game's narrative structure." },
];

export default function HarlequinClient({ faqData }: { faqData: { question: string; answer: string }[] }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const raf = requestAnimationFrame(() => setVisible(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <article>
      {/* ═══ HERO ═══ */}
      <section id="profile" className="relative min-h-[60vh] flex items-end overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="/harlequin-hero-new.webp" alt="" className="w-full h-full object-cover object-top opacity-45 img-cinematic animate-breathe" aria-hidden="true" />
          <div className="absolute inset-0 bg-gradient-to-r from-void-black via-void-black/60 to-void-black/15" />
          <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-void-black/25" />
          <div className="absolute inset-0 vhs-scanlines opacity-20" />
        </div>
        <div className="relative z-10 max-w-6xl mx-auto w-full px-4 md:px-12 pb-16 pt-32">
          <div className={`transition-all duration-1000 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
            <div className="font-label text-faint-paper text-[0.6rem] mb-4 flex items-center gap-3">
              <span className="inline-block w-8 h-px" style={{ background: accent }} /> CASE FILE 02
            </div>
            <h1 className="font-archive text-6xl md:text-8xl lg:text-9xl leading-[0.85] mb-2" style={{ color: accent }}>HARLEQUIN</h1>
            <p className="font-label text-muted-paper text-sm tracking-[0.2em] mb-8">{profile.role}</p>
            <div className="flex flex-wrap gap-3 mb-3">
              <span className="font-label text-[0.55rem] px-2.5 py-1 text-status-confirmed border border-status-confirmed/30 bg-status-confirmed/8">STATUS: {profile.status}</span>
              <span className="font-label text-[0.55rem] px-2.5 py-1 text-status-confirmed border border-status-confirmed/30 bg-status-confirmed/8">ROUTE: {profile.route}</span>
            </div>
            <p className="font-label text-[0.55rem] text-faint-paper mb-8">DAY 1–2 CONTENT AVAILABLE · COMPLETE ROUTE NOT YET IMPLEMENTED</p>
          </div>
          <div className={`grid grid-cols-2 md:grid-cols-5 gap-px bg-dark-border max-w-3xl transition-all duration-1000 delay-300 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
            {[
              { label: "HEIGHT", value: HARLEQUIN_HEIGHT },
              { label: "EYES", value: HARLEQUIN_EYES },
              { label: "ENDINGS", value: profile.endings },
              { label: "GENDER", value: HARLEQUIN_GENDER },
              { label: "ARCHETYPE", value: HARLEQUIN_ARCHETYPE },
              { label: "BIRTHDAY", value: BIRTHDAY_STATUS_LABEL },
            ].map((item) => (
              <div key={item.label} className="bg-void-black p-4">
                <div className="font-label text-[0.5rem] text-faint-paper mb-1">{item.label}</div>
                <div className="text-paper text-sm font-medium">{item.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CharacterPageNav items={charNavItems} accentColor={accent} />

      {/* ═══ WHO IS ═══ */}
      <section className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto grid md:grid-cols-5 gap-8 md:gap-12">
          <div className="md:col-span-3">
            <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}><span className="inline-block w-6 h-px" style={{ background: accent }} />SUBJECT ANALYSIS</div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-6">Who Is Harlequin?</h2>
            <div className="archive-card mb-6" style={{ borderLeft: `3px solid ${accent}` }}>
              <div className="font-label text-[0.55rem] mb-2" style={{ color: accent }}>QUICK ANSWER</div>
              <p className="text-faint-paper text-sm leading-relaxed"><strong className="text-paper">Harlequin</strong> is one of the two main characters in The Freak Circus, introduced in Day 1 as <Link href="/characters/pierrot" className="text-primary hover:underline">Pierrot</Link>&apos;s seductive rival. He is described as a charismatic rival who turns every interaction into a dangerous test, and he is the character the community associates with the confirmed &quot;Missing&quot; bad ending.</p>
            </div>
            <p className="text-faint-paper text-sm leading-relaxed mb-4">Harlequin competes with Pierrot for the player's attention from the first day. His interactions mix charm, jokes, and menace, and the Day 2 Columbina legend reveals the history behind his conflict with Pierrot.</p>
            <p className="text-faint-paper text-sm leading-relaxed">Only one ending is confirmed in the current build — &quot;Missing&quot;, a Day 1 bad ending. The developer has listed a dedicated Harlequin ending as planned, but it is not yet implemented. See <Link href="#route" className="text-primary hover:underline">Harlequin&apos;s Route</Link> and <Link href="#endings" className="text-primary hover:underline">Endings</Link> below for the full status.</p>
          </div>
          <div className="md:col-span-2">
            <div className="relative overflow-hidden">
              <img src="/harlequin-hero-new.webp" alt="Harlequin character portrait in The Freak Circus" className="w-full object-cover img-cinematic" />
              <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-transparent opacity-60" />
              <div className="absolute bottom-0 left-0 right-0 p-4"><div className="font-label text-[0.5rem] text-faint-paper">SUBJECT PORTRAIT</div></div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ ROUTE ═══ */}
      <section id="route" className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}><span className="inline-block w-6 h-px" style={{ background: accent }} />ROUTE DATA</div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-6">Harlequin&apos;s Route in The Freak Circus</h2>
          <p className="text-faint-paper text-sm leading-relaxed max-w-3xl mb-8">Harlequin is one of the two main character routes, and Day 1–2 content featuring him is playable. A complete, self-contained Harlequin route with his own ending is <strong className="text-paper">not yet implemented</strong> — the route status below separates what exists from what is planned.</p>
          <div className="space-y-4 max-w-3xl mb-8">
            <div className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
              <div className="font-label text-[0.55rem] mb-2" style={{ color: accent }}>✓ VERIFIED</div>
              <ul className="space-y-2 text-faint-paper text-sm">
                {routeVerified.map((item, i) => (<li key={i}>• {item}</li>))}
              </ul>
            </div>
            <div className="archive-card" style={{ borderLeft: "3px solid var(--status-unverified)" }}>
              <div className="font-label text-[0.55rem] mb-2 text-status-unverified">? UNVERIFIED / PLANNED</div>
              <ul className="space-y-2 text-faint-paper text-sm">
                {routeUnverified.map((item, i) => (<li key={i}>• {item}</li>))}
              </ul>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-px bg-dark-border max-w-3xl">
            {routeStatus.map((item) => (
              <div key={item.label} className="bg-void-black p-4">
                <div className="font-label text-[0.5rem] text-faint-paper mb-1">{item.label}</div>
                <div className="text-paper text-sm font-medium">
                  {item.href ? <Link href={item.href} className="text-primary hover:underline">{item.value}</Link> : item.value}
                </div>
              </div>
            ))}
          </div>
          <p className="text-dim-paper text-xs mt-4 max-w-3xl">Route content being present is not the same as a complete route: Day 1–2 scenes exist, while Harlequin&apos;s dedicated ending remains planned. For a community-documented playthrough, see the <Link href="/walkthroughs/harlequin-true-route" className="text-primary hover:underline">Harlequin route walkthrough</Link>.</p>
        </div>
      </section>

      {/* ═══ ENDINGS ═══ */}
      <section id="endings" className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}><span className="inline-block w-6 h-px" style={{ background: accent }} />ENDING CATALOGUE</div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">Harlequin&apos;s Endings</h2>
          <div className="grid md:grid-cols-2 gap-4 mb-6">
            {endings.map((e, i) => (
              <div key={i} className="archive-card" style={{ borderLeft: `3px solid ${e.type === "CONFIRMED" ? "var(--status-confirmed)" : "var(--status-likely)"}` }}>
                <span className="font-label text-[0.5rem] px-2 py-0.5 mb-3 inline-block" style={{
                  color: e.type === "CONFIRMED" ? "var(--status-confirmed)" : "var(--status-likely)",
                  border: `1px solid ${e.type === "CONFIRMED" ? "rgba(76,175,110,0.3)" : "rgba(196,154,60,0.3)"}`,
                  background: e.type === "CONFIRMED" ? "rgba(76,175,110,0.08)" : "rgba(196,154,60,0.08)",
                }}>{e.type}</span>
                <h3 className="font-archive text-lg text-paper mb-2">{e.name}</h3>
                <p className="text-faint-paper text-sm leading-relaxed">{e.desc}</p>
              </div>
            ))}
          </div>
          <p className="text-faint-paper text-sm max-w-3xl mb-3">{ENDINGS_STATUS_SENTENCE}</p>
          <p className="text-dim-paper text-xs mb-3">Status labels used on this page: <strong className="text-faint-paper">Confirmed in current build</strong> · <strong className="text-faint-paper">Planned by developer</strong> · <strong className="text-faint-paper">Community reported</strong> · <strong className="text-faint-paper">Unverified theory</strong>.</p>
          <p className="text-dim-paper text-xs">Source: itch.io (garula.itch.io/the-freak-circus) — &quot;Current Features&quot; and &quot;What is planned?&quot;</p>
        </div>
      </section>

      {/* ═══ PERSONALITY ═══ */}
      <section id="personality" className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}><span className="inline-block w-6 h-px" style={{ background: accent }} />BEHAVIORAL ANALYSIS</div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">Harlequin&apos;s Personality Explained</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {personalityTraits.map((t, i) => (
              <div key={i} className="archive-card"><h3 className="font-heading text-base font-bold text-paper mb-2">{t.title}</h3><p className="text-faint-paper text-sm leading-relaxed">{t.text}</p></div>
            ))}
            <div className="archive-card"><h3 className="font-heading text-base font-bold text-paper mb-2">Male Character</h3><p className="text-faint-paper text-sm leading-relaxed">Harlequin is male (confirmed by VNDB). Some community members initially assumed otherwise due to the &quot;seductive rival&quot; description.</p></div>
          </div>
        </div>
      </section>

      {/* ═══ RELATIONSHIP ═══ */}
      <section id="relationship" className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}><span className="inline-block w-6 h-px" style={{ background: accent }} />RIVALRY ANALYSIS</div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">Harlequin&apos;s Relationship with Pierrot</h2>
          <div className="max-w-3xl space-y-4">
            <p className="text-faint-paper text-sm leading-relaxed">Harlequin and <Link href="/characters/pierrot" className="text-primary hover:underline">Pierrot</Link> are presented as the two poles of the game: Pierrot is quiet, watchful, and possessive, while Harlequin is loud, charming, and unpredictable. Both compete for the player&apos;s attention, and the game stages that competition from Day 1 onward.</p>
            <p className="text-faint-paper text-sm leading-relaxed">The conflict is not only about the player. The Columbina legend in Day 2 reveals that Harlequin killed Columbina, Pierrot&apos;s former partner — giving the rivalry a personal history that predates the player character. Whether the two genuinely hate each other or simply cannot coexist is left to interpretation; what is documented is the competition and its origin.</p>
            <div className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
              <div className="font-label text-[0.55rem] mb-2" style={{ color: accent }}>CROSS-REFERENCE</div>
              <p className="text-faint-paper text-sm leading-relaxed">See the <Link href="/characters/pierrot" className="text-primary hover:underline">Pierrot character guide</Link> for the other side of this rivalry, the <Link href="/endings" className="text-primary hover:underline">endings guide</Link> for how routes resolve, and the <Link href="/walkthroughs/harlequin-true-route" className="text-primary hover:underline">Harlequin route walkthrough</Link> for community-documented choices.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ COLUMBINA CONNECTION ═══ */}
      <section id="columbina" className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}><span className="inline-block w-6 h-px" style={{ background: accent }} />LORE CONNECTION</div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">The Columbina Connection</h2>
          <div className="max-w-3xl space-y-4">
            <p className="text-faint-paper text-sm leading-relaxed">The Columbina legend, presented in-game during Day 2, tells that Harlequin poisoned and ate <Link href="/characters/columbina" className="text-primary hover:underline">Columbina</Link>, Pierrot&apos;s former partner. This event is the origin of the Pierrot–Harlequin rivalry and reframes Harlequin&apos;s playful behavior in a much darker light.</p>
            <p className="text-faint-paper text-sm leading-relaxed">Because the player character resembles Columbina, the legend also shapes how both rivals treat the player — Pierrot through transferred attachment, Harlequin through competition. Details beyond what the legend states (motives, exact circumstances) are not confirmed in official material and remain community speculation.</p>
          </div>
        </div>
      </section>

      {/* ═══ COMMUNITY TIPS ═══ */}
      <section id="tips" className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}><span className="inline-block w-6 h-px" style={{ background: accent }} />COMMUNITY TIPS</div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-6">Tips for Exploring Harlequin&apos;s Story</h2>
          <div className="grid md:grid-cols-2 gap-3 max-w-3xl mb-6">
            {tips.map((step, i) => (
              <div key={i} className="archive-card flex items-start gap-3 py-3 px-4">
                <span className="font-label text-[0.5rem] shrink-0 mt-0.5" style={{ color: accent }}>{String(i + 1).padStart(2, "0")}</span>
                <span className="text-faint-paper text-sm">{step}</span>
              </div>
            ))}
          </div>
          <p className="text-dim-paper text-xs max-w-3xl">These are community play practices, not confirmed unlock mechanics. No verified choice-to-ending mapping exists for Harlequin yet. For documented steps, see the <Link href="/walkthroughs/harlequin-true-route" className="text-primary hover:underline">route walkthrough</Link>.</p>
        </div>
      </section>

      {/* ═══ THEORIES ═══ */}
      <section id="theories" className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}><span className="inline-block w-6 h-px" style={{ background: accent }} />COMMUNITY THEORIES</div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">Related Theories</h2>
          <div className="space-y-4">
            {theories.map((t, i) => (
              <div key={i} className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-heading text-lg font-bold text-paper">{t.title}</h3>
                  <span className={`font-label text-[0.5rem] px-2 py-0.5 ${t.status === "PARTIALLY VERIFIED" ? "text-amber-400 border border-amber-500/30 bg-amber-500/8" : "text-status-unverified border border-status-unverified/30 bg-status-unverified/8"}`}>{t.status}</span>
                </div>
                <p className="text-faint-paper text-sm leading-relaxed">{t.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-6">
            <Link href="/theories" className="font-label text-[0.55rem] text-primary hover:underline">VIEW ALL THEORIES →</Link>
          </div>
        </div>
      </section>

      {/* ═══ EVIDENCE MATRIX ═══ */}
      <section id="evidence" className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}><span className="inline-block w-6 h-px" style={{ background: accent }} />EVIDENCE MATRIX</div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">What Do We Actually Know?</h2>
          <EvidenceMatrix
            character="harlequin"
            accent={accent}
            rows={[
              { fact: "One of the two main characters, present since Day 1 of the v0.2 prototype", status: "VERIFIED", detail: "itch.io official page lists the v0.2 Prototype with Day 1 content; Harlequin appears from Day 1 alongside Pierrot. Source: itch-page. Checked 2026-09-18." },
              { fact: "Has tent-based scenes in Day 2", status: "VERIFIED", detail: "Day 2 officially released 2025-12-03 and this page documents Harlequin's Day 2 tent content. Checked 2026-09-18." },
              { fact: "Killed Columbina (poisoned and ate her), origin of the rivalry with Pierrot", status: "SUPPORTED", detail: "Presented in-game via the Columbina legend in Day 2 (released 2025-12-03); no developer statement beyond the game itself. Checked 2026-09-18." },
              { fact: "A planned Harlequin ending is listed on itch.io", status: "VERIFIED", detail: "itch.io \"What is planned?\" section lists a Harlequin ending; not yet implemented in the current build. Source: itch-page. Checked 2026-09-18." },
              { fact: "Male, 187cm, poisonous green eyes", status: "SUPPORTED", detail: "Physical details cited on this page (gender per VNDB listing, not an official developer source). Community reports; not independently verified against official material." },
              { fact: "The \"Missing\" ending is tied to Harlequin's route", status: "COMMUNITY", detail: "This site's walkthrough pages describe the association as a community observation; no official source confirms the link. Source: guide/community reports on this site." },
              { fact: "Replay awareness — the \"You again\" line and shifting dialogue on repeat playthroughs", status: "UNVERIFIED", detail: "Player reports only; whether the line is real in-game content or community fabrication has not been verified. Community reports." },
            ]}
          />
        </div>
      </section>

      {/* ═══ RELATED ═══ */}
      <section className="bg-void-black py-16 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-4" style={{ color: accent }}>RELATED FILES</div>
          <div className="flex flex-wrap gap-2">
            {[
              { l: "Pierrot Character Guide", h: "/characters/pierrot" },
              { l: "Columbina (Deceased)", h: "/characters/columbina" },
              { l: "All Endings", h: "/endings" },
              { l: "Theories", h: "/theories" },
              { l: "Harlequin Route Walkthrough", h: "/walkthroughs/harlequin-true-route" },
            ].map((lnk) => (
              <Link key={lnk.h} href={lnk.h} className="font-label text-[0.55rem] px-3 py-1.5 border border-dark-border text-faint-paper hover:border-circus-red hover:text-paper transition-colors">{lnk.l}</Link>
            ))}
          </div>
        </div>
      </section>

      <DecisionLinks
        accent={accent}
        links={[
          { label: "View Route Information", href: "/walkthroughs/harlequin-true-route", note: "Community walkthrough of Harlequin's route and the Missing ending context" },
          { label: "View Ending Status", href: "/guides/endings", note: "Confirmed vs planned endings across the game" },
          { label: "Related Walkthrough", href: "/walkthroughs/day-1", note: "Day 1 choices that lead to the \"Missing\" bad ending" },
          { label: "Submit Evidence", href: "/contribute", note: "Help us verify claims about this character" },
        ]}
      />

      {/* ═══ FAQ ═══ */}
      <section id="faq" className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}><span className="inline-block w-6 h-px" style={{ background: accent }} />FREQUENTLY ASKED</div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">Questions & Answers</h2>
          <div className="space-y-3">
            {faqData.map((f, i) => (
              <details key={i} className="group archive-card">
                <summary className="flex justify-between items-center cursor-pointer font-medium text-paper hover:text-circus-red transition-colors list-none">
                  <span className="pr-4">{f.question}</span>
                  <span className="font-label text-[0.55rem] text-faint-paper group-open:hidden shrink-0">[+]</span>
                  <span className="font-label text-[0.55rem] hidden group-open:inline shrink-0" style={{ color: accent }}>[−]</span>
                </summary>
                <div className="mt-4 text-faint-paper text-sm leading-relaxed border-t border-dark-border pt-4">{f.answer}</div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}
