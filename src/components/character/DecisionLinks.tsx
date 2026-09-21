import Link from "next/link";

interface DecisionLink {
  label: string;
  href: string;
  note?: string;
}

/**
 * V3 §16 — Character Decision Layer.
 * "What can I do from here?" — only link pages that actually exist.
 */
export default function DecisionLinks({
  links,
  accent = "#8E2525",
}: {
  links: DecisionLink[];
  accent?: string;
}) {
  if (links.length === 0) return null;
  return (
    <section className="bg-void-black py-16 px-4 md:px-12">
      <div className="max-w-6xl mx-auto">
        <div
          className="font-label text-[0.6rem] mb-3 flex items-center gap-3"
          style={{ color: accent }}
        >
          <span className="inline-block w-6 h-px" style={{ background: accent }} />
          WHAT CAN I DO FROM HERE?
        </div>
        <h2 className="font-heading text-2xl md:text-3xl font-bold text-paper mb-6">
          Continue your investigation
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {links.map((l) => (
            <Link key={l.href + l.label} href={l.href} className="group block">
              <div className="archive-card h-full transition-all duration-300 group-hover:border-circus-red/40">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-heading text-base text-paper group-hover:text-circus-red transition-colors">
                    {l.label}
                  </span>
                  <span className="text-circus-red text-sm">→</span>
                </div>
                {l.note && (
                  <p className="text-faint-paper text-xs mt-2 leading-relaxed">{l.note}</p>
                )}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
