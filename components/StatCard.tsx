type StatCardProps = {
  label: string;
  value: string;
  accent?: string;
  subtext?: string;
};

export default function StatCard({ label, value, accent, subtext }: StatCardProps) {
  return (
    <div className="rounded-[24px] border border-white/10 bg-[#121217] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.22)]">
      <p className="text-sm uppercase tracking-[0.3em] text-[#9E9CAC]">{label}</p>
      <p className={`mt-4 text-3xl font-semibold tracking-tight ${accent ?? "text-white"}`}>{value}</p>
      {subtext ? <p className="mt-3 text-sm text-[#9E9CAC]">{subtext}</p> : null}
    </div>
  );
}
