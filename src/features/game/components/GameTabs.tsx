// The three screens the player can switch between.
export type GameTab = "overview" | "students" | "teachers";

type GameTabsProps = {
  activeTab: GameTab;
  studentCount: number;
  teacherCount: number;
  onSelectTab: (tab: GameTab) => void;
};

// The row of buttons that switches between Overview, Students and Teachers.
export function GameTabs({ activeTab, studentCount, teacherCount, onSelectTab }: GameTabsProps) {
  return (
    <nav aria-label="Game sections" className="flex gap-2">
      <TabButton
        label="Overview"
        isActive={activeTab === "overview"}
        onClick={() => onSelectTab("overview")}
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
