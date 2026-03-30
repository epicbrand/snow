"use client";

type TabItem = { id: string; label: string };

type TrainingTabsProps = {
  tabs: readonly TabItem[];
  activeId: string;
  onChange: (id: string) => void;
  ariaLabel?: string;
};

export function TrainingTabs({
  tabs,
  activeId,
  onChange,
  ariaLabel = "Wybór rodzaju szkolenia",
}: TrainingTabsProps) {
  const panelId = "livigno-training-panel";

  return (
    <div className="w-full">
      <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#E11D48]">
        Wybierz szkolenie
      </p>
      <div
        role="tablist"
        aria-label={ariaLabel}
        className="-mx-1 flex gap-2 overflow-x-auto pb-2 pt-0.5 scrollbar-thin sm:flex-wrap sm:overflow-visible sm:pb-0"
      >
        {tabs.map((tab) => {
          const selected = tab.id === activeId;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              id={`tab-${tab.id}`}
              aria-selected={selected}
              aria-controls={panelId}
              tabIndex={0}
              className={`shrink-0 snap-start rounded-full border px-4 py-2.5 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] focus-visible:ring-offset-2 ${
                selected
                  ? "border-[#0c1e3d] bg-[#0c1e3d] text-white shadow-md"
                  : "border-slate-200 bg-white text-[#0c1e3d] hover:border-slate-300"
              }`}
              onClick={() => onChange(tab.id)}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
