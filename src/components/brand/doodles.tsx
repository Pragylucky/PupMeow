import { PetArt, type PetLook } from "./pet-art";
import { cn } from "@/lib/utils";

const PAW = "M12 15.5c-3 0-5.2 1.9-5.2 4 0 1.3 1 2 2.3 2 1.3 0 1.9-.6 2.9-.6s1.6.6 2.9.6c1.3 0 2.3-.7 2.3-2 0-2.1-2.2-4-5.2-4zM5 10.8c1.2 0 2.1-1.1 2.1-2.5S6.200 5.800 5 5.800 2.900 6.900 2.900 8.300 3.800 10.800 5 10.800zm5-2.400c1.300 0 2.200-1.200 2.200-2.700S11.300 3 10 3 7.800 4.200 7.800 5.700 8.700 8.400 10 8.400zm4 0c1.300 0 2.200-1.200 2.200-2.700S15.300 3 14 3s-2.200 1.200-2.200 2.700.9 2.700 2.200 2.700zm5 2.400c1.200 0 2.100-1.100 2.100-2.500S20.200 5.800 19 5.800s-2.100 1.100-2.100 2.500.9 2.500 2.100 2.500z";
const HEART = "M12 21s-7.500-4.700-9.800-9.200C.600 8.700 2.500 5 6 5c2 0 3.400 1.100 4 2.100C10.600 6.100 12 5 14 5c3.500 0 5.400 3.700 3.800 6.800C15.500 16.300 12 21 12 21z";
const BONE = "M7 4.500a2.500 2.500 0 0 0-2.400 3.200A2.500 2.500 0 1 0 7 11.800l10-.1a2.500 2.500 0 1 0 2.400-4A2.500 2.500 0 1 0 17 4.500z";
const STAR = "M12 2l2.400 6.200L21 9l-5 4.300L17.500 20 12 16.500 6.500 20 8 13.300 3 9l6.600-.8z";

const SHAPES = { paw: PAW, heart: HEART, bone: BONE, star: STAR } as const;
type Shape = keyof typeof SHAPES;

const LAYOUT: { s: Shape; x: string; y: string; size: number; rot: number }[] = [
  { s: "paw", x: "4%", y: "14%", size: 22, rot: -18 },
  { s: "heart", x: "30%", y: "8%", size: 16, rot: 12 },
  { s: "star", x: "52%", y: "20%", size: 14, rot: 0 },
  { s: "bone", x: "70%", y: "6%", size: 26, rot: 24 },
  { s: "paw", x: "90%", y: "30%", size: 20, rot: 16 },
  { s: "heart", x: "8%", y: "72%", size: 18, rot: -10 },
  { s: "star", x: "40%", y: "80%", size: 12, rot: 0 },
  { s: "bone", x: "62%", y: "78%", size: 22, rot: -20 },
  { s: "heart", x: "94%", y: "74%", size: 15, rot: 8 },
];

/** Little floating paws, hearts, bones and stars that sit behind a banner's content. Decorative only. */
export function Doodles({ className, count = 9 }: { className?: string; count?: number }) {
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 overflow-hidden text-current opacity-[0.16]", className)}>
      {LAYOUT.slice(0, count).map((d, i) => (
        <svg
          key={i}
          viewBox="0 0 24 24"
          width={d.size}
          height={d.size}
          fill="currentColor"
          className="float-slow absolute"
          style={{ left: d.x, top: d.y, rotate: `${d.rot}deg`, animationDelay: `${-i * 0.9}s`, animationDuration: `${6 + (i % 4)}s` }}
        >
          <path d={SHAPES[d.s]} />
        </svg>
      ))}
    </div>
  );
}

/** A single big faded paw for the corner of a tile or card. */
export function PawMark({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="currentColor" className={cn("pointer-events-none absolute", className)}>
      <path d={PAW} />
    </svg>
  );
}

/** Hand-drawn wavy underline for headings. */
export function Squiggle({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 100 8" preserveAspectRatio="none" className={cn("pointer-events-none absolute -bottom-1.5 left-0 h-[0.45rem] w-full", className)}>
      <path d="M1 5 Q 7 0.500 13 4 T 25 4 T 37 4 T 49 4 T 61 4 T 73 4 T 85 4 T 99 4" fill="none" stroke="currentColor" strokeWidth="2.600" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

/** A pet peeking over the top edge of a card. Put it inside a `relative` card that doesn't clip. */
export function PeekPet({ pet, className }: { pet: PetLook; className?: string }) {
  return (
    <div aria-hidden className={cn("pointer-events-none absolute -top-[2.7rem] h-[2.7rem] w-[4.5rem] overflow-hidden", className)}>
      <PetArt pet={pet} animated className="h-[4.5rem] w-[4.5rem]" />
    </div>
  );
}
