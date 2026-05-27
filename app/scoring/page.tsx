import NavBar from "@/components/NavBar";

const dimensions = [
  { label: "Market momentum", weight: 14 },
  { label: "PE / ownership signal", weight: 13 },
  { label: "Contact confidence", weight: 12 },
  { label: "Executive fit", weight: 11 },
  { label: "Signal urgency", weight: 11 },
  { label: "ICP alignment", weight: 10 },
  { label: "Outreach readiness", weight: 9 },
  { label: "Evidence strength", weight: 10 },
  { label: "Deal relevance", weight: 10 },
];

export default function ScoringPage() {
  return (
    <main className="min-h-screen bg-[#07070a] text-[#EEEDF3]">
      <NavBar />
      <section className="mx-auto max-w-7xl px-6 py-10 sm:py-12">
        <div className="space-y-6">
          <div className="rounded-[32px] border border-white/10 bg-[#121217] p-8 shadow-[0_24px_80px_rgba(0,0,0,0.22)]">
            <p className="text-xs uppercase tracking-[0.35em] text-[#9E9CAC]">Scoring</p>
            <h1 className="mt-3 text-4xl font-semibold text-white">SHIFT Score model</h1>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-[#EEEDF3]/80">
              Nine weighted dimensions that combine to produce an advisory signal score for prioritization and outreach sequencing.
            </p>
          </div>
          <div className="space-y-4 rounded-[28px] border border-white/10 bg-[#121217] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.18)]">
            {dimensions.map((dimension) => (
              <div key={dimension.label}>
                <div className="flex items-center justify-between gap-4">
                  <p className="text-sm text-[#EEEDF3]">{dimension.label}</p>
                  <span className="text-sm font-semibold text-[#C4A05E]">{dimension.weight}%</span>
                </div>
                <div className="mt-2 h-3 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#7B5EA7] via-[#C4A05E] to-[#EEEDF3]"
                    style={{ width: `${dimension.weight}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-[28px] border border-white/10 bg-[#07070a] p-6">
              <p className="text-sm uppercase tracking-[0.3em] text-[#9E9CAC]">Scoring philosophy</p>
              <p className="mt-4 text-sm leading-7 text-[#EEEDF3]/80">
                The SHIFT Score balances market signal strength, signal quality, and outreach readiness to help advisory teams focus on the highest-potential targets.
              </p>
            </div>
            <div className="rounded-[28px] border border-white/10 bg-[#07070a] p-6">
              <p className="text-sm uppercase tracking-[0.3em] text-[#9E9CAC]">Use case</p>
              <p className="mt-4 text-sm leading-7 text-[#EEEDF3]/80">
                Use the score to prioritize qualified targets for the pipeline, identify hot opportunities, and surface advisory conversations with executive clarity.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
