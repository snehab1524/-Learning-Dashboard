export function BentoGridSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
      {/* Hero skeleton */}
      <div className="skeleton h-[180px] rounded-2xl border border-[var(--border-subtle)] md:col-span-2 lg:col-span-2" />

      {/* Activity skeleton */}
      <div className="skeleton h-[180px] rounded-2xl border border-[var(--border-subtle)] md:col-span-2 lg:col-span-2" />

      {/* Course card skeletons */}
      {Array.from({ length: 4 }).map((_, i) => (
        <div
          key={i}
          className="skeleton h-[148px] rounded-2xl border border-[var(--border-subtle)]"
        />
      ))}
    </div>
  );
}
