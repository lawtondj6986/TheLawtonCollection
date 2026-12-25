"use client";

import { useEffect, useState } from "react";

const sizes = [
  { value: "", label: "Standard", sample: "text-[0.95rem]" },
  { value: "large", label: "Large", sample: "text-[1.15rem]" },
  { value: "larger", label: "Largest", sample: "text-[1.4rem]" },
] as const;

// Lets a reader make every word on the site bigger, and remembers the
// choice on this device. The sizes are applied in app/globals.css; a short
// script in app/layout.tsx sets the choice before the page paints.
export function TextSize({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const [size, setSize] = useState("");
  useEffect(() => setSize(document.documentElement.dataset.text ?? ""), []);

  function choose(value: string) {
    setSize(value);
    if (value) document.documentElement.dataset.text = value;
    else delete document.documentElement.dataset.text;
    try {
      if (value) localStorage.setItem("lc_text", value);
      else localStorage.removeItem("lc_text");
    } catch {}
  }

  const dark = tone === "dark";
  return (
    <div role="group" aria-label="Text size" className="flex items-center gap-2 print:hidden">
      <span className={dark ? "text-salt/80" : "font-semibold text-navy"}>Text size</span>
      {sizes.map((s) => {
        const on = size === s.value;
        return (
          <button
            key={s.label}
            type="button"
            aria-pressed={on}
            aria-label={`${s.label} text`}
            onClick={() => choose(s.value)}
            className={`flex size-11 items-center justify-center border font-serif leading-none ${s.sample} ${
              dark
                ? on
                  ? "border-brass bg-salt text-navy"
                  : "border-salt/40 text-salt hover:border-salt"
                : on
                  ? "border-navy bg-navy text-salt"
                  : "border-line bg-white text-navy hover:border-navy"
            }`}
          >
            <span aria-hidden>A</span>
          </button>
        );
      })}
    </div>
  );
}
