"use client";

import Link from "next/link";
import { useState } from "react";
import { X, Syringe } from "lucide-react";
import { PetArt } from "@/components/brand/pet-art";
import { HeroPets } from "@/components/marketing/landing-motion";
import { ButtonLink } from "@/components/ui/button";

const COLORS = ["#f6b21b", "#e5486a", "#ffffff", "#7a5af5", "#0e7c72"];

/** Shown once, right after the first pet is added: confetti and our dog and cat cheering. Marigold, like Pupmeow. */
export function FirstPetCelebration({ name, petId, species }: { name: string; petId: string; species: "dog" | "cat" }) {
  const [open, setOpen] = useState(true);
  if (!open) return null;
  return (
    <section role="status" className="slap relative overflow-hidden rounded-[var(--radius-xl)] bg-secondary p-5 text-ink sm:p-7">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-full">
        {Array.from({ length: 28 }).map((_, i) => (
          <span key={i} className="absolute top-0 block h-2.5 w-1.5 rounded-sm" style={{ left: `${(i * 37) % 100}%`, background: COLORS[i % COLORS.length], animation: `pm-confetti ${1.9 + (i % 5) * 0.3}s ${(i % 7) * 0.18}s ease-in 3` }} />
        ))}
      </div>
      <button type="button" onClick={() => setOpen(false)} aria-label="Dismiss" className="absolute right-3 top-3 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/50 hover:bg-white/80"><X className="h-5 w-5" /></button>
      <div className="relative flex flex-wrap items-center gap-5">
        <div className="mx-auto sm:mx-0">
          <HeroPets overlap="-ml-8">
            <PetArt pet={{ species: "dog", look: "golden" }} animated className="h-28 w-28" />
            <PetArt pet={{ species: "cat", look: "violet" }} animated className="h-24 w-24" />
          </HeroPets>
        </div>
        <div className="min-w-0 flex-1">
          <p className="font-heading text-[2rem] font-semibold leading-tight text-balance">Welcome to the pack, {name}! {species === "dog" ? "🐶" : "🐱"}</p>
          <p className="mt-1 max-w-lg font-semibold text-ink/80">{name}&apos;s profile is ready, with a lost-pet poster one tap away. Add a vaccine date next and we&apos;ll remind you when it&apos;s due.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <ButtonLink href={`/pets/${petId}/health`} variant="primary"><Syringe className="h-4 w-4" aria-hidden /> Add a vaccine date</ButtonLink>
            <Link href="/home" className="inline-flex h-11 items-center rounded-full bg-white/60 px-5 font-bold hover:bg-white">Go to Home</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
