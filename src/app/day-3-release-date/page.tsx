import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import Day3Subscribe from "@/components/Day3Subscribe";
import { CURRENT_VERSION, ENDINGS_PLANNED, RELEASED_DAYS_LABEL } from "@/lib/site-facts";

export const metadata: Metadata = {
  title: "Freak Circus Day 3 Release Tracker — No Date Announced (Verified)",
  description:
    "Verified tracker for The Freak Circus Day 3: no official release date announced, no public build. Last verified against official sources — confirmed updates, rumor debunks, and where to check official news.",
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
    title: "Freak Circus Day 3 Release Tracker — No Date Announced (Verified)",
    description:
      "Verified tracker for The Freak Circus Day 3: no official release date announced, no public build. Confirmed updates, rumor debunks, and official sources.",
    type: "article",
    url: "https://freak-circus.com/day-3-release-date",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Freak Circus Day 3 Release Tracker — No Date Announced (Verified)",
    description:
      "Verified tracker for The Freak Circus Day 3: no official release date announced, no public build. Confirmed updates, rumor debunks, and official sources.",
  },
  alternates: {
    canonical: "https://freak-circus.com/day-3-release-date",
  },
};

const LAST_VERIFIED = "2026-12-30";

/* 验证状态徽标：全站统一口径（与 src/lib/site-facts 的分类一致） */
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
    q: "When is the Freak Circus Day 3 release date?",
    a: "No official release date has been announced. The developer has not provided a specific date, beta access window, or playable build for Day 3.",
  },
  {
    q: "Is Day 3 confirmed?",
    a: "Day 3 is in active development — confirmed by the developer's public roadmap and weekly blog updates. However, \"in development\" is not the same as \"released\" or \"date announced.\"",
  },
  {
    q: "Is Day 3 in beta?",
    a: "A closed beta is in progress: the developer confirmed on October 29, 2026 that first beta tests are underway, and the October 30 weekly update describes fixing beta parts. There is no public beta signup, window, or build.",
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
    a: "No. As of the last verification, no public Day 3 build exists. YouTube videos claiming to show Day 3 content, leaks, or unlocked scenes use fabricated, modded, or speculative content.",
  },
  {
    q: "What should I do while waiting for Day 3?",
    a: `Play the current ${CURRENT_VERSION} build. The current build has 1 confirmed ending (Missing). The developer has planned ${ENDINGS_PLANNED} additional endings, but none are implemented yet. Read the lore archive and save before every major choice.`,
  },
];

/* 发布状态表：条目/状态/依据 */
const releaseStatusRows: { item: string; kind: BadgeKind; status: string; note: string }[] = [
  { item: "Day 3 release date", kind: "unknown", status: "Not announced", note: "No date given by the developer at any point" },
  { item: "Playable public build", kind: "unknown", status: "None", note: `itch.io still serves ${CURRENT_VERSION} (${RELEASED_DAYS_LABEL})` },
  { item: "Official release announcement", kind: "unknown", status: "Not made", note: "No release post on official channels" },
  { item: "Development progress", kind: "confirmed", status: "Day 3 beta in testing (since Oct 2026)", note: "Developer beta-start post 2026-10-29 + weekly update 2026-11-27 (one route's images, dialogue and sound working together; one added ending finished) + programming update 2026-12-11 (programming only near halfway) + overall-progress update 2026-12-19 (update \"actually halfway done\" — everything working, only a few artworks left; two bad endings included)" },
  { item: "Public beta", kind: "unknown", status: "Not available", note: "Closed beta only; no signup or window announced" },
  { item: "\"Chapter 3\" availability", kind: "unknown", status: "Not confirmed", note: "\"Chapter 3\" is the community name for the same Day 3 update" },
];

const officiallyConfirmed = [
  "The update is in active development by the sole creator (canon-clarification post, 2026-10-05).",
  "The update script is finished; programming and art are the remaining work (roadmap + weekly updates since mid-2026).",
  "A closed beta is underway: first beta tests started before 2026-10-29; the week of 2026-10-30 went to fixing beta parts for correctness and presentation (official posts, 2026-10-29 / 2026-10-30).",
  "The Day 3 beta covers roughly 30–40% of what the update will include — the developer's own scope estimate, not a schedule (weekly update, 2026-10-16).",
  "The developer wants to release the update sometime this year but explicitly cannot promise a date (official AMA, 2026-08-28).",
  `The current public build is ${CURRENT_VERSION} with one confirmed ending (Missing); ${ENDINGS_PLANNED} further endings are planned but not implemented (official FAQ planning + in-game verification).`,
  "Only official blogs and official social media count as canon confirmation; moderators' personal blogs do not (developer statement, 2026-10-05).",
];

/* 辟谣观察：针对说法给证据，不点名任何网站 */
const misinformationWatch = [
  {
    claim: "\"Day 3 full download\" or Day 3 APK files",
    evidence: `No public Day 3 build exists; the only legitimate distribution is the official itch.io listing, which still serves ${CURRENT_VERSION} (checked ${LAST_VERIFIED}). Unauthorized copies are commonly bundled with adware.`,
    verdict: "unverified" as BadgeKind,
    verdictLabel: "FALSE / UNSAFE",
  },
  {
    claim: "Day 3 leaked gameplay or unlocked-scene videos",
    evidence: "With no public or leaked build available, footage presented as Day 3 cannot come from the real game. Fabricated, modded, or speculative content is common in this niche.",
    verdict: "unverified" as BadgeKind,
    verdictLabel: "NOT REAL GAMEPLAY",
  },
  {
    claim: "Specific Day 3 release dates shared on social media",
    evidence: "The developer stated there is no set time and cannot promise a date (official AMA, 2026-08-28). Any specific date not posted through official channels did not come from the developer.",
    verdict: "unverified" as BadgeKind,
    verdictLabel: "NOT OFFICIAL",
  },
  {
    claim: "Detailed Day 3 mechanics, stats, and ending guides",
    evidence: "The closed beta covers only ~30–40% of the update (developer estimate, 2026-10-16) and dialogue is still being finalized (2026-10-30). Complete-mechanics guides ahead of release are speculation, not verification.",
    verdict: "theory" as BadgeKind,
    verdictLabel: "SPECULATION",
  },
  {
    claim: "\"Day 3 is cancelled / abandoned\"",
    evidence: "Contradicted by weekly development updates through 2026-12-19 and the in-progress closed beta (official posts).",
    verdict: "unverified" as BadgeKind,
    verdictLabel: "CONTRADICTED",
  },
];

const officialSources = [
  {
    name: "Official itch.io listing",
    url: "https://garula.itch.io/the-freak-circus",
    note: "Current public build, files, and the only legitimate download.",
  },
  {
    name: "Official itch.io devlog",
    url: "https://garula.itch.io/the-freak-circus/devlog",
    note: "Release posts and version announcements, straight from the developer.",
  },
  {
    name: "Official TFC Blog",
    url: "https://freakcircusofhorrors.tumblr.com",
    note: "Weekly Day 3 development updates and developer statements, published on the creator's official Tumblr (@freakcircusofhorrors).",
  },
  {
    name: "Developer social accounts",
    url: null,
    note: "Creator Tumblr roadmap and official X accounts. Per the developer (2026-10-05), these are the canon-confirmation channels.",
  },
];

const changeLog = [
  {
    date: "2026-12-30",
    change: "Sources checked: added the 2026-12-23 \"Quick note about Lolja!\" post (Lolja verifying international orders individually by email; buy-2-get-1 promo plus poster runs to January 7, 2027), the 2026-12-25 holiday post (team holiday wishes — no development info), the 2026-12-26 creator Patreon post (\"Sorry guys\": weekly update postponed to Wednesday December 30, \"plenty to show\" promised), and the 2026-12-29 \"Last call before the curtain falls~\" post (official deskmat/playmat campaign with EpicDesk and SnowDay Media ends December 31, 2026). Patreon sitemap also checked: latest activity is the 2026-12-24 \"Echoes of the past - Doctor\" extra and the 2026-12-29 \"Echoes of the Past - vote\" poll — no development post. Official itch.io listing still serves v0.2 (four files); devlog unchanged; creator Bluesky latest post 2026-12-16. Status unchanged: no release date, no public build.",
    source: "Official TFC Blog (2026-12-23, 2026-12-25, 2026-12-29), creator Patreon (2026-12-26), Patreon sitemap, official itch.io listing & devlog",
    reason: "Scheduled weekly verification against official channels.",
  },
  {
    date: "2026-12-23",
    change: "Sources checked: added official blog weekly update 2026-12-19 (\"More update - Day 3\": update \"actually halfway done\" overall — everything working, only a few artworks left; two bad endings, new transitions and text effects; at least 2,314 lines of code and 30+ new images; AMA on hold until shop issues resolved), the 2026-12-18 Harlequin \"Echoes of the past\" extra (Patreon poll winner), 2026-12-21 \"Official translators results #2\" (Bengali, Korean, Spanish and Turkish added — 17 languages with official translators; remaining applications open), and the 2026-12-21 \"Prorrogação!\" post (Lolja merch promo extended to 2027-01-07). Official itch.io listing still serves v0.2 (four files); devlog unchanged; creator Bluesky latest post 2026-12-16. Status unchanged: no release date, no public build.",
    source: "Official TFC Blog (2026-12-18, 2026-12-19, 2026-12-21 ×2), creator Bluesky (2026-12-16), official itch.io listing & devlog",
    reason: "Scheduled weekly verification against official channels.",
  },
  {
    date: "2026-12-16",
    change: "Sources checked: added official blog weekly update 2026-11-27 (one route's images, dialogue and sound working together; one added ending 100% finished; work moving to another route; Day 2-style intro and name entry working), 2026-12-04 post (biweekly cadence confirmed, shop in testing, Harlequin wins Patreon poll for next Echoes of the Past, giveaways being organized), and 2026-12-11 small update (programming getting very close to the halfway point in terms of programming only; dialogue programmed before artwork so mostly black screens for now), plus creator Bluesky 2026-12-13 EpicDesk/SnowDay giveaway (6 winners, free entry, closes Dec 20 Brasilia time). Official itch.io listing still serves v0.2 (four files); devlog unchanged. Status unchanged: no release date, no public build.",
    source: "Official TFC Blog (2026-11-27, 2026-12-04, 2026-12-11), creator Bluesky (2026-12-13), official itch.io listing & devlog",
    reason: "Scheduled weekly verification against official channels.",
  },
  {
    date: "2026-11-25",
    change: "Sources checked: added official blog quick update 2026-11-20 (significant progress on the update; merch-store payment integration having issues and in testing; a detailed update with images promised for the following week) and creator Bluesky return 2026-11-24 (official The Freak Circus deskmats announced in collaboration with EpicDesk and SnowDay Media — two designs, available until December 31, 20% off when buying both; regular Friday posts resuming). Status unchanged: no release date, no public build.",
    source: "Official TFC Blog (2026-11-20 quick update), creator Bluesky (2026-11-24)",
    reason: "Scheduled weekly verification against official channels.",
  },
  {
    date: "2026-11-18",
    change: "Sources checked: added official blog cadence entries — 2026-11-13 (connectivity/power-outage delay notice) and 2026-11-17 (Patreon character-vote extra \"Echoes of the Past\" bridging the delay; weekly progress update still pending). Status unchanged: no release date, no public build.",
    source: "Official TFC Blog (2026-11-13 notice, 2026-11-17 post)",
    reason: "Scheduled weekly verification against official channels.",
  },
  {
    date: "2026-11-07",
    change: "Sources checked: official TFC Blog weekly update 2026-11-06 added — Day 3 beta testing begun, issues from first beta build being fixed, new Columbina scene added, new shaking scene-transition animation (to be toned down). Status unchanged: no release date, no public build.",
    source: "Official TFC Blog (2026-11-06 weekly update)",
    reason: "Scheduled weekly verification against official channels.",
  },
  {
    date: "2026-11-05",
    change: "Page restructured into a Release Tracker: verification status header, release status table, reverse-chronological verified updates, misinformation watch, and this change log.",
    source: "Editorial (this site)",
    reason: "Make verification status and update history explicit; no new official facts since the last source check.",
  },
  {
    date: "2026-11-04",
    change: "Sources checked; status unchanged: no release date, no public build. Added 2026-10-29 closed-beta statement and 2026-10-30 weekly update.",
    source: "Official TFC Blog (2026-10-29 post, 2026-10-30 weekly update)",
    reason: "Scheduled weekly verification against official channels.",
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
  {
    date: "2026-11-06",
    signal: "Weekly update: Day 3 beta testing has begun; the developer is fixing issues from the first beta build; a new Columbina scene was added; a new scene-transition animation with intense shaking was introduced (the developer says it will be toned down)",
    source: "Official TFC Blog (\"Weekly Update\")",
    status: "VERIFIED — official source; beta-testing progress, not a public beta or release date",
  },
  {
    date: "2026-11-13",
    signal: "Blog notice (mod team): the developer is having connectivity issues (power outage), so this week's posts — including the weekly update — are delayed",
    source: "Official TFC Blog notice",
    status: "Cadence note only — no development signal either way",
  },
  {
    date: "2026-11-17",
    signal: "Official blog published a character-memory extra (\"Echoes of the Past\", from the Patreon character-vote series) to bridge the outage delay; the post notes the delayed posts are expected the next day; the November weekly progress update is still pending",
    source: "Official TFC Blog",
    status: "Extra content + cadence note — not a progress weekly, not a release signal",
  },
  {
    date: "2026-11-20",
    signal: "Quick update (official blog): progress on the update has been significant; the merch store's payment integration is having issues and is being tested; a message for the Brazilian fandom was teased; another \"Echoes of the Past\" extra was planned for the weekend; a detailed update with images was promised \"next week\"",
    source: "Official TFC Blog (\"Quick Update!\")",
    status: "Brief cadence/progress note — detailed weekly update still pending; not a release signal",
  },
  {
    date: "2026-11-24",
    signal: "Creator's Bluesky resumed posting after a ~5-month hiatus (3 posts): official The Freak Circus deskmats announced in collaboration with EpicDesk and SnowDay Media — two designs, available until December 31, 20% off when buying both; the first physical sample has been received; the creator says regular Friday posts will resume",
    source: "Creator Bluesky (@nekoblackcat)",
    status: "Official merch news + social return — no Day 3 release signal",
  },
  {
    date: "2026-11-27",
    signal: "Weekly update (mirrored on Bluesky 2026-11-28 UTC): rushed to finish one of the routes; images, dialogue and sound finally working together; script expanded with one additional ending already 100% finished; moving on to another route; Day 2-style introduction and name input working; updated route-map preview promised soon",
    source: "Official TFC Blog (\"Weekly Update 💚\")",
    status: "Confirmed route/ending progress — a finished ending or route section is not full-update completion, a public build, or a release date",
  },
  {
    date: "2026-12-04",
    signal: "Official blog post (\"Hello again everyone!\"): updates are posted every other week with more news promised next week; merch shop already in testing with issues being worked on; Harlequin won the Patreon poll for the next \"Echoes of the Past\" extra; EpicDesk/SnowDay giveaways being organized",
    source: "Official TFC Blog",
    status: "Cadence + community/merch notes — no Day 3 release signal",
  },
  {
    date: "2026-12-11",
    signal: "Small update: setbacks and a busier-than-usual week; no images to show because dialogue is programmed before artwork (mostly black screens with dialogue for now); more to show next week; \"getting very close to the halfway point of the game in terms of programming\"; teased something for Sunday",
    source: "Official TFC Blog (\"Small update\")",
    status: "Confirmed programming progress — the halfway estimate covers programming only, not overall completion, a public build, or a release date",
  },
  {
    date: "2026-12-13",
    signal: "Creator's Bluesky (3 posts): EpicDesk × SnowDay Media giveaway announced — six winners each choose one official deskmat/playmat (\"Welcome to the Show\" or \"Double Trouble\"); free entry via Gleam, closing December 20 at 11:59 PM Brasilia time (fulfills the Sunday tease from the 12-11 post)",
    source: "Creator Bluesky (@nekoblackcat)",
    status: "Official merch/community activity — no Day 3 progress or release signal",
  },
  {
    date: "2026-12-18",
    signal: "Official blog published the community-voted extra \"Echoes of the past - Harlequin\" (the Patreon poll winner announced 2026-12-05), continuing the character-past series that does not affect the main story",
    source: "Official TFC Blog",
    status: "Extra content — not a Day 3 progress or release signal",
  },
  {
    date: "2026-12-19",
    signal: "Weekly update (\"More update - Day 3\"): the developer says the update is \"actually halfway done\" overall — everything is working and only a few pieces of artwork remain; the update now includes two bad endings, new transitions, and new text effects; it already has at least 2,314 lines of code and more than 30 new images; every route and choice has its own consequences; AMA stays on hold until shop issues are resolved (first \"overall halfway\" statement — previous 12-11 statement covered programming only)",
    source: "Official TFC Blog (\"More update - Day 3\")",
    status: "Confirmed overall progress — halfway done is not full completion, a public build, or a release date",
  },
  {
    date: "2026-12-21",
    signal: "Official blog announced \"Official translators results #2\": new official translators for Bengali, Korean, Spanish and Turkish, bringing official translator coverage to 17 languages; applications for remaining languages stay open (translator expansion, likely groundwork for multi-language Day 3 — not a date signal)",
    source: "Official TFC Blog (mod yucu)",
    status: "Official team/community news — not a Day 3 progress or release signal",
  },
  {
    date: "2026-12-21",
    signal: "Official blog post (\"Prorrogação!\"): the Lolja official merch promotion (buy 2 T-shirts get 1 free plus a poster) extended through January 7, 2027 (merch operations)",
    source: "Official TFC Blog",
    status: "Official merch news — no Day 3 progress or release signal",
  },
  {
    date: "2026-12-23",
    signal: "Official blog note (\"Quick note about Lolja!\"): Lolja is individually double-checking all international orders by email (name, shipping address, documents) before dispatch; the buy-2-get-1-free T-shirt promo (code GANHECAMISETA) plus free poster continues through January 7, 2027 (merch logistics)",
    source: "Official TFC Blog",
    status: "Official merch news — no Day 3 progress or release signal",
  },
  {
    date: "2026-12-25",
    signal: "Official blog holiday post (\"As the year draws to a close…\"): team holiday wishes and thanks to the community; no development or release information (team post by mod darth)",
    source: "Official TFC Blog (mod darth)",
    status: "Holiday/community post — no development or release signal",
  },
  {
    date: "2026-12-26",
    signal: "Creator Patreon post (\"Sorry guys\"): the planned weekly update is postponed — the creator is overwhelmed and could not put it together that day, moving it to Wednesday, December 30, with \"plenty to show\" promised (a posting delay, not a delay of the game update itself)",
    source: "Creator Patreon (Neko Bueno)",
    status: "Cadence note — update post postponed to Dec 30; not a release or delay signal",
  },
  {
    date: "2026-12-29",
    signal: "Official blog post (\"Last call before the curtain falls~\"): final reminder that the official deskmat/playmat campaign with EpicDesk and SnowDay Media (\"Welcome to the Show\" / \"Double Trouble\" designs) ends December 31, 2026 — after that the designs will not return (merch deadline)",
    source: "Official TFC Blog",
    status: "Official merch news — no Day 3 progress or release signal",
  },
];

export default function Day3ReleaseDatePage() {
  return (
    <main className="min-h-screen bg-surface">
      <Navigation />

      {/* Hero + Verification Status */}
      <section className="bg-surface min-h-[50vh] flex flex-col justify-center pt-8 pb-16 px-4 md:px-16 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-surface" />
        </div>
        <div className="max-w-4xl mx-auto w-full relative z-10">
          <div className="flex flex-wrap gap-3 mb-6">
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">STATUS CHECK</span>
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">FAN-MAINTAINED</span>
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-primary/50 text-primary">VERIFICATION-FIRST</span>
          </div>
          <h1 className="font-[Creepster] text-4xl md:text-6xl text-primary mb-6">
            Day 3 Release Tracker
          </h1>
          <p className="text-on-surface-variant text-lg max-w-2xl mb-8">
            Is Freak Circus Day 3 out? Is there a release date? What&apos;s the latest verified news? Three answers, one page — confirmed facts separated from community speculation.
          </p>

          {/* Verification Status Card */}
          <div className="bg-surface-container border-2 border-primary/40 p-6 max-w-2xl">
            <div className="flex items-center justify-between gap-3 mb-4 flex-wrap">
              <span className="font-[JetBrains_Mono] text-xs text-primary">VERIFICATION STATUS</span>
              <span className="font-[JetBrains_Mono] text-xs text-on-surface-variant">
                Last verified: {LAST_VERIFIED}
              </span>
            </div>
            <p className="text-foreground text-2xl font-bold mb-2">
              Not officially announced.
            </p>
            <p className="text-on-surface-variant text-sm mb-4">
              No release date, no public beta, no playable Day 3 build. The current public version remains {CURRENT_VERSION} ({RELEASED_DAYS_LABEL}). A closed beta is in progress.
            </p>
            <p className="text-on-surface-variant text-xs border-t border-outline/20 pt-3">
              We track official announcements and separate confirmed information from community speculation. The date above changes only when we complete a real check of official sources — never to simulate freshness.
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

      {/* Release Status */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">Release Status</h2>
          <p className="text-on-surface-variant text-sm mb-8">
            Every row answers one specific question. Anything not backed by an official source is marked <StatusBadge kind="unknown">NOT ANNOUNCED</StatusBadge> or <StatusBadge kind="theory">SPECULATION</StatusBadge> — we don&apos;t fill gaps with guesses.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-outline/20">
              <thead>
                <tr className="border-b border-outline/20 bg-surface-container/70">
                  <th className="p-4 text-left font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase tracking-wider">Item</th>
                  <th className="p-4 text-left font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase tracking-wider">Status</th>
                  <th className="p-4 text-left font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase tracking-wider">Basis</th>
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
            <Link href="/guides/save-resume" className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors group">
              <div className="font-[JetBrains_Mono] text-xs text-primary mb-2">PREPARE</div>
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground group-hover:text-primary transition-colors mb-2">Set Up Save Files</h3>
              <p className="text-on-surface-variant text-sm">Create separate saves for each route. Community members have speculated about a hidden counter that tracks player history, but this is unverified.</p>
            </Link>
          </div>
        </div>
      </section>

      {/* What Is Officially Confirmed */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">What Is Officially Confirmed?</h2>
          <p className="text-on-surface-variant text-sm mb-8">
            Only statements traceable to an official source. Each item names its basis.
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

      {/* Latest Verified Updates（倒序） */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">Latest Verified Updates</h2>
          <p className="text-on-surface-variant text-sm mb-8">
            Reverse chronological — newest first. Each entry records the date, the signal, its source, and how much weight it deserves.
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
                  <span className="text-on-surface-variant text-xs">Source: {event.source}</span>
                  <span className="text-on-surface-variant text-xs">Status: {event.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Misinformation Watch */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">Misinformation Watch</h2>
          <p className="text-on-surface-variant text-sm mb-8">
            Common claims in circulation, checked against verifiable evidence. We address claims, not other websites.
          </p>
          <div className="space-y-4">
            {misinformationWatch.map((item, i) => (
              <div key={i} className="bg-surface-container border border-outline/20 p-6">
                <div className="flex items-start justify-between gap-3 flex-wrap mb-3">
                  <h3 className="font-[Epilogue] text-foreground font-bold text-sm">{item.claim}</h3>
                  <StatusBadge kind={item.verdict}>{item.verdictLabel}</StatusBadge>
                </div>
                <p className="text-on-surface-variant text-sm leading-relaxed">
                  <span className="font-[JetBrains_Mono] text-xs text-primary block mb-1">EVIDENCE</span>
                  {item.evidence}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Where to Check Official News */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">Where to Check Official News</h2>
          <p className="text-on-surface-variant text-sm mb-8">
            These are the only channels whose statements we treat as confirmed. If a claim can&apos;t be traced here, it stays unverified.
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

      {/* Change Log */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">Change Log</h2>
          <p className="text-on-surface-variant text-sm mb-8">
            What changed on this page, when, and why. The &quot;last verified&quot; date at the top only moves when a real source check is recorded here.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-outline/20">
              <thead>
                <tr className="border-b border-outline/20 bg-surface-container/70">
                  <th className="p-3 text-left font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase">Date</th>
                  <th className="p-3 text-left font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase">Change</th>
                  <th className="p-3 text-left font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase">Source</th>
                  <th className="p-3 text-left font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase">Reason</th>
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
