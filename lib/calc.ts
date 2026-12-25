// The math behind the calculators on /tools. Pure functions with no imports,
// so scripts/calc.test.mjs can run them directly.
//
// These are planning numbers, not quotes. Every default below is only an
// example to start from; nothing here is a market statistic.

export type Values = Record<string, number | string>;

export type Field =
  | { key: string; label: string; kind: "money" | "percent" | "number"; step: number; hint?: string; wide?: boolean }
  | { key: string; label: string; kind: "select"; options: { value: string; label: string }[]; hint?: string; wide?: boolean };

export type Result = { label: string; value: string; note?: string; primary?: boolean };

export type Calculator = {
  id: string;
  /** Short label on the picker. */
  label: string;
  title: string;
  intro: string;
  fields: Field[];
  defaults: Values;
  compute: (v: Values) => Result[];
  footnote: string;
  /** Pre-selects the purpose when the numbers are sent to Michelle. */
  purpose: "buying" | "selling";
};

export const usd = (n: number) => (Number.isFinite(n) ? `${n < 0 ? "-" : ""}$${Math.abs(Math.round(n)).toLocaleString("en-US")}` : "—");

export const num = (v: Values, key: string) => {
  const n = Number(v[key]);
  return Number.isFinite(n) && n > 0 ? n : 0;
};

/** Monthly principal-and-interest payment on a fixed-rate loan. */
export function monthlyPayment(loan: number, ratePct: number, years: number) {
  const r = ratePct / 100 / 12;
  const n = years * 12;
  if (n <= 0 || loan <= 0) return 0;
  return r > 0 ? (loan * r) / (1 - Math.pow(1 + r, -n)) : loan / n;
}

/**
 * Massachusetts deed excise ("tax stamps"), paid by the seller at closing.
 * $2.28 per $500 of the sale price in most of the state; $3.24 per $500 in
 * Barnstable County (Cape Cod). The price is rounded up to the next $500.
 * Sources: Mass. DOR Directive 95-4; Barnstable County Registry of Deeds.
 */
export const DEED_EXCISE_PER_500 = { south_shore: 2.28, cape: 3.24 } as const;
export type Area = keyof typeof DEED_EXCISE_PER_500;

export function deedExcise(price: number, area: Area) {
  if (price <= 0) return 0;
  return Math.ceil(price / 500) * DEED_EXCISE_PER_500[area];
}

/** Common lender guidelines: housing up to 28% of gross income, all debts up to 36%. */
export const FRONT_RATIO = 0.28;
export const BACK_RATIO = 0.36;
/** Rough yearly property tax plus insurance, as a share of the price, for the budget estimate. */
export const TAX_AND_INSURANCE_RATE = 0.016;

export function affordablePrice(income: number, debts: number, cash: number, ratePct: number, years: number) {
  const gross = income / 12;
  const front = gross * FRONT_RATIO;
  const back = gross * BACK_RATIO - debts;
  const budget = Math.max(0, Math.min(front, back));
  const k = monthlyPayment(1, ratePct, years);
  const carry = TAX_AND_INSURANCE_RATE / 12;
  const price = k + carry > 0 ? Math.max(0, (budget + cash * k) / (k + carry)) : 0;
  return { budget, price, limitedByDebt: back < front };
}

const roundTo = (n: number, to: number) => Math.round(n / to) * to;

const terms = [
  { value: "30", label: "30 years" },
  { value: "20", label: "20 years" },
  { value: "15", label: "15 years" },
];

const areas = [
  { value: "south_shore", label: "South Shore" },
  { value: "cape", label: "Cape Cod" },
];

const general =
  "These are planning numbers based on what you enter, not a quote or an offer of credit. Michelle, your lender, and your attorney will give you the real figures.";

export const calculators: Calculator[] = [
  {
    id: "payment",
    label: "Monthly payment",
    title: "What would my monthly payment be?",
    intro: "The loan payment, property tax, and insurance in one monthly number, plus the cash you would need at closing.",
    purpose: "buying",
    fields: [
      { key: "price", label: "Home price", kind: "money", step: 5000, wide: true },
      { key: "down", label: "Down payment", kind: "percent", step: 1, hint: "Percent of the price" },
      { key: "rate", label: "Interest rate", kind: "percent", step: 0.125, hint: "Your lender sets this" },
      { key: "term", label: "Loan length", kind: "select", options: terms },
      { key: "hoa", label: "Condo or association fee", kind: "money", step: 25, hint: "Per month, if any" },
      { key: "tax", label: "Property tax", kind: "money", step: 100, hint: "Per year" },
      { key: "ins", label: "Home insurance", kind: "money", step: 100, hint: "Per year" },
      { key: "pmi", label: "Mortgage insurance", kind: "money", step: 10, hint: "Per month. Common under 20% down" },
      { key: "closing", label: "Closing costs", kind: "money", step: 500, hint: "Lender and attorney fees. An example" },
    ],
    defaults: { price: 450000, down: 10, rate: 6.5, term: "30", hoa: 0, tax: 5400, ins: 1800, pmi: 0, closing: 9000 },
    compute: (v) => {
      const price = num(v, "price");
      const loan = price * (1 - Math.min(100, num(v, "down")) / 100);
      const pi = monthlyPayment(loan, num(v, "rate"), num(v, "term"));
      const taxIns = num(v, "tax") / 12 + num(v, "ins") / 12;
      return [
        { label: "Estimated monthly payment", value: usd(pi + taxIns + num(v, "hoa") + num(v, "pmi")), note: "loan, property tax, insurance, and fees", primary: true },
        { label: "Loan payment", value: usd(pi), note: "principal and interest, per month" },
        { label: "Tax and insurance", value: usd(taxIns + num(v, "pmi")), note: "per month" },
        { label: "Loan amount", value: usd(loan), note: `${usd(price - loan)} down` },
        { label: "Cash needed at closing", value: usd(price - loan + num(v, "closing")), note: "down payment plus closing costs" },
        { label: "Interest over the whole loan", value: usd(Math.max(0, pi * num(v, "term") * 12 - loan)), note: "if you keep the loan the full term" },
      ];
    },
    footnote: `${general} With less than 20% down, most loans add mortgage insurance; ask your lender for the monthly amount and enter it. Closing costs vary by lender and loan, and some first-time buyer programs help with them.`,
  },
  {
    id: "afford",
    label: "What I can afford",
    title: "How much house can I afford?",
    intro: "A rough price range from your income, your monthly bills, and what you have saved.",
    purpose: "buying",
    fields: [
      { key: "income", label: "Household income", kind: "money", step: 1000, hint: "Per year, before taxes", wide: true },
      { key: "debts", label: "Monthly debt payments", kind: "money", step: 50, hint: "Car, student loans, cards" },
      { key: "cash", label: "Saved for a down payment", kind: "money", step: 1000 },
      { key: "rate", label: "Interest rate", kind: "percent", step: 0.125, hint: "Your lender sets this" },
      { key: "term", label: "Loan length", kind: "select", options: terms },
    ],
    defaults: { income: 95000, debts: 400, cash: 30000, rate: 6.5, term: "30" },
    compute: (v) => {
      const cash = num(v, "cash");
      const { budget, price, limitedByDebt } = affordablePrice(num(v, "income"), num(v, "debts"), cash, num(v, "rate"), num(v, "term"));
      const rounded = roundTo(price, 1000);
      return [
        // Debts already at the usual limit: a price here would only mislead.
        budget <= 0 && num(v, "income") > 0
          ? { label: "A home price to start from", value: "—", note: "Your monthly debts use up the usual lending limit. A lender can show you your options.", primary: true }
          : { label: "A home price to start from", value: usd(rounded), note: "using your down payment", primary: true },
        {
          label: "Monthly housing budget",
          value: usd(budget),
          note: limitedByDebt ? "held down by your other monthly debts" : "about 28% of your monthly income",
        },
        { label: "Loan amount", value: usd(Math.max(0, rounded - cash)), note: "at that price" },
        { label: "Your down payment", value: rounded > 0 ? `${Math.min(100, (cash / rounded) * 100).toFixed(0)}%` : "—", note: "of the price" },
      ];
    },
    footnote: `${general} This uses the common 28% and 36% lender guidelines and assumes property tax and insurance of about 1.6% of the price a year. First-time buyer programs can change the picture, so ask.`,
  },
  {
    id: "net",
    label: "Selling: what I keep",
    title: "If I sell, what do I walk away with?",
    intro: "Your sale price, minus the mortgage and the usual costs of selling in Massachusetts.",
    purpose: "selling",
    fields: [
      { key: "price", label: "Sale price", kind: "money", step: 5000, wide: true },
      { key: "area", label: "Where is the house?", kind: "select", options: areas, hint: "The state deed tax is higher on Cape Cod" },
      { key: "payoff", label: "Mortgage still owed", kind: "money", step: 1000 },
      { key: "fee", label: "Real estate commission", kind: "percent", step: 0.25, hint: "An example. It is negotiable" },
      { key: "other", label: "Attorney and closing costs", kind: "money", step: 100 },
      { key: "credits", label: "Repairs or credits to the buyer", kind: "money", step: 500 },
    ],
    defaults: { price: 450000, area: "south_shore", payoff: 180000, fee: 5, other: 2500, credits: 0 },
    compute: (v) => {
      const price = num(v, "price");
      const area: Area = v.area === "cape" ? "cape" : "south_shore";
      const fee = (price * num(v, "fee")) / 100;
      const stamps = deedExcise(price, area);
      const costs = num(v, "other") + num(v, "credits");
      const net = price - num(v, "payoff") - fee - stamps - costs;
      return [
        net < 0
          ? { label: "You would need to bring", value: usd(-net), note: "to the closing, to pay off the mortgage and the costs", primary: true }
          : { label: "Estimated cash to you", value: usd(net), note: "before any income tax on the gain", primary: true },
        { label: "Commission", value: usd(fee), note: `${num(v, "fee")}% of the sale price` },
        {
          label: "Massachusetts deed tax",
          value: usd(stamps),
          note: area === "cape" ? "$6.48 per $1,000 in Barnstable County" : "$4.56 per $1,000 of the sale price",
        },
        { label: "Mortgage and other costs", value: usd(num(v, "payoff") + costs), note: "as you entered them" },
      ];
    },
    footnote: `${general} The commission shown is only an example; Michelle goes over hers with you in writing before you agree to anything. Your attorney confirms the exact closing figures.`,
  },
  {
    id: "multi",
    label: "Two- or three-family",
    title: "Would the rent help pay the mortgage?",
    intro: "For a two- or three-family where you live in one unit and rent out the rest.",
    purpose: "buying",
    fields: [
      { key: "price", label: "Home price", kind: "money", step: 5000, wide: true },
      { key: "down", label: "Down payment", kind: "percent", step: 1, hint: "Percent of the price" },
      { key: "rate", label: "Interest rate", kind: "percent", step: 0.125, hint: "Your lender sets this" },
      { key: "term", label: "Loan length", kind: "select", options: terms },
      { key: "rent", label: "Rent from the other units", kind: "money", step: 50, hint: "Per month, all together" },
      { key: "vacancy", label: "Months empty per year", kind: "number", step: 0.5, hint: "Between tenants" },
      { key: "tax", label: "Property tax", kind: "money", step: 100, hint: "Per year" },
      { key: "ins", label: "Home insurance", kind: "money", step: 100, hint: "Per year" },
      { key: "upkeep", label: "Repairs, water, and upkeep", kind: "money", step: 100, hint: "Per year" },
    ],
    defaults: { price: 600000, down: 5, rate: 6.5, term: "30", rent: 2200, vacancy: 1, tax: 6600, ins: 2600, upkeep: 4000 },
    compute: (v) => {
      const price = num(v, "price");
      const loan = price * (1 - Math.min(100, num(v, "down")) / 100);
      const pi = monthlyPayment(loan, num(v, "rate"), num(v, "term"));
      const carrying = pi + (num(v, "tax") + num(v, "ins") + num(v, "upkeep")) / 12;
      const months = Math.max(0, 12 - Math.min(12, num(v, "vacancy")));
      const rent = (num(v, "rent") * months) / 12;
      return [
        rent > carrying
          ? { label: "Left over each month", value: usd(rent - carrying), note: "after the rent pays the full cost", primary: true }
          : { label: "Your share each month", value: usd(carrying - rent), note: "the full cost, minus the rent", primary: true },
        { label: "Full monthly cost", value: usd(carrying), note: "loan, tax, insurance, and upkeep" },
        { label: "Rent you can count on", value: usd(rent), note: `per month, with ${12 - months} empty month${12 - months === 1 ? "" : "s"} a year` },
        { label: "Rent covers", value: carrying > 0 ? `${Math.min(999, (rent / carrying) * 100).toFixed(0)}%` : "—", note: "of the full monthly cost" },
      ];
    },
    footnote: `${general} Lenders count only part of the rent toward your income, and being a landlord comes with rules and repairs. Michelle can walk you through what to check before you make an offer.`,
  },
];

export function getCalculator(id: string | undefined) {
  return calculators.find((c) => c.id === id) ?? calculators[0];
}

/** Where the calculator hands its numbers to the contact form (browser session only). */
export const PREFILL_KEY = "lc_prefill";
export type Prefill = { purpose: "buying" | "selling" | "both" | "question"; notes: string; from: string };

/** Plain-text summary of one calculator's inputs and results. */
export function summarize(calc: Calculator, v: Values): string {
  const inputs = calc.fields.map((f) => {
    const raw = v[f.key];
    let shown: string;
    if (f.kind === "select") shown = f.options.find((o) => o.value === String(raw))?.label ?? String(raw);
    else if (f.kind === "money") shown = usd(num(v, f.key));
    else if (f.kind === "percent") shown = `${num(v, f.key)}%`;
    else shown = String(num(v, f.key));
    return `${f.label}: ${shown}`;
  });
  const results = calc.compute(v).map((r) => `${r.label}: ${r.value}`);
  return [`${calc.title} (from the website calculator)`, ...inputs, "", ...results].join("\n");
}
