"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ENDINGS_STATUS_SENTENCE } from "@/lib/site-facts";
import EvidenceMatrix from "@/components/character/EvidenceMatrix";
import DecisionLinks from "@/components/character/DecisionLinks";
import CharacterPageNav from "@/components/archive/CharacterPageNav";

const accent = "var(--jester)";

const charNavItems = [
  { label: "Who Is", href: "#who" },
  { label: "Scenes", href: "#scenes" },
  { label: "Personality", href: "#personality" },
  { label: "Story Role", href: "#role" },
  { label: "Connections", href: "#connections" },
  { label: "Endings", href: "#endings" },
  { label: "Theories", href: "#theories" },
  { label: "FAQ", href: "#faq" },
];

const confirmedScenes = [
  {
    scene: "Day 1 — The \"Missing\" Bad End",
    status: "SUPPORTED",
    text: "The pre-Day-2 devlog says players \"probably remember them from the 'Missing' bad end\", which places Jester in the Day 1 bad ending that predates the Day 2 release. Whether this is an on-screen appearance, dialogue, or a mention has not been separately confirmed.",
  },
  {
    scene: "Day 2 — Proper Introduction",
    status: "VERIFIED",
    text: "The official devlog \"Almost there!\" (Nov 2025) states the Day 2 update \"will properly introduce you to Ticket Taker, Jester, and the Doctor\". Day 2 released 2025-12-03. The extent of direct player interaction with Jester in Day 2 is not documented in official material.",
  },
];

const communitySightings = [
  { scene: "Mirror Hall reflections", detail: "Players report Jester appearing in reflections in the Mirror Hall on Day 2." },
  { scene: "Peripheral appearances", detail: "Reports of Jester at the edges of scenes, watching rather than participating." },
  { scene: "Purple tent puppet show", detail: "A reported puppet show scene said to reveal elements of Columbina's backstory." },
  { scene: "UI text corruption", detail: "Reports of interface text corruption while Jester is on screen." },
];

const sightingRows = [
  { scene: "Day 1 \"Missing\" scene", status: "SUPPORTED", note: "Devlog basis; verify on-screen vs. mention" },
  { scene: "Day 2 Mirror Hall", status: "COMMUNITY", note: "Not independently verified" },
  { scene: "Purple tent puppet show", status: "COMMUNITY", note: "Content of the scene unverified" },
  { scene: "UI text corruption", status: "COMMUNITY", note: "Link to Jester unverified" },
];

const personalityCards = [
  { title: "The Trickster Persona", text: "Jester's defining quality is performance: lines arrive as jokes, tests, or riddles, and the player is never told which. This aligns with the classic trickster archetype — a figure who unsettles by refusing to be pinned down. Whether the persona conceals a concrete agenda is exactly what the community debates." },
  { title: "Cryptic Communication", text: "Reported dialogue relies on double meanings and ambiguous address — lines that can read as commentary on the scene, the player, or the game itself. Because transcripts are community-sourced, treat any quoted line as a report until verified against the current build." },
  { title: "Observer or Manipulator?", text: "The two dominant readings: Jester watches the story from the edges (observer), or Jester stages what others experience (manipulator). Both are interpretations of the same reported behavior. No official statement supports either one, and this page treats neither as fact." },
];

const rolePoints = [
  { title: "Does Jester drive main story events?", text: "No confirmed evidence. The documented events of Day 1–2 (the Missing ending, the Pierrot–Harlequin rivalry, the Columbina legend) proceed without a confirmed Jester role." },
  { title: "How is Jester's presence different?", text: "Main characters have routes, endings, and defined relationships. Jester's appearances are reported as brief and peripheral — commentary at the edges of other characters' scenes rather than a storyline of his own." },
  { title: "Does Jester's dialogue contain plot clues?", text: "Players interpret certain lines as foreshadowing or meta-commentary, but no clue has been officially confirmed as such. Until a prediction is verified against a released update, these remain readings, not lore." },
  { title: "Could Jester have a standalone storyline?", text: "Possible in principle, but there is no official announcement of a Jester route or ending, and none of the four planned endings listed on itch.io belongs to Jester." },
];

const connections = [
  {
    name: "Ticket Taker",
    href: "/characters/ticket-taker",
    linkLabel: "Ticket Taker character guide",
    observed: "Both appear at the edges of other characters' routes, and a faction of players argues they are the same entity in different forms, citing overlapping dialogue patterns.",
    confirmed: "Both were properly introduced in the same Day 2 update per the official devlog.",
    unknown: "Whether they share identity, scenes, or dialogue is unverified; no official confirmation exists either way.",
  },
  {
    name: "The Doctor",
    href: "/characters/doctor",
    linkLabel: "The Doctor character guide",
    observed: "Some community reports place Jester and The Doctor in shared Day 2 scenes.",
    confirmed: "Both were properly introduced in the same Day 2 update.",
    unknown: "No reproducible direct interaction between them has been documented.",
  },
  {
    name: "Columbina",
    href: "/characters/columbina",
    linkLabel: "Columbina character guide",
    observed: "The reported purple-tent puppet show is said to reveal elements of Columbina's backstory.",
    confirmed: "Columbina's story is presented in-game via the Day 2 legend; Jester's role in delivering it is community-reported only.",
    unknown: "Whether Jester has any narrative connection to Columbina beyond that reported scene is unverified.",
  },
  {
    name: "Harlequin",
    href: "/characters/harlequin",
    linkLabel: "Harlequin character profile",
    observed: "Community speculation ranges from Jester being feared by Harlequin to the two cooperating behind the scenes.",
    confirmed: "Nothing. No confirmed Jester–Harlequin interaction exists in official material.",
    unknown: "Whether there is fear, deference, rivalry, or no special dynamic at all.",
  },
];

const routeStatus = [
  { label: "CHARACTER INTRODUCED", value: "Day 2 update (2025-12-03)" },
  { label: "DEDICATED PLAYABLE ROUTE", value: "Not confirmed" },
  { label: "DEDICATED ENDING", value: "Not confirmed" },
  { label: "CONFIRMED JESTER ENDING", value: "None" },
  { label: "FUTURE ROUTE", value: "Official announcement required" },
];

const theoryLinks = [
  { title: "Is Jester the Circus's Mastermind?", tag: "THEORY", desc: "The idea that Jester stages the events other characters live through. Driven by Jester's peripheral, commentary-style appearances; no official support." },
  { title: "Is Jester Aware of the Time Loop?", tag: "THEORY", desc: "Reported lines like 'again?' are read as loop awareness. Like Pierrot's replay awareness, this is unverified interpretation." },
  { title: "Does Jester Break the Fourth Wall?", tag: "THEORY", desc: "Some lines appear to address the player rather than the protagonist. Whether this is meta-awareness or the trickster persona is debated." },
  { title: "Is Jester Connected to Ticket Taker?", tag: "THEORY", desc: "Shared identity theories built from overlapping dialogue patterns and mirrored narrative positions. No confirmation either way." },
];

function SightingBadge({ status }: { status: string }) {
  const verified = status === "VERIFIED";
  const supported = status === "SUPPORTED";
  const color = verified ? "var(--status-confirmed)" : supported ? "var(--status-likely)" : "var(--status-unverified)";
  return (
    <span className="font-label text-[0.5rem] px-2 py-0.5" style={{ color, border: `1px solid ${color}33`, background: `${color}0D` }}>{status}</span>
  );
}

export default function JesterClient({ faqData }: { faqData: { question: string; answer: string }[] }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    setVisible(true);
  }, []);

  return (
    <article>
      {/* ═══ HERO ═══ */}
      <section id="profile" className="relative min-h-[60vh] flex items-end overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="/jester-hero-new.webp" alt="" className="w-full h-full object-cover object-top opacity-45 img-cinematic animate-breathe" aria-hidden="true" />
          <div className="absolute inset-0 bg-gradient-to-r from-void-black via-void-black/60 to-void-black/15" />
          <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-void-black/25" />
          <div className="absolute inset-0 vhs-scanlines opacity-20" />
        </div>
        <div className="relative z-10 max-w-6xl mx-auto w-full px-4 md:px-12 pb-16 pt-32">
          <div className={`transition-all duration-1000 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
            <div className="font-label text-faint-paper text-[0.6rem] mb-4 flex items-center gap-3">
              <span className="inline-block w-8 h-px" style={{ background: accent }} />
              CASE FILE 05
            </div>
            <h1 className="font-archive text-6xl md:text-8xl lg:text-9xl leading-[0.85] mb-2" style={{ color: accent }}>JESTER</h1>
            <p className="font-label text-muted-paper text-sm tracking-[0.2em] mb-2">THE TRICKSTER</p>
            <p className="font-label text-faint-paper text-[0.55rem] tracking-[0.2em] mb-8">THE FREAK CIRCUS · CHARACTER GUIDE</p>
            <div className="flex flex-wrap gap-3 mb-3">
              <span className="font-label text-[0.55rem] px-2.5 py-1 text-status-confirmed border border-status-confirmed/30 bg-status-confirmed/8">STATUS: INTRODUCED (DAY 2)</span>
              <span className="font-label text-[0.55rem] px-2.5 py-1 text-muted-paper border border-dark-border">ROUTE: NOT CONFIRMED</span>
            </div>
            <p className="font-label text-[0.55rem] text-faint-paper mb-8">NO DEDICATED ROUTE OR ENDING CONFIRMED</p>
          </div>
          <div className={`grid grid-cols-2 md:grid-cols-4 gap-px bg-dark-border max-w-2xl transition-all duration-1000 delay-300 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
            {[
              { label: "ROLE", value: "Trickster" },
              { label: "PRESENCE", value: "Peripheral" },
              { label: "DEDICATED ROUTE", value: "Not confirmed" },
              { label: "DEDICATED ENDING", value: "Not confirmed" },
            ].map((i) => (
              <div key={i.label} className="bg-void-black p-4">
                <div className="font-label text-[0.5rem] text-faint-paper mb-1">{i.label}</div>
                <div className="text-paper text-sm font-medium">{i.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CharacterPageNav items={charNavItems} accentColor={accent} />

      {/* ═══ WHO IS ═══ */}
      <section id="who" className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto grid md:grid-cols-5 gap-8 md:gap-12">
          <div className="md:col-span-3">
            <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
              <span className="inline-block w-6 h-px" style={{ background: accent }} />
              SUBJECT ANALYSIS
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-6">Who Is Jester in The Freak Circus?</h2>
            <div className="archive-card mb-6" style={{ borderLeft: `3px solid ${accent}` }}>
              <div className="font-label text-[0.55rem] mb-2" style={{ color: accent }}>QUICK ANSWER</div>
              <p className="text-faint-paper text-sm leading-relaxed">
                <strong className="text-paper">Jester</strong> is the trickster of The Freak Circus — a masked figure who works from the edges of the story, commenting on events rather than driving them. Jester was properly introduced with the Day 2 update (December 2025) and has no confirmed route, ending, or official visual description.
              </p>
            </div>
            <p className="text-faint-paper text-sm leading-relaxed mb-4">Where <Link href="/characters/pierrot" className="text-primary hover:underline">Pierrot</Link> and <Link href="/characters/harlequin" className="text-primary hover:underline">Harlequin</Link> occupy defined routes with confirmed endings, Jester is positioned outside the route structure: appearing briefly in other characters' scenes, delivering lines dense with double meanings, and vanishing before direct engagement. That positioning — plus reported dialogue that seems to wink at the player — is what fuels most Jester theories.</p>
            <p className="text-faint-paper text-sm leading-relaxed">What is confirmed is narrow and worth stating plainly: Jester appears in the Day 1 &quot;Missing&quot; bad ending (per the developer's devlog) and is properly introduced in Day 2. Everything else about Jester's identity, appearance, and agenda is community report or theory, labeled as such throughout this page.</p>
          </div>
          <div className="md:col-span-2">
            <div className="relative overflow-hidden">
              <img src="/jester-hero-new.webp" alt="Jester character in The Freak Circus" className="w-full object-cover img-cinematic" />
              <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-transparent opacity-60" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <div className="font-label text-[0.5rem] text-faint-paper">SUBJECT PORTRAIT</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ APPEARANCE & SCENES ═══ */}
      <section id="scenes" className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            APPEARANCE LOG
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-3">Jester&apos;s Appearance and Known Scenes</h2>
          <p className="text-faint-paper text-sm mb-8 max-w-2xl">Jester&apos;s documented appearances are few. Below, confirmed appearances are separated from community-reported sightings — the two are not interchangeable, and none of the reported Day 2 scene details have been independently verified against the current build.</p>

          <h3 className="font-heading text-lg font-bold text-paper mb-4">Confirmed Appearances</h3>
          <div className="space-y-4 max-w-3xl mb-10">
            {confirmedScenes.map((s, i) => (
              <div key={i} className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
                <div className="flex items-center gap-3 mb-3">
                  <h4 className="font-heading text-base font-bold text-paper">{s.scene}</h4>
                  <SightingBadge status={s.status} />
                </div>
                <p className="text-faint-paper text-sm leading-relaxed">{s.text}</p>
              </div>
            ))}
          </div>

          <h3 className="font-heading text-lg font-bold text-paper mb-4">Community-Reported Sightings</h3>
          <div className="grid md:grid-cols-2 gap-4 max-w-3xl mb-8">
            {communitySightings.map((s, i) => (
              <div key={i} className="archive-card" style={{ borderLeft: "3px solid var(--status-unverified)" }}>
                <div className="flex items-center gap-3 mb-3">
                  <h4 className="font-heading text-base font-bold text-paper">{s.scene}</h4>
                  <SightingBadge status="COMMUNITY" />
                </div>
                <p className="text-faint-paper text-sm leading-relaxed">{s.detail}</p>
              </div>
            ))}
          </div>

          <h3 className="font-heading text-lg font-bold text-paper mb-4">Sighting Evidence Table</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-dark-border max-w-3xl mb-6">
            {sightingRows.map((r) => (
              <div key={r.scene} className="bg-void-black p-4">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-paper text-sm font-medium">{r.scene}</span>
                  <SightingBadge status={r.status} />
                </div>
                <div className="font-label text-[0.5rem] text-faint-paper">{r.note}</div>
              </div>
            ))}
          </div>
          <p className="text-dim-paper text-xs max-w-3xl">No verified step-by-step method exists for triggering any specific hidden Jester scene. For documented Day 1–2 progression, see the <Link href="/walkthroughs/day-1" className="text-primary hover:underline">Day 1 walkthrough</Link> and <Link href="/walkthroughs/day-2" className="text-primary hover:underline">Day 2 walkthrough</Link>.</p>
        </div>
      </section>

      {/* ═══ PERSONALITY ═══ */}
      <section id="personality" className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            BEHAVIORAL ANALYSIS
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">Personality and Character Analysis</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {personalityCards.map((c, i) => (
              <div key={i} className="archive-card">
                <h3 className="font-heading text-base font-bold text-paper mb-2">{c.title}</h3>
                <p className="text-faint-paper text-sm leading-relaxed">{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ STORY ROLE ═══ */}
      <section id="role" className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            NARRATIVE POSITION
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">Jester&apos;s Role in the Story</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {rolePoints.map((c, i) => (
              <div key={i} className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
                <h3 className="font-heading text-base font-bold text-paper mb-2">{c.title}</h3>
                <p className="text-faint-paper text-sm leading-relaxed">{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ CONNECTIONS ═══ */}
      <section id="connections" className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            CONNECTION ANALYSIS
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-3">Jester&apos;s Connections to Other Characters</h2>
          <p className="text-faint-paper text-sm mb-8 max-w-2xl">Each connection is split into what players have observed, what is actually confirmed, and what remains unknown.</p>
          <div className="grid md:grid-cols-2 gap-4">
            {connections.map((c, i) => (
              <div key={i} className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
                <h3 className="font-heading text-lg font-bold text-paper mb-3">Jester and {c.name}</h3>
                <div className="space-y-3 text-faint-paper text-sm leading-relaxed">
                  <div><span className="font-label text-[0.5rem] text-muted-paper block mb-1">WHAT PLAYERS HAVE OBSERVED</span>{c.observed}</div>
                  <div><span className="font-label text-[0.5rem] block mb-1" style={{ color: accent }}>WHAT IS CONFIRMED</span>{c.confirmed}</div>
                  <div><span className="font-label text-[0.5rem] text-status-unverified block mb-1">WHAT REMAINS UNKNOWN</span>{c.unknown}</div>
                </div>
                <div className="mt-4">
                  <Link href={c.href} className="font-label text-[0.55rem] text-primary hover:underline">{c.linkLabel} →</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ ROUTE & ENDINGS ═══ */}
      <section id="endings" className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            ROUTE &amp; ENDING STATUS
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">Jester&apos;s Route and Endings</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-dark-border max-w-3xl mb-6">
            {routeStatus.map((item) => (
              <div key={item.label} className="bg-void-black p-4">
                <div className="font-label text-[0.5rem] text-faint-paper mb-1">{item.label}</div>
                <div className="text-paper text-sm font-medium">{item.value}</div>
              </div>
            ))}
          </div>
          <p className="text-faint-paper text-sm max-w-3xl mb-3">{ENDINGS_STATUS_SENTENCE} None of the planned endings is attributed to Jester, and no official announcement of a Jester route exists.</p>
          <p className="text-dim-paper text-xs max-w-3xl">Status labels used on this page: <strong className="text-faint-paper">Confirmed in current build</strong> · <strong className="text-faint-paper">Planned by developer</strong> · <strong className="text-faint-paper">Community reported</strong> · <strong className="text-faint-paper">Unverified theory</strong>. Source: itch.io (garula.itch.io/the-freak-circus).</p>
        </div>
      </section>

      {/* ═══ EVIDENCE MATRIX ═══ */}
      <section id="evidence" className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            EVIDENCE MATRIX
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">What Do We Actually Know?</h2>
          <EvidenceMatrix
            character="jester"
            accent={accent}
            rows={[
              { fact: "Properly introduced in the Day 2 update", status: "VERIFIED", detail: "Official devlog \"Almost there!\" (Nov 2025): \"this update will properly introduce you to Ticket Taker, Jester, and the Doctor\". Day 2 released 2025-12-03. Note: the devlog does not describe Jester as interactable. Checked 2026-09-18." },
              { fact: "Appears in the Day 1 \"Missing\" bad end", status: "SUPPORTED", detail: "Same devlog: players \"probably remember them from the 'Missing' bad end\"; the Missing ending predates Day 2 per two independent Day 1 walkthroughs. Whether the appearance is on-screen, dialogue, or a mention is not separately confirmed. Checked 2026-09-18." },
              { fact: "No confirmed ending or dedicated route", status: "VERIFIED", detail: "itch.io \"Current Features\" lists exactly 1 bad ending (the Day 1 \"Missing\" ending) and 4 planned endings, none attributed to Jester. Checked 2026-09-18." },
              { fact: "Community-reported Day 2 sightings (Mirror Hall reflections, purple tent puppet show, UI text corruption)", status: "COMMUNITY", detail: "Multiple independent player reports, but not verified against the current game build. Community reports." },
              { fact: "Jester may be the circus's central orchestrator or aware of repeated cycles", status: "THEORY", detail: "Interpretive speculation from cryptic, community-sourced dialogue; no official statement exists either way." },
            ]}
          />
        </div>
      </section>

      {/* ═══ FAN THEORIES ═══ */}
      <section id="theories" className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            COMMUNITY THEORIES
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-3">Fan Theories About Jester</h2>
          <p className="text-faint-paper text-sm mb-8 max-w-2xl">The four theories players actually debate. Each is a lens for interpreting reported evidence — not a confirmed part of the story.</p>
          <div className="grid md:grid-cols-2 gap-4">
            {theoryLinks.map((t, i) => (
              <div key={i} className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
                <div className="flex items-center gap-3 mb-3">
                  <h3 className="font-heading text-base font-bold text-paper">{t.title}</h3>
                  <span className="font-label text-[0.5rem] px-2 py-0.5 border border-status-unverified/30 text-status-unverified bg-status-unverified/8">{t.tag}</span>
                </div>
                <p className="text-faint-paper text-sm leading-relaxed">{t.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-6">
            <Link href="/theories" className="font-label text-[0.55rem] text-primary hover:underline">THE FREAK CIRCUS FAN THEORIES — VIEW ALL →</Link>
          </div>
        </div>
      </section>

      {/* ═══ RELATED ═══ */}
      <section className="bg-archive-black py-16 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-4" style={{ color: accent }}>RELATED FILES</div>
          <div className="flex flex-wrap gap-2">
            {[
              { l: "The Freak Circus Characters", h: "/characters" },
              { l: "Ticket Taker Character Guide", h: "/characters/ticket-taker" },
              { l: "The Doctor Character Guide", h: "/characters/doctor" },
              { l: "The Freak Circus Day 2 Walkthrough", h: "/walkthroughs/day-2" },
              { l: "The Freak Circus Endings Guide", h: "/endings" },
              { l: "The Freak Circus Lore & Symbols", h: "/lore" },
              { l: "The Freak Circus Fan Theories", h: "/theories" },
            ].map((lnk) => (
              <Link key={lnk.h} href={lnk.h} className="font-label text-[0.55rem] px-3 py-1.5 border border-dark-border text-faint-paper hover:border-circus-red hover:text-paper transition-colors">{lnk.l}</Link>
            ))}
          </div>
        </div>
      </section>

      <DecisionLinks
        accent={accent}
        links={[
          { label: "View Route Information", href: "/walkthroughs/day-2", note: "Day 2 content where Jester is properly introduced" },
          { label: "View Ending Status", href: "/guides/endings", note: "Confirmed vs planned endings across the game" },
          { label: "Day 1 Walkthrough", href: "/walkthroughs/day-1", note: "The \"Missing\" bad ending where Jester first appears" },
          { label: "Submit Evidence", href: "/contribute", note: "Help us verify claims about this character" },
        ]}
      />

      {/* ═══ FAQ ═══ */}
      <section id="faq" className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            FREQUENTLY ASKED
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">Questions &amp; Answers</h2>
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
