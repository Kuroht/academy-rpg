import type { Resources } from "../logic/economy";

// Shows the Sage's gold and mana at the top of the screen.
type ResourceBarProps = {
  resources: Resources;
};

export function ResourceBar({ resources }: ResourceBarProps) {
  return (
    <section aria-label="Resources" className="flex gap-4">
      <ResourceTile label="Gold" value={`${resources.gold}`} colorClass="text-amber-300" />
      <ResourceTile
        label="Mana"
        value={`${resources.mana} / ${resources.maxMana}`}
        colorClass="text-sky-300"
      />
      {/* Fame grows in step 8; for now only the Raise spell changes it. */}
      <ResourceTile label="Fame" value={`${resources.fame}`} colorClass="text-rose-300" />
    </section>
  );
}

// One small box with a label and a number. Kept in this file because only ResourceBar uses it.
type ResourceTileProps = {
  label: string;
  value: string;
  colorClass: string;
};

function ResourceTile({ label, value, colorClass }: ResourceTileProps) {
  return (
    <div className="flex-1 rounded-lg border border-slate-700 bg-slate-800 p-4">
      <p className="text-sm text-slate-400">{label}</p>
      <p className={`text-2xl font-bold ${colorClass}`}>{value}</p>
    </div>
  );
}
