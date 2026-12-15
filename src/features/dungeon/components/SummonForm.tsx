import { useState } from "react";
import type { ChangeEvent } from "react";
import { getSummonableSpecies, MAX_MONSTERS_PER_FLOOR } from "../logic/floors";
import { findSpecies } from "../logic/monsterSpecies";

// Picks a species for one floor and summons it. The button explains itself when it is disabled.
type SummonFormProps = {
  floorNumber: number;
  monsterCount: number;
  mana: number;
  isAway: boolean;
  onSummon: (floorNumber: number, speciesId: string) => void;
};

export function SummonForm({ floorNumber, monsterCount, mana, isAway, onSummon }: SummonFormProps) {
  const summonableSpecies = getSummonableSpecies(floorNumber);
  const [speciesId, setSpeciesId] = useState(summonableSpecies[0]?.id ?? "");
  const selectId = `summon-species-floor-${floorNumber}`;
  const blockedReason = getBlockedReason(isAway, monsterCount, mana, speciesId);

  function handleChange(event: ChangeEvent<HTMLSelectElement>) {
    setSpeciesId(event.target.value);
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <label htmlFor={selectId} className="text-slate-300">
        Species to summon on floor {floorNumber}
      </label>
      <select
        id={selectId}
        value={speciesId}
        onChange={handleChange}
        className="rounded border border-slate-600 bg-slate-900 px-2 py-1 focus:outline-none focus:ring-2 focus:ring-violet-300"
      >
        {summonableSpecies.map((species) => (
          <option key={species.id} value={species.id}>
            {species.name} (rank {species.rank}) — {species.summonManaCost} mana
          </option>
        ))}
      </select>
      <button
        type="button"
        disabled={blockedReason !== null}
        onClick={() => onSummon(floorNumber, speciesId)}
        aria-label={`Summon on floor ${floorNumber}`}
        className="rounded-lg bg-violet-600 px-4 py-1 font-bold hover:bg-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-300 disabled:cursor-not-allowed disabled:bg-slate-700 disabled:text-slate-400"
      >
        Summon
      </button>
      {blockedReason && <p className="text-sm text-red-300">{blockedReason}</p>}
    </div>
  );
}

// Explains why summoning is not possible right now, or null when the Sage may summon.
function getBlockedReason(
  isAway: boolean,
  monsterCount: number,
  mana: number,
  speciesId: string,
): string | null {
  if (isAway) return "The Sage is away";
  if (monsterCount >= MAX_MONSTERS_PER_FLOOR) return "Floor is full";
  const species = findSpecies(speciesId);
  if (!species) return "Pick a species";
  if (mana < species.summonManaCost) return "Not enough mana";
  return null;
}
