"use client";

import { useEffect, useMemo, useState } from "react";
import NavBar from "@/components/NavBar";
import FilterBar from "@/components/FilterBar";
import LeadCard from "@/components/LeadCard";
import type { Organization } from "@/lib/types";

const defaultFilters = {
  search: "",
  ownership: "",
  confidence: "",
  score: "",
  industry: "",
  pill: "",
};

export default function SignalsPage() {
  const [orgs, setOrgs] = useState<Organization[]>([]);
  const [filters, setFilters] = useState(defaultFilters);
  const [loading, setLoading] = useState(true);

  const query = useMemo(() => {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value) params.set(key, value);
    });
    return `/api/organizations?${params.toString()}`;
  }, [filters]);

  useEffect(() => {
    setLoading(true);
    fetch(query)
      .then((response) => response.json())
      .then((data) => setOrgs(data || []))
      .finally(() => setLoading(false));
  }, [query]);

  return (
    <main className="min-h-screen bg-[#07070a] text-[#EEEDF3]">
      <NavBar />
      <section className="mx-auto max-w-7xl px-6 py-10 sm:py-12">
        <div className="space-y-6">
          <div className="rounded-[32px] border border-white/10 bg-[#121217] p-8 shadow-[0_24px_80px_rgba(0,0,0,0.22)]">
            <p className="text-xs uppercase tracking-[0.35em] text-[#9E9CAC]">Signals</p>
            <h1 className="mt-3 text-4xl font-semibold text-white">Organization signal library</h1>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-[#EEEDF3]/80">
              Filter by ownership, confidence, score, industry, and quick signal categories to surface the highest-potential advisory targets.
            </p>
          </div>
          <FilterBar
            search={filters.search}
            ownership={filters.ownership}
            confidence={filters.confidence}
            score={filters.score}
            industry={filters.industry}
            activePill={filters.pill}
            onSearchChange={(value) => setFilters((current) => ({ ...current, search: value }))}
            onOwnershipChange={(value) => setFilters((current) => ({ ...current, ownership: value }))}
            onConfidenceChange={(value) => setFilters((current) => ({ ...current, confidence: value }))}
            onScoreChange={(value) => setFilters((current) => ({ ...current, score: value }))}
            onIndustryChange={(value) => setFilters((current) => ({ ...current, industry: value }))}
            onPillSelect={(value) => setFilters((current) => ({ ...current, pill: value }))}
          />
          <div className="space-y-6">
            {loading ? (
              <div className="rounded-[28px] border border-white/10 bg-[#121217] p-8 text-center text-sm text-[#9E9CAC]">Loading signals…</div>
            ) : orgs.length ? (
              orgs.map((org) => <LeadCard key={org.id} org={org} />)
            ) : (
              <div className="rounded-[28px] border border-white/10 bg-[#121217] p-8 text-center text-sm text-[#9E9CAC]">No organizations match the current filters.</div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
