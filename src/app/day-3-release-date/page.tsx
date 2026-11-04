import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import Day3Subscribe from "@/components/Day3Subscribe";
import { CURRENT_VERSION, ENDINGS_PLANNED, RELEASED_DAYS_LABEL } from "@/lib/site-facts";

export const metadata: Metadata = {
  title: "Is The Freak Circus Day 3 Out? No — Release Status & Timeline",
  description:
    "No — The Freak Circus Day 3 has not been publicly released and no official release date has been announced. See the latest development status, official updates, and timeline.",
  keywords: [
    "Freak Circus Day 3 release date",
    "Freak Circus v0.3",
    "Day 3 release",
    "Freak Circus update",
    "Day 3 confirmed",
    "Freak Circus development",
    "Day 3 status",
    "Freak Circus roadmap",
  ],
  openGraph: {
    title: "Is The Freak Circus Day 3 Out? No — Release Status & Timeline",
    description:
      "No — The Freak Circus Day 3 has not been publicly released and no official release date has been announced. See the latest development status, official updates, and timeline.",
    type: "article",
    url: "https://freak-circus.com/day-3-release-date",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Is The Freak Circus Day 3 Out? No — Release Status & Timeline",
    description:
      "No — The Freak Circus Day 3 has not been publicly released and no official release date has been announced. See the latest development status, official updates, and timeline.",
  },
  alternates: {
    canonical: "https://freak-circus.com/day-3-release-date",
  },
};

const faqData = [
  {
    q: "When is the Freak Circus Day 3 release date?",
    a: "No official release date has been announced. The developer has not provided a specific date, beta access window, or playable build for Day 3.",
  },
  {
    q: "Is Day 3 confirmed?",
    a: "Day 3 is in active development — confirmed by the developer's public roadmap and weekly blog updates. However, \"in development\" is not the same as \"released\" or \"date announced.\"",
  },
  {
    q: "What is the latest development update?",
    a: "As of November 4, 2026, the latest weekly update (October 30) says the week went to fixing different parts of the beta so everything works properly and is presented clearly; some placeholders will be kept for later, but with the beta foundation in place the developer expects remaining work to go much faster; some character dialogue is still not completely finalized and may change. The developer's October 29 post confirms the first beta tests are already underway (a closed beta) and that they will soon move on to the rest of the game. The October 23 update said the player name-input bug was worked around by skipping that part for now, and most of what will be included in the beta is already finished and working. The October 16 update said one part of the Day 3 beta is finished and the beta covers around 30-40% of what the update will include. No official release date, beta access window, or public build has been announced.",
  },
  {
    q: "Can I play Day 3 now?",
    a: `No. There is no public Day 3 build, beta, or early access. The current public version is ${CURRENT_VERSION}. Any site claiming to offer a Day 3 download, APK, or leaked build is unverified and potentially unsafe.`,
  },
  {
    q: "Will my saves carry over to Day 3?",
    a: "The developer has not confirmed save compatibility details. Based on typical visual novel practices, saves may carry over, but this is not guaranteed.",
  },
  {
    q: "What content will Day 3 include?",
    a: "No official content list has been published. Community speculation includes new endings, expanded character routes, and the Ticket Taker storyline — but none of this is confirmed.",
  },
  {
    q: "Are YouTube Day 3 videos real?",
    a: "No. As of August 2026, no public Day 3 build exists. YouTube videos claiming to show Day 3 content, leaks, or unlocked scenes use fabricated, modded, or speculative content.",
  },
  {
    q: "What should I do while waiting for Day 3?",
    a: `Play the current ${CURRENT_VERSION} build. The current build has 1 confirmed ending (Missing). The developer has planned 4 additional endings, but none are implemented yet. Read the lore archive and save before every major choice.`,
  },
];

const timelineEvents = [
  {
    date: "Early 2025",
    signal: "Official itch.io page states the story continues for one more in-game day, still in development",
    source: "Official itch.io listing",
    status: "Official — confirms development direction",
  },
  {
    date: "Mid 2025",
    signal: "Community discussion grows; players begin asking about Day 3 in itch.io comments and on social platforms",
    source: "itch.io comments, Reddit, Tumblr",
    status: "Community observation — not a release signal",
  },
  {
    date: "Late 2025",
    signal: "Creator-linked notes mention progress on the new update script",
    source: "Creator Tumblr",
    status: "Progress signal — not a public build or date",
  },
  {
    date: "Early 2026",
    signal: "Creator confirms the new-update script is finished; code fixing and minor-bug cleanup are underway",
    source: "Creator Tumblr / community report",
    status: "Progress signal — stronger than no news, but not a release date",
  },
  {
    date: "Mid 2026",
    signal: "YouTube videos and Shorts use Day 3 leak or unlocked scene titles",
    source: "YouTube",
    status: "Unverified community content — not proof of a playable build",
  },
  {
    date: "2026-07-08",
    signal: `Official itch.io page, devlog, and creator Tumblr checked. itch.io still shows public ${CURRENT_VERSION} files; latest visible devlog item is a Chinese language update, not a Day 3 release notice`,
    source: "Official itch.io + devlog + creator Tumblr",
    status: "No official public Day 3 build confirmed",
  },
  {
    date: "2026-07-10",
    signal: "Official TFC Blog says development for the next update is underway after code cleanup; first weekly Day 3 development update available on Patreon",
    source: "Official TFC Blog",
    status: "Confirmed development progress — not a playable-build announcement",
  },
  {
    date: "2026-07-17",
    signal: "Public weekly update says work is still near the beginning of the Day 3 script, with several new sprites added, two backgrounds updated, and a long coffee-shop scene in progress",
    source: "Official TFC Blog",
    status: "Confirmed public development detail — not a playable-build announcement",
  },
  {
    date: "2026-07-24",
    signal: "Public weekly update says a good portion of the café scene has already been programmed; a few simple sprites are still needed, temporary placeholders may be used, and those sprites may be completed after beta testing",
    source: "Official TFC Blog",
    status: "Confirmed programming progress — not a public beta or release date",
  },
  {
    date: "Checked 2026-08-03",
    signal: "Creator roadmap checklist marks script writing, script revision, and older code/bug fixes complete; \"Begin programming the update\" is the next unchecked milestone",
    source: "Creator Tumblr roadmap",
    status: "Confirmed milestone checklist — progress only, not a release or date",
  },
  {
    date: "2026-08-07",
    signal: "Weekly update: another small section added; rough test builds used to verify branching scenes work; the blurred branching-path map is expanding — choices can change scenes and sometimes the dialogue itself; several café scene variations exist",
    source: "Official TFC Blog",
    status: "Confirmed programming progress — not a playable-build announcement",
  },
  {
    date: "2026-08-14",
    signal: "Weekly update: good progress programming dialogue; next step is identifying new assets — at least two new artwork pieces plus background changes; a favorite upcoming scene was teased with screenshots promised",
    source: "Official TFC Blog",
    status: "Confirmed programming progress — not a playable-build announcement",
  },
  {
    date: "2026-08-22",
    signal: "Weekly update: all café dialogue adjusted and scenes polished for pacing; broken choice branches rebuilt so they work without affecting other choices; developer notes they have not yet reached \"the most interesting part of the café\"",
    source: "Official TFC Blog",
    status: "Confirmed polish/restructure progress — not a playable-build announcement",
  },
  {
    date: "2026-08-28",
    signal: "AMA post: developer says beta testing of the update is taking considerable time; wants to release the update sometime this year but explicitly cannot promise anything",
    source: "Official TFC Blog (AMA 2, Part 24)",
    status: "Official release-window statement — aspirational, not a date or guarantee",
  },
  {
    date: "2026-08-29",
    signal: "Weekly update: developer worked exclusively on the store and the game, with good progress on the initial part; heavy dialogue translation and setup; new sprites decided for Harlequin, Pierrot and Jester, with screenshots shared",
    source: "Official TFC Blog",
    status: "Confirmed art/programming progress — not a playable-build announcement",
  },
  {
    date: "2026-09-04",
    signal: "Blog notice: no AMA or weekly update that week (blog team announcement, not a development milestone)",
    source: "Official TFC Blog notice",
    status: "Cadence note only — no signal either way",
  },
  {
    date: "2026-09-12",
    signal: "Weekly update: back from a few days off; good progress on coding, adjustments and fixes; currently working through a complicated section with many choices and branching paths, so testing may take longer; reached one of the developer's favorite parts (screenshot promised for the following week); backgrounds and sprites fixed; Doctor sprite fixes planned once his scenes are reached",
    source: "Official TFC Blog",
    status: "Confirmed programming progress — not a playable-build announcement",
  },
  {
    date: "2026-09-18",
    signal: "Weekly update: one of the routes is already almost completely functional; visual bugs and dialogue errors fixed; at least 3 or 4 new placeholder sketches started, with variations for some scenes; developer walks through why single bugs (e.g. one boss sprite refusing to appear) can take days to fix",
    source: "Official TFC Blog",
    status: "Confirmed programming/art progress — not a playable-build or release-date announcement",
  },
  {
    date: "2026-09-25",
    signal: "Weekly update: café-scene choices needed more polish, so programming moved ahead to the next scene; more sketches and new backgrounds planned, with backgrounds possibly handled by a collaborator while the developer works on sprites and coding; developer says they are almost halfway through the content planned for the beta test (self-described estimate, not a schedule); week delayed by another illegal Google Play upload — developer plans an official paid Google Play mobile release and will announce when it goes live",
    source: "Official TFC Blog",
    status: "Confirmed progress + beta-scope statement — halfway estimate is not a beta or release date",
  },
  {
    date: "2026-10-03",
    signal: "Developer note in place of the weekly update: this week's update skipped because of being overwhelmed with work; coding is making good progress despite the new art needed for the new scenes; new official Japan & Korea X account (@FreakCircusJPKR) announced; possible arrangement for Brazilian fans mentioned as uncertain; new canon comic released (developer describes it as a sad one)",
    source: "Official TFC Blog (\"Just a Hi!\")",
    status: "Cadence note + progress statement — not a playable-build or release-date announcement",
  },
  {
    date: "2026-10-05",
    signal: "Developer statement: confirms he is still the sole creator and developer of TFC; clarifies canon boundaries — only official blogs and official social media count as canon confirmation, moderators' personal blogs are not official; states circus members treat each other like family, are not related by blood, and there are no couples among characters that do not involve the MC; provides support email (support@garulastudio.com)",
    source: "Official TFC Blog (\"Neko here\")",
    status: "Official canon-clarification statement — confirms active sole development, not a release signal",
  },
  {
    date: "2026-10-09",
    signal: "Weekly update: developer spent the week on coding and the shop, so no new art to show (placeholders in use); explains the rough-first programming workflow (scenes programmed as sketches, art and polish come after scene decisions); decided to add a new very short scene that briefly mentions Columbina; will design Columbina soon so flashback scenes have properly defined silhouettes without revealing too much detail yet; also preparing something for the Brazilian fan community",
    source: "Official TFC Blog (\"Weekly Quick Update - Day3\")",
    status: "Confirmed programming/content progress — not a playable-build or release-date announcement",
  },
  {
    date: "2026-10-16",
    signal: "Weekly update (shorter): developer took a few days off for their health after a stressful stretch; one part of the Day 3 beta is finished — only another choice path and enabling the player name-input option remain before it is ready for testing; the beta covers around 30-40% of what the update will include; counterfeits of the Pierrot plush flagged, official store remains Gimme Swag",
    source: "Official TFC Blog (\"Weekly Update! - Day3\")",
    status: "Confirmed beta-progress statement — one beta part near ready for testers, not a public beta or release date",
  },
  {
    date: "2026-10-23",
    signal: "Weekly update: player name-input bug still unresolved but worked around by skipping that part for now; most of what will be included in the beta is already finished and working; only a few more adjustments remain, then variables for previous choices from Days 2 and 3 will be added later; developer stresses beta preparation (making choices work before everything is ready) is one of the most time-consuming parts; background interactions added for atmosphere",
    source: "Official TFC Blog (\"Weekly Update! - Day3\")",
    status: "Confirmed beta-progress statement — most beta content working, not a public beta or release date",
  },
  {
    date: "2026-10-29",
    signal: "Developer community post (\"Hellu!\"): first beta tests are already underway, and the developer says they will soon be able to move on to the rest of the game — described as another big step toward the update; post also includes a community-conduct statement against bullying",
    source: "Official TFC Blog (creator post)",
    status: "Confirmed closed-beta statement — beta testing in progress is not a public beta or release date",
  },
  {
    date: "2026-10-30",
    signal: "Weekly update: week spent fixing different parts of the beta so everything works properly and is presented clearly; some placeholders will be kept for later work, but with the beta foundation in place the developer expects remaining work to go much faster; some character dialogue is still not completely finalized and may change",
    source: "Official TFC Blog (\"Weekly Update! - Day3\")",
    status: "Confirmed beta-polish statement — closed beta in progress, not a public beta or release date",
  },
];

export default function Day3ReleaseDatePage() {
  return (
    <main className="min-h-screen bg-surface">
      <Navigation />

      {/* Hero + Quick Answer */}
      <section className="bg-surface min-h-[50vh] flex flex-col justify-center pt-8 pb-16 px-4 md:px-16 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-surface" />
        </div>
        <div className="max-w-4xl mx-auto w-full relative z-10">
          <div className="flex flex-wrap gap-3 mb-6">
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">STATUS CHECK</span>
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">FAN-MAINTAINED</span>
          </div>
          <h1 className="font-[Creepster] text-4xl md:text-6xl text-primary mb-6">
            Day 3 Release Date
          </h1>
          <p className="text-on-surface-variant text-lg max-w-2xl mb-8">
            Is Freak Circus Day 3 out yet? Everything we know from official sources, developer roadmaps, and verified community signals.
          </p>

          {/* Quick Answer Box */}
          <div className="bg-surface-container border-2 border-primary/40 p-6 max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="font-[JetBrains_Mono] text-xs text-primary">QUICK ANSWER</span>
            </div>
            <p className="text-foreground text-lg font-bold mb-2">
              No. Day 3 is not publicly confirmed as playable yet.
            </p>
            <p className="text-on-surface-variant text-sm">
              No official release date has been announced. The developer has not provided a specific date, beta access window, or playable build. The current public version remains {CURRENT_VERSION}.
            </p>
          </div>
        </div>
      </section>

      {/* Subscribe for Day 3 Notification */}
      <section className="bg-surface py-12 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-2xl mx-auto">
          <Day3Subscribe />
        </div>
      </section>

      {/* Current Status Table */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">Current Status</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-outline/20">
              <tbody>
                {[
                  { field: "Released?", value: "Not officially released yet" },
                  { field: "Latest progress source checked", value: "2026-11-04 — official TFC Blog weekly Day 3 update of October 30, 2026 (beta parts fixed for correctness and presentation; some placeholders and unfinalized dialogue remain; developer says remaining work should now be much faster)" },
                  { field: "Official source reading", value: "The October 30 weekly update: the week went to fixing different parts of the beta so everything works properly and is presented clearly; some placeholders will be kept for later work, but with the beta foundation in place the developer expects the remaining work to go much faster; some character dialogue is still not completely finalized and may change. The October 29 developer post: first beta tests are already underway, and the developer says they will soon be able to move on to the rest of the game — a closed beta, not a public one. The October 23 weekly update: the player name-input bug is still unfixed but was worked around by skipping that part for now; most of what will be included in the beta is already finished and working, with only a few more adjustments before variables for previous choices from Days 2 and 3 are added later; developer stresses that preparing everything for beta testing is one of the most time-consuming parts, since choices must work even before everything is ready; small background interactions were added for atmosphere. The October 16 weekly update: shorter than usual — the developer took a few days off for their health after a stressful stretch; one part of the Day 3 beta is finished, and only another choice path plus enabling the player name-input option remain before that part is ready for testing; the beta covers around 30-40% of what the update will include, and developer again stresses tester feedback is key; counterfeits of the Pierrot plush flagged, with Gimme Swag the only official store. Through October 9: the week went to coding and the shop with no new art shown (placeholders in use); a new very short scene mentioning Columbina was added, and the developer plans to design Columbina soon so flashback scenes have defined silhouettes without revealing too much yet. Through October 3-5: coding making good progress despite new art needed for new scenes; developer confirms he is still the sole creator and that only official blogs and official social media count as canon confirmation. Through Sep 25: café-scene choices being polished while programming moved to the next scene; developer estimates being almost halfway through the content planned for beta testing (self-described estimate, not a schedule). In the Aug 28 AMA the developer said beta testing is taking considerable time and they hope to release the update sometime this year, with no promises. No release date, public beta, or playable build has been announced" },
                  { field: "Confirmed", value: "Development is active. A progress checklist or weekly update is not a playable-build, public-beta, or release-date announcement" },
                  { field: "Unconfirmed", value: "Exact release date, full route changes, ending impact, Chapter 3 wording, public build timing, APKs, mirrors, and reposted downloads" },
                ].map((row) => (
                  <tr key={row.field} className="border-b border-outline/10">
                    <td className="p-4 text-foreground font-bold bg-surface-container/50 whitespace-nowrap">{row.field}</td>
                    <td className="p-4 text-on-surface-variant">{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* What to Do While Waiting */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">No Date Yet? Choose What to Do Next</h2>
          <p className="text-on-surface-variant text-sm mb-8">
            Most visitors land here for one answer: Day 3 is not publicly confirmed as playable yet. Don&apos;t keep hunting rumor pages — pick the action that matches your goal.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            <Link href="/play-online" className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors group">
              <div className="font-[JetBrains_Mono] text-xs text-primary mb-2">PLAY NOW</div>
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground group-hover:text-primary transition-colors mb-2">Play the Current Build</h3>
              <p className="text-on-surface-variant text-sm">Play the official {CURRENT_VERSION} build ({RELEASED_DAYS_LABEL}) through the official source route. Avoid APKs, mirrors, and reposted downloads.</p>
            </Link>
            <Link href="/endings" className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors group">
              <div className="font-[JetBrains_Mono] text-xs text-primary mb-2">COMPLETE</div>
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground group-hover:text-primary transition-colors mb-2">Unlock All Endings</h3>
              <p className="text-on-surface-variant text-sm">1 confirmed ending (Missing). The developer has planned {ENDINGS_PLANNED} additional endings, but none are implemented yet. Save before every major choice to prepare for future updates.</p>
            </Link>
            <Link href="/walkthroughs/save-guide" className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors group">
              <div className="font-[JetBrains_Mono] text-xs text-primary mb-2">PREPARE</div>
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground group-hover:text-primary transition-colors mb-2">Set Up Save Files</h3>
              <p className="text-on-surface-variant text-sm">Create separate saves for each route. Community members have speculated about a hidden counter that tracks player history, but this is unverified.</p>
            </Link>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">Timeline of Public Day 3 Signals</h2>
          <p className="text-on-surface-variant text-sm mb-8">
            This timeline tracks creator-linked and community-observed signals about Day 3 progress. Each entry is a public signal, not a release confirmation.
          </p>
          <div className="relative pl-8 border-l border-outline/20 space-y-8">
            {timelineEvents.map((event, i) => (
              <div key={i} className="relative">
                <div className="absolute -left-[37px] top-1 w-3 h-3 bg-primary rounded-full" />
                <span className="font-[JetBrains_Mono] text-xs text-primary uppercase tracking-widest block mb-1">
                  {event.date}
                </span>
                <h3 className="text-foreground text-sm font-bold mb-1">{event.signal}</h3>
                <div className="flex flex-wrap gap-x-4 gap-y-1">
                  <span className="text-on-surface-variant text-xs">Source: {event.source}</span>
                  <span className="text-on-surface-variant text-xs">Status: {event.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Rumor Warning */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">Rumor &amp; Unverified Content Warning</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[JetBrains_Mono] text-xs text-blood uppercase tracking-wider mb-3">⚠️ NOT VERIFIED</h3>
              <ul className="space-y-2 text-on-surface-variant text-sm">
                <li className="flex items-start gap-2"><span className="text-blood mt-1">✗</span> YouTube &quot;Day 3 leak&quot; or &quot;unlocked scene&quot; videos</li>
                <li className="flex items-start gap-2"><span className="text-blood mt-1">✗</span> APK downloads claiming to be Day 3</li>
                <li className="flex items-start gap-2"><span className="text-blood mt-1">✗</span> Play Store or third-party reposts of the game</li>
                <li className="flex items-start gap-2"><span className="text-blood mt-1">✗</span> &quot;Confirmed release date&quot; claims without official source</li>
                <li className="flex items-start gap-2"><span className="text-blood mt-1">✗</span> Screenshots or CG previews not from official channels</li>
              </ul>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6">
              <h3 className="font-[JetBrains_Mono] text-xs text-primary uppercase tracking-wider mb-3">✓ VERIFIED SOURCES</h3>
              <ul className="space-y-2 text-on-surface-variant text-sm">
                <li className="flex items-start gap-2"><span className="text-primary mt-1">✓</span> Official itch.io listing and devlog</li>
                <li className="flex items-start gap-2"><span className="text-primary mt-1">✓</span> Official TFC Blog weekly updates</li>
                <li className="flex items-start gap-2"><span className="text-primary mt-1">✓</span> Creator Tumblr roadmap checklist</li>
                <li className="flex items-start gap-2"><span className="text-primary mt-1">✓</span> Patreon early-access updates (creator-linked)</li>
                <li className="flex items-start gap-2"><span className="text-primary mt-1">✓</span> This page (Freak Circus Hub) — sourced from the above</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-8">FAQ</h2>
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

      {/* Related Guides */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">Related Guides</h2>
          <div className="flex flex-wrap gap-4">
            <Link href="/walkthroughs/day-2" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Day 2 Walkthrough →</Link>
            <Link href="/day-3" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Day 3 Preview →</Link>
            <Link href="/endings" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">All Endings →</Link>
            <Link href="/characters" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Characters →</Link>
            <Link href="/characters/ticket-taker" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Ticket Taker →</Link>
          </div>
        </div>
      </section>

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
