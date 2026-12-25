// Plain-English meanings of words people hear when buying or selling a
// home in Massachusetts. General information, not legal or tax advice.
// Keep each one short, true statewide, and free of prices that go stale.
// The deed tax rates here must match DEED_EXCISE_PER_500 in lib/calc.ts.

export type Term = { term: string; also?: string; meaning: string };

export const glossary: Term[] = [
  {
    term: "Appraisal",
    meaning:
      "The lender’s own opinion of what the house is worth, done by a licensed appraiser. If it comes in below your price, the lender may lend less.",
  },
  {
    term: "Assessed value",
    meaning:
      "What the town says your house is worth for tax purposes. It is often different from what the house would sell for.",
  },
  {
    term: "Betterment",
    meaning:
      "A town charge for an improvement that serves your street, such as a new sewer line. It is often paid off over years. Ask whether any balance is left before you buy or sell.",
  },
  {
    term: "Buyer’s agent",
    meaning:
      "An agent who works for you, the buyer. You sign a short written agreement before you tour homes together. It says what the agent will do and how the agent is paid.",
  },
  {
    term: "Closing",
    meaning:
      "The day the sale becomes final. You sign the papers, the money changes hands, the deed is recorded, and the buyer gets the keys. In Massachusetts an attorney runs the closing.",
  },
  {
    term: "Closing costs",
    meaning:
      "What a buyer pays at closing on top of the down payment: lender fees, the attorney, title insurance, and the first months of taxes and insurance paid ahead.",
  },
  {
    term: "Commission",
    meaning: "The fee paid to the real estate agents when a house sells. It is not set by law and can be negotiated.",
  },
  {
    term: "Condo 6(d) certificate",
    meaning:
      "For a condominium: a signed statement from the condo association that the seller’s fees are paid up. It is needed at closing.",
  },
  {
    term: "Contingency",
    meaning:
      "A condition written into your offer. If it isn’t met by a set date, you can back out and get your deposit back. The two most common are the home inspection and the mortgage.",
  },
  {
    term: "Deed",
    meaning: "The paper that passes ownership from the seller to the buyer. It is recorded at the county Registry of Deeds.",
  },
  {
    term: "Deed tax",
    also: "tax stamps, deed excise",
    meaning:
      "A state tax the seller pays at closing. It is $4.56 for every $1,000 of the sale price in most of Massachusetts, and $6.48 for every $1,000 on Cape Cod (Barnstable County).",
  },
  {
    term: "Deposit",
    also: "earnest money",
    meaning:
      "Money you put down with your offer, and more when you sign the Purchase and Sale Agreement, to show you are serious. It is held safely and counts toward the price at closing.",
  },
  {
    term: "Down payment",
    meaning: "The part of the price you pay yourself. The loan covers the rest.",
  },
  {
    term: "Escrow",
    meaning:
      "Money held by someone neutral until it is time to use it. Your deposit sits in escrow. Many lenders also keep an escrow account to pay your property tax and insurance from your monthly payment.",
  },
  {
    term: "Flood zone",
    meaning:
      "An area the federal flood maps mark as likely to flood. If the house is in one and you have a mortgage, the lender will require flood insurance. Check this early, because it changes the monthly cost.",
  },
  {
    term: "Home inspection",
    meaning:
      "A licensed inspector goes through the house, usually within days of your offer being accepted, and tells you what needs work. The buyer chooses and pays the inspector.",
  },
  {
    term: "Homestead declaration",
    meaning:
      "A form recorded at the Registry of Deeds that protects part of the value of your home from most creditors. Ask your attorney about it at closing.",
  },
  {
    term: "Listing agent",
    meaning: "The agent who works for the seller: sets the price with them, markets the house, and handles the offers.",
  },
  {
    term: "Mortgage commitment",
    meaning:
      "The lender’s final written promise to make your loan, after the appraisal and a full review of your finances. Your offer gives a date by which you need it.",
  },
  {
    term: "Multi-family",
    also: "two-family, three-family",
    meaning:
      "One house with two or three separate homes in it. You can live in one and rent out the others, and a lender may count part of that rent toward your income.",
  },
  {
    term: "Offer to Purchase",
    meaning:
      "In Massachusetts, the first paper you sign. It states your price, your deposit, and the key dates. Once the buyer and seller have both signed, it is a real commitment.",
  },
  {
    term: "PMI",
    also: "private mortgage insurance",
    meaning:
      "Insurance that protects the lender, usually required when you put down less than 20 percent on a conventional loan. It is added to your monthly payment and can come off later as you pay the loan down.",
  },
  {
    term: "Pre-approval",
    meaning:
      "A letter from a lender saying how much they expect to lend you, after checking your income and credit. Sellers want to see it with your offer.",
  },
  {
    term: "Probate",
    meaning:
      "The court process for settling the affairs of someone who has died. A house in the estate often cannot be sold until the court gives someone the authority to sell it.",
  },
  {
    term: "Property tax rate",
    meaning:
      "What the town charges each year for every $1,000 of your home’s assessed value. Each town sets its own rate, and it changes from year to year.",
  },
  {
    term: "Purchase and Sale Agreement",
    also: "P&S",
    meaning:
      "The full contract, usually signed a week or two after the offer. The attorneys for both sides review it, and you put down a larger deposit.",
  },
  {
    term: "Rate lock",
    meaning:
      "A lender’s promise to hold your interest rate for a set number of days while the loan is finished. Ask how long the lock lasts and what happens if closing runs late.",
  },
  {
    term: "Smoke and carbon monoxide certificate",
    meaning:
      "Before a sale, the local fire department checks the detectors in the house. The seller needs this certificate to close.",
  },
  {
    term: "Title 5",
    meaning:
      "The Massachusetts rules for septic systems. A house with a septic system needs to pass an inspection before it is sold. The seller usually arranges it, and a passing report is normally good for two years.",
  },
  {
    term: "Title search and title insurance",
    meaning:
      "A search of the public records to confirm the seller really owns the house and no old debts are attached to it. Title insurance covers you if a problem turns up later. The lender requires a policy for itself; a policy for you is optional and worth asking your attorney about.",
  },
  {
    term: "Walk-through",
    meaning: "Your last look at the house, usually on the day of closing or the day before, to see that it is in the condition you agreed to.",
  },
];

export const termId = (term: string) =>
  term
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
