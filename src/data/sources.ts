/**
 * Source Registry (V3 §3)
 *
 * Every fact in the site must trace back to a source registered here.
 * Fact → Source → Page. Pages never invent sources.
 *
 * Source tiers (V3 §1 Rule 1):
 *   A. Official         — developer post / official itch.io page / official site
 *   B. Direct Evidence  — game file, screenshot, reproducible gameplay
 *   C. Reliable Ref     — verifiable database (VNDB etc.)
 *   D. Community Report — player reports; can only support COMMUNITY_REPORTED
 *   E. Theory           — interpretation; never enters Confirmed Facts
 */

export type SourceType = "official" | "game_file" | "video" | "database" | "community";

export interface Source {
  id: string;
  type: SourceType;
  title: string;
  url?: string;
  publishedAt?: string;
  checkedAt?: string;
  notes?: string;
}

export const SOURCES: readonly Source[] = [
  {
    id: "itch-page",
    type: "official",
    title: "The Freak Circus — official itch.io page (Garula)",
    url: "https://garula.itch.io/the-freak-circus",
    checkedAt: "2026-09-18",
    notes:
      "Status: Prototype. Current build files: thefreakcircus-0.2 (apk/pc/linux/mac/web), updated 2026-02-22. Features: 1 bad ending. Planned: Pierrot's / Harlequin's / Protagonist's / All together endings.",
  },
  {
    id: "devlog-almost-there",
    type: "official",
    title: "Devlog — \"Almost there!\" (Garula, Nov 2025)",
    url: "https://garula.itch.io/the-freak-circus/devlog/1032727/almost-there",
    publishedAt: "2025-11",
    checkedAt: "2026-09-18",
    notes:
      "Pre-Day-2 devlog: \"Alongside Pierrot and Harlequin, this update will properly introduce you to Ticket Taker, Jester, and the Doctor — you probably remember them from the 'Missing' bad end.\" Establishes: Missing ending predates Day 2; the three characters appear in it.",
  },
  {
    id: "devlog-chinese-update",
    type: "official",
    title: "Devlog — \"Chinese language update\" (Garula, 2026-02-22)",
    url: "https://garula.itch.io/the-freak-circus/devlog/1406964/chinese-language-update",
    publishedAt: "2026-02-22",
    checkedAt: "2026-09-18",
    notes: "Latest build refresh (v0.2 files dated 2026-02-22). Confirms v0.2 is still the current public build as of this date.",
  },
  {
    id: "vndb",
    type: "database",
    title: "VNDB — The Freak Circus (Circo dos Horrores)",
    url: "https://vndb.org/",
    checkedAt: "2026-09-18",
    notes: "Database entry exists (Portuguese title \"Circo dos Horrores\"). No version field exposed via API.",
  },
  {
    id: "community-playtime",
    type: "community",
    title: "Community playthrough reports (Day 1 + Day 2 combined)",
    checkedAt: "2026-08-17",
    notes: "Basis for the ≈1h17m community-reported playtime estimate. Approximate only — itch.io lists average session as ~30 min.",
  },
  {
    id: "guide-day1-missing",
    type: "community",
    title: "Independent Day 1 walkthroughs describing the Missing trigger",
    checkedAt: "2026-09-18",
    notes:
      "Two independent fan walkthroughs describe: Day 1 opening \"do nothing\" → Missing ending path resolving at the circus. Consistent with official devlog reference. Used as corroboration, not primary source.",
  },
  {
    id: "guide-save-thefreakcircus-my",
    type: "community",
    title: "How to Save, Backup, and Resume The Freak Circus (Browser & Standalone)",
    url: "https://thefreakcircus.my/en/the-freak-circus/save-resume",
    publishedAt: "2026-05-19",
    checkedAt: "2026-09-21",
    notes:
      "Ren'Py web Export Saves / savegames.zip / import steps. Fan-run portal, not official.",
  },
  {
    id: "guide-save-location-click",
    type: "community",
    title: "Where are The Freak Circus save files located?",
    url: "https://thefreakcircusguide.click/q/save-location",
    checkedAt: "2026-09-21",
    notes:
      "Standard Ren'Py save paths (Windows AppData/Roaming RenPy folder etc.); source labels itself community-observed (checked 2026-06-30).",
  },
  {
    id: "guide-download-freakcircus-online",
    type: "community",
    title: "The Freak Circus Download - PC, Mac, Linux & Android",
    url: "https://freakcircus.online/en/download",
    checkedAt: "2026-09-21",
    notes:
      "Android save path /Android/data/garula.thefreakcircus/files/saves/ (package name matches official itch.io APK).",
  },
] as const;

export function getSource(id: string): Source | undefined {
  return SOURCES.find((s) => s.id === id);
}
