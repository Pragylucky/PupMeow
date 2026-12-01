import { PawPrint } from "lucide-react";
import { cn } from "@/lib/utils";

/** Small sizes (inside buttons) keep a quick ring; bigger ones are a paw hopping on the spot. */
export function Spinner({ size = "md", className, label }: { size?: "sm" | "md" | "lg"; className?: string; label?: string }) {
  if (size === "sm") {
    return (
      <span role={label ? "status" : undefined} aria-label={label} className={cn("inline-flex", className)}>
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-r-transparent" aria-hidden />
      </span>
    );
  }
  return (
    <span role={label ? "status" : undefined} aria-label={label} className={cn("inline-flex", className)}>
      <PawPrint className={cn("animate-[pm-hop_800ms_ease-in-out_infinite]", size === "lg" ? "h-9 w-9" : "h-6 w-6")} aria-hidden />
    </span>
  );
}
