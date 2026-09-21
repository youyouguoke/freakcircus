"use client";

import { useState } from "react";
import EvidenceTag, { EvidenceStatus } from "./EvidenceTag";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export interface EvidenceRow {
  fact: string;
  status: EvidenceStatus;
  /** Shown in the expandable panel: why this status / source / checked date. */
  detail: string;
}

/**
 * V3 §13 — Character Evidence Matrix.
 * FACT | STATUS rows; each row expands to show why it carries that status.
 * Expansions fire the `evidence_expand` analytics event (V3 §40).
 */
export default function EvidenceMatrix({
  character,
  rows,
  accent = "#8E2525",
}: {
  character: string;
  rows: EvidenceRow[];
  accent?: string;
}) {
  const [open, setOpen] = useState<number | null>(null);

  const toggle = (i: number) => {
    const next = open === i ? null : i;
    setOpen(next);
    if (next !== null) {
      window.gtag?.("event", "evidence_expand", {
        character,
        fact: rows[i].fact,
        status: rows[i].status,
      });
    }
  };

  return (
    <div className="archive-card">
      <div className="font-label text-[0.55rem] text-faint-paper mb-4 pb-2 border-b border-dark-border">
        FACT / STATUS — CLICK A ROW TO SEE WHY
      </div>
      <div className="divide-y divide-dark-border/50">
        {rows.map((r, i) => (
          <div key={r.fact}>
            <button
              onClick={() => toggle(i)}
              className="w-full flex items-center justify-between gap-4 py-3 text-left group"
              aria-expanded={open === i}
            >
              <span className="text-paper/90 text-sm leading-relaxed group-hover:text-paper">
                {r.fact}
              </span>
              <span className="flex items-center gap-3 shrink-0">
                <EvidenceTag status={r.status} />
                <span className="text-faint-paper text-xs">{open === i ? "−" : "+"}</span>
              </span>
            </button>
            {open === i && (
              <div className="pb-4 pl-1">
                <p className="text-faint-paper text-xs leading-relaxed border-l-2 pl-3" style={{ borderColor: `${accent}55` }}>
                  {r.detail}
                </p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
