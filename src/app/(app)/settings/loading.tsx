import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div className="mx-auto w-full max-w-2xl space-y-4" role="status" aria-label="Loading settings">
      <Skeleton className="h-9 w-40" />
      {[0, 1, 2].map((i) => <Skeleton key={i} className="h-40 w-full rounded-[var(--radius-lg)]" />)}
    </div>
  );
}
