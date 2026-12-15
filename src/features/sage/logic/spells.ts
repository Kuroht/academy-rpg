// The Sage's spells and the rule for when one can be cast. Plain TypeScript, no React.

export type SpellId = "heal" | "revive" | "raise" | "teleportGuard";

export type Spell = {
  id: SpellId;
  name: string;
  school: "Healing" | "Necromancy" | "Teleport";
  manaCost: number;
  description: string;
};

// Raising the dead makes people talk, so the academy loses this much fame.
export const RAISE_FAME_PENALTY = 5;

// Every spell in one place, so costs and texts are never repeated elsewhere.
export const SPELLS: Record<SpellId, Spell> = {
  heal: {
    id: "heal",
    name: "Heal",
    school: "Healing",
    manaCost: 150,
    description: "Fully heals one injured student.",
  },
  revive: {
    id: "revive",
    name: "Revive",
    school: "Healing",
    manaCost: 1000,
    description: "Brings a fallen student back exactly as they were. Takes all of a day's mana.",
  },
  raise: {
    id: "raise",
    name: "Raise",
    school: "Necromancy",
    manaCost: 200,
    description: `Raises a fallen student as undead. Cheap, but people talk: −${RAISE_FAME_PENALTY} fame.`,
  },
  teleportGuard: {
    id: "teleportGuard",
    name: "Teleport Guard",
    school: "Teleport",
    manaCost: 300,
    description:
      "Watches over a planned raid. If the party loses, the Sage teleports them out before anyone is hurt.",
  },
};

// Why a spell can't be cast right now, or null when it can. Used to disable buttons
// and to tell the player the reason.
export function getSpellBlockedReason(spell: Spell, mana: number, isAway: boolean): string | null {
  if (isAway) return "The Sage is away";
  if (mana < spell.manaCost) return `Not enough mana (needs ${spell.manaCost})`;
  return null;
}
