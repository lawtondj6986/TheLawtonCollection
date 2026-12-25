"use client";

import { useState } from "react";
import { glossary, termId } from "@/content/glossary";

// The full list is in the page for search engines and for people without
// scripts; typing in the box only narrows what is shown.
export function GlossaryList() {
  const [query, setQuery] = useState("");
  // Typed and printed apostrophes count as the same character.
  const plain = (text: string) => text.toLowerCase().replace(/[’‘]/g, "'");
  const q = plain(query.trim());
  const shown = q
    ? glossary.filter((t) => plain(`${t.term} ${t.also ?? ""} ${t.meaning}`).includes(q))
    : glossary;

  return (
    <div className="max-w-3xl">
      <label htmlFor="glossary-search" className="block font-semibold text-navy">
        Find a word
      </label>
      <input
        id="glossary-search"
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="For example: septic, deposit, PMI"
        autoComplete="off"
        enterKeyHint="search"
        className="mt-1.5 block min-h-12 w-full border border-line bg-white px-3.5 py-2.5 text-[1rem] text-ink placeholder:text-shingle-deep/70 focus:border-navy focus:outline-2 focus:outline-offset-0 focus:outline-brass"
      />
      <p role="status" className="mt-2 text-base text-shingle-deep">
        {q ? (shown.length ? `${shown.length} of ${glossary.length} words` : "No match. Try a shorter word, or ask Michelle.") : `${glossary.length} words`}
      </p>
      <dl className="mt-6 border-b border-line">
        {shown.map((t) => (
          <div key={t.term} id={termId(t.term)} className="scroll-mt-24 border-t border-line py-6 target:bg-white target:px-4">
            <dt className="font-serif text-[1.7rem] leading-tight text-navy">
              {t.term}
              {t.also ? <>{" "}<span className="ml-2 font-sans text-base text-shingle-deep">also: {t.also}</span></> : null}
            </dt>
            <dd className="mt-2 text-[1.05rem] text-ink/90">{t.meaning}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
