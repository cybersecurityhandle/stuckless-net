/**
 * The Lima names worth following, and why each one is here.
 *
 * Hand-kept, like lib/topicus.ts and lib/csu.ts. Edit this file to change the
 * list: everything else on the Watchlist view is computed from the filings and
 * the price feed, so a note never has to carry a figure that will go stale.
 *
 * The note says what the filings show and what would make it not work. It is
 * a record of why a name was picked up, not a recommendation to buy it, and
 * nothing here has been checked against an annual report.
 */

export interface PeruWatch {
  /** The class to key the row by: the most traded one, usually */
  nemonico: string;
  /** Why it is on the list */
  note: string;
  /** What would break the case, or what the screen cannot see */
  risk: string;
}

export const PERU_WATCHLIST: PeruWatch[] = [
  {
    nemonico: "BACKUSI1",
    note: "The best return on equity on the board that is not a single-asset miner, and it has not had a weak year in fifteen filed ones. Net cash, and nearly all the free cash flow goes back out as dividends.",
    risk: "A controlled subsidiary with a minimal float. These are the non-voting shares, and they cost a ninth of the voting ones a share, which sounds like a discount and is not: the voting shares carry ten soles of par against one, so per unit of par the two classes price within an eighth of each other, and the B series within a percent. The float is the risk, not the class.",
  },
  {
    nemonico: "FERREYC1",
    note: "The Caterpillar dealer for Peru, so it sells the equipment the mines run on and then sells them parts and service for twenty years. Fifteen filed years without a loss, and the deepest line on this exchange that is not itself a mine.",
    risk: "A distributor's balance sheet is inventory and receivables, so gearing is real and the cycle it serves is mining capital spending. Steady returns, cyclical demand.",
  },
  {
    nemonico: "ORYGENC1",
    note: "Power generation, formerly Enel Generación Perú. High and stable returns on equity, net cash, and free cash flow that actually converts.",
    risk: "Generation is a regulated, capital-hungry business whose returns follow tariff resets and hydrology, and the asset base is not growing quickly.",
  },
  {
    nemonico: "CREDITC1",
    note: "Peru's largest bank and the largest company on this board. Fifteen years of filings available here, and return on equity near twenty per cent through the cycle.",
    risk: "This is the bank, not the holding company: Credicorp trades in New York as BAP with far more liquidity, so buying the Lima line means accepting a thinner market for the same economics.",
  },
  {
    nemonico: "LUSURC1",
    note: "The regulated electricity distributor for southern Lima, and on the filings the steadiest business on the exchange: its worst return on equity in fifteen years is close to its median.",
    risk: "It was taken over in 2020 and what trades now is a remnant. Barely twenty thousand soles a day change hands, which makes the quoted price close to notional.",
  },
  {
    nemonico: "PLUZENC1",
    note: "The other half of Lima's distribution network, with the same regulated steadiness as Luz del Sur and filed on the parent basis.",
    risk: "Thin, and the filings on the group basis are not available, so what is shown is the parent company alone.",
  },
  {
    nemonico: "GBVLAC1",
    note: "The holding company that runs this market, listed on it. Group revenue grows with turnover on the board, and it pays out more than it earns.",
    risk: "It trades a handful of times a year, the payout is being funded partly from reserves rather than profit, and its share count had to be read off capital issued because the bulletin's own figure is unusable.",
  },
];
