import type { Metadata } from "next";
import Link from "next/link";
import { Section, SourceList, Table } from "@/components/analysis";

export const metadata: Metadata = {
  alternates: { canonical: "/vrsn/analysis" },
  title: "Verisign: a monopoly with a price cap | Stuckless",
  description:
    "A value read of Verisign (VRSN) on its own filings: a 67.6% operating margin on .com and .net, a contractually capped price list that runs to November 2030, a domain name base growing 6% on gross additions, $2.28bn of negative equity built out of $16.4bn of buybacks, and what 36x asks for.",
};

/* Figures are from Verisign's Form 10-Q for the quarter ended 30 September 2026
 * and its Form 10-K for the year ended 31 December 2025, with the longer series
 * taken from the SEC's XBRL company-facts API for CIK 1014473. Trailing sums,
 * multiples and projections are mine and are labelled as such. Prices are Yahoo
 * quotes on 23 December 2026. */

const AS_AT = "Trailing twelve months to 30 September 2026; price as at 23 December 2026";

const LADDER = [
  ["Revenues", "1,731.8", "Up 6% on the prior twelve months. One registrar is 31% of it."],
  ["Cost of revenues", "(198.0)", "Running the two registries, the root servers and the resolution network."],
  ["Research and development", "(108.0)", ""],
  ["Selling, general and administrative", "(254.6)", "Includes a $7.5M write-down of property held for sale."],
  ["Operating income", "1,171.2", "A 67.6% margin. It was 55.9% in 2014."],
  ["Interest expense", "(78.2)", "On $1,800.0M of senior notes at 2.70%, 5.10% and 5.25%."],
  ["Non-operating income, net", "18.7", ""],
  ["Income before income taxes", "1,111.7", ""],
  ["Income tax expense", "(261.9)", "23.6%, up from 22% as Switzerland adopted the Pillar Two minimum tax."],
  ["Net income", "849.8", "$9.28 a diluted share on my trailing share count."],
];

const CASH = [
  ["Net income", "849.8"],
  ["Depreciation of property and equipment", "26.5"],
  ["Stock-based compensation", "76.7"],
  ["Increase in deferred revenues", "79.0"],
  ["Other working capital and deferred tax movements", "29.9"],
  ["Cash from operations", "1,061.9"],
  ["Purchases of property and equipment", "(38.1)"],
  ["Free cash flow", "1,023.8"],
  ["Free cash flow after charging stock compensation in full", "947.1"],
];

const PRICE = [
  ["$338.05 (23 Dec 2026)", "30,323", "36.4x", "30.9x", "3.4%"],
  ["$343.88 (52-week high)", "30,846", "37.1x", "31.4x", "3.3%"],
  ["$245.75 (a year ago)", "22,044", "26.5x", "22.8x", "4.6%"],
  ["$208.86 (52-week low)", "18,735", "22.5x", "19.6x", "5.5%"],
];

const PRICES = [
  [".com, 1 September 2024", "$10.26", "+7.0%", "Company (10-K)"],
  [".com, 1 November 2026", "$10.97", "+6.9%", "Company, announced 23 April 2026"],
  [".com, permitted in 2027", "$11.74", "+7.0%", "Mine, at the contractual cap"],
  [".com, permitted in 2028", "$12.56", "+7.0%", "Mine, at the contractual cap"],
  [".com, permitted in 2029", "$13.44", "+7.0%", "Mine, at the contractual cap"],
  [".net, 1 February 2024", "$10.91", "+10.0%", "Company (10-K)"],
  [".net, 1 March 2027", "$12.00", "+10.0%", "Company, announced 27 August 2026"],
];

const UNITS = [
  ["2023", "1,493.1", "+5%", "172.7", "n/a", "n/a", "67.0%"],
  ["2024", "1,557.4", "+4%", "169.0", "-2%", "37.4", "67.9%"],
  ["2025", "1,656.6", "+6%", "173.5", "+2.6%", "41.7", "67.7%"],
  ["TTM to Sep 2026", "1,731.8", "+6%", "182.5", "+6.1%", "n/a", "67.6%"],
];

const RECORD = [
  ["2014", "1,010.1", "55.9%", "561.6", "140.9", "$3.99"],
  ["2018", "1,215.0", "63.2%", "660.8", "122.7", "$5.39"],
  ["2022", "1,424.9", "66.2%", "803.7", "108.0", "$7.44"],
  ["2025", "1,656.6", "67.7%", "1,068.3", "93.8", "$11.39"],
  ["TTM to Sep 2026", "1,731.8", "67.6%", "1,023.8", "91.6", "$11.18"],
];

const DCF = [
  ["3%", "$220", "$181", "$153", "$132"],
  ["5%", "$261", "$214", "$180", "$155"],
  ["7%", "$308", "$251", "$211", "$181"],
  ["9%", "$363", "$295", "$247", "$211"],
];

const RETURN = [
  ["3%", "7.0%", "$148"],
  ["4%", "6.0%", "$175"],
  ["5%", "5.0%", "$214"],
  ["6%", "4.0%", "$271"],
  ["7%", "3.0%", "$366"],
];

const QUESTIONS = [
  {
    q: "How much of the 6.1% base growth renews?",
    why: "The domain name base went from 171.9 million at September 2025 to 182.5 million at September 2026, and the September quarter alone processed 13.1 million new registrations against 10.6 million a year earlier. The overall renewal rate barely moved, 75.2% against 75.5%. But the overall rate is dominated by names in their third, fifth or tenth year, which renew at far higher rates than names in their first. A surge of gross additions therefore flatters the base this year and shows up as churn next year. The base fell 2% in 2024 for exactly this reason, after the promotional additions of 2022 and 2023 came up for first renewal. Nothing in the filings tells you how much of the 2026 cohort is promotional, and that is the single most useful number Verisign does not disclose.",
  },
  {
    q: "What happens at the November 2030 renewal?",
    why: "The .com Registry Agreement runs to 30 November 2030 and carries a presumptive right of renewal, and standard renewals do not require further Department of Commerce approval. But the DOC's written approval is required for any change to the pricing section of the agreement, at a renewal or otherwise, and the pricing structure resets: Verisign may raise the price by up to 7% in each of the final four years of each six-year period, which means the first two years of any new period are frozen. Three of the four permitted increases in the current period are still ahead. The two after 2030 are not.",
  },
  {
    q: "Does the Kessler suit matter?",
    why: "On 4 September 2026 a putative class action was filed against Verisign and ICANN in the Central District of California, asserting federal and California antitrust and unfair competition claims over the .com Registry Agreement and .com pricing, and seeking both damages and injunctive relief. Verisign says it is unable to estimate a range of possible losses. Damages would be a one-off. The injunctive claim is the one that matters, because the entire valuation rests on a price list that a court is being asked to look at. Verisign's filings also list publicity campaigns and governmental scrutiny of the pricing provisions as a standing risk, which is a tell that this is not the first time.",
  },
  {
    q: "Is negative equity a problem here?",
    why: "No. The $2,284.7M stockholders' deficit at 30 September is the accounting residue of $16.38bn of cumulative buybacks and the write-offs of the Network Solutions era, against $1,800.0M of senior notes and $477.7M of cash and marketable securities. Interest cover is roughly fifteen times. More to the point, registrars pay for registrations up front, which is why there is $1,463.3M of deferred revenue on the balance sheet funding a business that needs $38M a year of capital expenditure. The float, not the equity, is what finances this company.",
  },
];

const SOURCES = [
  { label: "Form 10-Q, quarter ended 30 September 2026", url: "https://www.sec.gov/Archives/edgar/data/1014473/000101447326000039/vrsn-20260930.htm" },
  { label: "Form 10-K for the year ended 31 December 2025", url: "https://www.sec.gov/Archives/edgar/data/1014473/000101447326000006/vrsn-20251231.htm" },
  { label: "SEC company facts (XBRL) for CIK 1014473", url: "https://data.sec.gov/api/xbrl/companyfacts/CIK0001014473.json" },
  { label: "All Verisign filings on EDGAR", url: "https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001014473&type=10-&dateb=&owner=include&count=40" },
  { label: "Verisign zone file and domain name base data", url: "https://www.verisign.com/resources/zone-file" },
];

export default function Page() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <nav className="text-sm text-muted-foreground">
        <Link href="/screener" className="hover:text-foreground">
          Screener
        </Link>
        <span className="px-2">/</span>
        <Link href="/finance?ticker=VRSN" className="hover:text-foreground">
          VRSN
        </Link>
      </nav>

      <h1 className="mt-4 text-3xl font-bold tracking-tight">Verisign: a monopoly with a price cap</h1>
      <p className="mt-3 text-muted-foreground">
        A value read of Verisign (Nasdaq:VRSN) on its own filings. It is the sole registry operator for .com and .net,
        it earns a 67.6% operating margin on $1.73bn of revenue, it needs $38M a year of capital expenditure, and its
        customers pay in advance. It is also the only business on this site whose selling price is set by contract with
        the United States Department of Commerce. At $338 you are paying 36x earnings and taking a 3.4% free cash flow
        yield on a price list that has three increases left in it before November 2030.
      </p>
      <p className="mt-2 text-xs text-muted-foreground">{AS_AT}</p>

      <div className="mt-6 flex flex-wrap gap-3 text-sm">
        <Link href="/finance?ticker=VRSN" className="rounded-md border border-border px-3 py-1.5 hover:bg-muted/40">
          Live price and five-factor view
        </Link>
        <Link href="/screener" className="rounded-md border border-border px-3 py-1.5 hover:bg-muted/40">
          Where it sits on the watchlist
        </Link>
      </div>

      <Section id="business" title="What the business actually is">
        <p>
          Verisign operates the .com and .net registries. A registrant buys a domain from a registrar, the registrar
          buys the registration from Verisign, and Verisign collects a fee per name per year set by its agreements with
          ICANN and, for .com, by a Cooperative Agreement with the Department of Commerce. There are 182.5 million .com
          and .net names in the base. There is no sales force of any size, no inventory, no credit risk worth the name,
          and one customer accounted for 31% of 2025 revenues.
        </p>
        <p>
          That last fact reads as concentration risk and mostly is not. Verisign addresses it in the 10-K: if the
          largest registrar disappeared, the registrants behind it would transfer to other registrars, who would buy
          the same registrations from the same registry. The registrars are a distribution layer over a monopoly, not
          customers with alternatives. What they do have is a claim on the margin, and the pricing cap is the
          government&apos;s way of deciding how that claim is split.
        </p>
        <p>
          The .com Registry Agreement runs to 30 November 2030 and the .net agreement to 30 June 2029, both with
          presumptive rights of renewal. Substantially all revenue depends on those two documents.
        </p>
      </Section>

      <Section id="ladder" title="The ladder">
        <Table
          head={["Twelve months to 30 Sep 2026, $ millions", "Amount", "Note"]}
          rows={LADDER}
          foot="Built by adding the nine months to 30 September 2026 from the 10-Q to the fourth quarter of 2025, derived from the 10-K less the nine months to 30 September 2025. The line items are the company's; the trailing sums are mine."
        />
        <p>
          Total costs and expenses for the trailing year were $560.6M against $1,731.8M of revenue. That is the whole
          company: a registry, a resolution network, two of the thirteen root servers, and 928 people. There is
          no acquired intangible amortisation to argue about, no capitalised development, no minority interest and no
          unconsolidated associate. Reported earnings and economic earnings are close enough here that the usual work
          of this site has very little to do.
        </p>
      </Section>

      <Section id="cash" title="From earnings to cash">
        <Table
          head={["Twelve months to 30 Sep 2026, $ millions", "Amount"]}
          rows={CASH}
          foot="Trailing sums are mine, from the 10-Q and 10-K cash flow statements. Capital expenditure has stepped up: $33.6M in nine months against $18.3M in the same period of 2025, which is why trailing free cash flow per share is below 2025's."
        />
        <p>
          Two of those lines deserve attention. The deferred revenue increase is real and recurring: registrars prepay,
          so a growing base funds itself, and the $1,463.3M balance is a zero-cost liability that has grown every year.
          Stock compensation is a real cost and I have shown free cash flow both before and after charging it, because
          at $76.7M against $1,023.8M it moves the multiple from 30.9x to 33.4x and no further.
        </p>
      </Section>

      <Section id="price" title="What you are paying">
        <Table
          head={["Price", "Market cap $m", "P/E", "EV / free cash flow", "FCF yield"]}
          rows={PRICE}
          foot="On 89.7 million shares outstanding at 16 October 2026, trailing net income of $849.8M, 91.6 million trailing diluted shares, free cash flow of $1,023.8M and net debt of $1,322.3M ($1,800.0M of notes at face less $477.7M of cash and marketable securities). Each row applies the same trailing figures to a different price. The screener's 38.3x uses 2025's $8.83 of basic earnings per share; the trailing figure is $9.28. My arithmetic."
        />
        <p>
          A year ago the same business cost 26.5x earnings and the 52-week low was 22.5x. Revenue grew 6% over that
          span and the domain base accelerated, so some of the move is news. Most of it is not. The watchlist&apos;s
          own nineteen-year median price-to-earnings ratio for Verisign is 28.2, which on trailing earnings is $262.
        </p>
      </Section>

      <Section id="pricing" title="The price list">
        <p>
          This is the part of Verisign that no other company on this site has. Under the .com Registry Agreement the
          wholesale fee may rise by up to 7% in each of the final four years of each six-year period, and the current
          six-year period began on 26 October 2024. That means the first two years were frozen and four increases are
          available between October 2026 and October 2030. Verisign took the first of them on 1 November 2026. Under
          the .net agreement it may raise the price 10% a year through June 2029, and has.
        </p>
        <Table
          head={["Increase", "New wholesale fee", "Change", "Source"]}
          rows={PRICES}
          foot="The 2024, 2026 and 2027 figures are the company's, from the 10-K and 10-Q. The 2027 through 2029 .com rows are my arithmetic compounding the 7% cap, and are what is permitted rather than what has been announced."
        />
        <p>
          Three .com increases remain in the current period. Taken in full they carry the wholesale fee from $10.97 to
          about $13.44, 23% more, by late 2029. Then the agreement comes up for renewal on 30 November 2030 and, on the
          same structure, the first two years of the next period are frozen. So the visible pricing runway is roughly
          three years of 7%, then nothing for two.
        </p>
        <p>
          The realised effect on revenue is smaller than the headline, because an increase on 1 November only reaches a
          name when that name renews, and the revenue is then recognised over the following twelve months. Revenue grew
          4% in 2024 and 6% in 2025 against headline increases of 7% on .com and 10% on .net. Roughly half of a
          headline increase shows up in the year it lands, and the rest in the year after.
        </p>
      </Section>

      <Section id="units" title="Units, price and the renewal rate">
        <Table
          head={["Year", "Revenue $m", "Growth", "Domain base (m)", "Base change", "New regs (m)", "Operating margin"]}
          rows={UNITS}
          foot="Revenue, base and new registrations are the company's, from the 10-K and 10-Q. Margins are mine. The base figure for the trailing row is at 30 September 2026 and its change is against 30 September 2025."
        />
        <p>
          The base fell 2% in 2024, recovered 2.6% in 2025 and is up 6.1% in the year to September 2026. That looks
          like a durable inflection and may not be one. The acceleration is coming from gross additions, 13.1 million
          in the September quarter against 10.6 million a year earlier, while the renewal rate sat still at 75.2%
          against 75.5%. Names in their first year renew at nothing like 75%, so a cohort this large guarantees a
          larger absolute number of non-renewals in 2027. That is precisely the sequence that produced the 2024
          decline.
        </p>
        <p>
          The useful way to hold it: price is contracted and knowable, units are not. On the pricing runway above and
          flat units, revenue grows at about 4% to 5% a year through 2030. The 6% of the last twelve months needs the
          2026 cohort to stick.
        </p>
      </Section>

      <Section id="record" title="The record, and where it came from">
        <Table
          head={["Year", "Revenue $m", "Operating margin", "Free cash flow $m", "Diluted shares (m)", "FCF per share"]}
          rows={RECORD}
          foot="From the SEC company-facts data and the filings. Free cash flow is cash from operations less purchases of property and equipment. Per-share figures and margins are mine."
        />
        <p>
          Revenue compounded at 4.6% a year from 2014 to 2025. Free cash flow per share compounded at 10.0%. The gap is
          the whole investment case of the last decade, and it came from two places that are now largely spent. The
          operating margin went from 55.9% to 67.7%, which cannot repeat: another twelve points would leave the
          company with $360M of total costs. And the share count fell 3.6% a year, because Verisign spent roughly
          $9.8bn retiring about 47 million net shares over that period, an average cost of a little over $200 a share.
        </p>
      </Section>

      <Section id="buyback" title="The buyback was the engine, and it costs more now">
        <p>
          Verisign returns everything. In the trailing year it spent $874.4M on buybacks and $291.9M on the dividend,
          which together is 3.8% of the market capitalisation and 114% of free cash flow, the balance coming from cash
          on hand. The dividend is new: $0.77 a quarter from the middle of 2025, $0.81 from February 2026, $3.24
          annualised and a 1.0% yield.
        </p>
        <p>
          The arithmetic of a full-payout buyback is simple and it is the central valuation fact here. A company that
          returns all of its free cash flow shrinks its share count by its free cash flow yield. At 20x free cash flow
          that is 5.0% a year. At 30.9x it is 3.2%. Verisign bought 3.4 million shares in 2025 at an average cost of
          $252 and about 47 million shares since 2014 at a little over $200. At $338 the same dollar retires a third
          fewer shares than it did at $252.
        </p>
        <p>
          So the decade of 10% per-share compounding decomposes into roughly 4.6% of revenue, 1.8% of margin expansion
          that is nearly exhausted, and 3.6% of share shrink bought at an average of about $200. Hold revenue at 5%,
          hold the margin flat, and pay $338, and the same machine produces about 8%. That is the honest forward
          number, and it is before anything goes wrong with the agreements.
        </p>
      </Section>

      <Section id="dcf" title="What the price assumes">
        <p>
          Discounting trailing free cash flow of $1,023.8M for ten years at a constant rate, then at 3% in perpetuity,
          and deducting net debt of $1,322.3M across 89.7 million shares:
        </p>
        <Table
          head={["Free cash flow growth", "At 8%", "At 9%", "At 10%", "At 11%"]}
          rows={DCF}
          foot="My arithmetic. Columns are discount rates. The terminal growth rate is 3% throughout. No adjustment for the share count falling, which is a transfer between holders rather than a change in the value of the enterprise."
        />
        <p>
          Read the other way, $338.05 implies 8.1% free cash flow growth for ten years if you will accept an 8% return,
          10.7% if you want 9%, and 13.0% if you want 10%. For a company whose revenue has compounded at 4.6% for
          eleven years, whose margin has nowhere left to go, and whose pricing is capped at 7% on three more
          occasions and then frozen for two years, 13% is not available.
        </p>
        <p>
          The simpler version needs no model. A business that pays out everything returns its free cash flow yield plus
          the growth in that free cash flow. Here is the price at which that sum reaches 10%:
        </p>
        <Table head={["If free cash flow grows at", "You need a FCF yield of", "Which is a price of"]} rows={RETURN} foot="My arithmetic, on trailing free cash flow of $1,023.8M, net debt of $1,322.3M and 89.7 million shares. Ignores any change in the multiple, which is the whole of the last year's return." />
      </Section>

      <Section id="risks" title="What would actually hurt">
        <ul className="ml-5 list-disc space-y-3">
          <li>
            <span className="font-medium text-foreground">The pricing provisions, not the agreements.</span> Losing
            .com is the risk people name and it is remote. The real exposure is narrower: any change to the pricing
            section of the .com agreement requires Department of Commerce approval, Verisign has agreed under Amendment
            35 to operate .com content-neutrally and to work within ICANN processes, and the filings themselves list
            publicity campaigns, governmental scrutiny and legal challenges to the pricing provisions as a live risk.
            A cap reduced from 7% to nothing would not change a single quarter&apos;s earnings and would remove most of
            the growth in this valuation.
          </li>
          <li>
            <span className="font-medium text-foreground">The antitrust suit.</span> Filed 4 September 2026 against
            Verisign and ICANN, seeking injunctive relief on .com pricing. No loss estimate given.
          </li>
          <li>
            <span className="font-medium text-foreground">First-year churn on the 2026 cohort.</span> Discussed above.
            This is the likeliest source of a disappointing 2027 and the one with precedent.
          </li>
          <li>
            <span className="font-medium text-foreground">Tax.</span> The effective rate rose to 23.6% from 22% as
            Switzerland adopted the OECD Pillar Two minimum tax, and cash taxes paid rose to $195.5M from $169.3M in
            nine months. Cash from operations actually fell year over year, $772.3M against $801.5M, on a revenue line
            that grew 6%, and tax is most of the reason.
          </li>
          <li>
            <span className="font-medium text-foreground">New products.</span> .web was delegated into the root zone in
            July 2026 and sits on the balance sheet at $171.4M as an indefinite-lived intangible, being the deposits and
            acquisition costs capitalised to get it. Verisign has also applied for .pki. Neither is in the numbers and neither should
            be assumed into them. The risk is not that they fail; it is that a company this profitable starts spending
            against the margin to make them work.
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
          The quality is not in question. A 67.6% operating margin, capital expenditure of 2% of revenue, customers who
          pay in advance, a legally sanctioned monopoly on the most valuable namespace on the internet, and no
          accounting to unpick. If I were handed this business at a sensible price I would not want anything else in
          the portfolio to be more like it.
        </p>
        <p>
          The price is the problem, and the reason is specific rather than general. Most of what made Verisign a great
          holding was margin expansion and a buyback executed at around $200 a share. The margin is finished and the
          buyback now retires 2.9% of the shares a year instead of 5%. What remains is a revenue line growing at 4% to 6%, of which the
          price component is contracted, capped and due to pause after 2029. At $338 you are paying 36x earnings and a
          3.4% yield for that, and taking the renewal and antitrust risk unpaid.
        </p>
        <p>
          On my own arithmetic a 10% return needs about $270 even if free cash flow grows at 6%, and about $214 at 5%,
          which is closer to what the business has actually done. The 52-week low of $208.86 is roughly where this
          becomes interesting and the $245.75 of a year ago is roughly where it stops being expensive. Watching, not
          buying.
        </p>
      </Section>

      <Section id="sources" title="Sources">
        <SourceList sources={SOURCES} />
        <p className="text-xs">
          Checked against the filings on 23 December 2026. Revenue, operating income, net income, cash from operations,
          capital expenditure, the senior note principal amounts and coupons, cash and marketable securities, the
          stockholders&apos; deficit, deferred revenue, the share count, the dividend, the buyback figures, the domain
          name base, new registrations, the renewal rates, the registry-level wholesale fees, the pricing provisions,
          the renewal dates, the effective tax rate, the .web intangible, the customer concentration and the September
          2026 class action all tie to the 10-Q or the 10-K. The trailing twelve-month sums, every multiple, the
          projected .com fees, the per-share and compound growth figures, the discounted cash flow grids and the
          required-return table are mine. Prices are Yahoo quotes on 23 December 2026.
        </p>
        <p className="text-xs">Analysis for my own reference, not investment advice.</p>
      </Section>
    </div>
  );
}
