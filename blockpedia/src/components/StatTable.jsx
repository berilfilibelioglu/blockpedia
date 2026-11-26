/** Two-column list of stats (label → value). Stats without a value are skipped. */
export default function StatTable({ stats }) {
  const visibleStats = stats.filter((stat) => stat.value !== undefined && stat.value !== null && stat.value !== "");

  if (visibleStats.length === 0) return null;

  return (
    <dl className="mt-6 grid gap-2 sm:grid-cols-2">
      {visibleStats.map((stat) => (
        <div key={stat.label} className="mc-slot flex items-center justify-between gap-3 px-3 py-2">
          <dt className="text-sm font-bold opacity-75">{stat.label}</dt>
          <dd className="text-right font-pixel text-lg">{String(stat.value)}</dd>
        </div>
      ))}
    </dl>
  );
}
