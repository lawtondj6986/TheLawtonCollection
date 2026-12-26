import Link from "next/link";
import { Container, ButtonLink, Rule } from "@/components/ui";
import { Monogram } from "@/components/Monogram";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Thank you",
  description: "Your note reached Michelle Lawton.",
  path: "/thank-you",
  noIndex: true,
});

const copy: Record<string, { title: string; body: string }> = {
  valuation: {
    title: "Thank you. Michelle has your request.",
    body: "She will reach out to set up a time to talk about the house. No automated estimate is coming; you will hear from a person.",
  },
  letter: {
    title: "You’re on the list.",
    body: "The next market update will come to your inbox when the numbers change, and you can stop it any time. The latest one is on the Market update page.",
  },
  default: {
    title: "Thank you. Your note reached Michelle.",
    body: "She reads every message herself and will get back to you by phone or email.",
  },
};

export default async function ThankYouPage({ searchParams }: { searchParams: Promise<{ from?: string }> }) {
  const { from } = await searchParams;
  const { title, body } = copy[from ?? ""] ?? copy.default;

  return (
    <Container className="py-20 text-center sm:py-28">
      <Monogram className="mx-auto h-16 w-auto text-navy" />
      <h1 className="mx-auto mt-8 max-w-2xl text-[2.6rem] sm:text-5xl">{title}</h1>
      <Rule className="mx-auto mt-7" />
      <p className="mx-auto mt-7 max-w-xl text-lg text-ink/90">{body}</p>
      <p className="mx-auto mt-8 max-w-xl text-lg">
        <a href="/michelle-lawton.vcf" download className="link font-semibold">
          Save Michelle&rsquo;s contact to your phone
        </a>
        <span className="text-ink/90"> so her number is there when she calls.</span>
      </p>
      <div className="mx-auto mt-12 max-w-3xl border-t border-line pt-10">
        <p className="eyebrow">While you wait</p>
        <ul className="mt-5 grid gap-2.5 text-left sm:grid-cols-3">
          {[
            { href: "/tools", title: "Run the numbers", note: "Four simple calculators." },
            { href: "/checklists", title: "Start a checklist", note: "Small things to do first." },
            { href: "/glossary", title: "Learn the words", note: "Offer, P&S, Title 5, and more." },
          ].map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="group block h-full border border-line bg-white p-5 hover:border-navy">
                <span className="block font-serif text-[1.4rem] leading-tight text-navy">
                  {item.title}
                  <span aria-hidden className="arrow font-sans text-base text-brass-deep"> →</span>
                </span>
                <span className="mt-1 block text-base text-ink/90">{item.note}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <ButtonLink href="/" variant="secondary">Back to home</ButtonLink>
        <ButtonLink href="/how-it-works" variant="secondary">How buying and selling works</ButtonLink>
      </div>
    </Container>
  );
}
