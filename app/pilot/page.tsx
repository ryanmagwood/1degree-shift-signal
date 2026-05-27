import NavBar from "@/components/NavBar";

const phases = [
  { title: "Phase 1: Signal Capture", details: "Build the advisory signal library, verify executives, and calibrate score thresholds for prioritized outreach." },
  { title: "Phase 2: Outreach Testing", details: "Launch peer-level messaging, validate contact responses, and refine positioning with real executive feedback." },
  { title: "Phase 3: Transition Path", details: "Move qualified conversations into advisory intake, hand off high-fit targets, and distill commercial pathways." },
];

const pathways = [
  { title: "Executive Advisory", description: "Strategic reviews aligned to leadership, board, and investment sponsors." },
  { title: "Growth Positioning", description: "Commercial readiness advising for GTM, messaging, and enterprise expansion." },
  { title: "PE Value Creation", description: "Operational and portfolio playbook signals for PE-backed growth and exit readiness." },
  { title: "Risk & Resilience", description: "Governance, risk and resilience advisory for regulated, growth-focused organizations." },
];

export default function PilotPage() {
  return (
    <main className="min-h-screen bg-[#07070a] text-[#EEEDF3]">
      <NavBar />
      <section className="mx-auto max-w-7xl px-6 py-10 sm:py-12">
        <div className="space-y-6">
          <div className="rounded-[32px] border border-white/10 bg-[#121217] p-8 shadow-[0_24px_80px_rgba(0,0,0,0.22)]">
            <p className="text-xs uppercase tracking-[0.35em] text-[#9E9CAC]">Pilot</p>
            <h1 className="mt-3 text-4xl font-semibold text-white">90-day pilot plan</h1>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-[#EEEDF3]/80">
              A phased pilot for building advisory signal momentum and moving targets toward commercialization pathways.
            </p>
          </div>
          <div className="grid gap-4 xl:grid-cols-3">
            {phases.map((phase) => (
              <div key={phase.title} className="rounded-[28px] border border-white/10 bg-[#121217] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.18)]">
                <p className="text-sm uppercase tracking-[0.3em] text-[#9E9CAC]">{phase.title}</p>
                <p className="mt-4 text-sm leading-7 text-[#EEEDF3]/90">{phase.details}</p>
              </div>
            ))}
          </div>
          <div className="rounded-[28px] border border-white/10 bg-[#121217] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.18)]">
            <p className="text-sm uppercase tracking-[0.3em] text-[#9E9CAC]">Commercial pathways</p>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {pathways.map((path) => (
                <div key={path.title} className="rounded-3xl border border-white/10 bg-[#07070a] p-5">
                  <p className="text-lg font-semibold text-white">{path.title}</p>
                  <p className="mt-3 text-sm leading-7 text-[#EEEDF3]/80">{path.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
