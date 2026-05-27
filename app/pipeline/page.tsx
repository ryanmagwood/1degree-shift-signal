"use client";

import { useEffect, useState } from "react";
import NavBar from "@/components/NavBar";
import PipelineBoard from "@/components/PipelineBoard";
import type { Organization, PipelineStatus } from "@/lib/types";

export default function PipelinePage() {
  const [orgs, setOrgs] = useState<Organization[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch("/api/organizations")
      .then((res) => res.json())
      .then((data) => setOrgs(data || []))
      .finally(() => setLoading(false));
  }, []);

  const handleMove = async (id: string, status: PipelineStatus) => {
    await fetch(`/api/organizations/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ pipeline_status: status }),
    });
    setOrgs((current) => current.map((org) => (org.id === id ? { ...org, pipeline_status: status } : org)));
  };

  return (
    <main className="min-h-screen bg-[#07070a] text-[#EEEDF3]">
      <NavBar />
      <section className="mx-auto max-w-7xl px-6 py-10 sm:py-12">
        <div className="space-y-6">
          <div className="rounded-[32px] border border-white/10 bg-[#121217] p-8 shadow-[0_24px_80px_rgba(0,0,0,0.22)]">
            <p className="text-xs uppercase tracking-[0.35em] text-[#9E9CAC]">Pipeline</p>
            <h1 className="mt-3 text-4xl font-semibold text-white">Kanban pipeline board</h1>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-[#EEEDF3]/80">
              Track lead motion through the seven-stage advisory pipeline from new target to nurture and disqualification.
            </p>
          </div>
          {loading ? (
            <div className="rounded-[28px] border border-white/10 bg-[#121217] p-8 text-center text-sm text-[#9E9CAC]">Loading board…</div>
          ) : (
            <PipelineBoard organizations={orgs} onMove={handleMove} />
          )}
        </div>
      </section>
    </main>
  );
}
