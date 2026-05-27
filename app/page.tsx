import NavBar from "@/components/NavBar";
import StatCard from "@/components/StatCard";

async function getStats() {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
  const response = await fetch(new URL("/api/stats", baseUrl).toString(), { cache: "no-store" });
  if (!response.ok) {
    return { total: 0, highPriority: 0, peBacked: 0, namedContacts: 0, avgScore: 0, outreachReady: 0 };
  }
  return response.json();
}

export default async function Home() {
  const stats = await getStats();

  return (
    <main className="min-h-screen bg-[#07070a] text-[#EEEDF3]">
      <NavBar />
      <section className="mx-auto max-w-7xl px-6 py-10 sm:py-12">
        <div className="grid gap-6 xl:grid-cols-[1.4fr_0.9fr]">
          <div className="space-y-6 rounded-[32px] border border-white/10 bg-[#121217] p-8 shadow-[0_32px_120px_rgba(0,0,0,0.22)]">
            <p className="text-xs uppercase tracking-[0.35em] text-[#9E9CAC]">Positioning</p>
            <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl">1-DEGREE SHIFT Signal</h1>
            <p className="max-w-3xl text-base leading-7 text-[#EEEDF3]/80">
              A leadership signal intelligence platform designed to surface priority targets, advisory intent, and outreach readiness for executive advisory teams.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-[28px] border border-white/10 bg-[#07070a] p-6">
                <p className="text-sm uppercase tracking-[0.3em] text-[#9E9CAC]">Audience</p>
                <p className="mt-3 text-lg font-semibold text-white">PE-backed leaders, founders, and strategic operators</p>
              </div>
              <div className="rounded-[28px] border border-white/10 bg-[#07070a] p-6">
                <p className="text-sm uppercase tracking-[0.3em] text-[#9E9CAC]">Signal focus</p>
                <p className="mt-3 text-lg font-semibold text-white">Organizational intent, deal motion, growth signals, and executive readiness.</p>
              </div>
            </div>
          </div>
          <div className="grid gap-5">
            <div className="rounded-[32px] border border-white/10 bg-[#121217] p-7 shadow-[0_24px_80px_rgba(0,0,0,0.16)]">
              <p className="text-xs uppercase tracking-[0.35em] text-[#9E9CAC]">Quick nav</p>
              <div className="mt-5 grid gap-3">
                {['Signals','Methodology','Scoring','Pipeline','Pilot','Add'].map((label) => (
                  <a
                    key={label}
                    href={`/${label.toLowerCase()}`}
                    className="block rounded-3xl border border-white/10 bg-white/5 px-4 py-4 text-sm text-white transition hover:border-white/20 hover:bg-white/10"
                  >
                    {label}
                  </a>
                ))}
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <StatCard label="Total Orgs" value={String(stats.total)} accent="text-[#C4A05E]" />
              <StatCard label="High Priority" value={String(stats.highPriority)} accent="text-[#7B5EA7]" />
              <StatCard label="PE-Backed" value={String(stats.peBacked)} accent="text-[#C4A05E]" />
              <StatCard label="Named Contacts" value={String(stats.namedContacts)} accent="text-[#7B5EA7]" />
              <StatCard label="Avg Score" value={`${stats.avgScore}`} accent="text-white" />
              <StatCard label="Outreach Ready" value={String(stats.outreachReady)} accent="text-[#C4A05E]" />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
