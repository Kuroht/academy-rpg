import { useState } from "react";
import type { ChangeEvent } from "react";
import { FLOOR_THEMES, getDigManaCost } from "../logic/floors";
import type { FloorTheme } from "../types";

// Picks a theme and digs the next floor at the bottom. Disabled with a visible reason when needed.
type DigFloorFormProps = {
  nextFloorNumber: number;
  mana: number;
  isAway: boolean;
  onDig: (theme: FloorTheme) => void;
};

export function DigFloorForm({ nextFloorNumber, mana, isAway, onDig }: DigFloorFormProps) {
  const [theme, setTheme] = useState<FloorTheme>(FLOOR_THEMES[0].theme);
  const manaCost = getDigManaCost(nextFloorNumber);
  const blockedReason = getBlockedReason(isAway, mana, manaCost);
  const themeDescription = FLOOR_THEMES.find((item) => item.theme === theme)?.description;

  function handleChange(event: ChangeEvent<HTMLSelectElement>) {
    // The options come from FLOOR_THEMES, so the value is always a valid theme.
    setTheme(event.target.value as FloorTheme);
  }

  return (
    <section className="rounded-lg border border-slate-700 bg-slate-800 p-4">
      <h2 className="mb-2 text-lg font-bold">Dig a new floor</h2>
      <div className="flex flex-wrap items-center gap-2">
        <label htmlFor="dig-floor-theme" className="text-slate-300">
          Theme
        </label>
        <select
          id="dig-floor-theme"
          value={theme}
          onChange={handleChange}
          className="rounded border border-slate-600 bg-slate-900 px-2 py-1 focus:outline-none focus:ring-2 focus:ring-violet-300"
        >
          {FLOOR_THEMES.map((item) => (
            <option key={item.theme} value={item.theme}>
              {item.theme}
            </option>
          ))}
        </select>
        <button
          type="button"
          disabled={blockedReason !== null}
          onClick={() => onDig(theme)}
          className="rounded-lg bg-violet-600 px-4 py-1 font-bold hover:bg-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-300 disabled:cursor-not-allowed disabled:bg-slate-700 disabled:text-slate-400"
        >
          Dig floor {nextFloorNumber} ({manaCost} mana)
        </button>
      </div>
      {themeDescription && <p className="mt-2 text-slate-400">{themeDescription}</p>}
      {blockedReason && <p className="mt-2 text-sm text-red-300">{blockedReason}</p>}
    </section>
  );
}

// Explains why digging is not possible right now, or null when the Sage may dig.
function getBlockedReason(isAway: boolean, mana: number, manaCost: number): string | null {
  if (isAway) return "The Sage is away";
  if (mana < manaCost) return "Not enough mana";
  return null;
}
