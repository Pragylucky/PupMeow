import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div className="mx-auto grid w-full max-w-[1180px] gap-6 xl:grid-cols-[minmax(0,1fr)_330px]" role="status" aria-label="Loading your pets">
      <div className="space-y-3">
        <Skeleton className="h-10 w-56" />
        {[0, 1].map((i) => <Skeleton key={i} className="h-36 w-full rounded-[var(--radius-xl)]" />)}
      </div>
      <div className="hidden xl:block"><Skeleton className="h-40 rounded-[var(--radius-lg)]" /></div>
    </div>
  );
}
