import Link from "next/link";
import { Container, PageHeader, ButtonLink } from "@/components/ui";
import { Checklist } from "@/components/Checklist";
import { PrintButton } from "@/components/PrintButton";
import { ShareButton } from "@/components/ShareButton";
import { Monogram } from "@/components/Monogram";
import { checklists } from "@/content/checklists";
import { pageMeta } from "@/lib/metadata";
import { site, telHref } from "@/lib/site";

export const metadata = pageMeta({
  title: "Checklists for buying and selling",
  description:
    "Two short checklists for Massachusetts home sellers and buyers: what to do before you list, before you look, and before the closing. Tick them off as you go.",
  path: "/checklists",
});

export default function ChecklistsPage() {
  return (
    <>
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
        <PageHeader eyebrow="Checklists" title="A short list, so nothing gets missed">
          <p>
            Tick things off as you go. Your ticks are remembered on this phone or computer only; nothing is sent
            anywhere.
          </p>
        </PageHeader>
      </div>
      <Container className="print:px-0">
        <nav aria-label="On this page" className="mb-8 flex flex-wrap gap-2.5 print:hidden">
          {checklists.map((list) => (
            <a key={list.id} href={`#${list.id}`} className="inline-flex min-h-11 items-center border border-line bg-white px-4 font-semibold text-navy hover:border-navy">
              {list.title}
            </a>
          ))}
        </nav>
        <div className="grid gap-8 lg:grid-cols-2 print:grid-cols-2 print:gap-6">
          {checklists.map((list) => (
            <Checklist key={list.id} list={list} />
          ))}
        </div>
        <p className="mt-8 max-w-2xl text-base text-shingle-deep print:mt-4 print:text-[8pt]">
          This is general guidance, not legal advice. Michelle and your attorney will tell you what applies to your
          house and your town.
        </p>
      </Container>
      <Container className="mt-10 print:hidden">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-8">
          <ButtonLink href="/contact">Talk with Michelle</ButtonLink>
          <a href={telHref} className="text-lg font-semibold text-navy underline decoration-brass underline-offset-4 tap">
            or call {site.phone}
          </a>
          <PrintButton label="Print these lists" />
          <ShareButton title={`Checklists · ${site.name}`} />
          <Link href="/glossary" className="font-semibold text-navy underline decoration-brass underline-offset-4 tap">
            What do these words mean?
          </Link>
        </div>
      </Container>
    </>
  );
}
