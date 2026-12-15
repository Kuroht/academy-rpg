import { RankBadge } from "../../../shared/components/RankBadge";
import type { Rank } from "../../../shared/lib/ranks";
import type { Candidate } from "../types";

// The kind-specific lines of a candidate card: student ranks or teacher ranks and salary.
// Hidden values show "???" until the Sage appraises the candidate.
type CandidateDetailsProps = {
  candidate: Candidate;
};

export function CandidateDetails({ candidate }: CandidateDetailsProps) {
  if (candidate.kind === "student") {
    return (
      <>
        <p className="text-slate-300">
          Rank: <RankBadge rank={candidate.rank} />
        </p>
        <p className="text-slate-300">
          Talent: <HiddenRank rank={candidate.talentRank} isRevealed={candidate.appraised} />
        </p>
        <p className="text-sm text-slate-400">
          Power {candidate.stats.power} · Magic {candidate.stats.magic} · Mind{" "}
          {candidate.stats.mind} · Agility {candidate.stats.agility}
        </p>
      </>
    );
  }

  return (
    <>
      <p className="text-slate-300">Teaches {candidate.subject}</p>
      <p className="text-slate-300">
        Claims to be: <RankBadge rank={candidate.claimedRank} />
      </p>
      <p className="text-slate-300">
        True rank: <HiddenRank rank={candidate.trueRank} isRevealed={candidate.appraised} />
      </p>
      <p className="text-amber-300">{candidate.dailySalary} gold / day</p>
    </>
  );
}

// Shows a rank badge, or "???" while the rank is still hidden.
type HiddenRankProps = {
  rank: Rank;
  isRevealed: boolean;
};

function HiddenRank({ rank, isRevealed }: HiddenRankProps) {
  if (!isRevealed) {
    return (
      <span role="img" aria-label="Hidden until appraised">
        ???
      </span>
    );
  }
  return <RankBadge rank={rank} />;
}
