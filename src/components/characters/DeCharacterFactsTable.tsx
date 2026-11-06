import Link from "next/link";
import {
  CHARACTER_PROFILES,
  type CharacterProfile,
} from "@/lib/site-facts";

const BIRTHDAY_LABEL_DE = "Nicht offiziell bekanntgegeben";

function Cell({ value }: { value?: string }) {
  if (value) {
    return (
      <span className="text-foreground">
        {value}{" "}
        <span
          className="text-status-confirmed"
          title="Durch offizielle Quellen oder Mehrquellen-Verifizierung bestätigt"
        >
          ✓
        </span>
      </span>
    );
  }
  return <span className="text-on-surface/40">Nicht offiziell bekanntgegeben</span>;
}

const COLUMNS: { key: keyof CharacterProfile | "birthday"; label: string }[] = [
  { key: "height", label: "Größe" },
  { key: "eyes", label: "Augen" },
  { key: "gender", label: "Geschlecht" },
  { key: "archetype", label: "Archetyp" },
  { key: "birthday", label: "Geburtstag" },
];

export default function DeCharacterFactsTable() {
  return (
    <section className="py-12 border-t border-dark-border">
      <p className="font-label text-circus-red mb-4 flex items-center gap-3">
        <span className="inline-block w-8 h-px bg-circus-red" />
        CHARAKTER-FAKTEN — BESTÄTIGT VS. NICHT BEKANNTGEGEBEN
      </p>
        <h2 className="font-archive text-2xl md:text-3xl mb-4">
          GRÖSSEN, AUGEN &amp; GEBURTSTAGE — WAS TATSÄCHLICH BESTÄTIGT IST
        </h2>
        <p className="text-faint-paper text-sm mb-8 max-w-3xl">
          Fan-Wikis kursieren mit erfundenen Geburtstagen, Altern und Maßen für diese Figuren.
          Diese Tabelle listet nur, was auf eine offizielle oder mehrquellige Grundlage
          zurückgeht — alles andere ist als <em>nicht offiziell bekanntgegeben</em> markiert,
          nicht mit Vermutungen gefüllt. Die Fakten stammen aus dem seitenweiten{" "}
          <Link href="/de/contribute" className="text-circus-red hover:opacity-80">
            Fakten-Register
          </Link>
          .
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-dark-border">
            <thead>
              <tr className="border-b border-dark-border bg-surface-container/70">
                <th className="p-3 text-left font-label text-xs text-faint-paper uppercase tracking-widest">
                  Charakter
                </th>
                {COLUMNS.map((c) => (
                  <th
                    key={c.label}
                    className="p-3 text-left font-label text-xs text-faint-paper uppercase tracking-widest"
                  >
                    {c.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {CHARACTER_PROFILES.map((ch) => (
                <tr key={ch.id} className="border-b border-dark-border/60">
                  <td className="p-3">
                    <Link
                      href={`/de/characters/${ch.id}`}
                      className="text-paper font-bold hover:text-circus-red transition-colors"
                    >
                      {ch.name}
                    </Link>
                    <span className="block text-faint-paper text-xs">{ch.role}</span>
                  </td>
                  {COLUMNS.map((c) => (
                    <td key={c.label} className="p-3 text-xs">
                      {c.key === "birthday" ? (
                        <span className="text-faint-paper">{BIRTHDAY_LABEL_DE}</span>
                      ) : (
                        <Cell value={ch[c.key] as string | undefined} />
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-faint-paper text-xs mt-4">
          Für keinen Charakter wurde von der Entwicklerin offiziell ein Geburtstag bekanntgegeben.
          Wenn du eine offizielle Quelle findest, reiche sie über die{" "}
          <Link href="/de/contribute" className="text-circus-red hover:opacity-80">
            Mitwirkungs-Seite
          </Link>{" "}
          ein.
        </p>
    </section>
  );
}
