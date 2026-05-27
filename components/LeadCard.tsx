"use client";

import { useMemo, useState } from "react";
import EmailModal from "./EmailModal";
import type { Organization, PipelineStatus } from "@/lib/types";

type LeadCardProps = {
  org: Organization;
  onStatusChange?: (status: PipelineStatus, notes: string) => void;
};

const statusLabels: Record<PipelineStatus, string> = {
  new: "New Target",
  validate: "Validate Contact",
  outreach: "Outreach Ready",
  contacted: "Contacted",
  discovery: "Discovery Scheduled",
  nurture: "Nurture",
  not_fit: "Not a Fit",
};

export default function LeadCard({ org, onStatusChange }: LeadCardProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [status, setStatus] = useState<PipelineStatus>(org.pipeline_status);
  const [notes, setNotes] = useState(org.notes || "");

  const scoreAngle = useMemo(() => (org.score / 100) * 360, [org.score]);

  const handleStatusChange = async (value: PipelineStatus) => {
    setStatus(value);
    try {
      await fetch(`/api/organizations/${org.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pipeline_status: value, notes }),
      });
      onStatusChange?.(value, notes);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="space-y-6 rounded-[32px] border border-white/10 bg-[#121217] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.18)]">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-[#9E9CAC]">{org.industry} · {org.sector}</p>
          <h3 className="mt-3 text-2xl font-semibold text-white">{org.company}</h3>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-[#EEEDF3]/80">{org.why_company}</p>
        </div>
        <div className="flex items-center gap-4 rounded-[28px] border border-white/10 bg-[#07070a] p-4">
          <svg viewBox="0 0 120 120" className="h-24 w-24">
            <circle cx="60" cy="60" r="52" className="fill-transparent stroke-white/5" strokeWidth="16" />
            <circle
              cx="60"
              cy="60"
              r="52"
              className="fill-transparent stroke-[#7B5EA7]"
              strokeWidth="16"
              strokeDasharray="326.7"
              strokeDashoffset={`${326.7 - (scoreAngle / 360) * 326.7}`}
              strokeLinecap="round"
              transform="rotate(-90 60 60)"
            />
            <text x="50%" y="50%" dominantBaseline="middle" textAnchor="middle" className="text-[18px] font-semibold fill-white">
              {org.score}
            </text>
          </svg>
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-[#9E9CAC]">SHIFT score</p>
            <p className="mt-2 text-2xl font-semibold text-white">{org.score}</p>
          </div>
        </div>
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-3xl border border-white/10 bg-[#07070a] p-5">
          <p className="text-xs uppercase tracking-[0.28em] text-[#9E9CAC]">Why company</p>
          <p className="mt-3 text-sm leading-6 text-[#EEEDF3]">{org.why_company}</p>
        </div>
        <div className="rounded-3xl border border-white/10 bg-[#07070a] p-5">
          <p className="text-xs uppercase tracking-[0.28em] text-[#9E9CAC]">Signals</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {org.signal_types.map((signal) => (
              <span key={signal} className="rounded-full bg-white/5 px-3 py-1 text-xs text-[#EEEDF3]">
                {signal}
              </span>
            ))}
          </div>
          <ul className="mt-3 space-y-2 text-sm text-[#EEEDF3]/85">
            {org.signals.slice(0, 3).map((signal) => (
              <li key={signal}>• {signal}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-3xl border border-white/10 bg-[#07070a] p-5">
          <p className="text-xs uppercase tracking-[0.28em] text-[#9E9CAC]">Outreach angle</p>
          <p className="mt-3 text-sm leading-6 text-[#EEEDF3]">{org.outreach_angle}</p>
        </div>
      </div>
      <div className="divide-y divide-white/5 rounded-[28px] border border-white/10 bg-[#07070a] p-5">
        <div className="grid gap-4 lg:grid-cols-3">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[#9E9CAC]">Contact</p>
            <p className="mt-2 text-sm text-white">{org.first_name}, {org.role}</p>
            <p className="mt-1 text-sm text-[#9E9CAC]">{org.contact}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[#9E9CAC]">Source</p>
            <p className="mt-2 text-sm text-white">{org.contact_source}</p>
            <p className="mt-1 text-sm text-[#9E9CAC]">{org.evidence_source}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[#9E9CAC]">Pipeline</p>
            <select
              value={status}
              onChange={(event) => handleStatusChange(event.target.value as PipelineStatus)}
              className="mt-2 w-full rounded-2xl border border-white/10 bg-[#121217] px-4 py-3 text-sm text-white outline-none"
            >
              {Object.entries(statusLabels).map(([key, label]) => (
                <option key={key} value={key}>{label}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="mt-5 grid gap-4 lg:grid-cols-[1.4fr_0.6fr]">
          <textarea
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
            rows={4}
            className="w-full rounded-3xl border border-white/10 bg-[#121217] px-4 py-4 text-sm text-white outline-none placeholder:text-[#9E9CAC]"
            placeholder="Notes or follow-up context"
          />
          <div className="flex flex-col items-stretch gap-3">
            <button
              type="button"
              onClick={() => setIsOpen(true)}
              className="inline-flex items-center justify-center rounded-3xl bg-[#7B5EA7] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#9b7ec6]"
            >
              Draft Email
            </button>
            <button
              type="button"
              onClick={() => handleStatusChange(status)}
              className="inline-flex items-center justify-center rounded-3xl border border-white/10 bg-transparent px-5 py-3 text-sm text-white transition hover:border-white/20"
            >
              Save Notes
            </button>
          </div>
        </div>
      </div>
      <EmailModal open={isOpen} onClose={() => setIsOpen(false)} company={org.company} outreachAngle={org.outreach_angle} />
    </div>
  );
}
