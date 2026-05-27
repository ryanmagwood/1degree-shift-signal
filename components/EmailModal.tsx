"use client";

import { useMemo, useState } from "react";

type EmailModalProps = {
  open: boolean;
  onClose: () => void;
  company: string;
  outreachAngle: string;
};

const tabs = [
  { key: "draft", label: "Email Draft" },
  { key: "context", label: "Advisory Context" },
];

function buildEmail(company: string, outreachAngle: string) {
  return `Hi there,

I wanted to share a short, executive perspective on ${company} and the themes I’m seeing in the market. ${outreachAngle}

If you’d like, I can send a concise note on where this signal fits in with leadership priorities and the next set of decisions.

Best,
Tim`; }

export default function EmailModal({ open, onClose, company, outreachAngle }: EmailModalProps) {
  const [selectedTab, setSelectedTab] = useState("draft");
  const draft = useMemo(() => buildEmail(company, outreachAngle), [company, outreachAngle]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
      <div className="w-full max-w-3xl rounded-[32px] border border-white/10 bg-[#121217] p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-[#9E9CAC]">Draft Email</p>
            <h2 className="mt-2 text-2xl font-semibold text-white">Tim-style outreach</h2>
            <p className="mt-2 text-sm text-[#9E9CAC]">Calm, advisory, non-salesy, peer-level note.</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-white/10 px-4 py-2 text-sm text-white/70 transition hover:border-white/20 hover:text-white"
          >
            Close
          </button>
        </div>
        <div className="mt-6 rounded-[24px] border border-white/10 bg-[#07070a]/90 p-2">
          <div className="flex gap-2 rounded-[20px] bg-white/5 p-2">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setSelectedTab(tab.key)}
                className={`rounded-2xl px-4 py-2 text-sm transition ${
                  selectedTab === tab.key
                    ? "bg-white text-[#07070a]"
                    : "text-[#EEEDF3] hover:bg-white/10"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <div className="mt-4 min-h-[240px] rounded-[24px] bg-[#121217] p-6 text-sm leading-7 text-[#EEEDF3]">
            {selectedTab === "draft" ? (
              <pre className="whitespace-pre-wrap break-words">{draft}</pre>
            ) : (
              <div className="space-y-4 text-[#C4A05E]">
                <p className="text-sm text-[#EEEDF3]">Advisory context</p>
                <ul className="list-disc space-y-2 pl-5 text-sm text-[#9E9CAC]">
                  <li>Keep the message executive, peer-level, and insight-first.</li>
                  <li>Reference the company’s outreach angle rather than a generic sales pitch.</li>
                  <li>Position the note as a strategic perspective for leadership.</li>
                  <li>Do not start with “At 1-DEGREE SHIFT…”</li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
