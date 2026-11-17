"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ENDINGS_STATUS_SENTENCE } from "@/lib/site-facts";
import EvidenceMatrix from "@/components/character/EvidenceMatrix";
import DecisionLinks from "@/components/character/DecisionLinks";
import CharacterPageNav from "@/components/archive/CharacterPageNav";

const accent = "var(--ticket-taker)";

const charNavItems = [
  { label: "Who Is", href: "#who" },
  { label: "Appearances", href: "#appearances" },
  { label: "Mask", href: "#mask" },
  { label: "Personality", href: "#personality" },
  { label: "Connections", href: "#connections" },
  { label: "Endings", href: "#endings" },
  { label: "Theories", href: "#theories" },
  { label: "FAQ", href: "#faq" },
];

const appearanceTimeline = [
  {
    scene: "Day 1 — Circus Entrance",
    status: "COMMUNITY",
    text: "Players report an encounter with Ticket Taker at the circus entrance on Day 1. This has not been independently verified against the current game build, and no screenshot or reproducible evidence is publicly documented. Treat the entrance appearance as a player report, not an established fact.",
  },
  {
    scene: "Day 1 — The \"Missing\" Bad Ending Scene",
    status: "SUPPORTED",
    text: "The pre-Day-2 devlog says players \"probably remember them from the 'Missing' bad end\", placing Ticket Taker in the Day 1 bad ending that predates Day 2. Whether this is an on-screen appearance, dialogue, or a mention is not separately confirmed — and it is a different claim from the entrance encounter above.",
  },
  {
    scene: "Day 2 — Proper Introduction",
    status: "VERIFIED",
    text: "The official devlog \"Almost there!\" (Nov 2025) states the Day 2 update \"will properly introduce you to Ticket Taker, Jester, and the Doctor\". Day 2 released 2025-12-03. The extent of direct player interaction with Ticket Taker is not documented in official material.",
  },
  {
    scene: "Day 2 — Other Scenes",
    status: "COMMUNITY",
    text: "Players report additional Day 2 appearances, including mirror-related scenes (see The Ticket Taker's Mask below). Scene names, prerequisites, and trigger conditions are community reports and not fully documented.",
  },
];

const maskSections = [
  {
    title: "The Reported Mirror Scene",
    text: "Some players have reported a mirror-related scene in which the player character sees themselves wearing a mask matching Ticket Taker's. Key details — where and when the scene occurs, whether it can be reliably reproduced, and whether different game versions show it differently — remain unverified against the current build. No screenshot or video evidence is publicly documented on this archive.",
  },
  {
    title: "What Does the Mask Symbolize?",
    text: "Any symbolic reading is interpretation, not official setting. That said, masks are a recurring symbol across The Freak Circus — the Lore Archive documents the 'Masks Hide The Same Face' theory, the idea that every character's mask conceals the same underlying identity. If the mirror report is accurate, a player wearing Ticket Taker's mask would fit that theme uncomfortably well: the boundary between the audience and the circus dissolving. See the lore analysis for the full breakdown; treat all of it as theory unless the developer states otherwise.",
  },
];

const roleCards = [
  { title: "The Gatekeeper", text: "The gatekeeper archetype controls passage: who enters, who leaves, and on what terms. Ticket Taker's reported association with the circus entrance fits that archetype precisely — the character as threshold rather than participant. Whether the game intends this reading has not been confirmed." },
  { title: "The Silent Observer", text: "Reported appearances describe Ticket Taker watching rather than acting. Whether this observer behavior is consistent, scripted characterization — or players projecting a pattern onto brief encounters — cannot be confirmed without verified scene documentation." },
  { title: "A Figure Between Worlds", text: "Narratively, Ticket Taker would sit between the player and the circus itself: the first face of the world and, in the mirror report, literally the player's own face. This is an analysis of the character's narrative function, not an official role. It explains why the character draws theories without asserting any of them as fact." },
];

const connections = [
  {
    name: "Jester",
    href: "/characters/jester",
    linkLabel: "Jester character guide",
    observed: "The strongest theory pairing. Both are masked figures reported at the edges of other characters' scenes, and players cite overlapping dialogue patterns and mirrored narrative positions as evidence they are the same entity in different forms.",
    confirmed: "Both were properly introduced in the same Day 2 update, per the official devlog. Nothing else.",
    unknown: "Whether they share scenes, dialogue, visual design, or identity. No confirmed evidence supports or refutes the same-entity theory.",
  },
  {
    name: "The Doctor",
    href: "/characters/doctor",
    linkLabel: "The Doctor character guide",
    observed: "Both appear in Day 2 content, and some community reports place them in shared scenes. Claims about shared physical characteristics or vocal patterns circulate but are unverified.",
    confirmed: "Both were properly introduced in the same Day 2 update.",
    unknown: "Whether any direct interaction, dialogue, or narrative link exists between them. Shared Day 2 presence alone does not establish a relationship.",
  },
  {
    name: "The Circus Itself",
    href: "/lore",
    linkLabel: "The Freak Circus lore archive",
    observed: "Players associate Ticket Taker with the circus entrance — the boundary between the audience and the show. If accurate, the character embodies the threshold of the world itself.",
    confirmed: "Nothing beyond the Day 2 introduction. The entrance association is a community report.",
    unknown: "Whether Ticket Taker serves the circus, controls access to it, or simply haunts its edges. This is narrative-position analysis, not a confirmed relationship.",
  },
];

const routeStatus = [
  { label: "CHARACTER INTRODUCED", value: "Day 2 update (2025-12-03)" },
  { label: "KNOWN APPEARANCES", value: "Day 1 / Day 2 (details per evidence labels)" },
  { label: "DEDICATED PLAYABLE ROUTE", value: "Not confirmed" },
  { label: "DEDICATED ENDING", value: "Not confirmed" },
  { label: "CONFIRMED TICKET TAKER ENDING", value: "None" },
  { label: "FUTURE ROUTE", value: "No confirmed release information" },
];

const theoryLinks = [
  { title: "Is Ticket Taker the Same Entity as Jester?", tag: "THEORY", desc: "The shared-identity theory built from overlapping dialogue patterns and mirrored narrative positions. No official confirmation or conclusive in-game evidence exists either way." },
  { title: "Does Ticket Taker Know the Player Is Watching?", tag: "THEORY", desc: "Players read the character's boundary positioning and reported dialogue as meta-awareness — the gatekeeper who knows the gate is a screen. Interpretation, not confirmed." },
  { title: "Is Ticket Taker Connected to a Time Loop?", tag: "THEORY", desc: "Some players connect the mirror report and the character's recurring-threshold presence to repeated-cycle theories. The link is speculative even by community standards." },
];

function StatusBadge({ status }: { status: string }) {
  const verified = status === "VERIFIED";
  const supported = status === "SUPPORTED";
  const color = verified ? "var(--status-confirmed)" : supported ? "var(--status-likely)" : "var(--status-unverified)";
  return (
    <span className="font-label text-[0.5rem] px-2 py-0.5" style={{ color, border: `1px solid ${color}33`, background: `${color}0D` }}>{status}</span>
  );
}

export default function TicketTakerClient({ faqData }: { faqData: { question: string; answer: string }[] }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    setVisible(true);
  }, []);

  return (
    <article>
      {/* ═══ HERO ═══ */}
      <section id="profile" className="relative min-h-[60vh] flex items-end overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="/tickettaker-hero-new.webp" alt="" className="w-full h-full object-cover object-top opacity-45 img-cinematic animate-breathe" aria-hidden="true" />
          <div className="absolute inset-0 bg-gradient-to-r from-void-black via-void-black/60 to-void-black/15" />
          <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-void-black/25" />
          <div className="absolute inset-0 vhs-scanlines opacity-20" />
        </div>
        <div className="relative z-10 max-w-6xl mx-auto w-full px-4 md:px-12 pb-16 pt-32">
          <div className={`transition-all duration-1000 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
            <div className="font-label text-faint-paper text-[0.6rem] mb-4 flex items-center gap-3">
              <span className="inline-block w-8 h-px" style={{ background: accent }} />
              CASE FILE 06
            </div>
            <h1 className="font-archive text-6xl md:text-8xl lg:text-9xl leading-[0.85] mb-2" style={{ color: accent }}>TICKET TAKER</h1>
            <p className="font-label text-muted-paper text-sm tracking-[0.2em] mb-2">THE GATEKEEPER</p>
            <p className="font-label text-faint-paper text-[0.55rem] tracking-[0.2em] mb-8">THE FREAK CIRCUS · CHARACTER GUIDE</p>
            <div className="flex flex-wrap gap-3 mb-3">
              <span className="font-label text-[0.55rem] px-2.5 py-1 text-status-confirmed border border-status-confirmed/30 bg-status-confirmed/8">STATUS: INTRODUCED (DAY 2)</span>
              <span className="font-label text-[0.55rem] px-2.5 py-1 text-muted-paper border border-dark-border">ROUTE: NOT CONFIRMED</span>
            </div>
            <p className="font-label text-[0.55rem] text-faint-paper mb-8">NO DEDICATED ROUTE OR ENDING CONFIRMED</p>
          </div>
          <div className={`grid grid-cols-2 md:grid-cols-4 gap-px bg-dark-border max-w-2xl transition-all duration-1000 delay-300 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
            {[
              { label: "ROLE", value: "Gatekeeper" },
              { label: "NARRATIVE POSITION", value: "Boundary" },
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
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-6">Who Is Ticket Taker in The Freak Circus?</h2>
            <div className="archive-card mb-6" style={{ borderLeft: `3px solid ${accent}` }}>
              <div className="font-label text-[0.55rem] mb-2" style={{ color: accent }}>QUICK ANSWER</div>
              <p className="text-faint-paper text-sm leading-relaxed">
                <strong className="text-paper">Ticket Taker</strong> is a mysterious figure associated with the entrance to The Freak Circus. Often described as a gatekeeper, the character has attracted attention because of reported appearances involving the circus entrance and a mysterious mask. The character&apos;s full narrative role, dedicated route, and ending status remain unconfirmed.
              </p>
            </div>
            <p className="text-faint-paper text-sm leading-relaxed mb-4">Ticket Taker was properly introduced with the Day 2 update (December 2025), alongside <Link href="/characters/jester" className="text-primary hover:underline">Jester</Link> and <Link href="/characters/doctor" className="text-primary hover:underline">The Doctor</Link>, per the developer&apos;s own devlog — which also places the character in the Day 1 &quot;Missing&quot; bad ending. Players additionally report an encounter at the circus entrance and a mirror scene involving the character&apos;s mask, but both remain unverified reports.</p>
            <p className="text-faint-paper text-sm leading-relaxed">That combination — a documented Day 2 introduction plus intriguing, unconfirmed reports — is why Ticket Taker draws more identity theories than almost any other character in the game. This page separates the two carefully: confirmed facts carry evidence labels, and everything else is marked as community report or theory.</p>
          </div>
          <div className="md:col-span-2">
            <div className="relative overflow-hidden">
              <img src="/tickettaker-hero-new.webp" alt="Ticket Taker character portrait from The Freak Circus" className="w-full object-cover img-cinematic" />
              <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-transparent opacity-60" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <div className="font-label text-[0.5rem] text-faint-paper">SUBJECT PORTRAIT</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ APPEARANCES ═══ */}
      <section id="appearances" className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            APPEARANCE LOG
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-3">Where Does Ticket Taker Appear?</h2>
          <p className="text-faint-paper text-sm mb-8 max-w-2xl">Four claims, four different evidence levels. Note in particular that the reported Day 1 entrance encounter and the Day 1 &quot;Missing&quot; ending are separate claims with separate sourcing — they should not be merged into one &quot;Day 1 appearance&quot;.</p>
          <div className="space-y-4 max-w-3xl">
            {appearanceTimeline.map((a, i) => (
              <div key={i} className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
                <div className="flex items-center gap-3 mb-3">
                  <h3 className="font-heading text-base font-bold text-paper">{a.scene}</h3>
                  <StatusBadge status={a.status} />
                </div>
                <p className="text-faint-paper text-sm leading-relaxed">{a.text}</p>
              </div>
            ))}
          </div>
          <p className="text-dim-paper text-xs mt-6 max-w-3xl">No verified step-by-step trigger method exists for any specific hidden Ticket Taker scene. For documented Day 1–2 progression, see the <Link href="/walkthroughs/day-1" className="text-primary hover:underline">Day 1 walkthrough</Link> and <Link href="/walkthroughs/day-2" className="text-primary hover:underline">Day 2 walkthrough</Link>.</p>
        </div>
      </section>

      {/* ═══ MASK ═══ */}
      <section id="mask" className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            SIGNATURE ELEMENT
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-3">The Ticket Taker&apos;s Mask</h2>
          <p className="text-faint-paper text-sm mb-8 max-w-2xl">The mask is Ticket Taker&apos;s most distinctive feature and the subject of the page&apos;s most-discussed player report. Both the scene itself and its meaning are treated with strict evidence discipline.</p>
          <div className="grid md:grid-cols-2 gap-4 max-w-4xl">
            {maskSections.map((m, i) => (
              <div key={i} className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
                <h3 className="font-heading text-lg font-bold text-paper mb-2">{m.title}</h3>
                <p className="text-faint-paper text-sm leading-relaxed">{m.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ PERSONALITY ═══ */}
      <section id="personality" className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}>
            <span className="inline-block w-6 h-px" style={{ background: accent }} />
            BEHAVIORAL ANALYSIS
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">Personality and Narrative Role</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {roleCards.map((c, i) => (
              <div key={i} className="archive-card">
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
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-3">Ticket Taker and Other Characters</h2>
          <p className="text-faint-paper text-sm mb-8 max-w-2xl">Each connection split into what players have observed, what is actually confirmed, and what remains unknown.</p>
          <div className="grid md:grid-cols-3 gap-4">
            {connections.map((c, i) => (
              <div key={i} className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
                <h3 className="font-heading text-lg font-bold text-paper mb-3">Ticket Taker and {c.name}</h3>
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
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">Ticket Taker&apos;s Route and Endings</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-dark-border max-w-3xl mb-6">
            {routeStatus.map((item) => (
              <div key={item.label} className="bg-void-black p-4">
                <div className="font-label text-[0.5rem] text-faint-paper mb-1">{item.label}</div>
                <div className="text-paper text-sm font-medium">{item.value}</div>
              </div>
            ))}
          </div>
          <p className="text-faint-paper text-sm max-w-3xl mb-3">{ENDINGS_STATUS_SENTENCE}</p>
          <p className="text-faint-paper text-sm max-w-3xl mb-3">No dedicated Ticket Taker route or ending has been confirmed in the current documented game content. The character&apos;s future story development remains unknown.</p>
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
            character="ticket-taker"
            accent={accent}
            rows={[
              { fact: "Properly introduced in the Day 2 update (released 2025-12-03)", status: "VERIFIED", detail: "Official devlog \"Almost there!\" (Nov 2025): \"this update will properly introduce you to Ticket Taker, Jester, and the Doctor\". Day 2 release date per site facts. Sources: devlog-almost-there, site-facts. Checked 2026-09-18." },
              { fact: "Appears in the Day 1 \"Missing\" bad ending scene", status: "SUPPORTED", detail: "Same devlog references players \"probably remembering\" Ticket Taker from the Missing bad end; the Missing ending is the one confirmed Day 1 ending per two independent Day 1 walkthroughs. Whether the appearance is on-screen, dialogue, or a mention is not separately confirmed. Checked 2026-09-18." },
              { fact: "No confirmed ending tied to a dedicated Ticket Taker route", status: "VERIFIED", detail: "itch.io \"Current Features\" lists exactly 1 bad ending in v0.2; site-wide ending status is 1 confirmed (\"Missing\", Day 1) + 4 planned. No Ticket Taker route ending is implemented. Source: itch-page. Checked 2026-09-18." },
              { fact: "Encountered at the circus entrance and in mirror-related scenes", status: "COMMUNITY", detail: "Player reports only. Not independently verified against the current game build; no publicly documented screenshot or video evidence; not addressed by the developer. Community reports." },
              { fact: "Shared identity or deeper connection with Jester or The Doctor", status: "THEORY", detail: "Community speculation. No official statement exists either way." },
              { fact: "Meta-awareness of the player or game structure", status: "THEORY", detail: "Interpretive speculation based on the character's boundary positioning. No official statement exists either way." },
              { fact: "Whether Ticket Taker has a dedicated route at all", status: "UNKNOWN", detail: "No official source confirms or denies a dedicated route in the current build. Checked 2026-09-18." },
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
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-3">Fan Theories About Ticket Taker</h2>
          <p className="text-faint-paper text-sm mb-8 max-w-2xl">The three theories players actually debate. Each is a lens for interpreting reports — not confirmed story content.</p>
          <div className="grid md:grid-cols-3 gap-4">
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
              { l: "Jester Character Guide", h: "/characters/jester" },
              { l: "The Doctor Character Guide", h: "/characters/doctor" },
              { l: "Harlequin Character Profile", h: "/characters/harlequin" },
              { l: "Pierrot Character Guide", h: "/characters/pierrot" },
              { l: "All The Freak Circus Characters", h: "/characters" },
              { l: "The Freak Circus Day 1 Walkthrough", h: "/walkthroughs/day-1" },
              { l: "The Freak Circus Day 2 Walkthrough", h: "/walkthroughs/day-2" },
              { l: "The Freak Circus Endings Guide", h: "/endings" },
              { l: "The Freak Circus Lore Archive", h: "/lore" },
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
          { label: "View Route Information", href: "/walkthroughs/day-2", note: "Day 2 content where Ticket Taker is properly introduced" },
          { label: "Day 1 Walkthrough", href: "/walkthroughs/day-1", note: "The \"Missing\" bad ending context" },
          { label: "View Ending Status", href: "/guides/endings", note: "Confirmed vs planned endings across the game" },
          { label: "Submit Evidence", href: "/contribute", note: "Help us verify claims about this character — the entrance and mirror reports especially need it" },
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
