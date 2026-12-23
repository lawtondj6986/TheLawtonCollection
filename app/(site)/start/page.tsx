import { Container, PageHeader } from "@/components/ui";
import { StartHere } from "@/components/StartHere";
import { pageMeta } from "@/lib/metadata";
import { site, telHref } from "@/lib/site";

export const metadata = pageMeta({
  title: "Where do I start?",
  description:
    "Three quick questions, then a short list of next steps for buying or selling a home on Cape Cod or the South Shore.",
  path: "/start",
});

export default function StartPage() {
  return (
    <>
      <PageHeader eyebrow="Start here" title="Three questions, then a plan">
        <p>Tap three answers and see where to begin. Nothing is saved or sent unless you choose to send it.</p>
      </PageHeader>
      <Container>
        <StartHere />
        <p className="mt-10 max-w-2xl border-t border-line pt-6 text-ink/90">
          Rather just talk?{" "}
          <a href={telHref} className="font-semibold text-navy underline decoration-brass underline-offset-4">
            Call Michelle at {site.phone}
          </a>
          .
        </p>
      </Container>
    </>
  );
}
