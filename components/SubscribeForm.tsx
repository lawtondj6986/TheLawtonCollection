"use client";

import { useActionState } from "react";
import { subscribe } from "@/app/actions";
import { initialFormState } from "@/lib/forms";
import { Field, FormMessage, Honeypot, SubmitButton } from "./Fields";
import { AttributionFields } from "./AttributionFields";

export function SubscribeForm({ source }: { source: string }) {
  const [state, action, pending] = useActionState(subscribe, initialFormState);
  const v = state.values ?? {};
  const e = state.errors ?? {};

  return (
    <form action={action} noValidate className="relative space-y-4">
      <input type="hidden" name="source" value={source} />
      <Honeypot />
      <AttributionFields />
      <FormMessage message={state.message} handoff={state.handoff} />
      <Field name="sub-email" label="Email" error={e.email}>
        {(f) => (
          <input
            id={f.id}
            name="email"
            type="email"
            autoComplete="email"
            defaultValue={v.email}
            aria-invalid={f.invalid}
            aria-describedby={f.describedBy}
            className={f.className}
          />
        )}
      </Field>
      <div>
        <label className="flex items-start gap-3 text-base leading-snug">
          <input
            type="checkbox"
            name="consent"
            aria-invalid={Boolean(e.consent)}
            className="mt-1 size-4 shrink-0 accent-navy"
          />
          <span>
            Yes, email me Michelle&rsquo;s market update. I can stop it any time.
          </span>
        </label>
        {e.consent ? (
          <p className="mt-1.5 text-base text-[#9b2c2c]">{e.consent}</p>
        ) : null}
      </div>
      <SubmitButton pending={pending}>Sign me up</SubmitButton>
    </form>
  );
}
