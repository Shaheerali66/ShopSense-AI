export default function SkeletonCard() {
  return (
    <div className="glass-card overflow-hidden flex flex-col animate-pulse">
      <div className="skeleton h-52 rounded-none" />
      <div className="p-4 space-y-3 flex-1">
        <div className="flex justify-between">
          <div className="skeleton h-5 w-20 rounded-full" />
          <div className="skeleton h-5 w-10 rounded-full" />
        </div>
        <div className="skeleton h-4 w-full rounded-lg" />
        <div className="skeleton h-4 w-4/5 rounded-lg" />
        <div className="skeleton h-3 w-full rounded-lg" />
        <div className="skeleton h-3 w-2/3 rounded-lg" />
        <div className="flex gap-1">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="skeleton h-4 w-4 rounded-sm" />
          ))}
          <div className="skeleton h-4 w-8 rounded-lg ml-2" />
        </div>
        <div className="skeleton h-6 w-24 rounded-lg mt-2" />
        <div className="skeleton h-10 w-full rounded-xl mt-2" />
      </div>
    </div>
  );
}
