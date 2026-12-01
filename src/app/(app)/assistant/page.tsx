import type { Metadata } from "next";
import { AssistantView } from "./assistant-view";

export const metadata: Metadata = { title: "Kaia, your AI pet helper", robots: { index: false } };

export default async function AssistantPage({ searchParams }: { searchParams: Promise<{ q?: string; pet?: string }> }) {
  const sp = await searchParams;
  // Home's "Ask Kaia" starters link here with the question, so one tap sends it.
  const q = sp.q?.trim().slice(0, 300) || undefined;
  const pet = sp.pet && /^[0-9a-f-]{36}$/i.test(sp.pet) ? sp.pet : undefined;
  return <AssistantView conversationId={null} initialQuestion={q} requestedPetId={pet} />;
}
