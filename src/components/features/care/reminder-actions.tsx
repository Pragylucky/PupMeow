"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { AlarmClock, CalendarPlus, Check } from "lucide-react";
import { Button, type ButtonProps } from "@/components/ui/button";
import { DropdownMenu } from "@/components/ui/dropdown-menu";
import { useToast } from "@/components/ui/toast";
import { downloadIcs, googleCalendarUrl, type CalendarEvent } from "@/lib/calendar";
import { markHealthDone, setNextDueDate, undoHealthDone } from "@/lib/actions/pets";
import { addDaysIso } from "@/lib/care";
import { cn } from "@/lib/utils";

/** "Add to calendar": Google Calendar, or an .ics file for Apple Calendar / Outlook / any phone. */
export function AddToCalendar({ event, label = "Add to calendar", className, tone = "default" }: { event: CalendarEvent; label?: string; className?: string; tone?: "default" | "onColor" | "white" }) {
  const toast = useToast();
  return (
    <DropdownMenu
      label={label}
      align="start"
      className={className}
      triggerClassName={cn(
        "inline-flex h-11 items-center gap-2 rounded-full px-4 text-[0.95rem] font-bold",
        tone === "onColor" ? "bg-ink text-white hover:bg-ink/90" : tone === "white" ? "bg-white text-ink hover:bg-cream" : "border-2 border-border bg-surface text-text hover:border-text",
      )}
      trigger={<><CalendarPlus className="h-[1.1rem] w-[1.1rem]" aria-hidden /> {label}</>}
      items={[
        { label: "Google Calendar", onSelect: () => window.open(googleCalendarUrl(event), "_blank", "noopener,noreferrer") },
        {
          label: "Apple / Outlook / other (.ics)",
          onSelect: () => {
            downloadIcs(event, `${event.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 40)}.ics`);
            toast("Calendar file downloaded. Open it to add the reminder.", "info");
          },
        },
      ]}
    />
  );
}

/** Logs today's dose and schedules the next one. */
export function MarkGivenButton({ recordId, className, variant = "outline", size = "md", label = "Mark as given" }: { recordId: string; className?: string; variant?: ButtonProps["variant"]; size?: ButtonProps["size"]; label?: string }) {
  const [pending, start] = useTransition();
  const [burst, setBurst] = useState(0);
  const router = useRouter();
  const toast = useToast();
  return (
    <span className="relative inline-flex">
    {burst > 0 && <Burst key={burst} />}
    <Button
      variant={variant}
      size={size}
      className={className}
      loading={pending}
      onClick={() => start(async () => {
        const r = await markHealthDone(recordId);
        if (!r.ok) { toast(r.error, "error"); return; }
        setBurst((n) => n + 1);
        const { newId, oldId, oldDue } = r.data!.undo;
        toast(r.message ?? "Saved", "success", {
          label: "Undo",
          onClick: () => void undoHealthDone(newId, oldId, oldDue).then((u) => {
            toast(u.ok ? u.message ?? "Undone" : u.error, u.ok ? "info" : "error");
            router.refresh();
          }),
        });
        router.refresh();
      })}
    >
      {!pending && <Check className="h-[1.1rem] w-[1.1rem]" aria-hidden />} {label}
    </Button>
    </span>
  );
}

const BURST = ["🐾", "❤️", "✨", "🐾", "💛", "✨", "🐾", "❤️"];

/** Paws, hearts and sparkles that pop out of a button when something good happens. */
function Burst() {
  return (
    <span aria-hidden className="pointer-events-none absolute inset-0 z-10">
      {BURST.map((e, i) => {
        const a = (i / BURST.length) * Math.PI * 2 - Math.PI / 2;
        const r = 46 + (i % 3) * 12;
        return (
          <span
            key={i}
            className="absolute left-1/2 top-1/2 text-[1.05rem]"
            style={{ ["--dx" as string]: `${Math.cos(a) * r}px`, ["--dy" as string]: `${Math.sin(a) * r - 6}px`, ["--rot" as string]: `${(i % 2 ? 1 : -1) * 40}deg`, animation: `pm-burst 800ms ${i * 25}ms ease-out both` }}
          >
            {e}
          </span>
        );
      })}
    </span>
  );
}

const SNOOZES = [{ label: "Tomorrow", days: 1 }, { label: "In 3 days", days: 3 }, { label: "Next week", days: 7 }];

/** Pushes a reminder out a little ("not today") instead of leaving it overdue. Undo puts the old date back. */
export function SnoozeButton({ recordId, currentDue, tone = "onColor", className }: { recordId: string; currentDue: string; tone?: "onColor" | "white" | "default"; className?: string }) {
  const router = useRouter();
  const toast = useToast();
  const snooze = async (days: number) => {
    const today = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });
    const r = await setNextDueDate(recordId, addDaysIso(today, days));
    if (!r.ok) { toast(r.error, "error"); return; }
    toast(`Snoozed. We'll remind you ${days === 1 ? "tomorrow" : days === 7 ? "next week" : `in ${days} days`}.`, "success", {
      label: "Undo",
      onClick: () => void setNextDueDate(recordId, currentDue).then((u) => { if (!u.ok) toast(u.error, "error"); router.refresh(); }),
    });
    router.refresh();
  };
  return (
    <DropdownMenu
      label="Snooze"
      align="start"
      className={className}
      triggerClassName={cn(
        "inline-flex h-11 items-center gap-2 rounded-full px-4 text-[0.95rem] font-bold",
        tone === "onColor" ? "bg-white/45 text-ink hover:bg-white/70" : tone === "white" ? "bg-white text-ink hover:bg-cream" : "border-2 border-border bg-surface text-text hover:border-text",
      )}
      trigger={<><AlarmClock className="h-[1.1rem] w-[1.1rem]" aria-hidden /> Snooze</>}
      items={SNOOZES.map((s) => ({ label: s.label, onSelect: () => void snooze(s.days) }))}
    />
  );
}
