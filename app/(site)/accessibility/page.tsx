import { Container, PageHeader } from "@/components/ui";
import { TextSize } from "@/components/TextSize";
import { pageMeta } from "@/lib/metadata";
import { mailHref, site, telHref } from "@/lib/site";

export const metadata = pageMeta({
  title: "Accessibility",
  description: "How this website is built to be usable by everyone, and how to reach Michelle if something gets in your way.",
  path: "/accessibility",
});

const built = [
  "Every page works with a keyboard alone, and shows clearly where you are on the page.",
  "Text and background colors are checked for contrast, so words are easy to read.",
  "You can make all the text bigger with the buttons below. Your browser's zoom works too, up to 200 percent and beyond.",
  "Pages are labeled for screen readers: headings in order, forms with named fields, and photographs with descriptions.",
  "Motion is gentle and brief, and it turns off if your device is set to reduce motion.",
  "Buttons and links are large enough to tap comfortably on a phone.",
  "The calculators, checklists, and How it works page print cleanly on paper.",
];

export default function AccessibilityPage() {
  return (
    <>
      <PageHeader eyebrow="Accessibility" title="This site should work for everyone">
        <p>If any part of it gets in your way, Michelle wants to know, and she will help you directly.</p>
      </PageHeader>
      <Container>
        <div className="max-w-2xl space-y-12">
          <section aria-labelledby="size">
            <h2 id="size" className="text-[2rem]">Make the text bigger</h2>
            <p className="mt-2 text-ink/90">Choose a size. It is remembered on this phone or computer.</p>
            <div className="mt-4">
              <TextSize tone="light" />
            </div>
          </section>

          <section aria-labelledby="built">
            <h2 id="built" className="text-[2rem]">How the site is built</h2>
            <ul className="mt-4 space-y-3 text-ink/90">
              {built.map((item) => (
                <li key={item} className="flex gap-3">
                  <span aria-hidden className="mt-[0.7em] h-px w-5 shrink-0 bg-brass" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-base text-shingle-deep">
              The site is built toward the Web Content Accessibility Guidelines (WCAG) 2.2, level AA. It is checked
              with automated tools and by hand with a keyboard. It has not had a formal outside audit.
            </p>
          </section>

          <section aria-labelledby="help" className="border-l-2 border-brass pl-5">
            <h2 id="help" className="text-[2rem]">If something doesn&rsquo;t work</h2>
            <p className="mt-2 text-ink/90">
              Call or email and say what you were trying to do. Michelle can give you anything on this site by
              phone, by email, or on paper.
            </p>
            <p className="mt-3 flex flex-col text-lg sm:flex-row sm:gap-x-8">
              <a href={telHref} className="link tap font-semibold">
                {site.phone}
              </a>
              <a href={mailHref} className="link tap break-all">
                {site.email}
              </a>
            </p>
          </section>
        </div>
      </Container>
    </>
  );
}
