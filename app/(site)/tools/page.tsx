import { Container, PageHeader, ButtonLink } from "@/components/ui";
import { Calculators } from "@/components/Calculators";
import { pageMeta } from "@/lib/metadata";
import { site, telHref } from "@/lib/site";
import { Monogram } from "@/components/Monogram";
import { ShareButton } from "@/components/ShareButton";

export const metadata = pageMeta({
  title: "Calculators",
  description:
    "Free calculators for Massachusetts home buyers and sellers: monthly payment, what you can afford, what you keep when you sell, and two- and three-family rent.",
  path: "/tools",
});

export default function ToolsPage() {
  return (
    <>
      {/* Printed copy: who to call, at the top of the sheet. */}
      <div className="hidden print:flex print:items-center print:gap-5 print:border-b print:border-brass print:pb-4">
        <Monogram className="h-14 w-auto text-navy" />
        <div className="text-[12pt] leading-snug">
          <p className="font-serif text-[18pt] text-navy">{site.name}</p>
          <p>
            {site.title}, {site.brokerage}
          </p>
          <p>
            {site.phone} · {site.email} · {site.url.replace("https://", "")}
          </p>
        </div>
      </div>
      <div className="print:hidden">
      <PageHeader eyebrow="Calculators" title="Run the numbers before you decide">
        <p>
          Four simple calculators. Change any number and the answer updates. Nothing is saved or sent unless you
          choose to send it to Michelle.
        </p>
      </PageHeader>
      </div>
      <Container className="print:px-0">
        <Calculators />
      </Container>
      <Container className="mt-14 print:hidden">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-8">
          <ButtonLink href="/contact">Talk with Michelle</ButtonLink>
          <a href={telHref} className="text-lg font-semibold text-navy underline decoration-brass underline-offset-4 tap">
            or call {site.phone}
          </a>
          <ShareButton title={`Calculators · ${site.name}`} label="Share these calculators" />
        </div>
      </Container>
    </>
  );
}
