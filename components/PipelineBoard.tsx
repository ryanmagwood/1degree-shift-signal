"use client";

import type { Organization, PipelineStatus } from "@/lib/types";

const stages: { key: PipelineStatus; label: string }[] = [
  { key: "new", label: "New Target" },
  { key: "validate", label: "Validate Contact" },
  { key: "outreach", label: "Outreach Ready" },
  { key: "contacted", label: "Contacted" },
  { key: "discovery", label: "Discovery Scheduled" },
  { key: "nurture", label: "Nurture" },
  { key: "not_fit", label: "Not a Fit" },
];

type PipelineBoardProps = {
  organizations: Organization[];
  onMove?: (id: string, status: PipelineStatus) => void;
};

export default function PipelineBoard({ organizations, onMove }: PipelineBoardProps) {
  return (
    <div className="overflow-x-auto pb-6">
      <div className="min-w-[1280px] grid gap-4 md:grid-cols-7">
        {stages.map((stage) => {
          const items = organizations.filter((org) => org.pipeline_status === stage.key);
          return (
            <div key={stage.key} className="rounded-[32px] border border-white/10 bg-[#121217] p-4">
              <div className="mb-4 flex items-center justify-between gap-2">
                <p className="text-sm uppercase tracking-[0.3em] text-[#9E9CAC]">{stage.label}</p>
                <span className="rounded-full bg-white/5 px-3 py-1 text-xs text-white/80">{items.length}</span>
              </div>
              <div className="space-y-4">
                {items.map((org) => (
                  <div key={org.id} className="rounded-3xl border border-white/5 bg-[#07070a] p-4 text-sm text-white shadow-[0_10px_30px_rgba(0,0,0,0.18)]">
                    <h4 className="font-semibold text-white">{org.company}</h4>
                    <p className="mt-2 text-xs text-[#9E9CAC]">{org.role} · {org.contact}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <span className="rounded-full bg-white/5 px-3 py-1 text-[11px] uppercase tracking-[0.25em] text-[#EEEDF3]">
                        {org.score} score
                      </span>
                      <span className="rounded-full bg-purple-500/10 px-3 py-1 text-[11px] uppercase tracking-[0.25em] text-purple-200">
                        {org.industry}
                      </span>
                    </div>
                    <select
                      value={org.pipeline_status}
                      onChange={(event) => onMove?.(org.id ?? "", event.target.value as PipelineStatus)}
                      className="mt-4 w-full rounded-2xl border border-white/10 bg-[#121217] px-3 py-2 text-sm text-white outline-none"
                    >
                      {stages.map((option) => (
                        <option key={option.key} value={option.key}>{option.label}</option>
                      ))}
                    </select>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
