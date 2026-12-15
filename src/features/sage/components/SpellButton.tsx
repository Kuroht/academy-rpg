// A cast button used by every feature that offers a spell (students, raids).
// When the spell is blocked the button is disabled AND the reason is written next to it,
// so nobody has to guess why it does not work.
type SpellButtonProps = {
  label: string; // e.g. "Heal"
  manaCost: number;
  blockedReason: string | null;
  ariaLabel: string; // names the target, e.g. "Heal Lina"
  onCast: () => void;
};

export function SpellButton({ label, manaCost, blockedReason, ariaLabel, onCast }: SpellButtonProps) {
  return (
    <div className="flex flex-col items-start gap-1">
      <button
        type="button"
        disabled={blockedReason !== null}
        aria-label={ariaLabel}
        onClick={onCast}
        className="rounded-lg bg-violet-600 px-3 py-1 font-bold hover:bg-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-300 disabled:cursor-not-allowed disabled:bg-slate-700 disabled:text-slate-400"
      >
        {label} ({manaCost} mana)
      </button>
      {blockedReason && <p className="text-sm text-red-300">{blockedReason}</p>}
    </div>
  );
}
