import { PostSkeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div className="mx-auto w-full max-w-2xl" role="status" aria-label="Loading post">
      <PostSkeleton />
    </div>
  );
}
