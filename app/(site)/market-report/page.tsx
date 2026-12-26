import Link from "next/link";
import { Container, PageHeader } from "@/components/ui";
import { SubscribeForm } from "@/components/SubscribeForm";
import { market, marketSources, type Source } from "@/content/market";
import { monthlyPayment } from "@/lib/calc";
import { pageMeta } from "@/lib/metadata";
import { site, telHref } from "@/lib/site";

export const metadata = pageMeta({
  title: `Market update, ${market.edition}`,
  description:
    "Mortgage rates, Massachusetts home prices, and Upper Cape town figures for Cape Cod and the South Shore, in plain words, with every number sourced.",
  path: "/market-report",
});

const usd = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;
const change = (n: number) => `${n > 0 ? "up" : "down"} ${Math.abs(n)}%`;

function Figure({ value, label, note }: { value: string; label: string; note?: string }) {
  return (
    <div className="border-t border-brass/60 pt-4">
      <p className="font-serif text-[2.1rem] leading-none text-navy tabular-nums min-[400px]:text-[2.5rem] sm:text-[2.9rem]">{value}</p>
      <p className="mt-2 font-semibold text-navy">{label}</p>
      {note ? <p className="mt-0.5 text-base text-shingle-deep">{note}</p> : null}
    </div>
  );
}

// Every section names where its numbers came from, links to the original,
// and says when it was checked.
function SourceLine({ source, children }: { source: Source; children?: React.ReactNode }) {
  return (
    <p className="mt-6 border-l-2 border-brass pl-4 text-base text-shingle-deep">
      <span className="font-semibold text-navy">Source:</span>{" "}
      <a href={source.url} target="_blank" rel="noopener" className="link font-semibold text-navy">
        {source.name}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
      . {source.detail}. Checked {market.checked}.{children ? <> {children}</> : null}
    </p>
  );
}

export default function MarketReportPage() {
  const { rates, state, cape } = market;

  // Plain arithmetic on a $400,000 loan over 30 years: principal and
  // interest only, at this week's average rate and at last year's.
  const loan = 400000;
  const now = monthlyPayment(loan, rates.thirtyYear, 30);
  const then = monthlyPayment(loan, rates.yearAgo, 30);
  const perPoint = monthlyPayment(loan, rates.thirtyYear, 30) - monthlyPayment(loan, rates.thirtyYear - 0.5, 30);
  const rateUp = rates.thirtyYear > rates.yearAgo;

  return (
    <>
      <PageHeader eyebrow={`Market update · ${market.edition}`} title="Where things stand on Cape Cod and the South Shore">
        <p>
          Rates, prices, and how long homes are taking to sell, in plain words. Every number names its source,
          links to the original report, and carries its date. Figures as of {market.asOf}.
        </p>
      </PageHeader>

      <Container>
        <div className="space-y-16 sm:space-y-20">
          <section aria-labelledby="short" className="max-w-3xl">
            <p className="eyebrow">The short version</p>
            <h2 id="short" className="mt-3 text-[2.2rem] sm:text-[2.6rem]">Four things to know</h2>
            <ul className="mt-6 space-y-4 text-lg text-ink/90">
              {[
                `Mortgage rates are ${rateUp ? "higher" : "lower"} than a year ago. The average 30-year rate is ${rates.thirtyYear}%, against ${rates.yearAgo}% last December.`,
                `Across Massachusetts, prices are still edging up. The median single-family home sold for ${usd(state.singleFamilyMedian)} in November, ${change(state.singleFamilyMedianChange)} from a year earlier.`,
                `Fewer homes are selling, and more are for sale. Single-family sales were ${change(state.singleFamilySalesChange)} and the number of homes on the market was ${change(state.singleFamilyInventoryChange)}. Buyers have a little more room to choose and to negotiate.`,
                `Across Cape Cod in the first three months of the year, a typical house sold for about ${Math.round(cape.county.listPct)}% of its first asking price, after about ${cape.county.days} days. Pricing it right at the start still matters most.`,
              ].map((line) => (
                <li key={line} className="flex gap-3">
                  <span aria-hidden className="mt-[0.75em] h-px w-5 shrink-0 bg-brass" />
                  {line}
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="rates">
            <p className="eyebrow">Mortgage rates</p>
            <h2 id="rates" className="mt-3 text-[2.2rem] sm:text-[2.6rem]">What a loan costs this week</h2>
            <div className="figures mt-8 grid grid-cols-2 gap-x-8 gap-y-8 max-[359px]:grid-cols-1 lg:grid-cols-4">
              <Figure value={`${rates.thirtyYear}%`} label="30-year fixed" note="national average" />
              <Figure value={`${rates.fifteenYear}%`} label="15-year fixed" note="national average" />
              <Figure value={`${rates.weekBefore}%`} label="A week earlier" note="30-year fixed" />
              <Figure value={`${rates.yearAgo}%`} label="A year ago" note="30-year fixed" />
            </div>

            <div className="mt-10 grid gap-8 border border-line bg-white p-6 sm:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12">
              <div>
                <h3 className="text-[1.6rem]">What that means in dollars</h3>
                <p className="mt-3 text-ink/90">
                  On a {usd(loan)} loan over 30 years, the loan payment is about <strong>{usd(now)}</strong> a month at{" "}
                  {rates.thirtyYear}%. At last year&rsquo;s {rates.yearAgo}% it would have been about{" "}
                  <strong>{usd(then)}</strong>. That is {usd(Math.abs(now - then))} {rateUp ? "more" : "less"} every month for
                  the same loan.
                </p>
                <p className="mt-3 text-ink/90">
                  Each half point of rate moves that payment by about {usd(perPoint)} a month. Your own rate depends
                  on your credit, your down payment, and your lender, and it can be better than the average.
                </p>
              </div>
              <div className="border-t border-line pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-12">
                <h3 className="text-[1.6rem]">If you are deciding now</h3>
                <ul className="mt-3 space-y-3 text-ink/90">
                  <li><strong>Buying:</strong> shop the payment, not only the price. Ask a lender about rate buydowns and first-time buyer programs before you rule a house in or out.</li>
                  <li><strong>Selling:</strong> buyers are working with tighter budgets than last year. A fair first price brings offers; a hopeful one sits.</li>
                  <li><strong>Both:</strong> the rate you have on your current mortgage is part of the math. Michelle can walk through it with you.</li>
                </ul>
                <Link href="/tools#payment" className="link tap mt-3 font-semibold">
                  Try your own numbers<span aria-hidden className="arrow">→</span>
                </Link>
              </div>
            </div>
            <SourceLine source={rates.source}>
              The dollar examples are arithmetic on those rates: loan payment only, before property tax and
              insurance.
            </SourceLine>
          </section>

          <section aria-labelledby="state">
            <p className="eyebrow">Massachusetts · {state.period}</p>
            <h2 id="state" className="mt-3 text-[2.2rem] sm:text-[2.6rem]">Prices up a little, sales down</h2>
            <div className="figures mt-8 grid grid-cols-2 gap-x-8 gap-y-8 max-[359px]:grid-cols-1 lg:grid-cols-4">
              <Figure value={usd(state.singleFamilyMedian)} label="Median single-family price" note={`${change(state.singleFamilyMedianChange)} from a year earlier`} />
              <Figure value={usd(state.condoMedian)} label="Median condo price" note={`${change(state.condoMedianChange)} from a year earlier`} />
              <Figure value={`${Math.abs(state.singleFamilySalesChange)}%`} label="Fewer single-family sales" note={`condo sales ${change(state.condoSalesChange)}`} />
              <Figure value={`${state.singleFamilyInventoryChange}%`} label="More single-family homes for sale" note={`condos ${change(state.condoInventoryChange)}`} />
            </div>
            <p className="mt-8 max-w-3xl text-ink/90">
              A median is the middle sale: half sold for more, half for less. It tells you the direction of the
              market, not the value of any one house.
            </p>
            <SourceLine source={state.source} />
          </section>

          <section aria-labelledby="cape">
            <p className="eyebrow">Cape Cod · {cape.period}</p>
            <h2 id="cape" className="mt-3 text-[2.2rem] sm:text-[2.6rem]">Falmouth and the Upper Cape, town by town</h2>
            <p className="mt-4 max-w-3xl text-ink/90">
              Single-family homes, compared with the same three months of 2025. Across Barnstable County the median
              was {usd(cape.county.median)}, {change(cape.county.medianChange)}, on {cape.county.closed} sales. At the end
              of March there were {cape.inventory.homes} houses for sale, {change(cape.inventory.change)}, which is about{" "}
              {cape.inventory.monthsSupply} months of supply.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:hidden">
              {cape.towns.map((t) => (
                <div key={t.name} className="border border-line bg-white p-5">
                  <h3 className="text-[1.6rem]">
                    <Link href={t.href} className="link">{t.name}</Link>
                  </h3>
                  <p className="mt-2 font-serif text-[2.2rem] leading-none text-navy tabular-nums">{usd(t.median)}</p>
                  <p className="mt-1 text-base text-shingle-deep">median price, {change(t.medianChange)}</p>
                  <dl className="mt-4 grid grid-cols-3 gap-3 border-t border-line pt-4 text-base">
                    <div><dt className="text-shingle-deep">Sold</dt><dd className="font-semibold text-navy">{t.closed}</dd></div>
                    <div><dt className="text-shingle-deep">Days</dt><dd className="font-semibold text-navy">{t.days}</dd></div>
                    <div><dt className="text-shingle-deep">Of asking</dt><dd className="font-semibold text-navy">{t.listPct.toFixed(1)}%</dd></div>
                  </dl>
                </div>
              ))}
            </div>

            <table className="mt-8 hidden w-full border-collapse text-left lg:table">
              <caption className="sr-only">Single-family home sales by town, {cape.period}</caption>
              <thead>
                <tr className="border-b border-navy text-base text-shingle-deep">
                  <th scope="col" className="py-3 pr-4 font-semibold">Town</th>
                  <th scope="col" className="py-3 pr-4 font-semibold">Median price</th>
                  <th scope="col" className="py-3 pr-4 font-semibold">From a year earlier</th>
                  <th scope="col" className="py-3 pr-4 font-semibold">Homes sold</th>
                  <th scope="col" className="py-3 pr-4 font-semibold">Days to sell</th>
                  <th scope="col" className="py-3 font-semibold">Share of first asking price</th>
                </tr>
              </thead>
              <tbody>
                {cape.towns.map((t) => (
                  <tr key={t.name} className="border-b border-line">
                    <th scope="row" className="py-4 pr-4 font-serif text-[1.45rem] font-normal">
                      <Link href={t.href} className="link">{t.name}</Link>
                    </th>
                    <td className="py-4 pr-4 font-serif text-[1.45rem] text-navy tabular-nums">{usd(t.median)}</td>
                    <td className="py-4 pr-4">{change(t.medianChange)}</td>
                    <td className="py-4 pr-4 tabular-nums">{t.closed}</td>
                    <td className="py-4 pr-4 tabular-nums">{t.days}</td>
                    <td className="py-4 tabular-nums">{t.listPct.toFixed(1)}%</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <p className="mt-6 max-w-3xl text-ink/90">
              Town numbers come from a small number of sales, so one unusual house can move them. They are a
              starting point. For the last few months on your own street, ask Michelle.
            </p>
            <SourceLine source={cape.source}>
              It is the newest edition on the association&rsquo;s public statistics site.
            </SourceLine>
          </section>

          <section aria-labelledby="south" className="border-l-2 border-brass pl-5 sm:pl-7">
            <p className="eyebrow">South Shore</p>
            <h2 id="south" className="mt-3 text-[2.2rem] sm:text-[2.6rem]">Easton and Greater Brockton</h2>
            <p className="mt-4 max-w-3xl text-ink/90">
              Town-by-town numbers for Easton, Brockton, and the Bridgewaters are not printed here yet, because
              this page only shows figures that can be traced to a published source. Until they are, the
              Massachusetts figures above are the nearest published guide. Michelle has the current local numbers
              and will go over them with you.
            </p>
            <p className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-1">
              <Link href="/home-value" className="link tap font-semibold">
                Ask what your home is worth<span aria-hidden className="arrow">→</span>
              </Link>
              <a href={telHref} className="link tap font-semibold">or call {site.phone}</a>
            </p>
          </section>

          <section aria-labelledby="letter" className="grid gap-8 border-t border-line pt-14 md:grid-cols-2 md:items-center md:gap-12">
            <div>
              <p className="eyebrow">By email</p>
              <h2 id="letter" className="mt-3 text-[2.2rem] sm:text-[2.6rem]">Get the next update by email</h2>
              <p className="mt-4 max-w-md text-ink/90">A short note when the numbers change. No spam. Stop any time.</p>
            </div>
            <div className="border border-line bg-white p-6 sm:p-8">
              <SubscribeForm source="/market-report" />
            </div>
          </section>

          <section aria-labelledby="sources" className="max-w-3xl text-base text-shingle-deep">
            <h2 id="sources" className="font-sans text-base font-semibold tracking-[0.14em] text-navy uppercase">Sources and how the numbers are checked</h2>
            <p className="mt-4">
              Each figure on this page was read from the report listed below on {market.checked}. Nothing is
              estimated or filled in. Where a number could not be traced to a published report, it was left out.
            </p>
            <ul className="mt-4 space-y-3">
              {marketSources.map((s) => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="noopener" className="link font-semibold text-navy">
                    {s.name}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                  . {s.detail}.
                </li>
              ))}
            </ul>
            <p className="mt-5">
              These are published statistics for the whole market, not a record of Michelle&rsquo;s own sales, and
              not a valuation of any property. Rates and prices change; check the date beside each figure.
            </p>
          </section>
        </div>
      </Container>
    </>
  );
}
