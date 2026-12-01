import { CardGridSkeleton, Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div className="mx-auto w-full max-w-4xl space-y-4" role="status" aria-label="Searching">
      <Skeleton className="h-12 w-full rounded-full" />
      <CardGridSkeleton count={6} />
    </div>
  );
}
