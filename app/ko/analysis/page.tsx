import type { Metadata } from "next";
import Link from "next/link";
import { Section, SourceList, Table } from "@/components/analysis";

export const metadata: Metadata = {
  alternates: { canonical: "/ko/analysis" },
  title: "Coca-Cola: a $22bn tax case and a growth algorithm that flipped | Stuckless",
  description:
    "A value read of Coca-Cola (KO) on its own filings: the $6.0bn already paid to the IRS and the $14bn more that the Eleventh Circuit heard argument on in June 2026, the reversal from 4% price to 4% volume, equity stakes carried at $20.7bn that are worth more than that twice over, and what 28x asks for.",
};

/* Figures are from The Coca-Cola Company's Form 10-Q for the quarter ended
 * 2 October 2026 and its Form 10-K for the year ended 31 December 2025, with
 * the longer series from the SEC's XBRL company-facts API for CIK 21344.
 * Trailing sums, multiples, the marked stakes and the scenario arithmetic are
 * mine and are labelled. Prices are Yahoo quotes on 23 December 2026. */

const AS_AT = "Trailing twelve months to 2 October 2026; prices as at 23 December 2026";

const SEGMENTS = [
  ["EMEA", "3,104", "1,171", "37.7%"],
  ["Latin America", "1,958", "1,152", "58.8%"],
  ["North America", "5,386", "1,766", "32.8%"],
  ["Asia Pacific", "1,563", "563", "36.0%"],
  ["Bottling Investments", "1,523", "205", "13.5%"],
  ["Corporate and eliminations", "(154)", "(392)", "n/a"],
  ["Consolidated", "13,380", "4,465", "33.4%"],
];

const LADDER = [
  ["Net operating revenues", "51,054", "Up 7% on the prior twelve months. 33.8 billion unit cases moved through the system in 2025 for $1.42 of company revenue each."],
  ["Cost of goods sold", "(19,238)", ""],
  ["Selling, general and administrative", "(15,366)", ""],
  ["Other operating charges", "(1,113)", "Mostly the $960M BodyArmor trademark impairment taken in 2025."],
  ["Operating income", "15,337", "30.0% as reported. 34.4% in the nine months of 2026, which carry almost no charges."],
  ["Interest income", "877", "On $16.6bn of cash, short-term investments and marketable securities."],
  ["Interest expense", "(1,529)", "On $41.6bn of debt rated A+ and A1."],
  ["Equity income, net", "2,116", "KO's share of bottlers and of Monster. Only $924M of it arrived as cash."],
  ["Other income (loss), net", "1,080", "Refranchising gains and fair value movements. Noisy by nature."],
  ["Income before income taxes", "17,881", ""],
  ["Income taxes", "(3,105)", "17.4%, which includes interest earned on the IRS deposit as a credit to this line."],
  ["Less noncontrolling interests", "(147)", ""],
  ["Net income attributable to shareowners", "14,629", "$3.39 a diluted share."],
];

const CASHSERIES = [
  ["2023", "11,599", "1,852", "9,747", "None"],
  ["2024", "6,805", "2,064", "4,741", "The $6.0bn IRS Tax Litigation Deposit, paid 10 September 2024"],
  ["2025", "7,408", "2,112", "5,296", "$6.1bn of the $6.2bn final fairlife milestone, paid March 2025"],
  ["TTM to Oct 2026", "16,227", "1,945", "14,282", "None"],
];

const PRICE = [
  ["$93.59 (23 Dec 2026)", "402,718", "27.6x", "29.9x", "3.6%", "2.3%"],
  ["$100.56 (52-week high)", "432,710", "29.7x", "32.0x", "3.3%", "2.1%"],
  ["$70.11 (a year ago)", "301,683", "20.7x", "22.9x", "4.7%", "3.0%"],
  ["$67.27 (52-week low)", "289,462", "19.8x", "22.0x", "4.9%", "3.2%"],
];

const TAX = [
  ["Already paid to the IRS for 2007-2009", "6,000", "Paid 10 September 2024; sits in other noncurrent assets"],
  ["Interest receivable accrued on that deposit", "589", "At 2 October 2026"],
  ["Estimated further liability for 2010-2025", "~14,000", "The company's own calculation, at 31 December 2025"],
  ["Accrued on the same basis in the first nine months of 2026", "~1,400", "The company's estimate, about $450M a quarter"],
  ["Total at risk", "~21,989", "My addition of the company's figures"],
  ["Reserve actually carried against it", "538", "At 2 October 2026, up from $438M in 2020"],
];

const ALGORITHM = [
  ["2025 versus 2024", "+1%", "+4%", "(2)%", "(1)%", "+2%", "0%"],
  ["Nine months 2026 versus 2025", "+6%", "+1%", "+2%", "(1)%", "+9%", "+4%"],
  ["Third quarter 2026 versus 2025", "+7%", "+1%", "+1%", "(1)%", "+7%", "+5%"],
];

const STAKES = [
  ["Monster Beverage", "21%", "1,957.5", "$44.40", "86,914", "18,252"],
  ["Coca-Cola Europacific Partners", "18%", "449.1", "$115.82", "52,013", "9,362"],
  ["Two stakes, marked", "", "", "", "", "27,614"],
  ["Carrying value of all equity method investments", "", "", "", "", "20,710"],
];

const RECORD = [
  ["2019", "37,266", "27.1%", "$2.07", "$1.60", "4,314"],
  ["2021", "38,655", "26.7%", "$2.25", "$1.68", "4,340"],
  ["2023", "45,754", "24.7%", "$2.47", "$1.84", "4,339"],
  ["2024", "47,061", "21.2%", "$2.46", "$1.94", "4,320"],
  ["2025", "47,941", "28.7%", "$3.04", "$2.04", "4,313"],
  ["TTM to Oct 2026", "51,054", "30.0%", "$3.39", "$2.12", "4,314"],
];

const DCF = [
  ["3%", "$82", "$73", "$66", "$55"],
  ["4%", "$89", "$79", "$71", "$60"],
  ["5%", "$96", "$86", "$77", "$64"],
  ["6%", "$104", "$93", "$83", "$69"],
];

const QUESTIONS = [
  {
    q: "Why has price/mix collapsed from 4% to 1%?",
    why: "The filings give the geography but not the reason. Volume growth is coming from Asia Pacific, up 7% in the nine months with India up 11% and Greater China up 7%, and from Latin America. North America unit cases were flat in the September quarter. A case sold in India earns the company a fraction of what a case sold in Atlanta earns, so a volume mix shifting that hard toward emerging markets mechanically depresses price/mix even if nothing is being discounted. The alternative reading is that affordability packaging and refillables are doing the work, which is the same thing in a different costume: more cases, less revenue per case. Either way the company is buying volume with mix, and the $1.42 of revenue per unit case is the number to watch.",
  },
  {
    q: "What does the Africa deconsolidation do to the numbers?",
    why: "In October 2025 the company agreed to sell a portion of its African bottling operations to Coca-Cola HBC, with closing expected by the end of 2026 and an option for HBC to buy the remaining 25% within six years. $6,275M of assets and $3,003M of liabilities sat in held-for-sale lines at 2 October 2026. A $1,274M impairment was taken in 2025, mostly to recycle negative currency translation out of equity and into income, of which $61M has since been reversed. When it closes, revenue falls, the consolidated operating margin rises, capital expenditure falls, and equity income rises. None of that is value creation, and all of it will be presented as margin improvement.",
  },
  {
    q: "Why does a company this profitable not retire shares?",
    why: "It does buy stock, roughly $1.2bn a year, and the share count does not move: 4,314 million diluted in 2019 and 4,314 million in the trailing twelve months. Treasury shares stood at 2,738 million at both December 2025 and October 2026. The buyback funds employee issuance and nothing else. Of $14.3bn of free cash flow, $9.1bn goes out as the dividend, which has now risen for 64 consecutive years, and the remainder has been going to the balance sheet, which is reasonable given it absorbed $12.1bn of fairlife and IRS payments across 2024 and 2025. The consequence for an owner is that per-share growth equals business growth with nothing added.",
  },
  {
    q: "Is the 17.4% tax rate real?",
    why: "Not durable, on two counts. It is flattered by interest earned on the IRS deposit, $217M in 2025 and $155M in the first nine months of 2026, which the company books inside the income taxes line rather than in interest income. And the company states plainly that applying the Tax Court Methodology to current years would raise the effective rate by approximately 3.8 percentage points. On trailing pretax income of $17,881M that is about $679M a year, roughly 4.6% of earnings, permanently.",
  },
];

const SOURCES = [
  { label: "Form 10-Q, quarter ended 2 October 2026", url: "https://www.sec.gov/Archives/edgar/data/21344/000162828026067844/ko-20261002.htm" },
  { label: "Form 10-K for the year ended 31 December 2025", url: "https://www.sec.gov/Archives/edgar/data/21344/000162828026010047/ko-20251231.htm" },
  { label: "SEC company facts (XBRL) for CIK 21344", url: "https://data.sec.gov/api/xbrl/companyfacts/CIK0000021344.json" },
  { label: "Monster Beverage share count (SEC company concept)", url: "https://data.sec.gov/api/xbrl/companyconcept/CIK0000865752/dei/EntityCommonStockSharesOutstanding.json" },
  { label: "Coca-Cola Europacific Partners share count (SEC company concept)", url: "https://data.sec.gov/api/xbrl/companyconcept/CIK0001650107/dei/EntityCommonStockSharesOutstanding.json" },
  { label: "All Coca-Cola filings on EDGAR", url: "https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0000021344&type=10-&dateb=&owner=include&count=40" },
];

export default function Page() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <nav className="text-sm text-muted-foreground">
        <Link href="/screener" className="hover:text-foreground">
          Screener
        </Link>
        <span className="px-2">/</span>
        <Link href="/finance?ticker=KO" className="hover:text-foreground">
          KO
        </Link>
      </nav>

      <h1 className="mt-4 text-3xl font-bold tracking-tight">Coca-Cola: a $22bn tax case and a growth algorithm that flipped</h1>
      <p className="mt-3 text-muted-foreground">
        A value read of The Coca-Cola Company (NYSE:KO) on its own filings. Two things are going on that the headline
        numbers hide. The company has already handed the IRS $6.0bn, estimates a further $14bn could follow for later
        years, carries a $538M reserve against the lot, and had its appeal argued in the Eleventh Circuit on 25 June
        2026 with no decision yet. And in a single year its revenue growth went from 1% volume and 4% price to 6%
        volume and 1% price, which is a different business even though the growth rate is better.
      </p>
      <p className="mt-2 text-xs text-muted-foreground">{AS_AT}</p>

      <div className="mt-6 flex flex-wrap gap-3 text-sm">
        <Link href="/finance?ticker=KO" className="rounded-md border border-border px-3 py-1.5 hover:bg-muted/40">
          Live price and five-factor view
        </Link>
        <Link href="/screener" className="rounded-md border border-border px-3 py-1.5 hover:bg-muted/40">
          Where it sits on the watchlist
        </Link>
      </div>

      <Section id="shape" title="What you own and what you do not">
        <p>
          Coca-Cola sells concentrate to bottlers. The bottlers add water, sugar, packaging, trucks and salespeople,
          and sell the result. In 2025 the system moved 33.8 billion unit cases, up from 33.7 billion in 2024, and the
          company collected $47,941M for them, about $1.42 a case. The bottlers it accounts for as equity method
          investees collected $102,800M between them on the same cases. The gap is the business model, and it is also
          the reason the consolidated income statement describes only part of what is going on.
        </p>
        <Table
          head={["September quarter 2026, $ millions", "Revenue", "Operating income", "Margin"]}
          rows={SEGMENTS}
          foot="Note 16 to the 10-Q, total revenues including intersegment. Margins are mine. Revenue for the Corporate and eliminations row nets $38M of Corporate revenue against $192M of intersegment eliminations."
        />
        <p>
          Latin America is the instructive line. It earns almost two thirds of what North America earns on about a
          third of the revenue, because it is nearly pure concentrate while North America carries fairlife, BodyArmor,
          Costa and other finished-product operations that come with cost of goods sold. Bottling Investments is the
          remnant of company-owned bottling that has been sold down for fifteen years and is still being sold down. Its
          13.5% margin is what the whole company would look like if it owned its bottlers.
        </p>
      </Section>

      <Section id="ladder" title="The ladder">
        <Table
          head={["Twelve months to 2 Oct 2026, $ millions", "Amount", "Note"]}
          rows={LADDER}
          foot="Built by adding the nine months to 2 October 2026 from the 10-Q to the fourth quarter of 2025, derived from the 10-K less the nine months to 26 September 2025. Line items are the company's; the trailing sums and the margins are mine."
        />
        <p>
          The 30.0% operating margin understates the business and the 34.4% of the nine months of 2026 overstates it.
          The difference is charges: $4,163M of other operating charges in 2024, $1,261M in 2025, and $54M in the first
          nine months of 2026. Coca-Cola has run an almost continuous programme of impairments, remeasurements and
          refranchising adjustments for a decade, which is why its reported operating margin has bounced between 21%
          and 30% while the underlying business did nothing so dramatic.
        </p>
      </Section>

      <Section id="cash" title="Three years of unreadable cash flow">
        <Table
          head={["Year", "Cash from operations", "Capital expenditure", "Free cash flow", "What distorted it"]}
          rows={CASHSERIES}
          foot="From the cash flow statements in the 10-K and the 10-Q. The TTM row is mine. The fairlife and IRS amounts are the company's own, from the liquidity discussion and Note 12."
        />
        <p>
          Anyone screening Coca-Cola on reported cash flow over the last three years got a wrong answer twice. The
          $6.0bn paid to the IRS in September 2024 is a deposit, recorded as an asset, refundable with interest if the
          appeal succeeds, and it still went through operating cash flow. The $6.1bn fairlife milestone paid in March
          2025 was the final instalment on a 2020 acquisition whose earnout had already been charged through the income
          statement in pieces: $3,109M in 2024 and $47M in 2025, bringing the liability to $6,173M. Neither payment
          says anything about the 2026 run rate, and the trailing twelve months to October 2026 contain neither.
        </p>
        <p>
          Capital expenditure of $1,945M against depreciation and amortisation of about $1,050M is the other thing
          worth noticing. The excess is in the consolidated bottling operations that are being sold and in fairlife
          capacity. It falls when the African bottling business deconsolidates.
        </p>
      </Section>

      <Section id="price" title="What you are paying">
        <Table
          head={["Price", "Market cap $m", "P/E", "EV / free cash flow", "FCF yield", "Dividend yield"]}
          rows={PRICE}
          foot="On 4,303 million shares outstanding, trailing diluted earnings of $3.39, free cash flow of $14,282M, net debt of $25,024M ($41,619M of debt less $16,595M of cash, short-term investments and marketable securities) and the 2026 dividend of $2.12. Each row applies the same trailing figures to a different price. My arithmetic."
        />
        <p>
          Strip out the things that are not the operating business and the multiple gets worse rather than better. Of
          the $427,742M enterprise value, $27,614M is two listed stakes marked below and $6,589M is money sitting with
          the IRS. That leaves $393,539M against free cash flow of $13,358M once the $924M of dividends received from
          those stakes is taken out of it, which is 29.5x. All of that is my arithmetic and the underlying figures are
          in the sources.
        </p>
      </Section>

      <Section id="irs" title="The case the whole thing turns on">
        <p>
          In September 2015 the IRS told Coca-Cola it owed roughly $3.3 billion more federal tax for 2007 through 2009,
          by reallocating over $9 billion of income from foreign licensees to the US parent. The method it used was not
          the one the IRS and the company had agreed in a 1996 Closing Agreement and then audited and confirmed in five
          successive cycles for 1996 through 2006. It was applied retroactively and without notice. The IRS designated
          the matter for litigation, which forecloses settlement, so Coca-Cola had to pay or sue. It sued. The Tax
          Court predominantly sided with the IRS in 2020 and again in a supplemental opinion in 2023.
        </p>
        <Table
          head={["The exposure, $ millions", "Amount", "Note"]}
          rows={TAX}
          foot="Every figure except the total is the company's own, from Note 9 to the 10-Q and Note 12 to the 10-K. The total is my addition."
        />
        <p>
          Three things about that table. The $6.0bn is already gone and is carried as an asset, so a loss on appeal
          does not cost cash but does cost $6.6bn of book value. The ~$14bn for 2010 through 2025 is the company&apos;s
          own calculation of what the Tax Court Methodology would produce if the courts upheld it and the IRS chose to
          apply it, and it keeps growing at about $450M a quarter. And the $538M reserve exists because the company
          concluded it is more likely than not that it wins, a conclusion it reaffirmed as of 2 October 2026.
        </p>
        <p>
          There is a reason for that confidence beyond management optimism. On 1 October 2025 the Eighth Circuit
          reversed the Tax Court in the 3M case, holding that the blocked-income regulation was inconsistent with
          section 482 and specifically rejecting the argument that a Brazilian subsidiary&apos;s ability to pay
          dividends instead of royalties meant the royalty income was not blocked. The Tax Court had leaned on 3M in
          deciding the Brazilian part of Coca-Cola&apos;s case. The company calls the reversal highly supportive of its
          position, and on the Brazilian question it plainly is.
        </p>
        <p>
          The Eleventh Circuit heard argument on 25 June 2026. Six months later there is no decision. On my arithmetic
          a complete loss costs about $40.7bn: $6.6bn of deposit and interest not refunded, about $15.4bn for 2010
          through the third quarter of 2026, and roughly $18.8bn of capitalised value for the 3.8 percentage points the
          company says the methodology would add to its ongoing effective tax rate. That is $9.47 a share, or 10.1% of
          the market capitalisation, resting on a panel of three judges. A win refunds $6.6bn with interest and removes
          the rest.
        </p>
      </Section>

      <Section id="algorithm" title="Four percent price became four percent volume">
        <Table
          head={["Revenue growth decomposition", "Volume", "Price/mix", "Currency", "Acq. and div.", "Total", "Unit cases"]}
          rows={ALGORITHM}
          foot="The company's own tables, from the 10-K and the 10-Q. Volume in the first five columns is concentrate sales volume for the geographic segments; the last column is unit case volume on average daily sales, which is the number the system actually sells."
        />
        <p>
          In 2025 Coca-Cola sold no more cases than in 2024 and grew revenue 2% by charging 4% more in a year when
          currency took 2% back. In the first nine months of 2026 it sold 4% more cases, grew concentrate volume 6%,
          and took 1% of price. Revenue growth went from 2% to 9%, so the headline improved substantially, and the
          composition got harder to like.
        </p>
        <p>
          Volume is a better foundation than price for a franchisor, up to a point. Price/mix has a ceiling set by what
          consumers will pay and volume does not. But concentrate price flows to the operating line almost untouched,
          whereas volume growth concentrated in India, China, Brazil, Peru and Colombia arrives at a lower revenue per
          case and needs bottler capital behind it. North America, which is 16% of unit case volume and the highest
          revenue per case, grew unit cases 2% in the nine months and was flat in the September quarter. The quality of
          the revenue line is going down while its growth rate goes up, and the segment margins above are where that
          shows first.
        </p>
      </Section>

      <Section id="stakes" title="Twenty billion of carrying value, more than that in two stakes">
        <p>
          Coca-Cola owns 18% of Coca-Cola Europacific Partners, 21% of Monster, 20% of AC Bebidas, 28% of Coca-Cola
          FEMSA, 22% of Coca-Cola HBC and 24% of Coca-Cola Bottlers Japan, among others. All of it is carried at
          $20,710M under the equity method, which records cost plus accumulated share of profits and not market value.
          The 10-K discloses that the aggregate carrying value exceeds the proportionate share of the investees&apos;
          net assets by $8,744M, and discloses no fair value.
        </p>
        <Table
          head={["Stake", "Holding", "Shares (m)", "Price", "Market cap $m", "KO's share $m"]}
          rows={STAKES}
          foot="Holdings are from Note 1 to the 10-K at 31 December 2025. Share counts are the figures those companies filed with the SEC: Monster at 30 October 2026, CCEP at 31 December 2025. Prices are Yahoo quotes on 23 December 2026. The multiplication is mine. Coca-Cola FEMSA, Coca-Cola HBC, Coca-Cola Bottlers Japan and AC Bebidas are not marked here because I do not have SEC-filed share counts for them, so the $27,614M is a floor and not a valuation."
        />
        <p>
          Two of the six stakes, marked at market, are worth $6.9bn more than the carrying value of all of them. The
          Monster position is most of the gap: a 2015 investment in a business that is not a bottler, now worth
          something close to $18bn inside a line item that reads like a collection of franchise affiliates. The four
          unmarked stakes are all large and all listed somewhere, so the true excess is larger than $6.9bn. This is the
          same sort of understatement the{" "}
          <Link href="/topicus/analysis" className="underline hover:text-foreground">
            Asseco holding at Topicus
          </Link>{" "}
          produces, and it cuts the same way: the operating business is more expensive than the headline multiple
          suggests, because part of what you are paying for is a portfolio.
        </p>
        <p>
          The flip side is that equity income of $2,116M delivered only $924M of cash. The rest is earnings retained by
          bottlers that Coca-Cola does not control and cannot direct. Capitalising all $2,116M as though it were
          company earnings, which a price-to-earnings ratio does, credits the company with $1.2bn a year it does not
          receive.
        </p>
      </Section>

      <Section id="record" title="The record">
        <Table
          head={["Year", "Revenue $m", "Operating margin", "Diluted EPS", "Dividend per share", "Diluted shares (m)"]}
          rows={RECORD}
          foot="From the SEC company-facts data and the filings. The 2026 dividend of $2.12 is the declared annual rate at the quarterly $0.53 approved in February 2026, the 64th consecutive annual increase. Margins are mine."
        />
        <p>
          Revenue compounded at 4.6% a year from 2019 to the trailing twelve months and the dividend at 4.1%. Earnings
          per share went from $2.07 to $3.39, which is 7.3% a year, and about two of those points are the operating
          margin recovering from the charges in the middle years rather than anything new. The share count is where it
          was in 2019. For a company with no share shrink and a 2.3% dividend, that record says an owner has been
          earning roughly 2.3% plus 5% to 6%, which is a fair description of what a very good consumer franchise
          returns and is not what the last year&apos;s share price implies.
        </p>
      </Section>

      <Section id="dcf" title="What the price assumes">
        <p>
          Discounting core free cash flow of $13,358M, which is the trailing figure less the dividends received from
          the equity stakes, for ten years at a constant rate then at 3% in perpetuity; deducting net debt of $25,024M;
          and adding back the two marked stakes and the IRS deposit, across 4,303 million shares:
        </p>
        <Table
          head={["Core free cash flow growth", "At 7%", "At 7.5%", "At 8%", "At 9%"]}
          rows={DCF}
          foot="My arithmetic. Columns are discount rates; terminal growth is 3% throughout. Adding back the stakes and the deposit is worth about $7.95 a share and assumes the appeal succeeds."
        />
        <p>
          Read the other way, $93.59 implies core free cash flow growth of 4.6% for a decade if a 7% return will do,
          6.1% at 7.5% and 7.5% at 8%. The first of those is achievable. Revenue has grown 4.6% a year since 2019 and
          currency has been a net drag over that span rather than a help. The second requires the current 6% volume to
          hold while price/mix recovers, which would be a better outcome than Coca-Cola has produced in any recent
          five-year stretch.
        </p>
        <p>
          The simpler statement: a 3.6% free cash flow yield, no share count reduction, and mid-single-digit growth is
          an 8% to 9% business return at this price before any change in the multiple, less if the appeal goes the
          wrong way. That is a reasonable thing to own and a poor thing to pay up for.
        </p>
      </Section>

      <Section id="risks" title="What would actually hurt">
        <ul className="ml-5 list-disc space-y-3">
          <li>
            <span className="font-medium text-foreground">The Eleventh Circuit.</span> Quantified above. Argued in June
            2026, undecided, and worth about 10% of the market capitalisation on my arithmetic.
          </li>
          <li>
            <span className="font-medium text-foreground">Price/mix not recovering.</span> If 1% price/mix is the new
            normal rather than a mix artefact, the company becomes a 4% to 5% revenue grower whose growth is in its
            lowest-revenue-per-case markets, and the operating margin stops expanding.
          </li>
          <li>
            <span className="font-medium text-foreground">Currency.</span> Foreign currency took 2% off revenue in 2025
            and gave 2% back in the first nine months of 2026. Eighty-four percent of unit case volume is outside the
            United States and all of it is translated. This is noise that lasts for years at a time and the market
            keeps treating each direction as information.
          </li>
          <li>
            <span className="font-medium text-foreground">The acquisitions.</span> BodyArmor, taken to full ownership in
            November 2021, has now had $1,720M of trademark impairment in two years, $760M in 2024 and $960M in 2025. fairlife
            cost $6,173M in earnout alone on top of the original price. Coca-Cola&apos;s record at buying brands rather
            than licensing them is not good, and the charges arrive as other operating charges where they are easy to
            treat as one-offs.
          </li>
          <li>
            <span className="font-medium text-foreground">Bottler alignment.</span> One bottler was 10% of net
            operating revenues in 2025. The rating agencies explicitly consider the bottlers&apos; financial condition
            in rating Coca-Cola&apos;s own debt, despite no legal obligation, on the view that the company has an
            incentive to keep them viable. That is an accurate view and it is also a contingent claim on the parent.
          </li>
        </ul>
      </Section>

      <Section id="questions" title="Four questions with filing references behind them">
        <ol className="ml-5 list-decimal space-y-4">
          {QUESTIONS.map((q) => (
            <li key={q.q}>
              <span className="font-medium text-foreground">{q.q}</span>
              <p className="mt-1">{q.why}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="verdict" title="Where this lands">
        <p>
          This is one of the few businesses that genuinely deserves the word franchise. It sells a flavoured syrup at a
          33% operating margin, 59% in Latin America, to bottlers who supply the capital, and it has raised the
          dividend every year for sixty-four of them. Volume is growing 4% to 5% worldwide for the first time in years.
          Nothing about the business is broken and very little about it needs explaining.
        </p>
        <p>
          Two things are mispriced relative to how the stock is discussed. The first is the tax case: $22bn at risk
          against a $538M reserve, with a decision pending from a court that heard argument six months ago, and almost
          nobody treating it as a near-term event. The second is the composition of the growth: the revenue line
          accelerated from 2% to 9% while the part of it that reaches the operating line almost untouched fell from 4%
          to 1%. Both of those are in the filings and neither is in the multiple.
        </p>
        <p>
          At $93.59 you pay 27.6x trailing earnings and 29.5x core free cash flow for a mid-single-digit grower that
          retires no stock, and you take the appeal risk unpaid. A year ago the same business cost 20.7x and the
          52-week low was 19.8x. On my arithmetic the price implies 4.6% growth at a 7% discount rate, which is
          reachable, and 7.5% at 8%, which is not. If the Eleventh Circuit rules for Coca-Cola the stock gets about
          $9.50 a share of relief and still is not cheap. Somewhere in the seventies this becomes a holding rather than
          a watch.
        </p>
      </Section>

      <Section id="sources" title="Sources">
        <SourceList sources={SOURCES} />
        <p className="text-xs">
          Checked against the filings on 23 December 2026. Revenue, operating income by segment, the income statement
          and cash flow lines, the other operating charges and their composition, the fairlife contingent consideration
          and its $6,173M total, the BodyArmor impairments, the $6.0bn IRS deposit and $589M of accrued interest, the
          ~$14bn estimate for 2010 through 2025 and the ~$450M quarterly accrual, the $538M reserve, the 3.8 percentage
          point rate statement, the 25 June 2026 oral argument, the 3M reversal of 1 October 2025, the volume and
          price/mix decompositions, the unit case figures, the held-for-sale balances and the African bottling
          agreement, the equity method holdings and the $102,800M of investee revenue, the debt and cash balances, the
          share and treasury share counts and the dividend all tie to the 10-Q or the 10-K. The trailing twelve-month
          sums, every multiple, the marked stakes, the segment margins, the $40.7bn loss scenario, the discounted cash
          flow grid and the implied growth rates are mine. Prices are Yahoo quotes on 23 December 2026.
        </p>
        <p className="text-xs">Analysis for my own reference, not investment advice.</p>
      </Section>
    </div>
  );
}
