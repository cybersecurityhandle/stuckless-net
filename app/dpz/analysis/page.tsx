import type { Metadata } from "next";
import Link from "next/link";
import { Section, SourceList, Table } from "@/components/analysis";

export const metadata: Metadata = {
  alternates: { canonical: "/dpz/analysis" },
  title: "Domino's Pizza: Berkshire bought a tenth of it, then sold all of it | Stuckless",
  description:
    "A value read of Domino's Pizza (Nasdaq:DPZ) on its own filings: same store sales of 0.3% in the US and 0.2% internationally, a $3.96bn stockholders' deficit, $6.3bn of buybacks funded by securitised debt at a 3.8% average coupon, and the 13F trail showing Berkshire building to 3.35 million shares and exiting in one quarter.",
};

/* Figures are from Domino's Pizza, Inc.'s Form 10-Q for the fiscal quarter
 * ended 6 September 2026, its Form 10-K for the fiscal year ended 28 December
 * 2025, and the third-quarter earnings release furnished on 13 October 2026,
 * with the decade series taken from the SEC's XBRL company-facts API for CIK
 * 1286681. The Berkshire position is from Berkshire Hathaway's Forms 13F-HR.
 * Arithmetic that is mine rather than the company's is labelled. Prices are
 * Yahoo quotes on 23 December 2026. */

const AS_AT = "Trailing twelve months to 6 September 2026; price as at 23 December 2026";

const SEGMENTS = [
  ["U.S. stores", "1,107.3", "31%", "404.3", "49%", "36.5%"],
  ["Supply chain", "2,176.8", "62%", "214.4", "26%", "9.8%"],
  ["International franchise", "246.5", "7%", "209.6", "25%", "85.0%"],
  ["Total", "3,530.6", "100%", "828.3", "100%", "23.5%"],
];

const LADDER = [
  ["Total revenues", "5,066", "Supply chain is 3,112 of it, 61%. International royalties are 354, 7%."],
  ["Cost of sales", "(3,038)", "2,742 of it is the cost of the food sold to franchisees."],
  ["Gross margin", "2,029", "40.0% of revenue."],
  ["General and administrative", "(475)", ""],
  ["U.S. franchise advertising", "(566)", "Exactly offsets the revenue line of the same name. A pass-through, in and out."],
  ["Refranchising and asset gains", "12", "Mostly the sale of company-owned stores to franchisees."],
  ["Income from operations", "1,000", "19.7% of revenue, up from 19.3% in 2025."],
  ["Interest expense, net", "(190)", "On $4.77bn of note principal at a 3.8% weighted average coupon."],
  ["Other expense", "(28)", "Mostly the mark on the listed stake in DPC Dash, the China master franchisee."],
  ["Income before provision for income taxes", "781", ""],
  ["Provision for income taxes", "(172)", "22.0%."],
  ["Net income", "609", "$18.15 a diluted share on the trailing weighted average count."],
];

const COMPS = [
  ["2023", "+1.6%", "+1.7%", "+5.4%", "711"],
  ["2024", "+3.2%", "+1.6%", "+5.9%", "775"],
  ["2025", "+3.0%", "+1.9%", "+5.4%", "776"],
  ["Q3 2025", "+5.2%", "+1.7%", "+6.3%", "n/a"],
  ["Q3 2026", "+0.3%", "+0.2%", "+3.2%", "175"],
  ["Three quarters 2026", "+0.4%", "(0.1%)", "+3.2%", "564"],
];

const DECADE = [
  ["2015", "2,216.5", "405.4", "192.8", "$3.47", "55.53", "738.6"],
  ["2016", "2,472.6", "454.0", "214.7", "$4.30", "49.92", "300.2"],
  ["2017", "2,788.0", "521.2", "277.9", "$5.83", "47.68", "1,064.3"],
  ["2018", "3,432.9", "571.7", "362.0", "$8.35", "43.33", "591.2"],
  ["2019", "3,618.8", "629.4", "400.7", "$9.56", "41.92", "699.0"],
  ["2020", "4,117.4", "725.6", "491.3", "$12.39", "39.64", "304.6"],
  ["2021", "4,357.4", "780.4", "510.5", "$13.54", "37.69", "1,320.9"],
  ["2022", "4,537.2", "767.9", "452.3", "$12.53", "36.09", "293.7"],
  ["2023", "4,479.4", "819.5", "519.1", "$14.66", "35.40", "269.0"],
  ["2024", "4,706.4", "879.0", "584.2", "$16.69", "34.99", "329.6"],
  ["2025", "4,940.0", "954.0", "601.7", "$17.57", "34.24", "357.7"],
  ["TTM Sep 2026", "5,066.3", "999.9", "609.4", "$18.15", "33.58", "388.2"],
];

const NOTES = [
  ["2017 Ten-Year Notes", "940.0", "4.118%"],
  ["2018 9.25-Year Notes", "379.0", "4.328%"],
  ["2021 7.5-Year Notes", "826.6", "2.662%"],
  ["2019 Ten-Year Notes", "648.0", "3.668%"],
  ["2025 Five-Year Notes", "500.0", "4.930%"],
  ["2021 Ten-Year Notes", "972.5", "3.151%"],
  ["2025 Seven-Year Notes", "500.0", "5.217%"],
  ["Total principal", "4,766.1", "3.82%"],
];

const SCHEDULE = [
  ["2026", "49.3"],
  ["2027", "1,340.0"],
  ["2028", "836.4"],
  ["2029", "647.8"],
  ["2030", "495.0"],
  ["2031", "927.5"],
  ["2032", "470.0"],
];

const BERKSHIRE = [
  ["30 June 2024", "none", "", ""],
  ["30 September 2024", "1,277,256", "549.4", "3.7%"],
  ["31 December 2024", "2,382,000", "999.9", "6.9%"],
  ["31 March 2025", "2,620,613", "1,204.0", "7.7%"],
  ["30 June 2025", "2,633,868", "1,186.8", "7.8%"],
  ["30 September 2025", "2,981,945", "1,287.3", "8.9%"],
  ["31 December 2025", "3,350,000", "1,396.3", "10.0%"],
  ["31 March 2026", "none", "", ""],
];

const PRICE = [
  ["$428.26 (52-week high)", "14,088", "18,745", "23.1x", "17.2x", "4.5%"],
  ["$372.15 (23 Dec 2026)", "12,242", "16,899", "20.1x", "15.5x", "5.2%"],
  ["$282.00 (52-week low)", "9,277", "13,934", "15.2x", "12.8x", "6.9%"],
];

const QUESTIONS = [
  {
    q: "Where did the 7% profit growth come from with comps at zero?",
    why: "Segment Adjusted Income from Operations rose $49.2M in the nine months. Supply chain contributed $25.5M of that, and about $14M of it was margin rather than volume: the supply chain segment margin went from 9.20% to 9.85% on $2.18bn of revenue. International franchise added $13.2M and U.S. stores $10.5M. So roughly half the profit growth of a company with flat same store sales came from the spread on selling flour, cheese and boxes to its own franchisees. That spread is a commodity position. It is not nothing, and it is not the same thing as a brand compounding.",
  },
  {
    q: "What does refranchising do to the numbers?",
    why: "Company-owned stores went from 292 at the end of 2024 to 262 at the end of 2025 to 187 at 6 September 2026, with 35 transferred to franchisees in 2025 alone. U.S. company-owned store revenue fell from $82.7M to $61.4M in the quarter as a result. That shrinks revenue and raises the consolidated margin, because a royalty is almost pure profit and a store is not. A reader comparing margins across years without that in mind will read a mix shift as an improvement. The company is explicit about the transfers, and the refranchising gains sit on their own line.",
  },
  {
    q: "Is the July 2027 refinancing a problem?",
    why: "$1.32bn of the debt, the 2017 Ten-Year and 2018 9.25-Year Notes, has an anticipated repayment date of July 2027 and is already sitting in current liabilities. If it is not repaid or refinanced by then, at least 5% a year of additional interest accrues and the securitised cash flows are directed to repaying noteholders instead of to the company. The company says it expects to refinance. The cost of doing so looks modest: that tranche carries a blended 4.18% and the September 2025 issues priced at 4.930% and 5.217%, so replacing it at the 2025 level costs about $12M a year pretax, roughly $0.28 a share. Rolling the entire $4.77bn stack at that level, over the six years the schedule implies, costs about $59M a year pretax, about $1.41 a share. Manageable, not trivial, and nowhere near the central risk.",
  },
  {
    q: "What happens if the buyback stops?",
    why: "Over the eleven years to 2025 the company earned $4.61bn and returned $7.74bn, $6.27bn in buybacks and $1.47bn in dividends. The gap was borrowed, which is why stockholders' equity is minus $3.96bn. The share count fell 4.7% a year and carried EPS growth of 17.6% a year on revenue growth of 8.3%. The covenants permit this as long as leverage stays at or under 5.0x to 5.5x depending on the tranche, and net debt to trailing EBITDA is about 4.3x now, so the capacity is there but it is not unlimited. Strip the shrink out and a holder owns a business growing operating income 7% with no same store sales, which is a different asset from the one the ten-year chart shows.",
  },
  {
    q: "Why would Berkshire sell a tenth of it in a quarter?",
    why: "The filings do not say, and nothing in Berkshire's disclosure attributes the position to Buffett rather than to Todd Combs or Ted Weschler. What the dates show is that the buying ran from the September 2024 quarter to the December 2025 quarter, reaching 3,350,000 shares or 10.0% of the company at quarter-end marks of $417 to $459, and that the position is absent from the 31 March, 30 June and 30 September 2026 13Fs. Q3 2025 was the peak quarter for U.S. same store sales at 5.2%; the deceleration to 0.3% showed up in the quarters after the sale. Berkshire does not usually get confidential treatment on an exit, and three consecutive absences read as a sale rather than a withheld holding.",
  },
];

const SOURCES = [
  { label: "Form 10-Q, fiscal quarter ended 6 September 2026", url: "https://www.sec.gov/Archives/edgar/data/1286681/000128668126000040/dpz-20260906.htm" },
  { label: "Form 10-K for fiscal 2025, ended 28 December 2025", url: "https://www.sec.gov/Archives/edgar/data/1286681/000119312526062321/dpz-20251228.htm" },
  { label: "Third quarter 2026 earnings release, furnished 13 October 2026", url: "https://www.sec.gov/Archives/edgar/data/1286681/000128668126000039/dpz-20261013.htm" },
  { label: "CEO succession announcement, 22 June 2026", url: "https://www.sec.gov/Archives/edgar/data/1286681/000119312526277510/d50178dex991.htm" },
  { label: "Berkshire Hathaway Form 13F-HR, 31 December 2025 (last with DPZ)", url: "https://www.sec.gov/Archives/edgar/data/1067983/000119312526054580/50240.xml" },
  { label: "Berkshire Hathaway Form 13F-HR, 30 September 2026", url: "https://www.sec.gov/Archives/edgar/data/1067983/000119312526463399/60471.xml" },
  { label: "SEC company facts (XBRL) for CIK 1286681", url: "https://data.sec.gov/api/xbrl/companyfacts/CIK0001286681.json" },
  { label: "All Domino's filings on EDGAR", url: "https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001286681&type=10-&dateb=&owner=include&count=40" },
];

export default function Page() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <nav className="text-sm text-muted-foreground">
        <Link href="/screener" className="hover:text-foreground">
          Screener
        </Link>
        <span className="px-2">/</span>
        <Link href="/finance?ticker=DPZ" className="hover:text-foreground">
          DPZ
        </Link>
      </nav>

      <h1 className="mt-4 text-3xl font-bold tracking-tight">
        Domino&apos;s Pizza: Berkshire bought a tenth of it, then sold all of it
      </h1>
      <p className="mt-3 text-muted-foreground">
        A value read of Domino&apos;s Pizza (Nasdaq:DPZ) on its own filings. Same store sales in the September quarter
        were 0.3% in the US and 0.2% internationally, against 5.2% in the US a year earlier. Operating income still
        rose 8.3%, because the store count keeps growing and the margin on selling food to franchisees widened. Over
        eleven years the company earned $4.61bn and handed back $7.74bn, borrowing the difference, which is how a
        business with 8.3% revenue growth produced 17.6% a year in earnings per share and a stockholders&apos; deficit
        of $3.96bn. Berkshire built this to 10.0% of the company by December 2025 and it is absent from every 13F since.
      </p>
      <p className="mt-2 text-xs text-muted-foreground">{AS_AT}</p>

      <div className="mt-6 flex flex-wrap gap-3 text-sm">
        <Link href="/finance?ticker=DPZ" className="rounded-md border border-border px-3 py-1.5 hover:bg-muted/40">
          Live price and five-factor view
        </Link>
        <Link href="/screener" className="rounded-md border border-border px-3 py-1.5 hover:bg-muted/40">
          Where it sits on the watchlist
        </Link>
      </div>

      <Section id="model" title="Three businesses, and only one of them is the good one">
        <p>
          At 6 September 2026 there were 22,706 Domino&apos;s stores: 7,257 in the US, of which 187 were company-owned,
          and 15,449 internationally. That is 99.2% franchised, which is the point of the model. The listed company
          does not run pizza shops. It collects royalties, sells franchisees their food, and runs the advertising fund.
        </p>
        <Table
          head={["Three quarters of 2026, $ millions", "Revenue", "Share", "Segment income", "Share", "Margin"]}
          rows={SEGMENTS}
          foot="The company's segment disclosure in the 10-Q. Segment Adjusted Income from Operations excludes asset and refranchising gains and $135.8M of unallocated corporate costs, which is why the segment total exceeds consolidated income from operations. The percentage columns and the margins are mine."
        />
        <p>
          International franchise royalties are 7% of revenue and a quarter of segment profit, at an 85% margin, with
          essentially no capital behind them. Supply chain is 62% of revenue and a quarter of segment profit, at a
          9.8% margin, and it is a trucking and food-distribution business with warehouses and tractors. The US stores
          segment carries the royalty stream and the advertising fund together, and $394.1M of its $1,107.3M of
          revenue is advertising money that passes straight back out again, so on a net basis it earns $404.3M on
          $713.2M, a 57% margin.
        </p>
        <p>
          Anyone pricing this off the consolidated revenue line is pricing a food distributor. The business worth
          owning is the royalty on 22,706 stores, and it is buried inside a revenue figure that is 61% groceries.
        </p>
      </Section>

      <Section id="ladder" title="The ladder">
        <Table
          head={["Twelve months to 6 Sep 2026, $ millions", "Amount", "Note"]}
          rows={LADDER}
          foot="Built as fiscal 2025 plus the three quarters to September 2026 less the three quarters to September 2025. The trailing sums, the percentages and the weighted average coupon are mine; the line items are the company's. Fiscal 2026 is a 53-week year ending 3 January 2027, so the fourth quarter is sixteen weeks."
        />
        <p>
          Two lines are worth pausing on. The advertising fund goes in and out at exactly the same number, $566M each
          way, so a tenth of the reported revenue is not revenue in any sense a buyer cares about. And the interest
          line of $190M on $4.89bn of debt works out at a 3.8% cost, which is not a rate anyone can borrow at today.
        </p>
      </Section>

      <Section id="comps" title="Same store sales went to zero">
        <Table
          head={["Period", "US same store sales", "International same store sales", "Global retail sales growth", "Net new stores"]}
          rows={COMPS}
          foot="The company's statistical measures from the 10-K and the 10-Q. International same store sales and global retail sales growth exclude foreign currency. Net new stores for 2023 to 2025 are full-year figures; the quarterly rows are as reported."
        />
        <p>
          The US comp went from 5.2% in the September quarter of 2025 to 0.3% in the September quarter of 2026. The
          company explains it plainly: transactions were up and average ticket was down. That is the value-promotion
          treadmill, and it is what a brand does when it is defending share rather than taking it. 2025 had the Parmesan Stuffed Crust launch in it, which the company credits for
          part of that year&apos;s comp, so some of this is a hard comparison rather than a decline. International is the more troubling half: minus 0.1% across the nine months, in the segment that
          carries 85% margins and a quarter of the profit.
        </p>
        <p>
          Global retail sales growth, which is what royalties are actually levied on, went from 5.4% in 2025 to 3.2%
          so far in 2026. Net store growth was 956 over the trailing four quarters, about 4.4% of the base. Take the
          store growth away and the system is not growing at all.
        </p>
      </Section>

      <Section id="machine" title="Eight percent revenue, eighteen percent earnings per share">
        <Table
          head={["Fiscal year", "Revenue $m", "Income from ops $m", "Net income $m", "Diluted EPS", "Diluted shares m", "Buybacks $m"]}
          rows={DECADE}
          foot="From the SEC's XBRL company-facts data, which ties to the 10-Ks. 2020 was a 53-week year. The trailing row is mine, built from the 10-K and the 10-Q; its buyback figure is cash paid for repurchases rather than the $304.9M of stock the company reports retiring in the nine months, which differ on settlement timing."
        />
        <p>
          Over the decade to 2025 revenue compounded at 8.3% a year, net income at 12.1% and earnings per share at
          17.6%. The gap between the second and third of those is 21.3 million shares retired, 38% of the company, at
          a cost of $6.27bn, which averages about $294 a share against today&apos;s $372. All of those rates are my
          arithmetic on the company&apos;s figures.
        </p>
        <p>
          The funding is the part worth understanding. Over those same eleven fiscal years the company earned $4.61bn
          and distributed $7.74bn, $6.27bn in repurchases and $1.47bn in dividends. The $3.13bn difference was
          borrowed, which is the entire explanation for a balance sheet carrying $1.77bn of assets against $4.89bn of
          debt and a stockholders&apos; deficit of $3,955.1M. Book value here is not a floor, a measure of anything, or
          a mistake. It is the residue of a deliberate policy of converting a royalty stream into debt capacity and
          debt capacity into a smaller share count.
        </p>
        <p>
          It also had two bad years inside it. Revenue fell in 2023 and earnings per share fell in 2022, from $13.54 to
          $12.53. A business this leveraged does not get to average out a weak year.
        </p>
      </Section>

      <Section id="debt" title="A 3.8% coupon that cannot be replaced">
        <Table head={["Notes", "Principal $m", "Coupon"]} rows={NOTES} foot="Principal amounts from the fair value note in the 10-Q; coupons from the recapitalisation descriptions in the 10-K. The weighted average coupon of 3.82% is mine. The company also has a $320.0M variable funding facility, undrawn at 6 September 2026 with $248.9M available after $71.1M of letters of credit." />
        <p>
          Every one of those notes is secured on the royalty streams, the trademarks and the supply chain assets,
          issued by a ring-fenced set of subsidiaries. The structure is standard for a franchisor and it is what allows
          4.3x leverage against an asset base of $1.77bn. The weighted average coupon of 3.82% is the legacy of
          raising almost all of it between 2017 and 2021.
        </p>
        <Table head={["Original scheduled principal payments", "$ millions"]} rows={SCHEDULE} foot="The schedule as stated in the 10-Q. Payments may be suspended while the company satisfies the non-amortisation tests, which it did at the end of the third quarter, so these are the scheduled rather than the expected amounts." />
        <p>
          The $1.34bn in 2027 is the 2017 Ten-Year and 2018 9.25-Year Notes, which carry a blended 4.18% and have an
          anticipated repayment date of July 2027. They are already in current liabilities, which is why the current
          portion of long-term debt jumped from $6.1M to $1,326.8M. Miss that date and at least 5% a year of
          additional interest accrues and the securitised cash flows get redirected to the noteholders. The company
          says it expects to refinance, and the cost of doing so at the level the September 2025 notes priced at looks
          like about $12M a year pretax on my arithmetic. The market already prices the gap: the 2021 Ten-Year Notes
          have a principal of $972.5M and a fair value of $885.9M, a 9% discount, because a 3.151% coupon is worth
          less than par now.
        </p>
      </Section>

      <Section id="berkshire" title="The 13F trail">
        <Table
          head={["13F date", "DPZ shares held", "Reported value $m", "Share of the company"]}
          rows={BERKSHIRE}
          foot="From Berkshire Hathaway's Forms 13F-HR. The share-of-company column is mine and is approximate, taken against the nearest share count Domino's reports: 34,281,927 shares at 29 December 2024 and 33,627,992 at 28 December 2025. The reported values are quarter-end marks, not purchase prices."
        />
        <p>
          Berkshire first reported Domino&apos;s in the quarter ended 30 September 2024 and kept adding for five
          quarters, reaching 3,350,000 shares at the end of 2025. On the share count in the 2025 10-K that is 10.0% of
          the company. It appears in no 13F after that: not 31 March 2026, not 30 June, not 30 September. The filings
          do not say why, and they do not attribute the position to Buffett rather than to one of the two portfolio
          managers.
        </p>
        <p>
          The timing is the interesting part. The buying happened while US same store sales ran at 3.2% and 3.0% and
          peaked at 5.2% in the September 2025 quarter. The selling happened in the first quarter of 2026, before the
          comps went to zero and before Russell Weiner announced in June that he was handing the CEO role to Joe
          Jordan, effective 1 October 2026, with David Brandon not standing for reelection in 2027 after 28 years. Whoever made that
          decision was not waiting for the deceleration to be reported.
        </p>
        <p>
          It is worth reading alongside the{" "}
          <Link href="/berkshire/analysis" className="underline hover:text-foreground">
            Berkshire page
          </Link>
          . The first nine months of 2026 are when $41.2bn went out the door into OxyChem, Taylor Morrison,
          equities and buybacks. The Domino&apos;s exit was part of what funded it.
        </p>
      </Section>

      <Section id="price" title="What you are paying">
        <Table
          head={["Price", "Market cap $m", "Enterprise value $m", "P/E on trailing net income", "EV/EBITDA", "FCF yield"]}
          rows={PRICE}
          foot="On 32,896,056 shares outstanding at 6 October 2026, trailing net income of $609.4M, trailing EBITDA of $1,089.1M (income from operations plus $89.2M of depreciation and amortisation), trailing free cash flow of $635.7M after $124.7M of capital expenditure, and net debt of $4,656.9M ($4,885.9M of debt less $229.0M of unrestricted cash; the $168.0M of restricted cash sits inside the securitisation). All of this is my arithmetic on the company's figures. Each row applies the same trailing figures to a different price."
        />
        <p>
          The stock was $427.89 a year ago and $431.00 two years ago, so a holder has gone nowhere for two years and
          lost 13% over the last one while earnings per share rose. That is multiple compression rather than news, and
          it is the first thing that makes this interesting. At $372.15 the shareholder yield is a dividend of $7.96
          annualised, 2.14%, plus $388.2M of trailing buybacks, 3.17%, for 5.31% in total. Trailing free cash flow is
          5.19% of the market value, so the company is returning essentially all of it and the gap comes from debt
          capacity.
        </p>
      </Section>

      <Section id="return" title="What 20x asks for">
        <p>
          Start with what a holder actually receives. The earnings yield at $372.15 is 5.0% and free cash flow covers
          it. Add growth. In the nine months the company delivered 7.0% operating income growth with same store sales
          of 0.4%, from net store growth, supply chain margin and the mix shift out of company-owned stores. Interest
          costs more from here rather than less, so net income grows a little slower than operating income, call it
          5% to 6%. The share count is shrinking 2.6% a year at the current repurchase rate. That gives earnings per
          share growth of roughly 8% and a total return near 13% if the multiple holds. Those are my figures and they
          are the straightforward reading.
        </p>
        <p>
          The weak link is the same store sales line. Of the $49.2M of segment profit growth in the nine months,
          roughly $14M came from the supply chain margin widening by 65 basis points, which is a commodity spread and
          can narrow as easily. Another large piece came from international royalties on a store base growing 5% while
          its same store sales were minus 0.1%. Net store growth of 956 a year is real and the franchisees opening
          those stores are presumably making money, but a system adding 4.4% of units with flat sales per unit is
          eventually adding units that cannibalise.
        </p>
        <p>
          The other way to look at it is the two-year chart. At the 52-week low of $282 this is 15.2x trailing earnings
          and a 6.9% free cash flow yield for the best franchise system in quick-service restaurants, 99.2% franchised,
          with 85% of US sales coming through its own digital channels. That is a price where the 0% comps do not need
          to fix themselves. At $428 you were paying 23x for a business whose underlying sales growth had already
          stopped. $372 is between those, closer to fair than to either.
        </p>
      </Section>

      <Section id="questions" title="Five questions with filing references behind them">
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
          The asset is genuinely good. A royalty on 22,706 stores, 99.2% of them other people&apos;s capital, 85%
          margins on the international half, 85% of US sales ordered digitally, a franchise system whose owners mostly
          started as delivery drivers, and net store growth in every year the filings here cover. The capital allocation has been
          excellent and unusually honest about itself: borrow against the royalty, buy the stock, repeat, and report
          the deficit that creates without dressing it up.
        </p>
        <p>
          What has changed is the input. Same store sales of 0.3% in the US and 0.2% internationally are not a blip in
          a single quarter, they are the third consecutive period of deceleration, and the nine-month international
          figure is negative. With comps at zero the machine still produces 7% operating income growth, but it
          produces it from supply chain spreads, store count and a shrinking share base rather than from more people
          buying more pizza. The leverage that makes the share shrink possible also means there is no margin for a bad
          year, and 2022 showed what one looks like.
        </p>
        <p>
          At $372.15, 20.1x trailing earnings and a 5.2% free cash flow yield, this is priced as a steady compounder
          and it is currently behaving like a mature one. The 13% implied return is available if 7% operating income
          growth holds. I would want the US comp back above 2% before paying this, or the price nearer the $282 low
          before buying the deceleration. Berkshire built a tenth of the company and then sold all of it in the
          quarter before the comps broke, and while the filings do not say why, it is not a trail I would ignore.
        </p>
      </Section>

      <Section id="sources" title="Sources">
        <SourceList sources={SOURCES} />
        <p className="text-xs">
          Checked against the filings on 23 December 2026. The income statement, balance sheet, cash flow statement,
          segment disclosure, store counts, same store sales, global retail sales, note principals and coupons, the
          scheduled principal payments, the July 2027 anticipated repayment date and the 5% penalty, the share
          repurchase authorisation, the dividend, the stockholders&apos; deficit and the CEO succession all tie to the
          filings listed above. The Berkshire holdings are as reported in its Forms 13F-HR. The trailing twelve-month
          sums, every multiple, the weighted average coupon, the refinancing cost estimates, the compound growth
          rates, the eleven-year distribution totals, the segment percentages and share-of-company figures, and the
          return decomposition are mine. Prices are Yahoo quotes on 23 December 2026.
        </p>
        <p className="text-xs">Analysis for my own reference, not investment advice.</p>
      </Section>
    </div>
  );
}
