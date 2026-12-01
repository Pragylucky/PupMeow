import Link from "next/link";
import { ArrowRight, Syringe } from "lucide-react";
import { PetImage } from "@/components/brand/pet-image";
import { Doodles, PeekPet } from "@/components/brand/doodles";
import { KaiaAvatar } from "@/components/features/ai/kaia-avatar";
import { SpeciesToggle } from "@/components/features/species/species-toggle";
import { cn, daysUntil, dueLabel, formatAge, greeting } from "@/lib/utils";
import type { DailyTip } from "@/lib/home-tips";
import type { HealthRecordRow, PetRow } from "@/types/database";

const TIP_TONES = {
  ok: "bg-success/15 text-success",
  warn: "bg-secondary-soft text-on-secondary",
  bad: "bg-danger/15 text-danger",
  neutral: "bg-surface-2 text-muted",
} as const;

/** Home's lead: the member's pet first (photo, name, what's due), then today's tip for them. */
export function PetSpotlight({ pet, others, nextDue, tip, aiOn, firstName, lostNearCount, hood, birthdayLine }: {
  pet: PetRow;
  others: Pick<PetRow, "id" | "name">[];
  nextDue: (HealthRecordRow & { pet?: unknown }) | undefined;
  tip: DailyTip;
  aiOn: boolean;
  firstName: string;
  lostNearCount: number;
  hood: string;
  birthdayLine?: string;
}) {
  const dog = pet.species === "dog";
  const facts = [pet.breed?.replace(/ \/ .*$/, ""), formatAge(pet.birthday), pet.gender !== "unknown" ? (pet.gender === "male" ? "Boy" : "Girl") : null].filter(Boolean).join(" · ");
  const overdue = nextDue?.next_due_date ? daysUntil(nextDue.next_due_date) < 0 : false;
  const q = encodeURIComponent(`What's today's air like for ${pet.name}? Is it safe for a walk?`);

  return (
    <section
      aria-labelledby="spot-h"
      style={{ ["--i" as string]: 0 }}
      className={cn("slap relative overflow-hidden rounded-[var(--radius-xl)] p-4 sm:p-6", dog ? "bg-secondary text-ink" : "bg-cat text-white")}
    >
      <div aria-hidden className="halftone pointer-events-none absolute inset-0 opacity-70" />
      <Doodles />
      <div className="relative grid gap-5 sm:grid-cols-[auto_minmax(0,1fr)] sm:items-center">
        <Link href={`/pet/${pet.id}`} className="tape relative mx-auto block aspect-square w-44 shrink-0 -rotate-2 overflow-hidden rounded-[var(--radius-lg)] bg-white shadow-[var(--shadow-lift)] transition-transform hover:rotate-0 sm:mx-0 sm:w-52" aria-label={`Open ${pet.name}'s profile`}>
          <PetImage src={pet.photo_url} alt={pet.name} species={pet.species} hints={[pet.breed]} seed={pet.id} sizes="208px" priority tint="#fff8e6" />
        </Link>
        <span aria-hidden className="absolute left-[calc(50%+2.3rem)] top-[8.4rem] z-10 flex h-[4.4rem] w-[4.4rem] rotate-[14deg] flex-col items-center justify-center rounded-full bg-accent text-center font-heading text-[0.8rem] font-bold leading-[1.05] text-white shadow-[var(--shadow-lift)] ring-[3px] ring-white sm:left-[9.6rem] sm:top-[9.6rem]">
          <span className="text-base leading-none">❤</span>
          {pet.gender === "female" ? "Good girl!" : pet.gender === "male" ? "Good boy!" : "Good pet!"}
        </span>
        <div className="min-w-0">
          <p className="text-[0.95rem] font-bold opacity-85">{greeting()}, {firstName} 👋</p>
          <h1 id="spot-h" className="mt-0.5 text-[2.6rem] font-semibold leading-[1.02] sm:text-[3.2rem]">{pet.name}</h1>
          <p className="mt-1 text-[1.02rem] font-bold opacity-90">{birthdayLine ?? (facts || (dog ? "Dog" : "Cat"))}</p>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            {nextDue?.next_due_date ? (
              <Link href={`/pets/${pet.id}/health`} className={cn("inline-flex min-h-11 items-center gap-2 rounded-full px-3.5 py-2 text-[0.92rem] font-extrabold", overdue ? "soft-pulse bg-danger text-white" : "bg-white text-ink hover:bg-cream")}>
                <Syringe className="h-4 w-4" aria-hidden /> {nextDue.title.replace(/^Reminder:\s*/i, "")} · {dueLabel(nextDue.next_due_date)}
              </Link>
            ) : (
              <Link href={`/pets/${pet.id}/health`} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-3.5 py-2 text-[0.92rem] font-extrabold text-ink hover:bg-cream">
                <Syringe className="h-4 w-4" aria-hidden /> Add a vaccine date
              </Link>
            )}
            {lostNearCount > 0 && (
              <Link href="/lost" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-black/20 px-3.5 py-2 text-[0.92rem] font-extrabold hover:bg-black/30">
                <span className="relative flex h-2.5 w-2.5"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#ff8a8a] opacity-75" /><span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#ff5a5a]" /></span>
                {lostNearCount} lost near {hood}
              </Link>
            )}
          </div>

          {others.length > 0 && (
            <ul className="mt-3 flex flex-wrap items-center gap-2" aria-label="Switch pet">
              <li aria-hidden className="text-[0.82rem] font-extrabold opacity-70">Switch to</li>
              {others.map((o) => (
                <li key={o.id}><Link href={`/home?pet=${o.id}`} className="inline-flex min-h-11 items-center rounded-full bg-black/15 px-3.5 text-sm font-bold hover:bg-black/25">{o.name}</Link></li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Today's tip, as a speech bubble from Kaia. */}
      <div className="relative mt-6 flex items-start gap-3">
        <KaiaAvatar size={52} className="mt-1 shrink-0 animate-[pm-bubble_3.4s_ease-in-out_infinite] bg-white shadow-[var(--shadow-soft)]" />
        <div className="relative min-w-0 flex-1 rounded-[1.4rem] rounded-tl-md bg-surface p-4 text-text shadow-[var(--shadow-card)] before:absolute before:-left-2 before:top-4 before:h-4 before:w-4 before:rotate-45 before:rounded-[3px] before:bg-surface before:content-['']">
          <div className="flex flex-wrap items-center gap-2">
            <p className="font-heading text-[1.1rem] font-semibold leading-tight">Today for {pet.name}</p>
            {tip.chip && <span className={cn("rounded-full px-2.5 py-0.5 text-[0.78rem] font-extrabold", TIP_TONES[tip.tone])}>{tip.chip}</span>}
          </div>
          <p className="mt-1 text-[0.97rem] font-semibold text-pretty">{tip.text}</p>
          {aiOn && (
            <Link href={`/assistant?q=${q}&pet=${pet.id}`} className="mt-3 inline-flex min-h-11 items-center gap-1.5 rounded-full bg-strong px-4 text-[0.92rem] font-bold text-on-strong hover:opacity-90">
              Ask Kaia more <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          )}
        </div>
      </div>
      <div className="relative mt-4"><SpeciesToggle tone="onColor" /></div>
    </section>
  );
}

/** "Ask Kaia" on Home, so people find her: a few one-tap starters that open the chat and send the question. */
export function AskKaiaCard({ pet }: { pet?: Pick<PetRow, "id" | "name" | "species"> }) {
  const name = pet?.name;
  const dog = pet ? pet.species === "dog" : true;
  const starters = name
    ? [`What's today's air like for ${name}?`, dog ? `Should I walk ${name} right now?` : `How do I keep ${name} cool today?`, `Which vaccines does ${name} need next?`]
    : ["What's today's air like for my dog?", "How do I keep my pet cool in Delhi heat?", "What vaccines does a puppy need?"];
  const href = (s: string) => `/assistant?q=${encodeURIComponent(s)}${pet ? `&pet=${pet.id}` : ""}`;
  return (
    <section aria-labelledby="kaia-h" className="slap relative mt-5 rounded-[var(--radius-xl)] bg-cream p-4 text-ink shadow-[var(--shadow-card)] sm:p-5" style={{ ["--i" as string]: 3 }}>
      <PeekPet pet={{ species: "dog", look: "golden" }} className="right-8" />
      <PeekPet pet={{ species: "cat", look: "violet" }} className="right-24 hidden sm:block" />
      <div className="flex items-center gap-3">
        <KaiaAvatar size={44} className="bg-white" />
        <div className="min-w-0">
          <h2 id="kaia-h" className="text-[1.3rem] font-semibold leading-tight">Ask Kaia</h2>
          <p className="text-[0.9rem] font-semibold text-ink/70">Knows today&apos;s Delhi air and weather{name ? ` and ${name}` : ""}.</p>
        </div>
      </div>
      <ul className="mt-3 flex flex-wrap gap-2">
        {starters.map((s) => (
          <li key={s}>
            <Link href={href(s)} className="inline-flex min-h-11 items-center rounded-full bg-white px-4 py-2 text-[0.92rem] font-bold text-ink shadow-[var(--shadow-soft)] hover:bg-white/80">{s}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
