import Link from "next/link";
import { Container, PageHeader, ButtonLink } from "@/components/ui";
import { ShareButton } from "@/components/ShareButton";
import { glossary, termId } from "@/content/glossary";
import { pageMeta } from "@/lib/metadata";
import { site, telHref } from "@/lib/site";

export const metadata = pageMeta({
  title: "Real estate words in plain English",
  description:
    "What the words mean when you buy or sell a home in Massachusetts: Offer to Purchase, P&S, Title 5, deed tax, PMI, and more, explained in plain English.",
  path: "/glossary",
});

const letters = [...new Set(glossary.map((t) => (/[a-z]/i.test(t.term[0]) ? t.term[0].toUpperCase() : "#")))];

const schema = {
  "@context": "https://schema.org",
  "@type": "DefinedTermSet",
  "@id": `${site.url}/glossary`,
  name: "Real estate words in plain English",
  hasDefinedTerm: glossary.map((t) => ({
    "@type": "DefinedTerm",
    name: t.term,
    description: t.meaning,
    url: `${site.url}/glossary#${termId(t.term)}`,
  })),
};

export default function GlossaryPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <PageHeader eyebrow="Plain English" title="What the words mean">
        <p>
          Buying or selling a home comes with its own vocabulary. Here is what people mean, in plain words, for
          Massachusetts.
        </p>
      </PageHeader>
      <Container>
        <nav aria-label="Jump to a letter" className="flex flex-wrap gap-1.5">
          {letters.map((letter) => {
            const first = glossary.find((t) => (/[a-z]/i.test(t.term[0]) ? t.term[0].toUpperCase() : "#") === letter)!;
            return (
              <a
                key={letter}
                href={`#${termId(first.term)}`}
                className="inline-flex size-11 items-center justify-center border border-line bg-white font-serif text-[1.3rem] text-navy hover:border-navy"
              >
                {letter}
              </a>
            );
          })}
        </nav>
        <dl className="mt-8 max-w-3xl border-b border-line">
          {glossary.map((t) => (
            <div key={t.term} id={termId(t.term)} className="scroll-mt-24 border-t border-line py-6 target:bg-white target:px-4">
              <dt className="font-serif text-[1.7rem] leading-tight text-navy">
                {t.term}
                {t.also ? <span className="ml-3 font-sans text-base text-shingle-deep">also: {t.also}</span> : null}
              </dt>
              <dd className="mt-2 text-[1.05rem] text-ink/90">{t.meaning}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-8 max-w-2xl text-base text-shingle-deep">
          This is general information, not legal or tax advice. Rules and rates change; your attorney and lender
          will confirm what applies to you.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-8">
          <ButtonLink href="/contact">Ask Michelle a question</ButtonLink>
          <a href={telHref} className="text-lg font-semibold text-navy underline decoration-brass underline-offset-4">
            or call {site.phone}
          </a>
          <Link href="/how-it-works" className="font-semibold text-navy underline decoration-brass underline-offset-4">
            See every step
          </Link>
          <ShareButton title={`What the words mean · ${site.name}`} />
        </div>
      </Container>
    </>
  );
}
