import Link from "next/link";
import { Fragment } from "react";
import { glossary, termId } from "@/content/glossary";

// Phrases in running text that link to their glossary entry. A few everyday
// spellings map to the entry's formal name.
const phrases: [string, string][] = [
  ...glossary.filter((t) => t.term.length > 5).map((t) => [t.term, t.term] as [string, string]),
  ["pre-approved", "Pre-approval"],
  ["inspector", "Home inspection"],
  ["appraisal", "Appraisal"],
  ["commitment", "Mortgage commitment"],
];
phrases.sort((a, b) => b[0].length - a[0].length);

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const pattern = new RegExp(`\\b(${phrases.map(([p]) => escape(p)).join("|")})\\b`, "i");

/** The text, with the first glossary word in it linked to its meaning. */
export function WithTerms({ text }: { text: string }) {
  const match = pattern.exec(text);
  if (!match) return <>{text}</>;
  const entry = phrases.find(([p]) => p.toLowerCase() === match[0].toLowerCase());
  if (!entry) return <>{text}</>;
  return (
    <Fragment>
      {text.slice(0, match.index)}
      <Link
        href={`/glossary#${termId(entry[1])}`}
        className="underline decoration-brass/70 decoration-dotted underline-offset-4 hover:decoration-solid print:no-underline"
      >
        {match[0]}
      </Link>
      {text.slice(match.index + match[0].length)}
    </Fragment>
  );
}
