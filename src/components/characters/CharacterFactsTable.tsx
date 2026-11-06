import Link from "next/link";
import {
  CHARACTER_PROFILES,
  BIRTHDAY_STATUS_LABEL,
  type CharacterProfile,
} from "@/lib/site-facts";

function Cell({ value }: { value?: string }) {
  if (value) {
    return (
      <span className="text-foreground">
        {value} <span className="text-status-confirmed" title="Confirmed by official or multi-source verification">✓</span>
      </span>
    );
  }
  return <span className="text-on-surface/40">Not officially disclosed</span>;
}

const COLUMNS: { key: keyof CharacterProfile | "birthday"; label: string }[] = [
  { key: "height", label: "Height" },
  { key: "eyes", label: "Eyes" },
  { key: "gender", label: "Gender" },
  { key: "archetype", label: "Archetype" },
  { key: "birthday", label: "Birthday" },
];

export default function CharacterFactsTable() {
  return (
    <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
      <div className="max-w-6xl mx-auto">
        <div className="font-[JetBrains_Mono] text-xs text-on-surface-variant mb-8">
          {"// Character Facts — Confirmed vs Not Disclosed"}
        </div>
        <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">
          Heights, Eyes &amp; Birthdays — What&apos;s Actually Confirmed
        </h2>
        <p className="text-on-surface-variant text-sm mb-8 max-w-3xl">
          Fan wikis circulate invented birthdays, ages, and measurements for these characters. This table lists
          only what traces to an official or multi-source basis — everything else is marked{" "}
          <em>not officially disclosed</em>, not filled with guesses. Facts come from the site-wide{" "}
          <Link href="/contribute" className="text-primary hover:underline">fact registry</Link>.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-outline/20">
            <thead>
              <tr className="border-b border-outline/20 bg-surface-container/70">
                <th className="p-3 text-left font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase">Character</th>
                {COLUMNS.map((c) => (
                  <th key={c.label} className="p-3 text-left font-[JetBrains_Mono] text-xs text-on-surface-variant uppercase">{c.label}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {CHARACTER_PROFILES.map((ch) => (
                <tr key={ch.id} className="border-b border-outline/10">
                  <td className="p-3">
                    <Link href={`/characters/${ch.id}`} className="text-foreground font-bold hover:text-primary transition-colors">
                      {ch.name}
                    </Link>
                    <span className="block text-on-surface/40 text-xs">{ch.role}</span>
                  </td>
                  {COLUMNS.map((c) => (
                    <td key={c.label} className="p-3 text-xs">
                      {c.key === "birthday" ? (
                        <span className="text-on-surface/40">{BIRTHDAY_STATUS_LABEL}</span>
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
        <p className="text-on-surface/40 text-xs mt-4">
          No character birthday has been officially disclosed by the developer. If you find an official source,
          submit it via the <Link href="/contribute" className="text-primary hover:underline">contribution page</Link>.
        </p>
      </div>
    </section>
  );
}
