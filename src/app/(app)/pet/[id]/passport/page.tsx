import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import QRCode from "qrcode";
import { Check, ChevronLeft } from "lucide-react";
import { env } from "@/lib/env";
import { createClient } from "@/lib/supabase/server";
import { getPrivateProfile, getViewer } from "@/lib/auth";
import { formatPhone } from "@/lib/lost-share";
import { formatAge, formatDate, cn } from "@/lib/utils";
import { WithRail } from "@/components/layout/page-layout";
import { Steps, TipCard } from "@/components/brand/bits";
import { PetArt } from "@/components/brand/pet-art";
import { LogoMark } from "@/components/layout/logo";
import { PrintButton } from "../../../lost/[id]/poster/print-button";
import type { HealthRecordRow, PetRow } from "@/types/database";

export const metadata: Metadata = { title: "Pet passport", robots: { index: false } };

/** A printable card with the vaccines and a QR code to the pet's page: handy for vets, groomers and boarding. Only the owner can open it. */
export default async function PetPassportPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ phone?: string }> }) {
  const { id } = await params;
  const wantsPhone = (await searchParams).phone === "1";
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const user = await getViewer();
  if (!user) notFound();
  const supabase = await createClient();
  const [{ data: petData }, { data: recData }] = await Promise.all([
    supabase.from("pets").select("*").eq("id", id).eq("owner_id", user.id).maybeSingle(),
    supabase.from("pet_health_records").select("*").eq("pet_id", id).eq("owner_id", user.id).eq("type", "vaccination").order("date", { ascending: false }).limit(40),
  ]);
  const pet = petData as PetRow | null;
  if (!pet) notFound();
  // Newest dose of each vaccine only.
  const seen = new Set<string>();
  const vaccines = ((recData ?? []) as HealthRecordRow[]).filter((r) => {
    const key = r.title.replace(/^Reminder:\s*/i, "").toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  }).slice(0, 6);
  const phone = wantsPhone ? (await getPrivateProfile())?.whatsapp ?? null : null;
  const url = `${env.siteUrl}/pet/${pet.id}`;
  const qr = await QRCode.toString(url, { type: "svg", margin: 1, width: 240, color: { dark: "#1a2233", light: "#ffffff" } });
  const photo = pet.photo_url ?? pet.photo_urls?.[0] ?? null;
  const facts = [pet.breed?.replace(/ \/ .*$/, ""), formatAge(pet.birthday), pet.gender !== "unknown" ? (pet.gender === "male" ? "Boy" : "Girl") : null, pet.weight_kg ? `${pet.weight_kg} kg` : null, pet.is_neutered ? "Sterilised" : null].filter(Boolean).join(" · ");

  return (
    <WithRail
      rail={
        <TipCard tone="care" title="Handy for">
          <Steps items={["Vet and grooming visits.", "Boarding or a pet sitter.", "A photo on your phone's lock screen, in case you're ever asked."]} />
        </TipCard>
      }
    >
      <style>{`@page { size: A5 landscape; margin: 0; } @media print { body * { visibility: hidden !important; } #pm-passport, #pm-passport * { visibility: visible !important; } #pm-passport { position: fixed; inset: 0; width: 100% !important; height: 100% !important; max-width: none !important; margin: 0 !important; box-shadow: none !important; border-radius: 0 !important; } }`}</style>
      <div className="no-print mb-4 space-y-4">
        <Link href={`/pet/${pet.id}`} className="inline-flex items-center gap-1 text-sm font-bold text-muted hover:text-text"><ChevronLeft className="h-4 w-4" aria-hidden /> Back to {pet.name}</Link>
        <PrintButton />
        <Link
          href={phone ? `/pet/${pet.id}/passport` : `/pet/${pet.id}/passport?phone=1`}
          role="switch"
          aria-checked={Boolean(phone)}
          className="flex items-start gap-3 rounded-[var(--radius-lg)] border-2 border-border bg-surface p-3 hover:border-muted/60"
        >
          <span className={cn("mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2", phone ? "border-primary bg-primary text-on-primary" : "border-border")}>{phone && <Check className="h-4 w-4" aria-hidden />}</span>
          <span>
            <span className="block font-bold">Show my phone number on the card</span>
            <span className="block text-sm text-muted">Off by default. Turn it on only for a copy you print or hand over yourself.</span>
          </span>
        </Link>
      </div>

      <section id="pm-passport" className="mx-auto flex w-full max-w-[640px] flex-col overflow-hidden rounded-[var(--radius-lg)] bg-white text-ink shadow-[var(--shadow-lift)]">
        <div className="flex items-center justify-between gap-3 px-5 py-3 text-ink" style={{ background: pet.species === "dog" ? "#f6b21b" : "#7a5af5", color: pet.species === "dog" ? "#1a2233" : "#fff" }}>
          <p className="font-heading text-[1.4rem] font-bold uppercase tracking-[0.12em]">Pet passport</p>
          <p className="flex items-center gap-1.5 text-sm font-extrabold"><LogoMark size={22} /> pupmeow</p>
        </div>
        <div className="flex gap-4 p-5">
          <div className="relative aspect-square w-32 shrink-0 overflow-hidden rounded-xl bg-[#eef1f7] sm:w-40">
            {photo ? <Image src={photo} alt={pet.name} fill sizes="160px" className="object-cover" /> : <PetArt pet={pet.species === "dog" ? { species: "dog", look: "golden" } : { species: "cat", look: "violet" }} className="h-full w-full" />}
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-heading text-[2.2rem] font-bold uppercase leading-none">{pet.name}</p>
            <p className="mt-1 text-[1rem] font-extrabold">{facts || (pet.species === "dog" ? "Dog" : "Cat")}</p>
            <p className="mt-3 text-xs font-extrabold uppercase tracking-wider text-[#566174]">Vaccines</p>
            {vaccines.length ? (
              <ul className="mt-1 space-y-0.5 text-[0.92rem] font-semibold">
                {vaccines.map((v) => (
                  <li key={v.id} className="flex justify-between gap-3">
                    <span className="truncate">{v.title.replace(/^Reminder:\s*/i, "")}</span>
                    <span className="shrink-0 text-[#566174]">{formatDate(v.date)}{v.next_due_date ? ` · next ${formatDate(v.next_due_date).replace(/ \d{4}$/, "")}` : ""}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-1 text-[0.92rem] font-semibold text-[#566174]">No vaccines logged yet.</p>
            )}
          </div>
        </div>
        <div className="flex items-center gap-4 border-t-2 border-dashed border-[#dde2ec] px-5 py-4">
          <div className="aspect-square w-24 shrink-0 [&>svg]:h-full [&>svg]:w-full" dangerouslySetInnerHTML={{ __html: qr }} aria-label={`QR code to ${pet.name}'s page`} role="img" />
          <div className="min-w-0">
            {phone ? (
              <>
                <p className="text-sm font-extrabold text-[#3b4456]">Owner · call or WhatsApp</p>
                <p className="font-heading text-[1.6rem] font-bold leading-tight">{formatPhone(phone)}</p>
              </>
            ) : (
              <p className="font-heading text-[1.2rem] font-bold leading-tight">Scan to see {pet.name}&apos;s profile</p>
            )}
            <p className="mt-1 break-all text-xs text-[#566174]">{url.replace(/^https?:\/\//, "")}</p>
          </div>
        </div>
      </section>
    </WithRail>
  );
}
