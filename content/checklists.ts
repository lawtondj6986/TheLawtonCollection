// Short, practical lists. General guidance; Michelle and your attorney
// will tell you what applies to your house and your town.

export type Checklist = { id: string; title: string; intro: string; groups: { heading: string; items: string[] }[] };

export const checklists: Checklist[] = [
  {
    id: "selling",
    title: "Getting ready to sell",
    intro: "Most of this costs little or nothing. Michelle will tell you which items matter for your house.",
    groups: [
      {
        heading: "Before you list",
        items: [
          "Find your deed and any survey or plot plan you have",
          "Write down the big repairs and their dates: roof, heating system, windows, septic pumping",
          "If the house has a septic system, ask Michelle when to schedule the Title 5 inspection",
          "Decide what stays with the house: appliances, light fixtures, window treatments",
          "Fix the small things: dripping faucets, loose railings, burned-out bulbs, sticking doors",
          "Clear the counters, thin out the closets, and put away family photos",
          "Tidy the yard and the front door. It is the first thing buyers see",
          "Gather a year of utility bills. Buyers often ask",
        ],
      },
      {
        heading: "Before the closing",
        items: [
          "Get the smoke and carbon monoxide certificate from the fire department",
          "Ask your town whether it needs a final water or sewer reading",
          "Arrange to stop or transfer the utilities on closing day",
          "Leave every key, the garage door openers, and the appliance manuals",
          "Forward your mail",
        ],
      },
    ],
  },
  {
    id: "buying",
    title: "Getting ready to buy",
    intro: "Do the first group before you look at a single house. It makes everything after it easier.",
    groups: [
      {
        heading: "Before you look",
        items: [
          "Check your credit report for mistakes",
          "Gather recent pay stubs, two years of W-2s or tax returns, and bank statements",
          "Get pre-approved by a lender. Michelle can introduce you to local ones",
          "Decide on a monthly payment you are comfortable with, not just the most a lender will allow",
          "Write two short lists: what you must have, and what would be nice",
        ],
      },
      {
        heading: "After your offer is accepted",
        items: [
          "Schedule the home inspection right away",
          "Choose a real estate attorney",
          "Send the lender everything they ask for, quickly. The dates in your offer matter",
          "Shop for homeowner’s insurance, and flood insurance if the house needs it",
          "Do not open new credit cards, finance a car, or change jobs before closing if you can help it",
          "Before you wire any money, call your attorney’s office at a number you already know. Never trust wiring instructions that arrive by email alone",
          "Do the walk-through, then bring your photo ID to the closing",
        ],
      },
    ],
  },
];
