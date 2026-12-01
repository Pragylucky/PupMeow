import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div className="mx-auto w-full max-w-[1180px] space-y-5" role="status" aria-label="Loading pet profile">
      <Skeleton className="h-72 w-full rounded-[var(--radius-xl)]" />
      <div className="grid gap-3 sm:grid-cols-2"><Skeleton className="h-24 rounded-[var(--radius-lg)]" /><Skeleton className="h-24 rounded-[var(--radius-lg)]" /></div>
      <Skeleton className="h-56 w-full rounded-[var(--radius-lg)]" />
    </div>
  );
}
