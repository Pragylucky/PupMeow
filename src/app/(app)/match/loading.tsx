import { CardGridSkeleton, Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div className="mx-auto w-full max-w-[1180px] space-y-4" role="status" aria-label="Loading playdates">
      <Skeleton className="h-40 w-full rounded-[var(--radius-xl)]" />
      <Skeleton className="h-11 w-72 rounded-full" />
      <CardGridSkeleton />
    </div>
  );
}
