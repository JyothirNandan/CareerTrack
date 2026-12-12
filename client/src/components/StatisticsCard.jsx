const tones = {
  total: 'bg-ink',
  applied: 'bg-[#1d4ed8]',
  interview: 'bg-[#ea7a2f]',
  selected: 'bg-[#157a3a]',
  rejected: 'bg-[#d14343]',
};

export default function StatisticsCard({ label, value, tone = 'total' }) {
  return (
    <article className="rounded-2xl border border-line bg-white p-5 shadow-card">
      <div className="flex items-center gap-2">
        <span className={`h-2 w-2 rounded-full ${tones[tone] || tones.total}`} />
        <p className="text-sm font-medium text-muted">{label}</p>
      </div>
      <p className="mt-3 text-3xl font-semibold tracking-tight text-ink">{value}</p>
    </article>
  );
}
