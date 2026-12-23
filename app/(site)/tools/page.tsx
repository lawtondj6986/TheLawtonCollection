import { Container, PageHeader, ButtonLink } from "@/components/ui";
import { Calculators } from "@/components/Calculators";
import { pageMeta } from "@/lib/metadata";
import { site, telHref } from "@/lib/site";

export const metadata = pageMeta({
  title: "Calculators",
  description:
    "Free calculators for Massachusetts home buyers and sellers: monthly payment, what you can afford, what you keep when you sell, and two- and three-family rent.",
  path: "/tools",
});

export default function ToolsPage() {
  return (
    <>
      <PageHeader eyebrow="Calculators" title="Run the numbers before you decide">
        <p>
          Four simple calculators. Change any number and the answer updates. Nothing is saved or sent unless you
          choose to send it to Michelle.
        </p>
      </PageHeader>
      <Container>
        <Calculators />
      </Container>
      <Container className="mt-14">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-8">
          <ButtonLink href="/contact">Talk with Michelle</ButtonLink>
          <a href={telHref} className="text-lg font-semibold text-navy underline decoration-brass underline-offset-4">
            or call {site.phone}
          </a>
        </div>
      </Container>
    </>
  );
}
