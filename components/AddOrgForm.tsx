"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Organization } from "@/lib/types";

const initialState: Organization = {
  company: "",
  website: "",
  industry: "",
  sector: "",
  hq: "",
  gta: false,
  employees: 0,
  employee_min: 0,
  ownership: "Private",
  founder_led: false,
  pe_backed: false,
  acquisition: false,
  score: 70,
  contact: "",
  first_name: "",
  role: "",
  confidence: "verified",
  contact_source: "",
  evidence_source: "",
  subject: "",
  signal_types: [],
  signals: [],
  why_company: "",
  why_person: "",
  client_resemblance: "",
  outreach_angle: "",
  icp_match: 75,
  pipeline_status: "new",
  notes: "",
};

export default function AddOrgForm() {
  const [form, setForm] = useState(initialState);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const router = useRouter();

  const update = (key: keyof Organization, value: any) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setSubmitting(true);
    setMessage(null);

    try {
      const response = await fetch("/api/organizations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          signal_types: form.signal_types.filter(Boolean),
          signals: form.signals.filter(Boolean),
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to add organization");
      }

      setMessage("Organization added successfully.");
      setForm(initialState);
      router.refresh();
    } catch (error) {
      setMessage("Unable to save, please check the data.");
      console.error(error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 rounded-[32px] border border-white/10 bg-[#121217] p-8 shadow-[0_24px_80px_rgba(0,0,0,0.18)]">
      <div className="grid gap-4 lg:grid-cols-2">
        <label className="space-y-2 text-sm text-[#EEEDF3]">
          <span>Company</span>
          <input
            value={form.company}
            onChange={(event) => update("company", event.target.value)}
            className="w-full rounded-2xl border border-white/10 bg-[#07070a] px-4 py-3 text-sm text-white outline-none"
          />
        </label>
        <label className="space-y-2 text-sm text-[#EEEDF3]">
          <span>Website</span>
          <input
            value={form.website}
            onChange={(event) => update("website", event.target.value)}
            className="w-full rounded-2xl border border-white/10 bg-[#07070a] px-4 py-3 text-sm text-white outline-none"
          />
        </label>
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        <label className="space-y-2 text-sm text-[#EEEDF3]">
          <span>Industry</span>
          <input
            value={form.industry}
            onChange={(event) => update("industry", event.target.value)}
            className="w-full rounded-2xl border border-white/10 bg-[#07070a] px-4 py-3 text-sm text-white outline-none"
          />
        </label>
        <label className="space-y-2 text-sm text-[#EEEDF3]">
          <span>Sector</span>
          <input
            value={form.sector}
            onChange={(event) => update("sector", event.target.value)}
            className="w-full rounded-2xl border border-white/10 bg-[#07070a] px-4 py-3 text-sm text-white outline-none"
          />
        </label>
        <label className="space-y-2 text-sm text-[#EEEDF3]">
          <span>Headquarters</span>
          <input
            value={form.hq}
            onChange={(event) => update("hq", event.target.value)}
            className="w-full rounded-2xl border border-white/10 bg-[#07070a] px-4 py-3 text-sm text-white outline-none"
          />
        </label>
      </div>
      <div className="grid gap-4 lg:grid-cols-4">
        <label className="space-y-2 text-sm text-[#EEEDF3]">
          <span>Employees</span>
          <input
            type="number"
            value={form.employees}
            onChange={(event) => update("employees", Number(event.target.value))}
            className="w-full rounded-2xl border border-white/10 bg-[#07070a] px-4 py-3 text-sm text-white outline-none"
          />
        </label>
        <label className="space-y-2 text-sm text-[#EEEDF3]">
          <span>Min Employees</span>
          <input
            type="number"
            value={form.employee_min}
            onChange={(event) => update("employee_min", Number(event.target.value))}
            className="w-full rounded-2xl border border-white/10 bg-[#07070a] px-4 py-3 text-sm text-white outline-none"
          />
        </label>
        <label className="space-y-2 text-sm text-[#EEEDF3]">
          <span>Score</span>
          <input
            type="number"
            min={0}
            max={100}
            value={form.score}
            onChange={(event) => update("score", Number(event.target.value))}
            className="w-full rounded-2xl border border-white/10 bg-[#07070a] px-4 py-3 text-sm text-white outline-none"
          />
        </label>
        <label className="space-y-2 text-sm text-[#EEEDF3]">
          <span>ICP Match</span>
          <input
            type="number"
            min={0}
            max={100}
            value={form.icp_match}
            onChange={(event) => update("icp_match", Number(event.target.value))}
            className="w-full rounded-2xl border border-white/10 bg-[#07070a] px-4 py-3 text-sm text-white outline-none"
          />
        </label>
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        <label className="space-y-2 text-sm text-[#EEEDF3]">
          <span>First Name</span>
          <input
            value={form.first_name}
            onChange={(event) => update("first_name", event.target.value)}
            className="w-full rounded-2xl border border-white/10 bg-[#07070a] px-4 py-3 text-sm text-white outline-none"
          />
        </label>
        <label className="space-y-2 text-sm text-[#EEEDF3]">
          <span>Role</span>
          <input
            value={form.role}
            onChange={(event) => update("role", event.target.value)}
            className="w-full rounded-2xl border border-white/10 bg-[#07070a] px-4 py-3 text-sm text-white outline-none"
          />
        </label>
        <label className="space-y-2 text-sm text-[#EEEDF3]">
          <span>Email / Contact</span>
          <input
            value={form.contact}
            onChange={(event) => update("contact", event.target.value)}
            className="w-full rounded-2xl border border-white/10 bg-[#07070a] px-4 py-3 text-sm text-white outline-none"
          />
        </label>
      </div>
      <div className="grid gap-4 lg:grid-cols-4">
        <label className="space-y-2 text-sm text-[#EEEDF3]">
          <span>Ownership</span>
          <select
            value={form.ownership}
            onChange={(event) => update("ownership", event.target.value)}
            className="w-full rounded-2xl border border-white/10 bg-[#07070a] px-4 py-3 text-sm text-white outline-none"
          >
            <option value="Private">Private</option>
            <option value="Public">Public</option>
          </select>
        </label>
        <label className="space-y-2 text-sm text-[#EEEDF3]">
          <span>Confidence</span>
          <select
            value={form.confidence}
            onChange={(event) => update("confidence", event.target.value)}
            className="w-full rounded-2xl border border-white/10 bg-[#07070a] px-4 py-3 text-sm text-white outline-none"
          >
            <option value="verified">Verified</option>
            <option value="role">Role</option>
          </select>
        </label>
        <label className="space-y-2 text-sm text-[#EEEDF3]">
          <span>Founder Led</span>
          <select
            value={String(form.founder_led)}
            onChange={(event) => update("founder_led", event.target.value === "true")}
            className="w-full rounded-2xl border border-white/10 bg-[#07070a] px-4 py-3 text-sm text-white outline-none"
          >
            <option value="false">No</option>
            <option value="true">Yes</option>
          </select>
        </label>
        <label className="space-y-2 text-sm text-[#EEEDF3]">
          <span>PE Backed</span>
          <select
            value={String(form.pe_backed)}
            onChange={(event) => update("pe_backed", event.target.value === "true")}
            className="w-full rounded-2xl border border-white/10 bg-[#07070a] px-4 py-3 text-sm text-white outline-none"
          >
            <option value="false">No</option>
            <option value="true">Yes</option>
          </select>
        </label>
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        <label className="space-y-2 text-sm text-[#EEEDF3]">
          <span>Acquisition</span>
          <select
            value={String(form.acquisition)}
            onChange={(event) => update("acquisition", event.target.value === "true")}
            className="w-full rounded-2xl border border-white/10 bg-[#07070a] px-4 py-3 text-sm text-white outline-none"
          >
            <option value="false">No</option>
            <option value="true">Yes</option>
          </select>
        </label>
        <label className="space-y-2 text-sm text-[#EEEDF3]">
          <span>GTA</span>
          <select
            value={String(form.gta)}
            onChange={(event) => update("gta", event.target.value === "true")}
            className="w-full rounded-2xl border border-white/10 bg-[#07070a] px-4 py-3 text-sm text-white outline-none"
          >
            <option value="false">No</option>
            <option value="true">Yes</option>
          </select>
        </label>
        <label className="space-y-2 text-sm text-[#EEEDF3]">
          <span>Signal Types (comma-separated)</span>
          <input
            value={form.signal_types.join(", ")}
            onChange={(event) => update("signal_types", event.target.value.split(",").map((item) => item.trim()))}
            className="w-full rounded-2xl border border-white/10 bg-[#07070a] px-4 py-3 text-sm text-white outline-none"
          />
        </label>
        <label className="space-y-2 text-sm text-[#EEEDF3]">
          <span>Signals (comma-separated)</span>
          <input
            value={form.signals.join(", ")}
            onChange={(event) => update("signals", event.target.value.split(",").map((item) => item.trim()))}
            className="w-full rounded-2xl border border-white/10 bg-[#07070a] px-4 py-3 text-sm text-white outline-none"
          />
        </label>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <label className="space-y-2 text-sm text-[#EEEDF3]">
          <span>Why Company</span>
          <textarea
            value={form.why_company}
            onChange={(event) => update("why_company", event.target.value)}
            rows={3}
            className="w-full rounded-3xl border border-white/10 bg-[#07070a] px-4 py-3 text-sm text-white outline-none"
          />
        </label>
        <label className="space-y-2 text-sm text-[#EEEDF3]">
          <span>Why Person</span>
          <textarea
            value={form.why_person}
            onChange={(event) => update("why_person", event.target.value)}
            rows={3}
            className="w-full rounded-3xl border border-white/10 bg-[#07070a] px-4 py-3 text-sm text-white outline-none"
          />
        </label>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <label className="space-y-2 text-sm text-[#EEEDF3]">
          <span>Outreach Angle</span>
          <textarea
            value={form.outreach_angle}
            onChange={(event) => update("outreach_angle", event.target.value)}
            rows={3}
            className="w-full rounded-3xl border border-white/10 bg-[#07070a] px-4 py-3 text-sm text-white outline-none"
          />
        </label>
        <label className="space-y-2 text-sm text-[#EEEDF3]">
          <span>Notes</span>
          <textarea
            value={form.notes}
            onChange={(event) => update("notes", event.target.value)}
            rows={3}
            className="w-full rounded-3xl border border-white/10 bg-[#07070a] px-4 py-3 text-sm text-white outline-none"
          />
        </label>
      </div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-[#9E9CAC]">Submit a new organization signal to the platform.</p>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center rounded-3xl bg-[#7B5EA7] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#9671c0] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {submitting ? "Saving…" : "Save Organization"}
        </button>
      </div>
      {message ? <p className="text-sm text-[#C4A05E]">{message}</p> : null}
    </form>
  );
}
