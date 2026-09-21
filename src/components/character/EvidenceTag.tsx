const STYLES: Record<string, string> = {
  VERIFIED: "text-status-confirmed border-status-confirmed/30 bg-status-confirmed/8",
  SUPPORTED: "text-status-likely border-status-likely/30 bg-status-likely/8",
  COMMUNITY: "text-status-unverified border-status-unverified/30 bg-status-unverified/8",
  UNVERIFIED: "text-status-unverified border-status-unverified/30 bg-status-unverified/8",
  THEORY: "text-status-corrupted/80 border-status-corrupted/25 bg-status-corrupted/8",
  UNKNOWN: "text-faint-paper border-dark-border bg-dark-border/20",
};

export type EvidenceStatus =
  | "VERIFIED"
  | "SUPPORTED"
  | "COMMUNITY"
  | "UNVERIFIED"
  | "THEORY"
  | "UNKNOWN";

export default function EvidenceTag({
  status,
  label,
}: {
  status: EvidenceStatus;
  label?: string;
}) {
  const text = label ?? status;
  return (
    <span
      className={`font-label text-[0.55rem] px-2 py-0.5 border whitespace-nowrap ${STYLES[status]}`}
      data-evidence-status={status}
    >
      {text}
    </span>
  );
}
