import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div className="mx-auto grid w-full max-w-[1180px] gap-6 xl:grid-cols-[minmax(0,1fr)_330px]" role="status" aria-label="Loading listing">
      <div className="space-y-4"><Skeleton className="aspect-[4/3] w-full rounded-[var(--radius-xl)]" /><Skeleton className="h-8 w-2/3" /><Skeleton className="h-24 w-full rounded-[var(--radius-lg)]" /></div>
      <div className="hidden xl:block"><Skeleton className="h-60 rounded-[var(--radius-lg)]" /></div>
    </div>
  );
}
