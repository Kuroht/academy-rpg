import { SPELLS } from "../logic/spells";
import type { SpellId } from "../logic/spells";

// Where in the game each spell is cast from. The book only explains; it has no cast buttons.
const CAST_LOCATION: Record<SpellId, string> = {
  heal: "Cast from an injured student's card",
  revive: "Cast from the Fallen list",
  raise: "Cast from the Fallen list",
  teleportGuard: "Cast from a planned raid",
};

// The Sage tab: every spell with its school, cost, effect and where to cast it.
type SpellBookProps = {
  isAway: boolean;
};

export function SpellBook({ isAway }: SpellBookProps) {
  const spells = Object.values(SPELLS);

  return (
    <section aria-labelledby="spellbook-heading" className="flex flex-col gap-3">
      <h2 id="spellbook-heading" className="text-lg font-bold">
        Spell book
      </h2>
      {isAway && (
        <p className="rounded-lg border border-slate-700 bg-slate-800 p-4 text-slate-300">
          The Sage is away — no spells until he returns.
        </p>
      )}
      <ul className="flex flex-col gap-2">
        {spells.map((spell) => (
          <li key={spell.id}>
            <article className="rounded-lg border border-slate-700 bg-slate-800 p-3">
              <h3 className="font-bold">
                {spell.name} <span className="font-normal text-slate-400">({spell.school})</span>
              </h3>
              <p className="text-sky-300">{spell.manaCost} mana</p>
              <p className="text-slate-300">{spell.description}</p>
              <p className="text-sm text-slate-400">{CAST_LOCATION[spell.id]}</p>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}
