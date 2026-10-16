import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import { DE_FOOTER_NOTE } from "@/i18n/de";
import { CURRENT_VERSION, ITCH_IO_URL, LAST_VERIFIED_LABEL, PLATFORMS } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "The Freak Circus Android — APK-Download und Installation | Deutsch",
  description:
    "Installiere The Freak Circus auf Android. Lade die offizielle APK bei itch.io herunter, aktiviere unbekannte Quellen und folge der Schritt-für-Schritt-Installationsanleitung. Enthält bekannte Probleme und Sicherheitshinweise.",
  keywords: [
    "The Freak Circus Android",
    "APK-Download",
    "installieren",
    "Android",
    "itch.io",
    "Handy",
    "Visual Novel",
  ],
  openGraph: {
    title: "The Freak Circus Android — APK-Download und Installation",
    description:
      "Lade die offizielle APK von The Freak Circus für Android bei itch.io herunter und installiere sie.",
    type: "website",
    url: "https://freak-circus.com/de/android-installation",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Freak Circus Android — APK-Download und Installation",
    description: "Lade die offizielle APK herunter und installiere sie auf Android.",
  },
  alternates: {
    canonical: "https://freak-circus.com/de/android-installation",
  },
};

const fileInfo = [
  { label: "Offizielle Quelle", value: "itch.io", href: ITCH_IO_URL },
  { label: "Aktueller Build", value: CURRENT_VERSION },
  { label: "Plattformen", value: PLATFORMS.join(", ") },
  { label: "Zuletzt geprüft", value: LAST_VERIFIED_LABEL },
];

const steps = [
  {
    step: "01",
    title: "APK herunterladen",
    description:
      "Öffne die offizielle Seite auf itch.io und lade die APK-Datei für Android auf dein Handy herunter.",
  },
  {
    step: "02",
    title: "Unbekannte Quellen erlauben",
    description:
      "Öffne Einstellungen → Sicherheit (oder Apps) → aktiviere „Apps aus unbekannten Quellen installieren“. Der genaue Pfad variiert je nach Hersteller.",
  },
  {
    step: "03",
    title: "APK installieren",
    description:
      "Öffne die heruntergeladene Datei über die Benachrichtigungsleiste oder den Download-Ordner und folge den Installationsanweisungen.",
  },
  {
    step: "04",
    title: "Starten und einrichten",
    description:
      "Öffne das Spiel und wähle deine bevorzugte Sprache in den Einstellungen. Dein Fortschritt wird lokal auf dem Gerät gespeichert.",
  },
];

const knownIssues = [
  { issue: "Fehler beim Eingeben des Namens auf Android", status: "Bekannt" },
  { issue: "Text läuft auf Android über den Bildschirmrand", status: "Bekannt" },
];

const faqs = [
  {
    question: "Wie groß ist die Android-Version?",
    answer:
      "Prüfe die aktuelle Dateigröße auf der offiziellen itch.io-Seite, bevor du herunterlädst. Diese Seite überprüft die APK-Größe nach jedem Update nicht unabhängig.",
  },
  {
    question: "Kann ich auf iOS spielen?",
    answer:
      "Nein. The Freak Circus ist derzeit nicht für iOS verfügbar. Kompatibel sind Android, Windows, macOS und Linux.",
  },
  {
    question: "Hat die Android-Version Bugs?",
    answer:
      "Ja. Die Android-Version hat bekannte Probleme, darunter einen Fehler beim Eingeben des Namens und Textüberlauf bei manchen Bildschirmgrößen. Diese Probleme wurden von der Entwicklerin bestätigt.",
  },
];

export default function DeAndroidInstallationPage() {
  return (
    <main className="min-h-screen">
      <Navigation />

      <section className="bg-surface min-h-[50vh] flex flex-col justify-center py-16 px-4 md:px-16 relative overflow-hidden">
        <div className="max-w-4xl mx-auto w-full relative z-10">
          <div className="font-[JetBrains_Mono] text-xs text-primary mb-4 uppercase tracking-widest">
            {CURRENT_VERSION} | Zuletzt geprüft: {LAST_VERIFIED_LABEL}
          </div>
          <h1 className="font-[Creepster] text-5xl md:text-7xl text-primary mb-6 leading-none">
            The Freak Circus — Android-Version
          </h1>
          <p className="text-on-surface-variant text-lg max-w-2xl mb-8">
            Installationsanleitung fürs Handy. Lade die offizielle APK bei itch.io herunter und installiere sie auf deinem Android.
          </p>
          <a
            href={ITCH_IO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-4 bg-primary text-surface font-[JetBrains_Mono] text-sm uppercase hover:bg-primary/90 transition-colors"
          >
            Zur offiziellen itch.io-Seite →
          </a>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {fileInfo.map((item) => (
              <div key={item.label} className="bg-surface-container border border-outline/20 p-4">
                <div className="font-[JetBrains_Mono] text-xs text-on-surface-variant mb-1">{item.label}</div>
                {item.href ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-[Epilogue] text-sm font-bold text-primary hover:underline"
                  >
                    {item.value}
                  </a>
                ) : (
                  <div className="font-[Epilogue] text-sm font-bold text-foreground">{item.value}</div>
                )}
              </div>
            ))}
          </div>

          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            Installationsschritte
          </h2>
          <div className="space-y-4">
            {steps.map((s) => (
              <div key={s.step} className="bg-surface-container border border-outline/20 p-6">
                <div className="flex items-start gap-4">
                  <div className="font-[JetBrains_Mono] text-2xl text-primary">{s.step}</div>
                  <div>
                    <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-1">{s.title}</h3>
                    <p className="text-on-surface-variant text-sm leading-relaxed">{s.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            Bekannte Probleme auf Android
          </h2>
          <div className="space-y-3 mb-8">
            {knownIssues.map((item) => (
              <div key={item.issue} className="flex justify-between items-center bg-surface-container border border-outline/20 p-4">
                <span className="text-on-surface-variant text-sm">{item.issue}</span>
                <span className="font-[JetBrains_Mono] text-xs text-primary uppercase">{item.status}</span>
              </div>
            ))}
          </div>

          <div className="bg-surface-container border border-outline/20 p-6">
            <div className="font-[JetBrains_Mono] text-xs text-primary mb-2 uppercase tracking-widest">Sicherheitshinweis</div>
            <p className="text-on-surface-variant text-sm leading-relaxed">
              Lade die APK ausschließlich von der offiziellen itch.io-Seite herunter. Von anderen Seiten heruntergeladene Versionen können manipuliert sein oder Malware enthalten.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            FAQ
          </h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <details key={i} className="group bg-surface-container border border-outline/20">
                <summary className="flex justify-between items-center p-6 cursor-pointer font-[Epilogue] text-lg font-semibold text-foreground list-none">
                  <span>{faq.question}</span>
                  <span className="material-symbols-outlined transition-transform group-open:rotate-180">expand_more</span>
                </summary>
                <div className="p-6 pt-0 text-on-surface-variant text-sm border-t border-outline/10">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            Verwandte Seiten
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">Download für alle Plattformen</h3>
              <p className="text-on-surface-variant text-sm mb-4">Lade die Demo für Windows, macOS und Linux herunter.</p>
              <Link href="/de/download" className="text-primary font-[JetBrains_Mono] text-xs uppercase hover:underline">Zum Download-Guide →</Link>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">Im Browser spielen</h3>
              <p className="text-on-surface-variant text-sm mb-4">Spiele die Demo sofort, ohne etwas zu installieren.</p>
              <Link href="/de/play-online" className="text-primary font-[JetBrains_Mono] text-xs uppercase hover:underline">Online spielen →</Link>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">FAQ</h3>
              <p className="text-on-surface-variant text-sm mb-4">Allgemeine Fragen zum Spiel und zum Archiv.</p>
              <Link href="/de/faq" className="text-primary font-[JetBrains_Mono] text-xs uppercase hover:underline">FAQ ansehen →</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">
            Auf Android installieren
          </h2>
          <p className="text-on-surface-variant text-sm mb-8 max-w-2xl mx-auto">
            Lade die offizielle APK bei itch.io herunter und folge den Schritten oben. Kostenlos, ohne Konto erforderlich.
          </p>
          <a
            href={ITCH_IO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-4 bg-primary text-surface font-[JetBrains_Mono] text-sm uppercase hover:bg-primary/90 transition-colors"
          >
            Zur offiziellen itch.io-Seite →
          </a>
        </div>
      </section>

      {/* DE footer bar */}
      <section className="max-w-4xl mx-auto px-4 md:px-16 pb-12">
        <div className="border border-outline/20 p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-on-surface-variant text-xs leading-relaxed">
            {DE_FOOTER_NOTE} Überarbeitet am 13. Oktober 2026.
          </p>
          <div className="flex gap-5 font-[JetBrains_Mono] text-xs uppercase tracking-widest">
            <Link href="/de/" className="text-primary hover:underline">
              ← ZURÜCK ZUR STARTSEITE AUF DEUTSCH /DE/
            </Link>
            <Link href="/android-installation" className="text-on-surface-variant hover:text-foreground">
              ENGLISH VERSION →
            </Link>
          </div>
        </div>
      </section>

      <ContinueExploring lang="de" />
      <Footer />
    </main>
  );
}
