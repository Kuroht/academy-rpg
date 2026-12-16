// The ten screens the player can switch between.
export type GameTab =
  | "overview"
  | "academy"
  | "students"
  | "teachers"
  | "classes"
  | "dungeon"
  | "raids"
  | "sage"
  | "world"
  | "recruits";

type GameTabsProps = {
  activeTab: GameTab;
  studentCount: number;
  teacherCount: number;
  recruitCount: number;
  onSelectTab: (tab: GameTab) => void;
};

// The row of buttons that switches between the game sections.
export function GameTabs({
  activeTab,
  studentCount,
  teacherCount,
  recruitCount,
  onSelectTab,
}: GameTabsProps) {
  return (
    <nav aria-label="Game sections" className="flex flex-wrap gap-2">
      <TabButton
        label="Overview"
        isActive={activeTab === "overview"}
        onClick={() => onSelectTab("overview")}
      />
      <TabButton
        label="Academy"
        isActive={activeTab === "academy"}
        onClick={() => onSelectTab("academy")}
      />
      <TabButton
        label={`Students (${studentCount})`}
        isActive={activeTab === "students"}
        onClick={() => onSelectTab("students")}
      />
      <TabButton
        label={`Teachers (${teacherCount})`}
        isActive={activeTab === "teachers"}
        onClick={() => onSelectTab("teachers")}
      />
      <TabButton
        label="Classes"
        isActive={activeTab === "classes"}
        onClick={() => onSelectTab("classes")}
      />
      <TabButton
        label="Dungeon"
        isActive={activeTab === "dungeon"}
        onClick={() => onSelectTab("dungeon")}
      />
      <TabButton
        label="Raids"
        isActive={activeTab === "raids"}
        onClick={() => onSelectTab("raids")}
      />
      <TabButton
        label="Sage"
        isActive={activeTab === "sage"}
        onClick={() => onSelectTab("sage")}
      />
      <TabButton
        label="World"
        isActive={activeTab === "world"}
        onClick={() => onSelectTab("world")}
      />
      <TabButton
        label={`Recruits (${recruitCount})`}
        isActive={activeTab === "recruits"}
        onClick={() => onSelectTab("recruits")}
      />
    </nav>
  );
}

// One tab button. The active one is highlighted and announced with aria-pressed.
type TabButtonProps = {
  label: string;
  isActive: boolean;
  onClick: () => void;
};

function TabButton({ label, isActive, onClick }: TabButtonProps) {
  const colorClass = isActive ? "bg-violet-600" : "bg-slate-700 hover:bg-slate-600";

  return (
    <button
      type="button"
      aria-pressed={isActive}
      onClick={onClick}
      className={`flex-1 rounded-lg px-3 py-2 font-bold focus:outline-none focus:ring-2 focus:ring-violet-300 ${colorClass}`}
    >
      {label}
    </button>
  );
}
