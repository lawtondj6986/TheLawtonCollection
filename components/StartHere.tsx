"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { PREFILL_KEY, type Prefill } from "@/lib/calc";
import { timings } from "@/lib/forms";

type Goal = "first" | "buying" | "selling" | "both" | "family" | "looking";
type Area = "cape" | "south_shore" | "unsure";

const goals: { value: Goal; label: string }[] = [
  { value: "first", label: "Buying my first home" },
  { value: "buying", label: "Buying, and I’ve done it before" },
  { value: "selling", label: "Selling my home" },
  { value: "both", label: "Selling one and buying another" },
  { value: "family", label: "Handling a parent’s or family home" },
  { value: "looking", label: "Just looking for now" },
];

const areas: { value: Area; label: string }[] = [
  { value: "cape", label: "Cape Cod" },
  { value: "south_shore", label: "South Shore" },
  { value: "unsure", label: "Both, or not sure yet" },
];

type Step = { href: string; title: string; note: string };

function nextSteps(goal: Goal, area: Area): Step[] {
  const place: Step =
    area === "cape"
      ? { href: "/cape-cod", title: "Read about the Cape towns", note: "Falmouth, Mashpee, Bourne, and Barnstable, and what to check in each." }
      : area === "south_shore"
        ? { href: "/south-shore", title: "Read about the South Shore towns", note: "Easton, Brockton, and the towns around them." }
        : { href: "/#shores", title: "Compare the two shores", note: "A short look at each area Michelle works in." };
  const afford: Step = { href: "/tools#afford", title: "See what you can afford", note: "A two-minute calculator. Nothing is saved or sent." };
  const buySteps: Step = { href: "/how-it-works#buying", title: "See the eight steps of buying", note: "From the first call to the keys, in plain English." };
  const sellSteps: Step = { href: "/how-it-works#selling", title: "See the steps of selling", note: "What happens, in order, and who does what." };
  const value: Step = { href: "/home-value", title: "Ask what your home is worth", note: "Michelle sees the house and gives you a straight answer. No online guess." };
  const net: Step = { href: "/tools#net", title: "Estimate what you would keep", note: "Sale price, less the mortgage and the costs of selling." };
  const sellList: Step = { href: "/checklists#selling", title: "Start the seller’s checklist", note: "Small things to do before you list." };
  const buyList: Step = { href: "/checklists#buying", title: "Start the buyer’s checklist", note: "What to gather before you look at a house." };

  switch (goal) {
    case "first":
      return [afford, buySteps, buyList];
    case "buying":
      return [place, afford, buySteps];
    case "selling":
      return [value, net, sellList];
    case "both":
      return [value, net, afford];
    case "family":
      return [value, sellSteps, { href: "/glossary#probate", title: "What probate means", note: "And the other words you will hear, in plain English." }];
    default:
      return [place, { href: "/glossary", title: "Learn the words", note: "Offer, P&S, Title 5, and the rest, in plain English." }, afford];
  }
}

const purposeFor: Record<Goal, Prefill["purpose"]> = {
  first: "buying",
  buying: "buying",
  selling: "selling",
  both: "both",
  family: "selling",
  looking: "question",
};

const option =
  "flex min-h-14 w-full items-center justify-between gap-3 border border-line bg-white px-5 py-3 text-left text-[1.1rem] font-semibold text-navy transition-colors hover:border-navy focus-visible:border-navy";

export function StartHere() {
  const router = useRouter();
  const [goal, setGoal] = useState<Goal | null>(null);
  const [area, setArea] = useState<Area | null>(null);
  const [timing, setTiming] = useState<string | null>(null);

  const step = !goal ? 1 : !area ? 2 : !timing ? 3 : 4;
  const goalLabel = goals.find((g) => g.value === goal)?.label;
  const areaLabel = areas.find((a) => a.value === area)?.label;
  const timingLabel = timings.find((t) => t.value === timing)?.label;

  // After each answer, bring the next question to the top and tell screen
  // readers. Skipped on first load so the page doesn't jump.
  const top = useRef<HTMLDivElement>(null);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    top.current?.focus({ preventScroll: true });
    top.current?.scrollIntoView({ block: "start", behavior: "smooth" });
  }, [step]);

  function back() {
    if (timing) setTiming(null);
    else if (area) setArea(null);
    else setGoal(null);
  }

  function send() {
    if (!goal) return;
    const prefill: Prefill = {
      purpose: purposeFor[goal],
      notes: [`What I’m doing: ${goalLabel}`, `Where: ${areaLabel}`, `When: ${timingLabel}`].join("\n") + "\n\n",
      from: "/start",
    };
    try {
      sessionStorage.setItem(PREFILL_KEY, JSON.stringify(prefill));
    } catch {}
    router.push("/contact#message");
  }

  return (
    <div ref={top} tabIndex={-1} className="max-w-2xl scroll-mt-28 outline-none">
      <p className="flex items-center gap-4 text-base text-shingle-deep" aria-live="polite">
        <span className="font-semibold text-navy">{step < 4 ? `Question ${step} of 3` : "Your next steps"}</span>
        <span aria-hidden className="flex flex-1 gap-1.5">
          {[1, 2, 3].map((n) => (
            <span key={n} className={`h-1.5 flex-1 ${n < step ? "bg-brass" : "bg-sand"}`} />
          ))}
        </span>
        {step > 1 ? (
          <button type="button" onClick={back} className="min-h-11 font-semibold text-navy underline decoration-brass underline-offset-4">
            Back
          </button>
        ) : null}
      </p>

      {step === 1 ? (
        <fieldset className="mt-5">
          <legend className="font-serif text-[2rem] leading-tight text-navy">What brings you here?</legend>
          <div className="mt-5 grid gap-2.5">
            {goals.map((g) => (
              <button key={g.value} type="button" onClick={() => setGoal(g.value)} className={`group ${option}`}>
                {g.label}
                <span aria-hidden className="arrow text-brass-deep">→</span>
              </button>
            ))}
          </div>
        </fieldset>
      ) : null}

      {step === 2 ? (
        <fieldset className="mt-5">
          <legend className="font-serif text-[2rem] leading-tight text-navy">Where?</legend>
          <div className="mt-5 grid gap-2.5">
            {areas.map((a) => (
              <button key={a.value} type="button" onClick={() => setArea(a.value)} className={`group ${option}`}>
                {a.label}
                <span aria-hidden className="arrow text-brass-deep">→</span>
              </button>
            ))}
          </div>
        </fieldset>
      ) : null}

      {step === 3 ? (
        <fieldset className="mt-5">
          <legend className="font-serif text-[2rem] leading-tight text-navy">When are you thinking of moving?</legend>
          <div className="mt-5 grid gap-2.5">
            {timings.map((t) => (
              <button key={t.value} type="button" onClick={() => setTiming(t.value)} className={`group ${option}`}>
                {t.label}
                <span aria-hidden className="arrow text-brass-deep">→</span>
              </button>
            ))}
          </div>
        </fieldset>
      ) : null}

      {step === 4 && goal && area ? (
        <div className="mt-5">
          <h2 className="font-serif text-[2rem] leading-tight text-navy">Here is where to start</h2>
          <p className="mt-2 text-ink/90">
            {goalLabel} · {areaLabel} · {timingLabel}
          </p>
          <ol className="mt-6 space-y-2.5">
            {nextSteps(goal, area).map((s, index) => (
              <li key={s.href}>
                <Link href={s.href} className="group grid grid-cols-[1.6rem_minmax(0,1fr)_auto] items-start gap-x-3 border border-line bg-white p-5 hover:border-navy">
                  <span aria-hidden className="font-serif text-[1.7rem] leading-none text-brass-deep">{index + 1}</span>
                  <span>
                    <span className="block font-serif text-[1.45rem] leading-tight text-navy">{s.title}</span>
                    <span className="mt-1 block text-base text-ink/90">{s.note}</span>
                  </span>
                  <span aria-hidden className="arrow mt-1 text-brass-deep">→</span>
                </Link>
              </li>
            ))}
          </ol>
          <div className="mt-7 border-l-2 border-brass pl-5">
            <p className="text-ink/90">Or skip ahead. Michelle will pick up from your three answers.</p>
            <button
              type="button"
              onClick={send}
              className="mt-3 inline-flex min-h-12 items-center bg-navy px-6 font-semibold tracking-wide text-salt transition-colors hover:bg-[#13304d]"
            >
              Send these answers to Michelle
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
