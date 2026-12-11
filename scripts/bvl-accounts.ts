/**
 * Account codes for the five filing templates the Lima exchange serves.
 *
 * Every filed line carries a stable code in `caccount`: one letter for the
 * template, so that the same concept keeps the same code across years and
 * across companies on that template. The letter is the fourth character:
 *
 *   D  ordinary IFRS company            109 of the 164 filers on the board
 *   F  bank or finance company           33   (SBS template, not IFRS layout)
 *   E  insurer                           17   (premiums, claims, technical result)
 *   A  pension manager (AFP)              4
 *   V  the clearing house, CAVALI         1   (D's plan, V's letter)
 *
 * The first character says which statement: 1 balance sheet, 2 income,
 * 3 cash flow, 4 changes in equity, 5 comprehensive income. We read 1, 2 and 3.
 *
 * Codes below were read off real filings, one company per template, and the
 * refresh script reports how many fields each template actually filled, so a
 * code that stops resolving shows up as a coverage drop rather than silence.
 */

/**
 * A canonical field name, mapped to the code that holds it on this template.
 *
 * A list means alternates, tried in order: the consolidated bank statements use
 * a different and longer plan from the parent-only ones, so one field can sit
 * under two codes depending on which the filer sent.
 */
export type AccountMap = Record<string, string | string[]>;

/**
 * The IFRS corporate plan. CAVALI files on the same plan under the letter V,
 * so the two share this table and differ only in that letter.
 */
const CORPORATE: AccountMap = {
  // Balance sheet
  cash: "1_0109",
  shortTermInvestments: "1_0114",
  receivables: "1_0121",
  inventories: "1_0106",
  currentAssets: "1_01ST",
  investmentsInAffiliates: "1_0221",
  ppe: "1_0205",
  intangibles: "1_0206",
  goodwill: "1_0212",
  deferredTaxAssets: "1_0207",
  nonCurrentAssets: "1_02ST",
  totalAssets: "1_020T",
  debtCurrent: "1_0309",
  payables: "1_0316",
  employeeProvisions: "1_0313",
  currentLiabilities: "1_03ST",
  debtNonCurrent: "1_0401",
  nonCurrentLiabilities: "1_04ST",
  totalLiabilities: "1_040T",
  capital: "1_0701",
  investmentShares: "1_0703",
  treasuryShares: "1_0711",
  capitalReserves: "1_0712",
  retainedEarnings: "1_0707",
  equity: "1_07ST",
  equityOwners: "1_0710",
  minorityInterest: "1_0503",

  // Income statement
  revenue: "2_01ST",
  costOfSales: "2_0201",
  grossProfit: "2_02ST",
  sellingExpense: "2_0302",
  adminExpense: "2_0301",
  otherOperatingIncome: "2_0403",
  otherOperatingExpense: "2_0404",
  operatingProfit: "2_03ST",
  financeIncome: "2_0401",
  financeExpense: "2_0402",
  affiliateResult: "2_0414",
  fxResult: "2_0410",
  pretaxProfit: "2_04ST",
  taxExpense: "2_0502",
  netContinuing: "2_0503",
  netDiscontinued: "2_0504",
  netIncome: "2_07ST",
  netIncomeOwners: "2_0802",
  netIncomeMinorities: "2_0803",

  // Cash flow
  cashFromCustomers: "3_0101",
  paidToSuppliers: "3_0109",
  paidToEmployees: "3_0105",
  operatingCashFlow: "3_01ST",
  investingCashFlow: "3_02ST",
  financingCashFlow: "3_03ST",
  capex: "3_0206",
  capexIntangibles: "3_0207",
  assetSales: "3_0202",
  acquisitions: "3_0232",
  loansToAffiliates: "3_0212",
  debtDrawn: "3_0325",
  debtDrawnAffiliates: "3_0319",
  debtRepaid: "3_0330",
  debtRepaidAffiliates: "3_0321",
  leasePayments: "3_0322",
  sharesIssued: "3_0327",
  buybacks: "3_0310",
  interestPaid: "3_0311",
  interestReceived: "3_0210",
  dividendsReceived: "3_0211",
  dividendsPaid: "3_0305",
  taxesPaid: "3_0120",
  netCashChange: "3_0405",
  cashEnd: "3_04ST",
};

/** The SBS bank plan: interest margin in place of revenue, deposits as funding. */
const BANK: AccountMap = {
  // Balance sheet
  cash: "1F0101",
  interbankAssets: "1F0201",
  investmentsFairValue: "1F0301",
  investmentsAvailableForSale: "1F0135",
  investmentsHeldToMaturity: "1F0306",
  loansNet: "1F0111",
  loansPerforming: "1F0115",
  loansRefinanced: "1F0117",
  loansOverdue: "1F0118",
  loansInCollection: "1F0119",
  loanLossReserve: "1F0121",
  receivables: "1F0112",
  investmentsInAffiliates: "1F1905",
  ppe: "1F1701",
  intangibles: "1F1907",
  goodwill: "1F1912",
  deferredTaxAssets: "1F1914",
  totalAssets: "1F2001",
  deposits: "1F2101",
  depositsFromBanks: "1F2703",
  depositsDemand: "1F2201",
  depositsSavings: "1F2202",
  depositsTime: "1F2203",
  interbankLiabilities: "1F2301",
  borrowings: ["1F2401", "1F3002"],
  borrowingsCurrent: "1F2704",
  debtSecurities: "1F2406",
  payables: "1F2706",
  provisions: "1F3006",
  totalLiabilities: "1F3101",
  capital: "1F3301",
  treasuryShares: "1F3314",
  capitalReserves: "1F3303",
  retainedEarnings: "1F3304",
  equity: "1F3306",
  equityOwners: "1F3313",

  // Income statement
  interestIncome: "2F0101",
  interestExpense: "2F0301",
  netInterestIncome: "2F2301",
  loanProvisions: "2F2306",
  netInterestAfterProvisions: "2F2401",
  feeIncome: "2F2402",
  feeExpense: "2F2501",
  netInterestAndFees: "2F2505",
  tradingResult: "2F2506",
  fxResult: "2F2513",
  operatingIncome: "2F2601",
  personnelExpense: "2F2603",
  thirdPartyExpense: "2F2604",
  depreciation: "2F0906",
  netOperatingMargin: "2F2701",
  otherProvisions: "2F2710",
  operatingProfit: "2F2801",
  pretaxProfit: ["2F1302", "2F2809"],
  taxExpense: "2F1403",
  netIncome: "2F1901",

  // Cash flow
  depreciationCashFlow: "3F0301",
  provisionsCashFlow: "3F0317",
  loanGrowth: "3F0418",
  fundingGrowth: "3F0421",
  operatingCashFlow: "3F0501",
  assetSales: ["3F0624", "3F0601"],
  capex: ["3F0625", "3F0603"],
  capexOtherAssets: "3F0604",
  investmentPurchases: "3F0614",
  investmentSales: "3F0605",
  investingCashFlow: "3F0701",
  subordinatedIssued: "3F0815",
  fundingChange: "3F0801",
  subordinatedRedeemed: "3F0816",
  dividendsPaid: "3F0808",
  buybacks: "3F0819",
  financingCashFlow: "3F0901",
  taxesPaid: "3F0415",
  netCashChange: "3F1001",
  cashEnd: "3F1201",
};

/** The insurance plan: premiums written and earned, claims, technical result. */
const INSURER: AccountMap = {
  // Balance sheet
  currentAssets: "1E01ST",
  totalAssets: "1E02ST",
  currentLiabilities: "1E0309",
  totalLiabilities: "1E0501",
  equity: "1E0901",
  equityOwners: "1E0813",
  minorityInterest: "1E0701",
  capital: "1E0801",
  capitalReserves: "1E0802",
  treasuryShares: "1E0812",

  // Income statement. "revenue" is premiums earned net, the line an insurer's
  // own commentary treats as its top line.
  premiumsWritten: "2E0201",
  premiumsCeded: "2E0501",
  revenue: "2E0602",
  claimsIncurred: "2E0706",
  technicalResultGross: "2E0901",
  commissions: "2E1007",
  technicalResult: "2E1101",
  investmentResult: "2E1301",
  pretaxProfit: "2E1508",
  netIncome: "2E2101",
  netIncomeOwners: "2E2002",
  netIncomeMinorities: "2E2001",

  // Cash flow
  operatingCashFlow: "3E0301",
  assetSales: ["3E0402", "3E0417"],
  investmentSales: ["3E0401", "3E0412"],
  investmentPurchases: ["3E0404", "3E0422"],
  capex: ["3E0405", "3E0428"],
  capexIntangibles: "3E0406",
  dividendsReceived: "3E0432",
  investingCashFlow: "3E0408",
  borrowingsDrawn: "3E0508",
  borrowingsRepaid: "3E0511",
  buybacks: "3E0524",
  dividendsPaid: "3E0512",
  financingCashFlow: "3E0507",
  netCashChange: "3E0601",
  cashEnd: "3E0701",
};

/** The pension-manager plan: fee revenue, almost no balance sheet to speak of. */
const PENSION: AccountMap = {
  // Balance sheet
  currentAssets: "1A01ST",
  nonCurrentAssets: "1A02ST",
  totalAssets: "1A020T",
  currentLiabilities: "1A03ST",
  nonCurrentLiabilities: "1A04ST",
  totalLiabilities: "1A040T",
  equity: "1A07ST",
  capital: "1A0701",
  capitalReserves: "1A0702",

  // Income statement
  revenue: "2A01ST",
  operatingProfit: "2A03ST",
  netIncome: "2A07ST",

  // Cash flow
  operatingCashFlow: "3A01ST",
  assetSales: "3A0202",
  investmentPurchases: "3A0205",
  capex: "3A0206",
  investingCashFlow: "3A02ST",
  dividendsPaid: "3A0305",
  financingCashFlow: "3A03ST",
  netCashChange: "3A0401",
  cashEnd: "3A04ST",
};

/**
 * Codes by template letter. The corporate plan is written with `_` where the
 * letter goes, because CAVALI files the same plan under its own letter.
 */
export const TEMPLATES: Record<string, AccountMap> = {
  D: withLetter(CORPORATE, "D"),
  V: withLetter(CORPORATE, "V"),
  F: BANK,
  E: INSURER,
  A: PENSION,
};

function withLetter(map: AccountMap, letter: string): AccountMap {
  const out: AccountMap = {};
  for (const [field, code] of Object.entries(map)) {
    out[field] = Array.isArray(code)
      ? code.map((c) => c.replace("_", letter))
      : code.replace("_", letter);
  }
  return out;
}

/**
 * Fields a page can read off any template, so a table can mix a bank and a
 * brewer in one column. Everything else is template-specific and still
 * written to the file.
 */
export const COMMON_FIELDS = [
  "totalAssets",
  "totalLiabilities",
  "equity",
  "cash",
  "revenue",
  "operatingProfit",
  "pretaxProfit",
  "taxExpense",
  "netIncome",
  "operatingCashFlow",
  "investingCashFlow",
  "financingCashFlow",
  "capex",
  "dividendsPaid",
  "netCashChange",
  "cashEnd",
] as const;
