export function Skeleton({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`animate-shimmer rounded-md bg-paper-200 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.55),transparent)] bg-[length:400px_100%] bg-no-repeat dark:bg-paper-800 dark:bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.06),transparent)] ${className}`}
    />
  );
}

export function TableRowSkeleton({ columns = 4 }: { columns?: number }) {
  return (
    <tr className="border-b border-paper-100 last:border-0 dark:border-paper-800">
      {Array.from({ length: columns }).map((_, i) => (
        <td key={i} className="px-4 py-3">
          <Skeleton className={`h-4 ${i === 0 ? "w-2/3" : "w-12"}`} />
        </td>
      ))}
    </tr>
  );
}
