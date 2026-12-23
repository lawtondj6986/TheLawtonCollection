"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import { HONEYPOT } from "@/lib/forms";

const inputBase =
  "mt-1.5 block w-full min-h-12 border bg-white px-3.5 py-2.5 text-[1rem] text-ink placeholder:text-shingle-deep/70 focus:border-navy focus:outline-2 focus:outline-offset-0 focus:outline-brass";

export function Field({
  name,
  label,
  error,
  hint,
  optional,
  children,
}: {
  name: string;
  label: string;
  error?: string;
  hint?: string;
  optional?: boolean;
  children: (props: { id: string; className: string; describedBy?: string; invalid: boolean }) => ReactNode;
}) {
  const id = `field-${name}`;
  const describedBy = [hint ? `${id}-hint` : null, error ? `${id}-error` : null].filter(Boolean).join(" ") || undefined;
  return (
    <div>
      <label htmlFor={id} className="block text-base font-semibold text-navy">
        {label}
        {optional ? <span className="ml-1.5 font-normal text-shingle-deep">(optional)</span> : null}
      </label>
      {hint ? (
        <p id={`${id}-hint`} className="mt-0.5 text-base text-shingle-deep">
          {hint}
        </p>
      ) : null}
      {children({
        id,
        describedBy,
        invalid: Boolean(error),
        className: `${inputBase} ${error ? "border-[#9b2c2c]" : "border-line"}`,
      })}
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-base text-[#9b2c2c]">
          {error}
        </p>
      ) : null}
    </div>
  );
}

// Hidden from people and assistive tech; bots tend to fill it.
export function Honeypot() {
  return (
    <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label htmlFor={HONEYPOT}>Leave this field empty</label>
      <input id={HONEYPOT} name={HONEYPOT} type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
    </div>
  );
}

export function FormMessage({ message, handoff }: { message?: string; handoff?: { mailto: string; sms: string } }) {
  // The message sits at the top of the form and the button at the bottom:
  // bring the message on screen so the person sees what happened.
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (message) ref.current?.scrollIntoView({ block: "center", behavior: "smooth" });
  }, [message, handoff]);

  if (!message) return null;
  if (handoff) {
    return (
      <div ref={ref} role="alert" className="border-l-2 border-brass bg-white px-4 py-4 text-base text-ink">
        <p>{message}</p>
        <p className="mt-3 flex flex-wrap gap-3">
          <a href={handoff.mailto} className="inline-flex min-h-12 items-center bg-navy px-5 font-semibold text-salt">
            Send as an email
          </a>
          <a href={handoff.sms} className="inline-flex min-h-12 items-center border border-navy px-5 font-semibold text-navy">
            Send as a text
          </a>
        </p>
      </div>
    );
  }
  return (
    <div ref={ref} role="alert" className="border-l-2 border-[#9b2c2c] bg-white px-4 py-3 text-base text-[#7a1f1f]">
      {message}
    </div>
  );
}

export function SubmitButton({ pending, children }: { pending: boolean; children: ReactNode }) {
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex min-h-12 items-center justify-center bg-navy px-7 font-semibold tracking-wide text-salt transition-colors hover:bg-[#13304d] disabled:opacity-60"
    >
      {pending ? "Sending…" : children}
    </button>
  );
}
