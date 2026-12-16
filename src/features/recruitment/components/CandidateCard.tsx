import { APPRAISAL_MANA_COST } from "../logic/recruitment";
import type { Candidate } from "../types";
import { CandidateDetails } from "./CandidateDetails";

// Shows one possible recruit with Appraise, Accept and Reject buttons.
type CandidateCardProps = {
  candidate: Candidate;
  mana: number;
  acceptBlockedReason: string | null; // null = can be accepted
  onAppraise: () => void;
  onAccept: () => void;
  onReject: () => void;
};

const BUTTON_CLASSES =
  "rounded-lg px-4 py-2 font-bold focus:outline-none focus:ring-2 focus:ring-violet-300 disabled:cursor-not-allowed disabled:bg-slate-700 disabled:text-slate-400";

export function CandidateCard({
  candidate,
  mana,
  acceptBlockedReason,
  onAppraise,
  onAccept,
  onReject,
}: CandidateCardProps) {
  const kindLabel = candidate.kind === "student" ? "Student" : "Teacher";
  const canAppraise = !candidate.appraised && mana >= APPRAISAL_MANA_COST;

  return (
    <article className="rounded-lg border border-slate-700 bg-slate-800 p-4">
      <h2 className="text-lg font-bold">
        {candidate.name} <span className="text-sm font-normal text-slate-400">({kindLabel})</span>
      </h2>
      <p className="text-slate-400">{candidate.background}</p>
      <CandidateDetails candidate={candidate} />

      <div className="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          disabled={!canAppraise}
          onClick={onAppraise}
          aria-label={candidate.appraised ? `${candidate.name} appraised` : `Appraise ${candidate.name}`}
          className={`${BUTTON_CLASSES} bg-sky-700 hover:bg-sky-600`}
        >
          {candidate.appraised ? "Appraised" : `Appraise (${APPRAISAL_MANA_COST} mana)`}
        </button>
        <button
          type="button"
          disabled={acceptBlockedReason !== null}
          onClick={onAccept}
          aria-label={`Accept ${candidate.name}`}
          className={`${BUTTON_CLASSES} bg-violet-600 hover:bg-violet-500`}
        >
          Accept
        </button>
        <button
          type="button"
          onClick={onReject}
          aria-label={`Reject ${candidate.name}`}
          className={`${BUTTON_CLASSES} bg-slate-600 hover:bg-slate-500`}
        >
          Reject
        </button>
      </div>
      {acceptBlockedReason && <p className="mt-2 text-sm text-red-300">{acceptBlockedReason}</p>}
      {!candidate.appraised && mana < APPRAISAL_MANA_COST && (
        <p className="mt-2 text-sm text-red-300">Not enough mana to appraise</p>
      )}
    </article>
  );
}
