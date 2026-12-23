"use client";

import { useEffect, useState } from "react";
import type { Checklist as List } from "@/content/checklists";

const KEY = "lc_checklists";

// Ticks are remembered on this device only. Nothing is sent anywhere.
export function Checklist({ list }: { list: List }) {
  const [done, setDone] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try {
      setDone(JSON.parse(localStorage.getItem(KEY) ?? "{}"));
    } catch {}
  }, []);

  function toggle(id: string) {
    setDone((current) => {
      const next = { ...current, [id]: !current[id] };
      try {
        localStorage.setItem(KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  }

  const ids = list.groups.flatMap((group, g) => group.items.map((_, i) => `${list.id}-${g}-${i}`));
  const count = ids.filter((id) => done[id]).length;

  function clear() {
    setDone((current) => {
      const next = { ...current };
      for (const id of ids) delete next[id];
      try {
        localStorage.setItem(KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  }

  return (
    <section aria-labelledby={list.id} className="border border-line bg-white p-5 sm:p-9 print:border-0 print:p-0">
      <h2 id={list.id} className="scroll-mt-24 text-[2.2rem] print:text-[17pt]">{list.title}</h2>
      <p className="mt-1 text-ink/90 print:text-[10pt]">{list.intro}</p>
      <p className="mt-4 flex items-center gap-4 text-base text-shingle-deep print:hidden" aria-live="polite">
        <span className="font-semibold text-navy">
          {count} of {ids.length} done
        </span>
        <span aria-hidden className="h-1.5 flex-1 bg-sand">
          <span className="block h-full bg-brass transition-[width] duration-300" style={{ width: `${(count / ids.length) * 100}%` }} />
        </span>
        {count ? (
          <button type="button" onClick={clear} className="min-h-11 underline decoration-brass underline-offset-4">
            Clear
          </button>
        ) : null}
      </p>
      {list.groups.map((group, g) => (
        <div key={group.heading} className="mt-7 print:mt-3">
          <h3 className="text-[0.85rem] font-bold tracking-[0.14em] text-brass-deep uppercase print:text-[9pt]">{group.heading}</h3>
          <ul className="mt-2 divide-y divide-line print:divide-y-0">
            {group.items.map((item, i) => {
              const id = `${list.id}-${g}-${i}`;
              return (
                <li key={id}>
                  <label className="flex cursor-pointer items-start gap-3.5 py-3 print:py-[3pt]">
                    <input
                      type="checkbox"
                      checked={Boolean(done[id])}
                      onChange={() => toggle(id)}
                      className="mt-1 size-5 shrink-0 accent-navy print:size-3"
                    />
                    <span className={`print:text-[10pt] ${done[id] ? "text-shingle-deep line-through decoration-brass" : "text-ink"}`}>{item}</span>
                  </label>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </section>
  );
}
