import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import Day3Subscribe from "@/components/Day3Subscribe";
import { DE_FOOTER_NOTE, DE_STATUS_LABELS } from "@/i18n/de";
import { CURRENT_VERSION, ENDINGS_PLANNED, RELEASED_DAYS_LABEL } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Freak Circus Tag 3 Release Tracker — Kein Datum bekannt (Verifiziert) | Deutsch",
  description:
    "Verifizierter Tracker für The Freak Circus Tag 3: kein offizielles Veröffentlichungsdatum angekündigt, keine öffentliche Build. Zuletzt gegen offizielle Quellen geprüft — bestätigte Updates, widerlegte Gerüchte und wo man offizielle Nachrichten findet.",
  keywords: [
    "The Freak Circus Tag 3 Datum",
    "Freak Circus v0.3",
    "Tag 3 Release",
    "Freak Circus Update",
    "Tag 3 bestätigt",
    "Freak Circus Entwicklung",
    "Tag 3 Status",
    "Freak Circus Roadmap",
  ],
  openGraph: {
    title: "Freak Circus Tag 3 Release Tracker — Kein Datum bekannt (Verifiziert)",
    description:
      "Verifizierter Tracker für The Freak Circus Tag 3: kein offizielles Veröffentlichungsdatum, keine öffentliche Build. Bestätigte Updates, widerlegte Gerüchte und offizielle Quellen.",
    type: "article",
    url: "https://freak-circus.com/de/day-3",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Freak Circus Tag 3 Release Tracker — Kein Datum bekannt (Verifiziert)",
    description:
      "Verifizierter Tracker für The Freak Circus Tag 3: kein offizielles Veröffentlichungsdatum, keine öffentliche Build. Bestätigte Updates, widerlegte Gerüchte und offizielle Quellen.",
  },
  alternates: {
    canonical: "https://freak-circus.com/de/day-3",
  },
};

const LAST_VERIFIED = "2026-12-30";

/* Status-Badge: Farben wie EN-Version, Texte auf Deutsch (DE_STATUS_LABELS wo vorhanden) */
const badge = {
  confirmed: "bg-primary/15 text-primary border-primary/40",
  unknown: "bg-surface-container text-on-surface-variant border-outline/30",
  unverified: "bg-blood/10 text-blood border-blood/40",
  theory: "bg-tertiary/10 text-tertiary border-tertiary/40",
} as const;

const badgeLabel: Record<BadgeKind, string> = {
  confirmed: DE_STATUS_LABELS.confirmed,
  unknown: "Nicht bekannt",
  unverified: DE_STATUS_LABELS.unverified,
  theory: DE_STATUS_LABELS.theory,
};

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
    q: "Wann erscheint Tag 3 von The Freak Circus?",
    a: "Ein offizielles Veröffentlichungsdatum wurde nicht angekündigt. Die Entwicklerin hat weder ein Datum, ein Beta-Zeitfenster noch eine spielbare Version von Tag 3 genannt.",
  },
  {
    q: "Ist Tag 3 bestätigt?",
    a: "Tag 3 befindet sich in aktiver Entwicklung — bestätigt durch die öffentliche Roadmap der Entwicklerin und die wöchentlichen Blog-Updates. «In Entwicklung» ist jedoch nicht dasselbe wie «veröffentlicht» oder «Datum angekündigt».",
  },
  {
    q: "Ist Tag 3 in der Beta?",
    a: "Eine geschlossene Beta läuft: Die Entwicklerin bestätigte am 29. Oktober 2026, dass die ersten Beta-Tests begonnen haben; das Wochen-Update vom 30. Oktober beschreibt die Fehlerbehebung an Beta-Teilen. Es gibt keine öffentliche Beta-Anmeldung, kein Zeitfenster und keine Build.",
  },
  {
    q: "Kann ich Tag 3 jetzt spielen?",
    a: `Nein. Es gibt keine öffentliche Tag-3-Build, keine Beta und keinen Frühzugang. Die aktuelle öffentliche Version ist ${CURRENT_VERSION}. Jede Seite, die einen Tag-3-Download, ein APK oder eine geleakte Build anbietet, ist unbestätigt und möglicherweise unsicher.`,
  },
  {
    q: "Werden meine Speicherstände in Tag 3 übernommen?",
    a: "Die Entwicklerin hat Details zur Speicherstand-Kompatibilität nicht bestätigt. Nach üblicher Praxis bei Visual Novels können Speicherstände übernommen werden, aber das ist nicht garantiert.",
  },
  {
    q: "Welchen Inhalt wird Tag 3 haben?",
    a: "Es wurde keine offizielle Inhaltsliste veröffentlicht. Zur Community-Spekulation gehören neue Enden, erweiterte Charakterrouten und die Handlungslinie des Ticket Taker — nichts davon ist bestätigt.",
  },
  {
    q: "Sind YouTube-Videos zu Tag 3 echt?",
    a: "Nein. Zum Zeitpunkt der letzten Verifizierung existiert keine öffentliche Tag-3-Build. YouTube-Videos, die Tag-3-Inhalte, Leaks oder freigeschaltete Szenen zeigen wollen, verwenden gefälschte, modifizierte oder spekulative Inhalte.",
  },
  {
    q: "Was soll ich machen, während ich auf Tag 3 warte?",
    a: `Spiele die aktuelle ${CURRENT_VERSION}-Build. Die aktuelle Build hat 1 bestätigtes Ende (Missing). Die Entwicklerin hat ${ENDINGS_PLANNED} weitere Enden geplant, aber noch keines davon ist implementiert. Lies das Lore-Archiv und speichere vor jeder wichtigen Entscheidung.`,
  },
];

/* Release-Status-Tabelle: Eintrag/Status/Beleg */
const releaseStatusRows: { item: string; kind: BadgeKind; status: string; note: string }[] = [
  { item: "Tag-3-Veröffentlichungsdatum", kind: "unknown", status: badgeLabel.unknown, note: "Zu keinem Zeitpunkt von der Entwicklerin genannt" },
  { item: "Spielbare öffentliche Build", kind: "unknown", status: "Keine", note: `itch.io bietet weiterhin ${CURRENT_VERSION} (${RELEASED_DAYS_LABEL})` },
  { item: "Offizielle Veröffentlichungsankündigung", kind: "unknown", status: "Nicht erfolgt", note: "Kein Release-Post in offiziellen Kanälen" },
  { item: "Entwicklungsfortschritt", kind: "confirmed", status: "Tag-3-Beta-Tests laufen (seit Oktober 2026)", note: "Entwicklerpost 2026-10-29 + Wochen-Update 2026-11-27 (Bilder, Dialoge und Sound einer Route laufen zusammen; ein hinzugefügtes Ende fertiggestellt) + Programmier-Update 2026-12-11 (nur Programmierung nahe der Hälfte) + Gesamtfortschritts-Update 2026-12-19 (Update „insgesamt tatsächlich zur Hälfte fertig“ — alles funktioniert, nur wenige Artworks offen; zwei Bad Endings enthalten)" },
  { item: "Öffentliche Beta", kind: "unknown", status: "Nicht verfügbar", note: "Nur geschlossene Beta; keine Anmeldung und kein Zeitfenster angekündigt" },
  { item: "Verfügbarkeit von «Kapitel 3»", kind: "unknown", status: "Nicht bestätigt", note: "«Kapitel 3» ist der Community-Name für dasselbe Tag-3-Update" },
];

const officiallyConfirmed = [
  "Das Update befindet sich in aktiver Entwicklung durch die einzige Entwicklerin (Kanon-Klärungspost, 05.10.2026).",
  "Das Skript des Updates ist fertig; Programmierung und Grafik sind die verbleibende Arbeit (Roadmap + Wochen-Updates seit Mitte 2026).",
  "Eine geschlossene Beta läuft: Die ersten Beta-Tests begannen vor dem 29.10.2026; in der Woche vom 30.10.2026 ging es um die Korrektur von Beta-Teilen hinsichtlich Funktion und Präsentation (offizielle Posts, 29.10.2026 / 30.10.2026).",
  "Die Tag-3-Beta deckt rund 30–40 % dessen ab, was das Update enthalten wird — die eigene Umfangsschätzung der Entwicklerin, kein Zeitplan (Wochen-Update, 16.10.2026).",
  "Die Entwicklerin möchte das Update noch in diesem Jahr veröffentlichen, kann aber ausdrücklich kein Datum versprechen (offizielles AMA, 28.08.2026).",
  `Die aktuelle öffentliche Build ist ${CURRENT_VERSION} mit einem bestätigten Ende (Missing); ${ENDINGS_PLANNED} weitere Enden sind geplant, aber noch nicht implementiert (offizielle FAQ-Planung + Verifizierung im Spiel).`,
  "Nur offizielle Blogs und offizielle soziale Medien gelten als Kanon-Bestätigung; persönliche Blogs von Moderatoren nicht (Entwickleraussage, 05.10.2026).",
];

/* Fehlinfo-Watch: Behauptung/Beleg/Urteil — keine Website wird namentlich genannt */
const misinformationWatch = [
  {
    claim: "«Tag 3 Vollversion-Download» oder Tag-3-APK-Dateien",
    evidence: `Es existiert keine öffentliche Tag-3-Build; die einzige legale Quelle ist der offizielle itch.io-Eintrag, der weiterhin ${CURRENT_VERSION} anbietet (geprüft am ${LAST_VERIFIED}). Unbefugte Kopien werden häufig mit Adware gebündelt.`,
    verdict: "unverified" as BadgeKind,
    verdictLabel: "FALSCH / UNSICHER",
  },
  {
    claim: "Geleaktes Tag-3-Gameplay oder Videos mit freigeschalteten Szenen",
    evidence: "Da keine öffentliche oder geleakte Build existiert, kann als Tag 3 präsentiertes Bildmaterial nicht aus dem echten Spiel stammen. In diesem Bereich sind gefälschte, modifizierte oder spekulative Inhalte verbreitet.",
    verdict: "unverified" as BadgeKind,
    verdictLabel: "KEIN ECHTES GAMEPLAY",
  },
  {
    claim: "Konkrete Tag-3-Veröffentlichungstermine in sozialen Netzwerken",
    evidence: "Die Entwicklerin erklärte, dass es keinen festen Zeitpunkt gibt und sie kein Datum versprechen kann (offizielles AMA, 28.08.2026). Jeder konkrete Termin, der nicht über offizielle Kanäle gepostet wurde, stammt nicht von der Entwicklerin.",
    verdict: "unverified" as BadgeKind,
    verdictLabel: "NICHT OFFIZIELL",
  },
  {
    claim: "Detaillierte Tag-3-Mechaniken, Werte und Enden-Guides",
    evidence: "Die geschlossene Beta deckt nur rund 30–40 % des Updates ab (Schätzung der Entwicklerin, 16.10.2026), und Dialoge werden noch finalisiert (30.10.2026). Komplette Mechanik-Guides vor der Veröffentlichung sind Spekulation, keine Verifizierung.",
    verdict: "theory" as BadgeKind,
    verdictLabel: "SPEKULATION",
  },
  {
    claim: "«Tag 3 ist abgesagt / aufgegeben»",
    evidence: "Widersprochen durch wöchentliche Entwicklungs-Updates bis einschließlich 19.12.2026 und die laufende geschlossene Beta (offizielle Posts).",
    verdict: "unverified" as BadgeKind,
    verdictLabel: "WIDERLEGT",
  },
];

const officialSources = [
  {
    name: "Offizieller itch.io-Eintrag",
    url: "https://garula.itch.io/the-freak-circus",
    note: "Aktuelle öffentliche Build, Dateien und der einzige legale Download.",
  },
  {
    name: "Offizielles itch.io-Devlog",
    url: "https://garula.itch.io/the-freak-circus/devlog",
    note: "Release-Posts und Versionsankündigungen, direkt von der Entwicklerin.",
  },
  {
    name: "Offizielles TFC-Blog",
    url: "https://freakcircusofhorrors.tumblr.com",
    note: "Wöchentliche Tag-3-Entwicklungs-Updates und Entwickleraussagen, veröffentlicht im offiziellen Tumblr des Creators (@freakcircusofhorrors).",
  },
  {
    name: "Soziale Konten der Entwicklerin",
    url: null,
    note: "Roadmap-Tumblr der Entwicklerin und offizielle X-Konten. Laut Entwickleraussage (05.10.2026) sind dies die Kanäle für Kanon-Bestätigung.",
  },
];

const changeLog = [
  {
    date: "30.12.2026",
    change: "Quellen geprüft: die „Quick note about Lolja!“-Notiz vom 23.12.2026 hinzugefügt (Lolja prüft internationale Bestellungen einzeln per E-Mail; 2-für-1-Aktion mit Poster bis 07.01.2027), der Feiertagsbeitrag vom 25.12.2026 (Urlaubswünsche des Teams — keine Entwicklungsinfos), der Patreon-Post „Sorry guys“ vom 26.12.2026 (Wochen-Update auf Mittwoch, den 30.12. verschoben, „viel zu zeigen“ versprochen) und der Beitrag „Last call before the curtain falls~“ vom 29.12.2026 (offizielle Deskmat/Playmat-Kampagne mit EpicDesk und SnowDay Media endet am 31.12.2026). Patreon-Sitemap ebenfalls geprüft: neueste Aktivität sind das Extra „Echoes of the past - Doctor“ vom 24.12.2026 und die Abstimmung „Echoes of the Past - vote“ vom 29.12.2026 — kein Entwicklungsbeitrag. Das offizielle itch.io liefert weiterhin v0.2 (vier Dateien); Devlog unverändert; letzter Bluesky-Post der Entwicklerin am 16.12.2026. Status unverändert: kein Releasedatum, kein öffentlicher Build.",
    source: "Offizieller TFC-Blog (23.12.2026, 25.12.2026, 29.12.2026), Patreon der Entwicklerin (26.12.2026), Patreon-Sitemap, offizielle itch.io-Seite & Devlog",
    reason: "Wöchentliche planmäßige Prüfung offizieller Kanäle.",
  },
  {
    date: "23.12.2026",
    change: "Quellen geprüft: Wochen-Update des offiziellen Blogs vom 19.12.2026 hinzugefügt („More update - Day 3“: das Update ist „insgesamt tatsächlich zur Hälfte fertig“ — alles funktioniert, nur wenige Artworks offen; zwei Bad Endings, neue Übergänge und Texteffekte; mindestens 2.314 Codezeilen und mehr als 30 neue Bilder; AMA pausiert bis die Shop-Probleme gelöst sind), dazu das Harlequin-Extra „Echoes of the past“ vom 18.12.2026 (Gewinner der Patreon-Abstimmung), „Official translators results #2“ vom 21.12.2026 (Bengalisch, Koreanisch, Spanisch, Türkisch — 17 Sprachen mit offiziellem Übersetzer; Bewerbungen offen) und der Post „Prorrogação!“ vom 21.12.2026 (Lolja-Aktion bis 07.01.2027 verlängert). Offizielles itch.io liefert weiterhin v0.2 (vier Dateien); Devlog unverändert; letzter Bluesky-Post der Entwicklerin am 16.12.2026. Status unverändert: kein Releasedatum, kein öffentlicher Build.",
    source: "Offizieller TFC-Blog (18.12.2026, 19.12.2026, 21.12.2026 ×2), Bluesky der Entwicklerin (16.12.2026), offizielle itch.io-Seite & Devlog",
    reason: "Wöchentliche planmäßige Prüfung offizieller Kanäle.",
  },
  {
    date: "16.12.2026",
    change: "Quellen geprüft: Wochen-Update des offiziellen Blogs vom 27.11.2026 hinzugefügt (Bilder, Dialoge und Sound einer Route funktionieren endlich zusammen; ein dem Skript hinzugefügtes Ende zu 100 % fertig; Wechsel zu einer anderen Route; Intro im Stil von Tag 2 und Namenseingabe funktionieren), dazu der Post vom 04.12.2026 (Zweiwochen-Rhythmus bestätigt, Shop im Testbetrieb, Harlequin gewinnt die Patreon-Abstimmung für das nächste „Echoes of the Past“, EpicDesk/SnowDay-Gewinnspiele in Vorbereitung) und das Kurzupdate vom 11.12.2026 (Programmierung der Hälfte des Spiels sehr nahe – nur in Bezug auf Programmierung; Dialoge werden vor den Artworks programmiert, daher vorerst überwiegend schwarze Bildschirme mit Text), sowie das Bluesky-Gewinnspiel der Entwicklerin vom 13.12.2026 mit EpicDesk/SnowDay (6 Gewinner, kostenlose Teilnahme, endet am 20. Dezember 23:59 Uhr brasilianischer Zeit). Offizielles itch.io liefert weiterhin die vier v0.2-Dateien; Devlog unverändert. Status unverändert: kein Releasedatum, kein öffentlicher Build.",
    source: "Offizieller TFC-Blog (27.11.2026, 04.12.2026, 11.12.2026), Bluesky der Entwicklerin (13.12.2026), offizielle itch.io-Seite & Devlog",
    reason: "Wöchentliche planmäßige Prüfung offizieller Kanäle.",
  },
  {
    date: "25.11.2026",
    change: "Quellen geprüft: Kurzupdate des offiziellen Blogs vom 20.11.2026 ergänzt (erhebliche Fortschritte am Update; Zahlungsintegration des Merch-Shops mit Problemen und im Test; ausführliches Update mit Bildern für die folgende Woche versprochen) sowie Rückkehr des Bluesky der Entwicklerin am 24.11.2026 (offizielle The-Freak-Circus-Desk-Mats mit EpicDesk und SnowDay Media angekündigt — zwei Designs, bis 31. Dezember erhältlich, 20 % Rabatt beim Kauf beider; reguläre Freitags-Posts werden fortgesetzt). Status unverändert: kein Release-Datum, kein öffentlicher Build.",
    source: "Offizielles TFC-Blog (Kurzupdate 20.11.2026), Bluesky der Entwicklerin (24.11.2026)",
    reason: "Geplante wöchentliche Prüfung der offiziellen Kanäle.",
  },
  {
    date: "18.11.2026",
    change: "Quellen geprüft: Rhythmus-Einträge des offiziellen Blogs ergänzt — 13.11.2026 (Hinweis auf Verzögerung durch Stromausfall/Verbindungsprobleme) und 17.11.2026 (Patreon-Voting-Beigabe „Echoes of the Past“ als Überbrückung; Fortschritts-Wochen-Update weiterhin ausstehend). Status unverändert: kein Release-Datum, kein öffentlicher Build.",
    source: "Offizielles TFC-Blog (Hinweis 13.11.2026, Post 17.11.2026)",
    reason: "Geplante wöchentliche Prüfung der offiziellen Kanäle.",
  },
  {
    date: "2026-11-05",
    change: "Seite als Release Tracker neu strukturiert: Kopfzeile mit Verifizierungsstatus, Release-Status-Tabelle, verifizierte Updates in umgekehrter Chronologie, Fehlinfo-Watch und dieses Änderungsprotokoll.",
    source: "Redaktion (diese Seite)",
    reason: "Verifizierungsstatus und Update-Verlauf explizit machen; seit der letzten Quellenprüfung keine neuen offiziellen Fakten.",
  },
  {
    date: "2026-11-04",
    change: "Quellen geprüft; Status unverändert: kein Veröffentlichungsdatum, keine öffentliche Build. Aussage zur geschlossenen Beta vom 29.10.2026 und Wochen-Update vom 30.10.2026 ergänzt.",
    source: "Offizielles TFC-Blog (Post vom 29.10.2026, Wochen-Update vom 30.10.2026)",
    reason: "Geplante wöchentliche Verifizierung gegen offizielle Kanäle.",
  },
  {
    date: "2026-11-07",
    change: "Quellen gegen offizielle Kanäle geprüft; 4 verifizierte Timeline-Einträge ergänzt (06.11.2026, 30.10.2026, 23.10.2026, 16.10.2026, alle aus dem offiziellen TFC-Blog Weekly Update); Entwicklungsfortschritt aktualisiert: Tag-3-Beta-Tests laufen (seit Oktober 2026).",
    source: "Offizielles TFC-Blog (Weekly Update, per RSS geprüft)",
    reason: "Geplante wöchentliche Verifizierung gegen offizielle Kanäle.",
  },
];

const timelineEvents = [
  {
    date: "Anfang 2025",
    signal: "Die offizielle itch.io-Seite vermerkt, dass die Geschichte noch einen weiteren Tag im Spiel andauert und sich noch in Entwicklung befindet",
    source: "Offizieller itch.io-Eintrag",
    status: "Offiziell — bestätigt die Entwicklungsrichtung",
  },
  {
    date: "Mitte 2025",
    signal: "Die Community-Diskussion wächst; Spieler beginnen, in itch.io-Kommentaren und auf sozialen Plattformen nach Tag 3 zu fragen",
    source: "itch.io-Kommentare, Reddit, Tumblr",
    status: "Community-Beobachtung — kein Release-Signal",
  },
  {
    date: "Ende 2025",
    signal: "Mit der Entwicklerin verknüpfte Notizen erwähnen Fortschritte am Skript des neuen Updates",
    source: "Entwicklerinnen-Tumblr",
    status: "Fortschrittssignal — keine öffentliche Build und kein Datum",
  },
  {
    date: "Anfang 2026",
    signal: "Die Entwicklerin bestätigt, dass das Skript des neuen Updates fertig ist; Code-Fixes und die Behebung kleinerer Bugs laufen",
    source: "Entwicklerinnen-Tumblr / Community-Bericht",
    status: "Fortschrittssignal — stärker als keine Nachricht, aber kein Veröffentlichungsdatum",
  },
  {
    date: "Mitte 2026",
    signal: "YouTube-Videos und Shorts verwenden Titel wie «Tag-3-Leak» oder «freigeschaltete Szene»",
    source: "YouTube",
    status: "Unbestätigte Community-Inhalte — kein Beweis für eine spielbare Build",
  },
  {
    date: "08.07.2026",
    signal: `Offizielle itch.io-Seite, Devlog und Entwicklerinnen-Tumblr geprüft. itch.io zeigt weiterhin die öffentlichen ${CURRENT_VERSION}-Dateien; der neueste sichtbare Devlog-Eintrag ist ein chinesischer Sprach-Update, kein Tag-3-Release-Hinweis`,
    source: "Offizielles itch.io + Devlog + Entwicklerinnen-Tumblr",
    status: "Keine offizielle öffentliche Tag-3-Build bestätigt",
  },
  {
    date: "10.07.2026",
    signal: "Das offizielle TFC-Blog meldet, dass nach der Code-Bereinigung die Entwicklung des nächsten Updates begonnen hat; das erste wöchentliche Tag-3-Entwicklungs-Update ist auf Patreon verfügbar",
    source: "Offizielles TFC-Blog",
    status: "Entwicklungsfortschritt bestätigt — keine Ankündigung einer spielbaren Build",
  },
  {
    date: "17.07.2026",
    signal: "Öffentliches Wochen-Update: Die Arbeit am Tag-3-Skript steht noch am Anfang; mehrere neue Sprites wurden hinzugefügt, zwei Hintergründe aktualisiert, eine lange Café-Szene ist in Arbeit",
    source: "Offizielles TFC-Blog",
    status: "Bestätigte öffentliche Entwicklungsdetails — keine Ankündigung einer spielbaren Build",
  },
  {
    date: "24.07.2026",
    signal: "Öffentliches Wochen-Update: Ein guter Teil der Café-Szene ist bereits programmiert; ein paar einfache Sprites fehlen noch, eventuell werden vorläufige Platzhalter genutzt, und diese Sprites können nach der Beta fertiggestellt werden",
    source: "Offizielles TFC-Blog",
    status: "Bestätigter Programmierfortschritt — keine öffentliche Beta und kein Datum",
  },
  {
    date: "Geprüft am 03.08.2026",
    signal: "Die Roadmap-Checkliste der Entwicklerin markiert Skript-Schreiben, Skript-Revision und ältere Code-/Bug-Fixes als erledigt; «Mit der Programmierung des Updates beginnen» ist der nächste offene Meilenstein",
    source: "Entwicklerinnen-Tumblr-Roadmap",
    status: "Bestätigte Meilenstein-Checkliste — nur Fortschritt, kein Release und kein Datum",
  },
  {
    date: "07.08.2026",
    signal: "Wochen-Update: Ein weiterer kleiner Abschnitt wurde hinzugefügt; grobe Test-Builds prüfen, ob Verzweigungsszenen funktionieren; die unkenntlich gemachte Verzweigungs-Karte wächst — Entscheidungen können Szenen und manchmal sogar die Dialoge selbst verändern; mehrere Varianten der Café-Szene existieren",
    source: "Offizielles TFC-Blog",
    status: "Bestätigter Programmierfortschritt — keine Ankündigung einer spielbaren Build",
  },
  {
    date: "14.08.2026",
    signal: "Wochen-Update: Gute Fortschritte beim Programmieren der Dialoge; der nächste Schritt ist die Ermittlung neuer Assets — mindestens zwei neue Grafiken plus Hintergrundänderungen; eine Lieblingsszene wurde mit versprochenen Screenshots angekündigt",
    source: "Offizielles TFC-Blog",
    status: "Bestätigter Programmierfortschritt — keine Ankündigung einer spielbaren Build",
  },
  {
    date: "22.08.2026",
    signal: "Wochen-Update: Alle Café-Dialoge angepasst und Szenen zur Verbesserung des Tempos überarbeitet; defekte Entscheidungsverzweigungen so umgebaut, dass sie ohne Einfluss auf andere Optionen funktionieren; die Entwicklerin merkt an, den «interessantesten Teil des Cafés» noch nicht erreicht zu haben",
    source: "Offizielles TFC-Blog",
    status: "Bestätigter Polish-/Umstrukturierungsfortschritt — keine Ankündigung einer spielbaren Build",
  },
  {
    date: "28.08.2026",
    signal: "AMA-Post: Die Entwicklerin sagt, dass die Beta-Tests des Updates viel Zeit in Anspruch nehmen; sie möchte das Update noch in diesem Jahr veröffentlichen, kann aber ausdrücklich nichts versprechen",
    source: "Offizielles TFC-Blog (AMA 2, Teil 24)",
    status: "Offizielle Zeitfenster-Aussage — Wunsch, kein Datum und keine Garantie",
  },
  {
    date: "29.08.2026",
    signal: "Wochen-Update: Die Entwicklerin arbeitete ausschließlich am Shop und am Spiel, mit guten Fortschritten im Anfangsabschnitt; umfangreiche Dialog-Übersetzung und -Einrichtung; neue Sprites für Harlequin, Pierrot und Jester festgelegt, mit geteilten Screenshots",
    source: "Offizielles TFC-Blog",
    status: "Bestätigter Grafik-/Programmierfortschritt — keine Ankündigung einer spielbaren Build",
  },
  {
    date: "04.09.2026",
    signal: "Blog-Hinweis: In dieser Woche kein AMA und kein Wochen-Update (Ankündigung des Blog-Teams, kein Entwicklungsmeilenstein)",
    source: "Offizielles TFC-Blog-Hinweis",
    status: "Nur Rhythmushinweis — Signal in beide Richtungen möglich",
  },
  {
    date: "12.09.2026",
    signal: "Wochen-Update: Nach ein paar freien Tagen zurück; gute Fortschritte bei Programmierung, Anpassungen und Fixes; derzeit wird ein komplizierter Abschnitt mit vielen Entscheidungen und Verzweigungen bearbeitet, weshalb Tests länger dauern können; einer der Lieblingsabschnitte der Entwicklerin erreicht (Screenshot für die folgende Woche versprochen); Hintergründe und Sprites behoben; Sprite-Fixes für den Doctor sind geplant, sobald seine Szenen an der Reihe sind",
    source: "Offizielles TFC-Blog",
    status: "Bestätigter Programmierfortschritt — keine Ankündigung einer spielbaren Build",
  },
  {
    date: "18.09.2026",
    signal: "Wochen-Update: Eine der Routen ist bereits nahezu vollständig funktionsfähig; visuelle Bugs und Dialogfehler behoben; mindestens 3–4 neue Platzhalter-Skizzen begonnen, teils mit Szenen-Varianten; die Entwicklerin erklärt, warum einzelne Bugs (z. B. ein Boss-Sprite, der nicht erscheint) Tage zur Behebung brauchen können",
    source: "Offizielles TFC-Blog",
    status: "Bestätigter Programmier-/Grafikfortschritt — keine Ankündigung einer spielbaren Build oder eines Datums",
  },
  {
    date: "25.09.2026",
    signal: "Wochen-Update: Die Entscheidungen der Café-Szene brauchten mehr Feinschliff, daher wurde mit der Programmierung zur nächsten Szene weitergezogen; weitere Skizzen und neue Hintergründe geplant, Hintergründe möglicherweise durch eine Mitarbeiterin, während die Entwicklerin an Sprites und Programmierung arbeitet; die Entwicklerin sagt, sie sei fast auf halbem Weg durch den für die Beta geplanten Inhalt (eigene Schätzung, kein Zeitplan); Woche durch einen weiteren illegalen Google-Play-Upload verzögert — die Entwicklerin plant ein offizielles kostenpflichtiges Google-Play-Mobile-Release und kündigt es an, sobald es live ist",
    source: "Offizielles TFC-Blog",
    status: "Bestätigter Fortschritt + Beta-Umfangsaussage — die Halbwegs-Schätzung ist weder eine Beta noch ein Datum",
  },
  {
    date: "03.10.2026",
    signal: "Notiz der Entwicklerin anstelle des Wochen-Updates: Diese Woche wegen Arbeitsüberlastung ausgesetzt; trotz des neuen Grafikbedarfs für neue Szenen macht die Programmierung gute Fortschritte; neuer offizieller Japan-&-Korea-X-Account (@FreakCircusJPKR) angekündigt; mögliche Regelung für brasilianische Fans als ungewiss erwähnt; neuer offizieller Kanon-Comic erschienen (von der Entwicklerin als traurig beschrieben)",
    source: "Offizielles TFC-Blog («Just a Hi!»)",
    status: "Rhythmushinweis + Fortschrittsaussage — keine Ankündigung einer spielbaren Build oder eines Datums",
  },
  {
    date: "05.10.2026",
    signal: "Entwickleraussage: Bestätigt, dass sie nach wie vor die einzige Entwicklerin von TFC ist; klärt Kanon-Grenzen — nur offizielle Blogs und offizielle soziale Medien gelten als Kanon-Bestätigung, persönliche Blogs von Moderatoren sind nicht offiziell; stellt klar, dass die Zirkusmitglieder einander wie Familie behandeln, nicht blutsverwandt sind und es unter den Charakteren keine Paare ohne den MC gibt; Support-E-Mail genannt (support@garulastudio.com)",
    source: "Offizielles TFC-Blog («Neko here»)",
    status: "Offizielle Kanon-Klärung — bestätigt die einzige aktive Entwicklerin, kein Release-Signal",
  },
  {
    date: "09.10.2026",
    signal: "Wochen-Update: Die Entwicklerin verbrachte die Woche mit Programmierung und dem Shop, daher keine neue Grafik zu zeigen (Platzhalter in Benutzung); erklärt den Workflow «erst grob programmieren» (Szenen als Skizzen programmieren, Grafik und Polish erst nach den Szenen-Entscheidungen); entschieden, eine neue, sehr kurze Szene hinzuzufügen, die Columbina kurz erwähnt; Columbina wird bald designt, damit Rückblenden-Szenen klar umrissene Silhouetten haben, ohne zu viel zu verraten; außerdem wird etwas für die brasilianische Fan-Community vorbereitet",
    source: "Offizielles TFC-Blog («Weekly Quick Update - Day3»)",
    status: "Bestätigter Programmier-/Inhaltsfortschritt — keine Ankündigung einer spielbaren Build oder eines Datums",
  },
  {
    date: "16.10.2026",
    signal: "Wochen-Update (kürzer): Die Entwicklerin nahm nach einer stressigen Phase aus gesundheitlichen Gründen ein paar Tage frei; ein Teil der Tag-3-Beta ist fertig — nur noch ein weiterer Entscheidungspfad und die Aktivierung der Namenseingabe für Spielerinnen fehlen, bevor sie testbereit ist; die Beta deckt rund 30–40 % dessen ab, was das Update enthalten wird; Fälschungen des Pierrot-Plüschtiers gemeldet, offizieller Shop bleibt Gimme Swag",
    source: "Offizielles TFC-Blog («Weekly Update! - Day3»)",
    status: "Bestätigte Beta-Fortschrittsaussage — ein Beta-Teil kurz vor Testbereitschaft, keine öffentliche Beta und kein Datum",
  },
  {
    date: "23.10.2026",
    signal: "Wochen-Update: Der Bug bei der Namenseingabe ist noch nicht gelöst, vorerst umgangen, indem dieser Teil übersprungen wird; der Großteil des Beta-Inhalts ist bereits fertig und funktioniert; nur noch ein paar Anpassungen, danach werden Variablen früherer Entscheidungen aus Tag 2 und Tag 3 ergänzt; die Entwicklerin betont, dass die Beta-Vorbereitung (Entscheidungen funktionsfähig machen, bevor alles fertig ist) zu den zeitraubendsten Teilen gehört; Hintergrund-Interaktionen zur Atmosphäre ergänzt",
    source: "Offizielles TFC-Blog («Weekly Update! - Day3»)",
    status: "Bestätigte Beta-Fortschrittsaussage — der meiste Beta-Inhalt funktioniert, keine öffentliche Beta und kein Datum",
  },
  {
    date: "29.10.2026",
    signal: "Community-Post der Entwicklerin («Hellu!»): Die ersten Beta-Tests laufen bereits, und die Entwicklerin sagt, sie könne bald mit dem Rest des Spiels weitermachen — als ein weiterer großer Schritt Richtung Update beschrieben; der Post enthält außerdem eine Community-Verhaltensabsage gegen Mobbing",
    source: "Offizielles TFC-Blog (Entwicklerinnen-Post)",
    status: "Bestätigte Geschlossene-Beta-Aussage — laufende Beta-Tests sind weder eine öffentliche Beta noch ein Datum",
  },
  {
    date: "30.10.2026",
    signal: "Wochen-Update: Die Woche mit der Fehlerbehebung an verschiedenen Beta-Teilen verbracht, damit alles richtig funktioniert und klar präsentiert wird; einige Platzhalter bleiben für spätere Arbeit, aber mit dem Beta-Fundament erwartet die Entwicklerin, dass der Rest deutlich schneller geht; manche Charakterdialoge sind noch nicht endgültig und können sich ändern",
    source: "Offizielles TFC-Blog («Weekly Update! - Day3»)",
    status: "Bestätigte Beta-Polish-Aussage — geschlossene Beta läuft, keine öffentliche Beta und kein Datum",
  },
  {
    date: "06.11.2026",
    signal: "Entwicklerin: Die Tag-3-Beta-Tests haben begonnen; derzeit werden Probleme behoben, die in den ersten Beta-Builds gefunden wurden; eine neue Columbina-Szene wurde hinzugefügt; die Übergangsanimation der neuen Szene enthält einen starken Shake-Effekt (wird abgeschwächt).",
    source: "Offizielles TFC-Blog (Weekly Update)",
    status: "Verifiziert",
  },
  {
    date: "13.11.2026",
    signal: "Blog-Hinweis (Mod-Team): Die Entwicklerin hat Verbindungsprobleme (Stromausfall), daher werden die Posts dieser Woche — einschließlich des Wochen-Updates — verschoben",
    source: "Offizielles TFC-Blog (Hinweis)",
    status: "Nur Rhythmus-Hinweis — kein Entwicklungssignal",
  },
  {
    date: "17.11.2026",
    signal: "Das offizielle Blog veröffentlichte eine Charakter-Erinnerungs-Beigabe („Echoes of the Past“ aus der Patreon-Charaktervoting-Reihe), um die Verzögerung nach dem Stromausfall zu überbrücken; der Post weist darauf hin, dass die verschobenen Posts am Folgetag erwartet werden; das Wochen-Update mit Fortschritt für November steht weiterhin aus",
    source: "Offizielles TFC-Blog",
    status: "Bonus-Content + Rhythmus-Hinweis — kein Fortschritts-Wochen-Update und kein Release-Signal",
  },
  {
    date: "20.11.2026",
    signal: "Kurzupdate im offiziellen Blog: Die Fortschritte am Update sind erheblich; die Zahlungsintegration des Merch-Shops hat Probleme und wird getestet; eine Botschaft für das brasilianische Fandom wurde angekündigt; ein weiterer „Echoes of the Past“-Extra war fürs Wochenende geplant; ein ausführliches Update mit Bildern wurde „für nächste Woche“ versprochen",
    source: "Offizielles TFC-Blog („Quick Update!“)",
    status: "Kurze Rhythmus-/Fortschrittsnotiz — ausführliches Wochen-Update weiter ausstehend; kein Release-Signal",
  },
  {
    date: "24.11.2026",
    signal: "Der Bluesky der Entwicklerin hat nach ~5 Monaten wieder angefangen zu posten (3 Posts): offizielle The-Freak-Circus-Desk-Mats in Zusammenarbeit mit EpicDesk und SnowDay Media angekündigt — zwei Designs, erhältlich bis 31. Dezember, 20 % Rabatt beim Kauf beider; erstes physisches Sample erhalten; die Entwicklerin kündigte an, freitags wieder regelmäßig zu posten",
    source: "Bluesky der Entwicklerin (@nekoblackcat)",
    status: "Offizielle Merch-News + Rückkehr in soziale Netzwerke — kein Tag-3-Release-Signal",
  },
  {
    date: "27.11.2026",
    signal: "Wochen-Update (auf Bluesky am 28.11.2026 UTC gespiegelt): ganze Woche unter Zeitdruck eine der Routen fertiggestellt; Bilder, Dialoge und Sound laufen endlich synchron zusammen; Skript um ein weiteres Ende erweitert, das bereits zu 100 % fertig ist; Wechsel zu einer anderen Route; Intro im Stil von Tag 2 und Namenseingabe funktionieren; aktualisierte Routenkarten-Vorschau bald versprochen",
    source: "Offizieller TFC-Blog („Weekly Update 💚“)",
    status: "Bestätigter Routen-/Enden-Fortschritt – ein fertiges Ende ist nicht der Abschluss des gesamten Updates, ein öffentlicher Build oder ein Releasedatum",
  },
  {
    date: "04.12.2026",
    signal: "Post im offiziellen Blog („Hello again everyone!“): Updates erscheinen alle zwei Wochen, weitere Neuigkeiten für die Folgewoche versprochen; Merch-Shop bereits im Testbetrieb, Probleme werden bearbeitet; Harlequin gewann die Patreon-Abstimmung für das nächste „Echoes of the Past“; EpicDesk/SnowDay-Gewinnspiele werden vorbereitet",
    source: "Offizieller TFC-Blog",
    status: "Rhythmus-Hinweis + Community/Merch – kein Tag-3-Release-Signal",
  },
  {
    date: "11.12.2026",
    signal: "Kurzupdate („Small update“): Rückschläge und mehr Arbeit als üblich in dieser Woche; keine Bilder zu zeigen, weil Dialoge vor den Artworks programmiert werden (derzeit überwiegend schwarze Bildschirme mit Dialogen); nächste Woche mehr zu zeigen; „der Hälfte des Spiels in Bezug auf Programmierung sehr nahe“; etwas für Sonntag angekündigt",
    source: "Offizieller TFC-Blog („Small update“)",
    status: "Bestätigter Programmier-Fortschritt – die Halbzeit-Schätzung betrifft nur die Programmierung, nicht den Gesamtfortschritt, einen öffentlichen Build oder ein Releasedatum",
  },
  {
    date: "13.12.2026",
    signal: "Bluesky der Entwicklerin (3 Posts): EpicDesk-×-SnowDay-Media-Gewinnspiel angekündigt – sechs Gewinner wählen jeweils ein offizielles Deskmat/Playmat („Welcome to the Show“ oder „Double Trouble“); kostenlose Teilnahme via Gleam, Einsendeschluss 20. Dezember um 23:59 Uhr brasilianischer Zeit (löst die Sonntags-Ankündigung vom 11.12 ein)",
    source: "Bluesky der Entwicklerin (@nekoblackcat)",
    status: "Offizielle Merch-/Community-Aktion – kein Tag-3-Fortschritt oder Release-Signal",
  },
  {
    date: "18.12.2026",
    signal: "Der offizielle Blog veröffentlichte das per Patreon-Abstimmung gewählte Extra „Echoes of the past - Harlequin“ (der am 05.12.2026 angekündigte Gewinner) und setzt damit die Reihe der Charakter-Vergangenheiten fort, die die Hauptgeschichte nicht beeinflussen",
    source: "Offizieller TFC-Blog",
    status: "Zusatzinhalt — kein Tag-3-Fortschritt oder Release-Signal",
  },
  {
    date: "19.12.2026",
    signal: "Wochen-Update („More update - Day 3“): Die Entwicklerin sagt erstmals, dass das Update „insgesamt tatsächlich zur Hälfte fertig“ ist — alles funktioniert, es fehlen nur noch wenige Artworks; das Update enthält inzwischen zwei Bad Endings, neue Übergänge und neue Texteffekte; bereits mindestens 2.314 Codezeilen und mehr als 30 neue Bilder; jede Route und Wahl hat eigene Konsequenzen; die AMA bleibt bis zur Lösung der Shop-Probleme pausiert (erste Aussage zur „Hälfte insgesamt“ — die vom 11.12. betraf nur die Programmierung)",
    source: "Offizieller TFC-Blog („More update - Day 3“)",
    status: "Gesamtfortschritt bestätigt — zur Hälfte fertig ist nicht der Abschluss, kein öffentlicher Build und kein Releasedatum",
  },
  {
    date: "21.12.2026",
    signal: "Der offizielle Blog kündigte „Official translators results #2“ an: neue offizielle Übersetzer für Bengalisch, Koreanisch, Spanisch und Türkisch — damit 17 Sprachen mit offiziellem Übersetzer; Bewerbungen für weitere Sprachen laufen weiter (Ausbau des Übersetzungsteams, vermutlich Vorbereitung eines mehrsprachigen Tag 3 — kein Datumssignal)",
    source: "Offizieller TFC-Blog (mod yucu)",
    status: "Offizielle Team-/Community-News — kein Tag-3-Fortschritt oder Release-Signal",
  },
  {
    date: "21.12.2026",
    signal: "Offizieller Blog-Post („Prorrogação!“): die offizielle Lolja-Aktion (2 T-Shirts kaufen, 1 gratis + Poster) bis zum 7. Januar 2027 verlängert (Merch-Betrieb)",
    source: "Offizieller TFC-Blog",
    status: "Offizielle Merch-News — kein Tag-3-Fortschritt oder Release-Signal",
  },
  {
    date: "23.12.2026",
    signal: "Notiz des offiziellen Blogs („Quick note about Lolja!\"): Lolja prüft alle internationalen Bestellungen einzeln per E-Mail (Name, Lieferadresse, Ausweisdokumente) vor dem Versand; die 2-für-1-T-Shirt-Aktion (Code GANHECAMISETA) mit Gratis-Poster läuft bis 7. Januar 2027 (Merch-Logistik)",
    source: "Offizieller TFC-Blog",
    status: "Offizielle Merch-News — kein Tag-3-Fortschritt oder Release-Signal",
  },
  {
    date: "25.12.2026",
    signal: "Feiertagsbeitrag des offiziellen Blogs („As the year draws to a close…\"): Urlaubswünsche des Teams und Dank an die Community; keine Entwicklungs- oder Release-Informationen (Team-Post von mod darth)",
    source: "Offizieller TFC-Blog (mod darth)",
    status: "Feiertags-/Community-Post — kein Entwicklungs- oder Release-Signal",
  },
  {
    date: "26.12.2026",
    signal: "Patreon-Post der Entwicklerin („Sorry guys“): das geplante Wochen-Update verschiebt sich — die Entwicklerin war überlastet und konnte es an dem Tag nicht fertigstellen; es erscheint am Mittwoch, den 30.12., mit „viel zu zeigen“ (Verschiebung des Blogposts, keine Verzögerung des Game-Updates selbst)",
    source: "Patreon der Entwicklerin (Neko Bueno)",
    status: "Kadenz-Notiz — Wochen-Update auf den 30.12. verschoben; kein Release- oder Verzögerungssignal",
  },
  {
    date: "29.12.2026",
    signal: "Beitrag des offiziellen Blogs („Last call before the curtain falls~\"): letzte Erinnerung, dass die offizielle Deskmat/Playmat-Kampagne mit EpicDesk und SnowDay Media (Designs „Welcome to the Show“ / „Double Trouble“) am 31. Dezember 2026 endet — danach kehren die Designs nicht zurück (Merch-Frist)",
    source: "Offizieller TFC-Blog",
    status: "Offizielle Merch-News — kein Tag-3-Fortschritt oder Release-Signal",
  },
];

export default function DeDay3ReleaseTrackerPage() {
  return (
    <main className="min-h-screen bg-surface">
      <Navigation />

      {/* Hero + Verifizierungsstatus */}
      <section className="bg-surface min-h-[50vh] flex flex-col justify-center pt-8 pb-16 px-4 md:px-16 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-surface" />
        </div>
        <div className="max-w-4xl mx-auto w-full relative z-10">
          <div className="flex flex-wrap gap-3 mb-6">
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">STATUS-CHECK</span>
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-outline/30 text-on-surface-variant">VON FANS GEPFLEGT</span>
            <span className="font-[JetBrains_Mono] text-xs px-3 py-1 border border-primary/50 text-primary">VERIFIKATION ZUERST</span>
          </div>
          <h1 className="font-[Creepster] text-4xl md:text-6xl text-primary mb-6">
            Tag-3-Release-Tracker
          </h1>
          <p className="text-on-surface-variant text-lg max-w-2xl mb-8">
            Ist Freak Circus Tag 3 erschienen? Gibt es ein Veröffentlichungsdatum? Was ist die neueste verifizierte Nachricht? Drei Antworten, eine Seite — bestätigte Fakten, klar getrennt von Community-Spekulation.
          </p>

          {/* Verifizierungsstatus-Karte */}
          <div className="bg-surface-container border-2 border-primary/40 p-6 max-w-2xl">
            <div className="flex items-center justify-between gap-3 mb-4 flex-wrap">
              <span className="font-[JetBrains_Mono] text-xs text-primary">VERIFIZIERUNGSSTATUS</span>
              <span className="font-[JetBrains_Mono] text-xs text-on-surface-variant">
                Zuletzt verifiziert: {LAST_VERIFIED}
              </span>
            </div>
            <p className="text-foreground text-2xl font-bold mb-2">
              Kein offizielles Datum bekannt.
            </p>
            <p className="text-on-surface-variant text-sm mb-4">
              Kein Veröffentlichungsdatum, keine öffentliche Beta, keine spielbare Tag-3-Build. Die aktuelle öffentliche Version bleibt {CURRENT_VERSION} ({RELEASED_DAYS_LABEL}). Eine geschlossene Beta läuft.
            </p>
            <p className="text-on-surface-variant text-xs border-t border-outline/20 pt-3">
              Wir verfolgen offizielle Ankündigungen und trennen bestätigte Informationen von Community-Spekulation. Das Datum oben ändert sich nur nach echter Quellenprüfung — niemals, um Aktualität vorzutäuschen.
            </p>
          </div>
        </div>
      </section>

      {/* Subscribe for Tag 3 Notification */}
      <section className="bg-surface py-12 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-2xl mx-auto">
          <Day3Subscribe />
        </div>
      </section>

      {/* Release-Status */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">Release-Status</h2>
          <p className="text-on-surface-variant text-sm mb-8">
            Jede Zeile beantwortet eine konkrete Frage. Alles ohne offizielle Quelle ist als <StatusBadge kind="unknown">{badgeLabel.unknown}</StatusBadge> oder <StatusBadge kind="theory">{badgeLabel.theory}</StatusBadge> markiert — wir füllen keine Lücken mit Vermutungen.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-outline/20">
              <thead>
                <tr className="border-b border-outline/20 bg-surface-container/70">
                  <th className="p-4 text-left font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase tracking-wider">Eintrag</th>
                  <th className="p-4 text-left font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase tracking-wider">Status</th>
                  <th className="p-4 text-left font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase tracking-wider">Beleg</th>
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

      {/* Was tun, solange es kein Datum gibt */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">Noch kein Datum? Wähle als Nächstes</h2>
          <p className="text-on-surface-variant text-sm mb-8">
            Die meisten Besucherinnen suchen nur eine Antwort: Tag 3 ist noch nicht öffentlich als spielbar bestätigt. Hör auf, Gerüchteseiten zu durchsuchen — wähle die Aktion, die zu deinem Ziel passt.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            <Link href="/de/play-online" className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors group">
              <div className="font-[JetBrains_Mono] text-xs text-primary mb-2">JETZT SPIELEN</div>
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground group-hover:text-primary transition-colors mb-2">Die aktuelle Build spielen</h3>
              <p className="text-on-surface-variant text-sm">Spiele die offizielle {CURRENT_VERSION}-Build ({RELEASED_DAYS_LABEL}) über den offiziellen Weg. Vermeide APKs, Spiegel und geteilte Downloads.</p>
            </Link>
            <Link href="/de/endings" className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors group">
              <div className="font-[JetBrains_Mono] text-xs text-primary mb-2">VERVOLLSTÄNDIGEN</div>
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground group-hover:text-primary transition-colors mb-2">Alle Enden freischalten</h3>
              <p className="text-on-surface-variant text-sm">1 bestätigtes Ende (Missing). Die Entwicklerin hat {ENDINGS_PLANNED} weitere Enden geplant, aber noch keines ist implementiert. Speichere vor jeder wichtigen Entscheidung, um dich auf zukünftige Updates vorzubereiten.</p>
            </Link>
            <Link href="/de/guides/save-resume" className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors group">
              <div className="font-[JetBrains_Mono] text-xs text-primary mb-2">VORBEREITEN</div>
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground group-hover:text-primary transition-colors mb-2">Speicherstände anlegen</h3>
              <p className="text-on-surface-variant text-sm">Lege für jede Route separate Speicherstände an. Community-Mitglieder spekulieren über einen versteckten Zähler, der die Spielhistorie verfolgt — das ist jedoch unbestätigt.</p>
            </Link>
          </div>
        </div>
      </section>

      {/* Was ist offiziell bestätigt? */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">Was ist offiziell bestätigt?</h2>
          <p className="text-on-surface-variant text-sm mb-8">
            Nur Aussagen, die auf eine offizielle Quelle zurückgeführt werden können. Jeder Punkt nennt seine Grundlage.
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

      {/* Neueste verifizierte Updates（倒序） */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">Neueste verifizierte Updates</h2>
          <p className="text-on-surface-variant text-sm mb-8">
            Umgekehrte Chronologie — das Neueste zuerst. Jeder Eintrag nennt Datum, Signal, Quelle und wie viel Gewicht er verdient.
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
                  <span className="text-on-surface-variant text-xs">Quelle: {event.source}</span>
                  <span className="text-on-surface-variant text-xs">Status: {event.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fehlinfo-Watch */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">Fehlinfo-Watch</h2>
          <p className="text-on-surface-variant text-sm mb-8">
            Verbreitete Behauptungen, geprüft anhand überprüfbarer Belege. Wir widmen uns Behauptungen, nicht anderen Websites.
          </p>
          <div className="space-y-4">
            {misinformationWatch.map((item, i) => (
              <div key={i} className="bg-surface-container border border-outline/20 p-6">
                <div className="flex items-start justify-between gap-3 flex-wrap mb-3">
                  <h3 className="font-[Epilogue] text-foreground font-bold text-sm">{item.claim}</h3>
                  <StatusBadge kind={item.verdict}>{item.verdictLabel}</StatusBadge>
                </div>
                <p className="text-on-surface-variant text-sm leading-relaxed">
                  <span className="font-[JetBrains_Mono] text-xs text-primary block mb-1">BELEG</span>
                  {item.evidence}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Wo man offizielle Nachrichten findet */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">Wo man offizielle Nachrichten findet</h2>
          <p className="text-on-surface-variant text-sm mb-8">
            Das sind die einzigen Kanäle, deren Aussagen wir als bestätigt behandeln. Was sich nicht hierher zurückverfolgen lässt, bleibt unbestätigt.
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

      {/* Änderungsprotokoll */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">Änderungsprotokoll</h2>
          <p className="text-on-surface-variant text-sm mb-8">
            Was sich auf dieser Seite geändert hat, wann und warum. Das «zuletzt verifiziert»-Datum oben ändert sich nur, wenn hier eine echte Quellenprüfung vermerkt ist.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-outline/20">
              <thead>
                <tr className="border-b border-outline/20 bg-surface-container/70">
                  <th className="p-3 text-left font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase">Datum</th>
                  <th className="p-3 text-left font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase">Änderung</th>
                  <th className="p-3 text-left font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase">Quelle</th>
                  <th className="p-3 text-left font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase">Grund</th>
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

      {/* Verwandte Guides */}
      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">Verwandte Guides</h2>
          <div className="flex flex-wrap gap-4">
            <Link href="/de/walkthroughs/day-2" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Tag-2-Walkthrough →</Link>
            <Link href="/de/endings" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Alle Enden →</Link>
            <Link href="/de/characters" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Charaktere →</Link>
            <Link href="/de/characters/ticket-taker" className="text-primary hover:underline text-sm font-[JetBrains_Mono]">Ticket Taker →</Link>
          </div>
        </div>
      </section>

      {/* Footer-Hinweis */}
      <section className="py-8 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto border border-dark-border p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-faint-paper text-xs leading-relaxed">
            {DE_FOOTER_NOTE} Zuletzt verifiziert am {LAST_VERIFIED}.
          </p>
          <div className="flex gap-5 font-label text-[0.6rem] tracking-widest">
            <Link href="/de/" className="text-circus-red hover:opacity-80">
              ← STARTSEITE (DE)
            </Link>
            <Link
              href="/day-3-release-date"
              className="text-faint-paper hover:text-paper"
            >
              ENGLISH VERSION
            </Link>
          </div>
        </div>
      </section>

      <ContinueExploring lang="de" />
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
