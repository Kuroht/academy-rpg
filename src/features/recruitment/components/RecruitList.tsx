import type { Candidate } from "../types";
import { CandidateCard } from "./CandidateCard";

// The Recruits tab: everyone the Sage brought back, or a hint when nobody is waiting.
type RecruitListProps = {
  candidates: Candidate[];
  mana: number;
  onAppraise: (candidateId: string) => void;
  onAccept: (candidateId: string) => void;
  onReject: (candidateId: string) => void;
};

export function RecruitList({ candidates, mana, onAppraise, onAccept, onReject }: RecruitListProps) {
  if (candidates.length === 0) {
    return (
      <p className="rounded-lg border border-slate-700 bg-slate-800 p-4 text-slate-300">
        No recruits waiting. Send the Sage on an expedition to find some.
      </p>
    );
  }

  return (
    <ul aria-label="Recruits" className="flex flex-col gap-3">
      {candidates.map((candidate) => (
        <li key={candidate.id}>
          <CandidateCard
            candidate={candidate}
            mana={mana}
            onAppraise={() => onAppraise(candidate.id)}
            onAccept={() => onAccept(candidate.id)}
            onReject={() => onReject(candidate.id)}
          />
        </li>
      ))}
    </ul>
  );
}
