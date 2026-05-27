import NavBar from "@/components/NavBar";

const cards = [
  { title: "Organizational Signal", description: "Identify companies showing operational or strategic intent through ownership, funding, and executive bandwidth." },
  { title: "Priority Weighting", description: "Score each target based on leadership fit, market urgency, and advisor relevance." },
  { title: "PE Alignment", description: "Highlight PE-backed and founder-led growth companies positioned for advisory acceleration." },
  { title: "Named Executive Contacts", description: "Map decision-makers with verified contact confidence and advisory context." },
  { title: "Growth Triggers", description: "Surface signals from acquisitions, expansion plans, and GTM acceleration." },
  { title: "Outreach Readiness", description: "Evaluate targets for readiness with advisory tone, sourcing evidence, and pipeline fit." },
  { title: "ICR Match", description: "Assess how closely each organization aligns to the firm’s ideal client profile." },
  { title: "Evidence Anchor", description: "Document sources and verification data to keep outreach grounded and defensible." },
  { title: "Executive Narrative", description: "Craft outreach around why company, why person, and why now." },
  { title: "Advisory Angle", description: "Frame engagement as insight-led and peer-level, not transactional or sales-driven." },
  { title: "Signal Maintenance", description: "Keep the target library refreshed with notes, status updates, and advisory intelligence." },
];

export default function MethodologyPage() {
  return (
    <main className="min-h-screen bg-[#07070a] text-[#EEEDF3]">
      <NavBar />
      <section className="mx-auto max-w-7xl px-6 py-10 sm:py-12">
        <div className="space-y-6">
          <div className="rounded-[32px] border border-white/10 bg-[#121217] p-8 shadow-[0_24px_80px_rgba(0,0,0,0.22)]">
            <p className="text-xs uppercase tracking-[0.35em] text-[#9E9CAC]">Methodology</p>
            <h1 className="mt-3 text-4xl font-semibold text-white">SHIFT signal framework</h1>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-[#EEEDF3]/80">
              Eleven core categories that power the platform’s assessment of organizational readiness, advisory fit, and outreach prioritization.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {cards.map((card) => (
              <div key={card.title} className="rounded-[28px] border border-white/10 bg-[#121217] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.18)]">
                <p className="text-sm uppercase tracking-[0.3em] text-[#9E9CAC]">{card.title}</p>
                <p className="mt-4 text-sm leading-7 text-[#EEEDF3]/90">{card.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
