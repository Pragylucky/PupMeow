import { CardGridSkeleton, Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div className="mx-auto w-full max-w-4xl space-y-5" role="status" aria-label="Loading profile">
      <div className="flex items-center gap-4">
        <Skeleton className="h-24 w-24 shrink-0 rounded-full" />
        <div className="flex-1 space-y-2"><Skeleton className="h-6 w-48" /><Skeleton className="h-4 w-32" /><Skeleton className="h-4 w-64 max-w-full" /></div>
      </div>
      <CardGridSkeleton count={6} />
    </div>
  );
}
