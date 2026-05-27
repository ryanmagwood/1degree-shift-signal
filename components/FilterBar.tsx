"use client";

type FilterBarProps = {
  search: string;
  ownership: string;
  confidence: string;
  score: string;
  industry: string;
  activePill: string;
  onSearchChange: (value: string) => void;
  onOwnershipChange: (value: string) => void;
  onConfidenceChange: (value: string) => void;
  onScoreChange: (value: string) => void;
  onIndustryChange: (value: string) => void;
  onPillSelect: (value: string) => void;
};

const quickFilters = [
  { label: "PE-Backed", value: "pe_backed" },
  { label: "Hot Priority", value: "hot" },
  { label: "Founder-Led", value: "founder_led" },
  { label: "Acquisition", value: "acquisition" },
  { label: "GTA", value: "gta" },
];

export default function FilterBar({
  search,
  ownership,
  confidence,
  score,
  industry,
  activePill,
  onSearchChange,
  onOwnershipChange,
  onConfidenceChange,
  onScoreChange,
  onIndustryChange,
  onPillSelect,
}: FilterBarProps) {
  return (
    <div className="space-y-4 rounded-[28px] border border-white/10 bg-[#121217]/95 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.18)]">
      <div className="grid gap-4 sm:grid-cols-[1.8fr_1fr]">
        <input
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          className="w-full rounded-2xl border border-white/10 bg-[#07070a] px-4 py-3 text-sm text-white outline-none placeholder:text-[#9E9CAC]"
          placeholder="Search companies, industries, signals…"
        />
        <div className="grid gap-3 sm:grid-cols-2">
          <select
            value={ownership}
            onChange={(event) => onOwnershipChange(event.target.value)}
            className="rounded-2xl border border-white/10 bg-[#07070a] px-4 py-3 text-sm text-white outline-none"
          >
            <option value="">Ownership</option>
            <option value="Private">Private</option>
            <option value="Public">Public</option>
          </select>
          <select
            value={confidence}
            onChange={(event) => onConfidenceChange(event.target.value)}
            className="rounded-2xl border border-white/10 bg-[#07070a] px-4 py-3 text-sm text-white outline-none"
          >
            <option value="">Confidence</option>
            <option value="verified">Verified</option>
            <option value="role">Role</option>
          </select>
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <select
          value={score}
          onChange={(event) => onScoreChange(event.target.value)}
          className="rounded-2xl border border-white/10 bg-[#07070a] px-4 py-3 text-sm text-white outline-none"
        >
          <option value="">Score</option>
          <option value="80">80+</option>
          <option value="85">85+</option>
          <option value="90">90+</option>
        </select>
        <select
          value={industry}
          onChange={(event) => onIndustryChange(event.target.value)}
          className="rounded-2xl border border-white/10 bg-[#07070a] px-4 py-3 text-sm text-white outline-none"
        >
          <option value="">Industry</option>
          <option value="SaaS">SaaS</option>
          <option value="Fintech">Fintech</option>
          <option value="HealthTech">HealthTech</option>
          <option value="Logistics">Logistics</option>
          <option value="RiskTech">RiskTech</option>
        </select>
        <div className="hidden sm:block" />
      </div>
      <div className="flex flex-wrap gap-2">
        {quickFilters.map((pill) => {
          const active = activePill === pill.value;
          return (
            <button
              key={pill.value}
              type="button"
              onClick={() => onPillSelect(active ? "" : pill.value)}
              className={`rounded-full border px-4 py-2 text-sm transition ${
                active
                  ? "border-purple-400 bg-purple-500/15 text-white"
                  : "border-white/10 text-[#EEEDF3] hover:border-white/20 hover:bg-white/5"
              }`}
            >
              {pill.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
