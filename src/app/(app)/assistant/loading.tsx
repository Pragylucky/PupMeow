import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_300px]" role="status" aria-label="Loading Kaia">
      <Skeleton className="h-[calc(100dvh-10.75rem)] min-h-[26rem] w-full rounded-[var(--radius-xl)] md:h-[calc(100dvh-8.6rem)]" />
      <div className="hidden space-y-4 xl:block"><Skeleton className="h-48 rounded-[var(--radius-lg)]" /><Skeleton className="h-40 rounded-[var(--radius-lg)]" /></div>
    </div>
  );
}
