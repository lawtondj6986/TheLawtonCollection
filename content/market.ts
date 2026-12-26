// The market update. Every figure here was read from the source named
// beside it, on the date shown. Nothing is estimated or filled in.
//
// To publish a new update: change the numbers and dates below, keep each
// `source` accurate, and leave out anything you cannot point to. Michelle
// can add her own closed sales to `recentSales`; while that list is empty
// the page does not show a "recently sold" section at all.

export type Source = { name: string; detail: string; url: string };

export const market = {
  edition: "December 2026",
  // The date the newest figure on the page was published.
  asOf: "December 24, 2026",
  // The date each figure was read from its original report.
  checked: "December 26, 2026",

  rates: {
    date: "December 24, 2026",
    thirtyYear: 7.21,
    fifteenYear: 6.59,
    weekBefore: 7.15,
    yearAgo: 6.18,
    source: {
      name: "Freddie Mac",
      detail: "Primary Mortgage Market Survey, week of December 24, 2026",
      url: "https://www.freddiemac.com/pmms",
    } satisfies Source,
  },

  // Statewide, November 2026 compared with November 2025.
  state: {
    period: "November 2026",
    singleFamilyMedian: 675000,
    singleFamilyMedianChange: 2.3,
    condoMedian: 549450,
    condoMedianChange: 3.8,
    singleFamilySales: 3010,
    singleFamilySalesChange: -9.5,
    condoSalesChange: -13.2,
    singleFamilyInventory: 8479,
    singleFamilyInventoryChange: 3.4,
    condoInventoryChange: 4.8,
    source: {
      name: "Massachusetts Association of REALTORS®",
      detail: "Market One Sheet, November 2026",
      url: "https://marealtor.com/market-data",
    } satisfies Source,
  },

  // Single-family homes by county. `ytd` is January through November 2026
  // against the same months of 2025; `month` is November alone; inventory
  // is the count at the end of November.
  counties: {
    period: "January through November 2026",
    month: "November 2026",
    cape: {
      name: "Barnstable County",
      covers: "all of Cape Cod",
      ytd: { median: 815000, medianChange: 4.0, closed: 4403, closedChange: -2.8, days: 54, listPct: 95.8 },
      month: { median: 886250, medianChange: 15.2, closed: 256, closedChange: -29.5 },
      inventory: { homes: 931, change: -23.6, monthsSupply: 2.4 },
    },
    southShore: [
      {
        name: "Plymouth County",
        covers: "includes Brockton and the Bridgewaters",
        ytd: { median: 685000, medianChange: 5.4, closed: 4000, closedChange: -0.2, days: 43, listPct: 99.1 },
        month: { median: 680000, medianChange: 4.6, closed: 295, closedChange: -19.2 },
        inventory: { homes: 908, change: 6.7, monthsSupply: 2.5 },
      },
      {
        name: "Bristol County",
        covers: "includes Easton",
        ytd: { median: 560000, medianChange: 1.8, closed: 2952, closedChange: 0.5, days: 46, listPct: 99.0 },
        month: { median: 562800, medianChange: 2.4, closed: 239, closedChange: 0.8 },
        inventory: { homes: 758, change: 14.8, monthsSupply: 2.8 },
      },
    ],
    source: {
      name: "Massachusetts Association of REALTORS®",
      detail: "Local Market Update by county, November 2026",
      url: "https://marealtor.com/market-data",
    } satisfies Source,
  },

  // Town by town, single-family homes, January through March 2026 against
  // the same months of 2025. This is the newest town report on the Cape
  // association's public statistics site.
  cape: {
    period: "January through March 2026",
    towns: [
      { name: "Falmouth", href: "/cape-cod", closed: 67, median: 830000, medianChange: -3.5, days: 50, listPct: 95.6 },
      { name: "Mashpee", href: "/cape-cod/mashpee", closed: 30, median: 739000, medianChange: -7.6, days: 102, listPct: 95.0 },
      { name: "Bourne", href: "/cape-cod/bourne", closed: 20, median: 651500, medianChange: 9.4, days: 83, listPct: 94.4 },
      { name: "Barnstable", href: "/cape-cod/barnstable", closed: 83, median: 690000, medianChange: -4.2, days: 59, listPct: 94.8 },
    ],
    source: {
      name: "Cape Cod & Islands Association of REALTORS®",
      detail: "Local Market Update by town, March 2026, for Falmouth, Mashpee, Bourne, and Barnstable",
      url: "https://capecod.stats.10kresearch.com/reports",
    } satisfies Source,
  },

  // Michelle's own closed sales, added by her. Empty means not shown.
  recentSales: [] as { town: string; kind: string; closed: string; price: number }[],
};

export const marketSources: Source[] = [market.rates.source, market.state.source, market.counties.source, market.cape.source];
