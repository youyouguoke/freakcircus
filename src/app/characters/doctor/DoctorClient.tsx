"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ENDINGS_STATUS_SENTENCE } from "@/lib/site-facts";
import EvidenceMatrix from "@/components/character/EvidenceMatrix";
import DecisionLinks from "@/components/character/DecisionLinks";
import CharacterPageNav from "@/components/archive/CharacterPageNav";

const accent = "var(--doctor)";

const charNavItems = [
  { label: "Who Is", href: "#who" },
  { label: "Appearances", href: "#appearances" },
  { label: "Story Role", href: "#role" },
  { label: "Personality", href: "#personality" },
  { label: "Relationships", href: "#relationships" },
  { label: "Endings", href: "#endings" },
  { label: "Theories", href: "#theories" },
  { label: "FAQ", href: "#faq" },
];

const profile = {
  role: "THE PHYSICIAN", status: "INTRODUCED", appearsIn: "DAY 1 / DAY 2",
};

const appearances = [
  {
    day: "Day 1 — The \"Missing\" Ending Scene",
    status: "SUPPORTED",
    statusColor: "var(--status-likely)",
    text: "The developer's devlog references players remembering The Doctor \"from the Missing bad end\", and the Missing ending predates the Day 2 release. His presence in this scene does not make Missing his ending — \"Missing\" is a Day 1 bad ending associated with Harlequin's route in community playthroughs.",
  },
  {
    day: "Day 2 — Tent-Based Story Content",
    status: "VERIFIED",
    statusColor: "var(--status-confirmed)",
    text: "The Day 2 update \"will properly introduce you to ... the Doctor\" per the official devlog \"Almost there!\" (Nov 2025). He appears in tent-based scenes alongside Jester and Ticket Taker. Specific scene names, prerequisites, and trigger conditions are not fully documented.",
  },
];

const roleCards = [
  { title: "The Physician", text: "A circus doctor is an inherently uncanny figure: medicine implies care, but in a horror circus the clinical role reads as cold procedure. The Doctor's profession is confirmed; how much of his behavior is performance versus genuine medical function is not documented." },
  { title: "The Observer", text: "Much of The Doctor's screen presence involves watching rather than acting. Whether this observer positioning is intentional characterization with text support, or a community reading layered on top, has not been confirmed by any official statement." },
  { title: "Narrative Significance", text: "There is no confirmed evidence that The Doctor drives the main mystery. What is documented: he is properly introduced in Day 2, appears in the Day 1 Missing scene, and his dialogue unsettles players. Everything beyond that is speculation." },
];

const personalityTraits = [
  { title: "Clinical and Detached", text: "The Doctor presents as detached and clinical in his interactions — precise, unemotional, professional. This is his most consistently reported behavior across playthroughs, and the trait the community fixates on." },
  { title: "An Unsettling Presence", text: "The unease around The Doctor comes less from anything he does and more from who he is: a physician inside a nightmare circus, calm where panic would be natural. The horror is atmospheric — the game never confirms whether the calm conceals something worse." },
  { title: "Observer or Participant?", text: "Players disagree on whether The Doctor merely watches the story or shapes it. Some read his dialogue as foreshadowing or meta-commentary; others see a standard supporting role. No developer statement settles the question, so both readings remain interpretation." },
];

const routeStatus = [
  { label: "CHARACTER APPEARANCES", value: "Day 1 / Day 2" },
  { label: "DEDICATED PLAYABLE ROUTE", value: "Not confirmed" },
  { label: "DEDICATED DOCTOR ENDING", value: "Not confirmed" },
  { label: "CONFIRMED ENDING ASSOCIATED WITH DOCTOR", value: "None" },
  { label: "FUTURE ROUTE", value: "Not confirmed" },
];

const relationships = [
  { title: "The Doctor and Ticket Taker", text: "Both characters appear in Day 2 tent-based content, which is the entire documented basis of their connection. Whether they share scenes, dialogue, or a deeper narrative link is unverified community speculation. See the Ticket Taker character guide for the other side.", href: "/characters/ticket-taker", linkLabel: "Ticket Taker character guide" },
  { title: "The Doctor and Jester", text: "Jester and The Doctor were both added with the Day 2 update and appear in Day 2 scenes. No confirmed interaction between them exists in official material.", href: "/characters/jester", linkLabel: "Jester character guide" },
  { title: "The Doctor and the Main Cast", text: "The Doctor appears in the Day 1 \"Missing\" ending scene — the same bad ending the community associates with Harlequin's route — but no confirmed relationship with Pierrot or Harlequin is documented beyond shared scenes.", href: "/characters/harlequin", linkLabel: "Harlequin character guide" },
];

export default function DoctorClient({ faqData }: { faqData: { question: string; answer: string }[] }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => { setVisible(true); }, []);

  return (
    <article>
      {/* ═══ HERO ═══ */}
      <section id="profile" className="relative min-h-[60vh] flex items-end overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="/doctor-hero-new.webp" alt="" className="w-full h-full object-cover object-top opacity-45 img-cinematic animate-breathe" aria-hidden="true" />
          <div className="absolute inset-0 bg-gradient-to-r from-void-black via-void-black/60 to-void-black/15" />
          <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-void-black/25" />
          <div className="absolute inset-0 vhs-scanlines opacity-20" />
        </div>
        <div className="relative z-10 max-w-6xl mx-auto w-full px-4 md:px-12 pb-16 pt-32">
          <div className={`transition-all duration-1000 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
            <div className="font-label text-faint-paper text-[0.6rem] mb-4 flex items-center gap-3"><span className="inline-block w-8 h-px" style={{ background: accent }} /> CASE FILE 03</div>
            <h1 className="font-archive text-6xl md:text-8xl lg:text-9xl leading-[0.85] mb-2" style={{ color: accent }}>THE DOCTOR</h1>
            <p className="font-label text-muted-paper text-sm tracking-[0.2em] mb-2">{profile.role}</p>
            <p className="font-label text-faint-paper text-[0.55rem] tracking-[0.2em] mb-8">THE FREAK CIRCUS · CHARACTER GUIDE</p>
            <div className="flex flex-wrap gap-3 mb-3">
              <span className="font-label text-[0.55rem] px-2.5 py-1 text-status-confirmed border border-status-confirmed/30 bg-status-confirmed/8">STATUS: {profile.status}</span>
              <span className="font-label text-[0.55rem] px-2.5 py-1 text-muted-paper border border-dark-border">APPEARS IN: {profile.appearsIn}</span>
            </div>
            <p className="font-label text-[0.55rem] text-faint-paper mb-8">NO DEDICATED ROUTE OR ENDING CONFIRMED</p>
          </div>
          <div className={`grid grid-cols-2 md:grid-cols-4 gap-px bg-dark-border max-w-2xl transition-all duration-1000 delay-300 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
            {[
              { label: "ROLE", value: "Circus Physician" },
              { label: "APPEARANCE", value: "Day 1 & Day 2" },
              { label: "DEDICATED ROUTE", value: "Not confirmed" },
              { label: "DEDICATED ENDING", value: "Not confirmed" },
            ].map((i) => (
              <div key={i.label} className="bg-void-black p-4"><div className="font-label text-[0.5rem] text-faint-paper mb-1">{i.label}</div><div className="text-paper text-sm font-medium">{i.value}</div></div>
            ))}
          </div>
        </div>
      </section>

      <CharacterPageNav items={charNavItems} accentColor={accent} />

      {/* ═══ WHO IS ═══ */}
      <section id="who" className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto grid md:grid-cols-5 gap-8 md:gap-12">
          <div className="md:col-span-3">
            <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}><span className="inline-block w-6 h-px" style={{ background: accent }} />SUBJECT ANALYSIS</div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-6">Who Is The Doctor in The Freak Circus?</h2>
            <div className="archive-card mb-6" style={{ borderLeft: `3px solid ${accent}` }}>
              <div className="font-label text-[0.55rem] mb-2" style={{ color: accent }}>QUICK ANSWER</div>
              <p className="text-faint-paper text-sm leading-relaxed"><strong className="text-paper">The Doctor</strong> is the circus physician in The Freak Circus — a clinical, detached figure whose proper introduction comes in Day 2 tent-based story content, with a reported appearance in the Day 1 &quot;Missing&quot; bad ending scene.</p>
            </div>
            <p className="text-faint-paper text-sm leading-relaxed mb-4">Within the story, The Doctor occupies the tent-related horror content alongside Jester and Ticket Taker. His manner is precise and unemotional: he behaves like a physician performing a procedure, which — inside a nightmare circus — reads as more disturbing than any outburst.</p>
            <p className="text-faint-paper text-sm leading-relaxed">The current information boundary is important: The Doctor has <strong className="text-paper">no confirmed dedicated route, no confirmed ending, and no confirmed deeper identity</strong>. Community theories about his awareness and connections are covered separately below and on the <Link href="/theories" className="text-primary hover:underline">Theories Hub</Link> — none are presented here as fact.</p>
          </div>
          <div className="md:col-span-2">
            <div className="relative overflow-hidden">
              <img src="/doctor-hero-new.webp" alt="The Doctor character portrait from The Freak Circus" className="w-full object-cover img-cinematic" />
              <div className="absolute inset-0 bg-gradient-to-t from-void-black via-transparent to-transparent opacity-60" />
              <div className="absolute bottom-0 left-0 right-0 p-4"><div className="font-label text-[0.5rem] text-faint-paper">SUBJECT PORTRAIT</div></div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ APPEARANCES ═══ */}
      <section id="appearances" className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}><span className="inline-block w-6 h-px" style={{ background: accent }} />APPEARANCE LOG</div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">Where Does The Doctor Appear?</h2>
          <div className="space-y-4 max-w-3xl mb-6">
            {appearances.map((a, i) => (
              <div key={i} className="archive-card" style={{ borderLeft: `3px solid ${a.statusColor}` }}>
                <div className="flex items-center gap-3 mb-3">
                  <h3 className="font-heading text-lg font-bold text-paper">{a.day}</h3>
                  <span className="font-label text-[0.5rem] px-2 py-0.5" style={{ color: a.statusColor, border: `1px solid ${a.statusColor}33`, background: `${a.statusColor}0D` }}>{a.status}</span>
                </div>
                <p className="text-faint-paper text-sm leading-relaxed">{a.text}</p>
              </div>
            ))}
          </div>
          <div className="archive-card max-w-3xl" style={{ borderLeft: "3px solid var(--status-unverified)" }}>
            <div className="font-label text-[0.55rem] mb-2 text-status-unverified">? UNVERIFIED REPORTS</div>
            <p className="text-faint-paper text-sm leading-relaxed">Community members report unusual dialogue patterns and possible hidden content related to The Doctor. None of these reports have been independently verified, and no verified step-by-step trigger method for any hidden Doctor content exists. For documented progression, see the <Link href="/walkthroughs/day-1" className="text-primary hover:underline">Day 1 walkthrough</Link> and <Link href="/walkthroughs/day-2" className="text-primary hover:underline">Day 2 walkthrough</Link>.</p>
          </div>
        </div>
      </section>

      {/* ═══ STORY ROLE ═══ */}
      <section id="role" className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}><span className="inline-block w-6 h-px" style={{ background: accent }} />NARRATIVE POSITION</div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">The Doctor&apos;s Role in the Story</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {roleCards.map((c, i) => (
              <div key={i} className="archive-card"><h3 className="font-heading text-base font-bold text-paper mb-2">{c.title}</h3><p className="text-faint-paper text-sm leading-relaxed">{c.text}</p></div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ PERSONALITY ═══ */}
      <section id="personality" className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}><span className="inline-block w-6 h-px" style={{ background: accent }} />BEHAVIORAL ANALYSIS</div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">Personality Analysis</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {personalityTraits.map((t, i) => (
              <div key={i} className="archive-card"><h3 className="font-heading text-base font-bold text-paper mb-2">{t.title}</h3><p className="text-faint-paper text-sm leading-relaxed">{t.text}</p></div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ RELATIONSHIPS ═══ */}
      <section id="relationships" className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}><span className="inline-block w-6 h-px" style={{ background: accent }} />CONNECTION ANALYSIS</div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">The Doctor&apos;s Relationships</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {relationships.map((r, i) => (
              <div key={i} className="archive-card" style={{ borderLeft: `3px solid ${accent}` }}>
                <h3 className="font-heading text-base font-bold text-paper mb-2">{r.title}</h3>
                <p className="text-faint-paper text-sm leading-relaxed mb-3">{r.text}</p>
                <Link href={r.href} className="font-label text-[0.55rem] text-primary hover:underline">{r.linkLabel} →</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ ROUTE & ENDING STATUS ═══ */}
      <section id="endings" className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}><span className="inline-block w-6 h-px" style={{ background: accent }} />ROUTE &amp; ENDING STATUS</div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">The Doctor&apos;s Route and Endings</h2>
          <p className="text-faint-paper text-sm leading-relaxed max-w-3xl mb-6">Being present in the game and having a playable character route are two different things. The Doctor appears in Day 1–2 content, but no dedicated route or ending for him is confirmed. Note: the game&apos;s one confirmed ending, &quot;Missing&quot;, is a Day 1 bad ending — The Doctor appears in its scene, but it is <strong className="text-paper">not</strong> his ending.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-dark-border max-w-3xl mb-6">
            {routeStatus.map((item) => (
              <div key={item.label} className="bg-void-black p-4">
                <div className="font-label text-[0.5rem] text-faint-paper mb-1">{item.label}</div>
                <div className="text-paper text-sm font-medium">{item.value}</div>
              </div>
            ))}
          </div>
          <p className="text-faint-paper text-sm max-w-3xl mb-3">{ENDINGS_STATUS_SENTENCE}</p>
          <p className="text-dim-paper text-xs max-w-3xl">Status labels used on this page: <strong className="text-faint-paper">Confirmed in current build</strong> · <strong className="text-faint-paper">Planned by developer</strong> · <strong className="text-faint-paper">Community reported</strong> · <strong className="text-faint-paper">Unverified theory</strong>. Source: itch.io (garula.itch.io/the-freak-circus) — &quot;Current Features&quot; and &quot;What is planned?&quot;</p>
        </div>
      </section>

      {/* ═══ EVIDENCE MATRIX ═══ */}
      <section id="evidence" className="bg-archive-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}><span className="inline-block w-6 h-px" style={{ background: accent }} />EVIDENCE MATRIX</div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">What Do We Actually Know?</h2>
          <EvidenceMatrix
            character="doctor"
            rows={[
              { fact: "Circus physician; properly introduced in Day 2 tent content", status: "VERIFIED", detail: "Official devlog \"Almost there!\" (Nov 2025): the Day 2 update \"will properly introduce you to ... the Doctor\". Source: devlog-almost-there. Checked 2026-09-18." },
              { fact: "Appears in the Day 1 \"Missing\" bad ending scene", status: "SUPPORTED", detail: "Devlog references players remembering him \"from the Missing bad end\"; the Missing ending predates Day 2 per two independent Day 1 walkthroughs. Checked 2026-09-18." },
              { fact: "No confirmed ending tied to a dedicated Doctor route", status: "VERIFIED", detail: "itch.io \"Current Features\" lists exactly 1 bad ending; no Doctor route ending is implemented in v0.2. Checked 2026-09-18." },
              { fact: "Unusual dialogue patterns / possible foreshadowing", status: "COMMUNITY", detail: "Player reports from Day 2 playthroughs. Not independently verified; not addressed by the developer." },
              { fact: "Meta-awareness of the player or game structure", status: "THEORY", detail: "Interpretive speculation. No official statement exists either way." },
              { fact: "Hidden files or items related to The Doctor", status: "UNVERIFIED", detail: "Speculated by community members; no reproducible evidence for any specific location or content." },
            ]}
          />
        </div>
      </section>

      {/* ═══ FAN THEORIES ═══ */}
      <section id="theories" className="bg-void-black py-20 md:py-28 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-3 flex items-center gap-3" style={{ color: accent }}><span className="inline-block w-6 h-px" style={{ background: accent }} />THEORY CONNECTIONS</div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-paper mb-8">Fan Theories About The Doctor</h2>
          <div className="archive-card max-w-3xl" style={{ borderLeft: `3px solid ${accent}` }}>
            <p className="text-faint-paper text-sm leading-relaxed mb-4">The main community theories about The Doctor — meta-awareness of the player, a possible connection to the circus itself, and a link to Ticket Taker — are maintained with evidence statuses on the Theories Hub. None of them are presented as story fact; each is labeled as community speculation or theory unless official material says otherwise.</p>
            <Link href="/theories" className="font-label text-[0.55rem] text-primary hover:underline">VIEW ALL THEORIES →</Link>
          </div>
        </div>
      </section>

      {/* ═══ RELATED ═══ */}
      <section className="bg-archive-black py-16 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="font-label text-[0.6rem] mb-4" style={{ color: accent }}>RELATED FILES</div>
          <div className="flex flex-wrap gap-2">
            {[
              { l: "All The Freak Circus Characters", h: "/characters" },
              { l: "Ticket Taker Character Guide", h: "/characters/ticket-taker" },
              { l: "Jester Character Guide", h: "/characters/jester" },
              { l: "Harlequin Character Guide", h: "/characters/harlequin" },
              { l: "Pierrot Character Guide", h: "/characters/pierrot" },
              { l: "Day 2 Walkthrough", h: "/walkthroughs/day-2" },
              { l: "All Endings", h: "/endings" },
              { l: "All Theories", h: "/theories" },
            ].map((lnk) => (
              <Link key={lnk.h} href={lnk.h} className="font-label text-[0.55rem] px-3 py-1.5 border border-dark-border text-faint-paper hover:border-circus-red hover:text-paper transition-colors">{lnk.l}</Link>
            ))}
          </div>
        </div>
      </section>

      <DecisionLinks
        accent={accent}
        links={[
          { label: "View Route Information", href: "/walkthroughs/day-2", note: "Day 2 tent routes where the Doctor appears" },
          { label: "View Ending Status", href: "/guides/endings", note: "Confirmed vs planned endings across the game" },
          { label: "Day 1 Walkthrough", href: "/walkthroughs/day-1", note: "The \"Missing\" bad ending context" },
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
                <summary className="flex justify-between items-center cursor-pointer font-medium text-paper hover:text-circus-red transition-colors list-none"><span className="pr-4">{f.question}</span><span className="font-label text-[0.55rem] text-faint-paper group-open:hidden shrink-0">[+]</span><span className="font-label text-[0.55rem] hidden group-open:inline shrink-0" style={{ color: accent }}>[−]</span></summary>
                <div className="mt-4 text-faint-paper text-sm leading-relaxed border-t border-dark-border pt-4">{f.answer}</div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}
