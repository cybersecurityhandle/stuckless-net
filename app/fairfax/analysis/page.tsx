import type { Metadata } from "next";
import Link from "next/link";
import { Section, SourceList, Table } from "@/components/analysis";

export const metadata: Metadata = {
  alternates: { canonical: "/fairfax/analysis" },
  title: "Fairfax Financial: book value up 98% since 2021, the share price up 320% | Stuckless",
  description:
    "A value read of Fairfax Financial (TSX:FFH) on its own filings: $40.8bn of float at no cost, operating income up 33% while reported pretax earnings fell 5%, $5.1bn of fair value above carrying value that book ignores, 1,086,435 shares bought back at $1,630.87, and $7.9bn committed to IDBI Bank and Boots.",
};

/* Figures are from Fairfax Financial Holdings Limited's interim report and
 * news release for the three and nine months ended 30 September 2026, both
 * furnished on Form 6-K on 3 November 2026, and from the management's
 * discussion and analysis filed as Exhibit 99.3 to its Form 40-F for 2025,
 * with the ten-year series taken from the SEC's XBRL company-facts API for
 * CIK 915191. Fairfax reports under IFRS in US dollars. Arithmetic that is
 * mine rather than the company's is labelled. Prices are Yahoo quotes on
 * 23 December 2026. */

const AS_AT = "Nine months to 30 September 2026; price as at 23 December 2026";

const LADDER = [
  ["Insurance service result", "3,587.8", "The underwriting result before the discounting adjustments."],
  ["Other insurance operating expenses", "(817.0)", ""],
  ["Interest and dividends", "1,801.2", "On a fixed income portfolio of $51.5bn yielding 5.0% in 2025."],
  ["Share of profit of associates", "528.6", "Eurobank, Poseidon, Digit, Quess and the rest, at equity."],
  ["Operating income, property and casualty", "5,100.6", "Up 22% on the nine months of 2025."],
  ["Operating income, life insurance and run-off", "101.1", "Against 42.0 a year earlier."],
  ["Operating income, non-insurance companies", "484.1", "Against 296.3. Peak Achievement, Andrew Peller, Sleep Country, Recipe and the rest."],
  ["Interest expense", "(652.2)", "On $11.4bn of holding company and insurance borrowings plus $3.6bn at the non-insurance companies."],
  ["Corporate overhead and other", "(16.1)", "Against (141.3) a year earlier."],
  ["Operating income before investment marks", "5,017.5", "My subtotal. Against 3,768.9 in the nine months of 2025, up 33%."],
  ["Net finance expense from insurance contracts", "(113.4)", "The unwind of discounting on claims reserves. Was (1,518.9) a year earlier, when rates fell."],
  ["Net losses on investments", "(475.7)", "Bonds (1,313.7), equities +838.9. Was +2,434.3 a year earlier."],
  ["Earnings before income taxes", "4,428.4", "Down 5% on the nine months of 2025, while operating income rose 33%."],
  ["Provision for income taxes", "(1,033.7)", "23.3%."],
  ["Net earnings", "3,394.7", ""],
  ["Less non-controlling interests", "(376.7)", "11% of the total. Fairfax India, Gulf Insurance, Brit, Sleep Country, Recipe and others."],
  ["Net earnings attributable to shareholders of Fairfax", "3,018.0", "$137.65 a diluted share."],
];

const FLOAT = [
  ["2021", "801.2", "24,320.9", "(3.3%)", "1.9%"],
  ["2022", "1,105.3", "27,775.2", "(4.0%)", "2.8%"],
  ["2023", "1,522.2", "31,249.8", "(4.9%)", "3.3%"],
  ["2024", "1,791.4", "34,398.1", "(5.2%)", "3.3%"],
  ["2025", "1,816.6", "37,362.3", "(4.9%)", "3.6%"],
  ["Weighted average since inception", "", "", "(1.7%)", "3.1%"],
];

const UNDERWRITING = [
  ["North American Insurers", "459.7", "93.8%", "85.5%"],
  ["Global Insurers and Reinsurers", "1,137.8", "92.1%", "82.5%"],
  ["International Insurers and Reinsurers", "219.1", "94.7%", "85.6%"],
  ["Total, 2025", "1,816.6", "93.0%", "83.9%"],
  ["Total, 2024", "1,791.4", "92.7%", "81.4%"],
  ["Total, nine months of 2026", "1,364.1", "n/a", "n/a"],
  ["Third quarter of 2026", "523.9", "92.5%", "n/a"],
];

const HIDDEN = [
  ["Investments in associates", "8,110.2", "12,543.7", "4,433.5"],
  ["Fairfax India cash, portfolio investments and associates", "2,000.3", "3,388.4", "1,388.1"],
  ["Bonds", "44,128.1", "44,128.1", "(974.7)"],
  ["Common stocks", "9,959.5", "9,959.5", "1,743.2"],
  ["Preferred stocks", "1,197.6", "1,197.6", "904.6"],
];

const DECADE = [
  ["2016", "(512.5)", "$(24.18)", "$(24.18)", "9,820.1"],
  ["2017", "1,740.6", "$66.74", "$64.98", "13,811.1"],
  ["2018", "376.0", "$12.03", "$11.65", "13,114.8"],
  ["2019", "2,004.1", "$72.80", "$69.79", "14,378.1"],
  ["2020", "218.4", "$6.59", "$6.29", "13,856.6"],
  ["2021", "3,401.1", "$129.33", "$122.25", "16,385.1"],
  ["2022", "3,374.2", "$140.83", "$131.37", "19,115.8"],
  ["2023", "4,381.8", "$186.87", "$173.24", "22,950.5"],
  ["2024", "3,874.9", "$173.41", "$160.56", "24,068.0"],
  ["2025", "4,772.4", "$230.07", "$213.78", "26,514.3"],
  ["TTM Sep 2026", "4,256.3", "n/a", "$195.12", "27,143.5"],
];

const DEALS = [
  ["IDBI Bank", "~5,600", "Announced 14 Oct 2026", "60.72% from the Government of India. Part to be settled by contributing Digit and IIFL Capital at market prices. No binding agreement signed."],
  ["Boots", "~2,300", "Announced 7 Oct 2026", "50% of an $8.9bn enterprise value, with Wittington Investments taking operational control. Expected to close in Q1 2027, equity accounted."],
  ["Sleep Number, via Sleep Country", "522.5", "Completed Q3 2026", ""],
  ["Andrew Peller, 80%", "239.0", "Completed Q3 2026", ""],
  ["Evergood, via Recipe", "~350", "Announced 9 Oct 2026", "The food service business of Greece's Vivartia, including $113M of assumed borrowings."],
  ["Eurolife Life Operations", "(906)", "Completed 27 Oct 2026", "Sold to Eurobank for EUR 813M. A pre-tax gain of about $200M lands in the fourth quarter."],
  ["Poseidon, 23.1% of a 45.3% stake", "(1,907)", "Completed 29 May 2026", "A realised gain of $838.4M."],
];

const PRICE = [
  ["$2,060.00 (52-week high)", "41,091", "1.53x", "1.28x", "9.7x"],
  ["$2,055.00 (23 Dec 2026), C$2,950.00", "40,991", "1.52x", "1.28x", "9.6x"],
  ["$1,630.87 (Fairfax's own 2026 buyback price), about C$2,260", "32,531", "1.21x", "1.02x", "7.6x"],
  ["$1,529.40 (2026 low, 1 June), C$2,111.76", "30,507", "1.13x", "0.95x", "7.2x"],
  ["$1,500.00 (52-week low)", "29,921", "1.11x", "0.93x", "7.0x"],
];

const QUESTIONS = [
  {
    q: "Is $4bn a year the normal earning power, or is $1bn?",
    why: "Over the five years 2016 to 2020 Fairfax's average net earnings attributable to shareholders were $765.3M. Over the four years 2022 to 2025 they were $4,100.8M. Both of those are my averages of the company's own figures, and the second is five times the first. Part of the change is better underwriting: the undiscounted combined ratio has been under 95% every year since 2021 after years above 100%. Most of it is rates. The fixed income portfolio was $51.5bn yielding 5.0% in 2025 and produced $2,450.2M of interest income, against a float that cost nothing. In 2020 the same float earned almost nothing because there was nothing to earn. A buyer paying 9.6x today is paying for the second number and should know which half of it the Federal Reserve provided.",
  },
  {
    q: "What does a 3.1-year bond portfolio do when rates fall?",
    why: "At 30 September the fixed income portfolio had an average term to maturity of 3.1 years, 77% in US treasury and other government bonds, 12% in short-dated high quality corporates and 11% in first mortgage loans. That is deliberately conservative on credit and deliberately short on duration, which is why rising rates in 2026 produced $1,313.7M of mark-to-market losses in nine months without impairing anything. It cuts the other way too: roughly a third of $51.5bn reprices every year, so a sustained one point fall in yields costs about $515M a year pretax on my arithmetic, about $20 a share after tax, against trailing earnings of $195.12 a diluted share.",
  },
  {
    q: "How much is Fairfax committing, and with what?",
    why: "In October 2026 it agreed, in two weeks, to put up roughly $5.6bn for 60.72% of IDBI Bank and up to $2.3bn for half of Boots, against holding company cash and investments of $1,935.3M and an undrawn $2.0bn revolver. The IDBI consideration is to come partly from contributing its Digit and IIFL Capital stakes at market prices, and no binding agreement has been signed. Boots is expected to close in the first quarter of 2027. Both will be equity accounted, so neither brings float and neither consolidates. Fairfax is funding this with asset sales (Poseidon at a $838.4M gain, Eurolife at about a $200M gain) and with new debt at 6.200% for thirty years.",
  },
  {
    q: "Why is book value the wrong anchor here?",
    why: "Associates are carried at the equity method, not at market. At 30 September the associates line was carried at $8,110.2M against a fair value of $12,543.7M, and Fairfax India at $2,000.3M against $3,388.4M. The company's own measure of the gap it considers relevant, the excess of fair value over carrying value of non-insurance associates and market-traded consolidated non-insurance subsidiaries, was $5.1bn at 30 September against $3.1bn at 31 December 2025, with $3.6bn of it Eurobank and $0.8bn Poseidon. None of that is in the $1,349.15 of book value per share. Equally, a serial acquirer of associates has $8.6bn of goodwill and intangibles sitting inside that book value, so the adjustment does not run only one way.",
  },
  {
    q: "What is the swap on its own stock worth now?",
    why: "Fairfax holds long total return swaps on 1,341,560 of its own subordinate voting shares with an original notional of $532.0M, which is $396.59 a share. The stock is $2,055. In the nine months it closed contracts on a further 418,795 shares with an original notional of $132.0M and received $516.6M in cash, just under four times the notional. The reported line for those nine months is a net loss of $540.6M, because closing a profitable contract converts an unrealised gain into a realised one and the unrealised reversal is the larger number. The accounting is correct and the economics are the opposite of what the line says.",
  },
];

const SOURCES = [
  { label: "Interim report, three and nine months ended 30 September 2026", url: "https://www.sec.gov/Archives/edgar/data/915191/000091519126000006/ffh-2026q3interimreport.htm" },
  { label: "News release, third quarter 2026 results, 3 November 2026", url: "https://www.sec.gov/Archives/edgar/data/915191/000091519126000006/ffh-2026q3pressrelease.htm" },
  { label: "Management's discussion and analysis for 2025 (Exhibit 99.3 to the Form 40-F)", url: "https://www.sec.gov/Archives/edgar/data/915191/000110465926024781/ffh-20251231xex99d3.htm" },
  { label: "Form 40-F for 2025", url: "https://www.sec.gov/Archives/edgar/data/915191/000110465926024781/ffh-20251231x40f.htm" },
  { label: "SEC company facts (XBRL) for CIK 915191", url: "https://data.sec.gov/api/xbrl/companyfacts/CIK0000915191.json" },
  { label: "All Fairfax filings on EDGAR", url: "https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0000915191&type=&dateb=&owner=include&count=40" },
];

export default function Page() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <nav className="text-sm text-muted-foreground">
        <Link href="/companies" className="hover:text-foreground">
          Companies
        </Link>
        <span className="px-2">/</span>
        <Link href="/fairfax" className="hover:text-foreground">
          Fairfax
        </Link>
      </nav>

      <h1 className="mt-4 text-3xl font-bold tracking-tight">
        Fairfax Financial: book value up 98% since 2021, the share price up 320%
      </h1>
      <p className="mt-3 text-muted-foreground">
        A value read of Fairfax Financial Holdings (TSX:FFH) on its own filings. That headline is the company&apos;s
        own sentence from its 2025 annual report, and it is the whole valuation question. The business underneath it
        is excellent: $40.8bn of float that has cost nothing, an undiscounted combined ratio of 93.0%, operating income
        up 33% in the nine months while reported pretax earnings fell 5%, and $5.1bn of fair value above carrying value
        that book value ignores. The company bought back 1,086,435 shares at $1,630.87 during the 2026 weakness. The
        stock is $2,055. Every dollar figure on this page is in US dollars, the currency Fairfax reports in, with
        Canadian dollar prices marked C$ where they appear.
      </p>
      <p className="mt-2 text-xs text-muted-foreground">{AS_AT}</p>

      <div className="mt-6 flex flex-wrap gap-3 text-sm">
        <Link href="/fairfax" className="rounded-md border border-border px-3 py-1.5 hover:bg-muted/40">
          Everything Fairfax owns
        </Link>
        <Link href="/screener" className="rounded-md border border-border px-3 py-1.5 hover:bg-muted/40">
          Where it sits on the watchlist
        </Link>
      </div>

      <Section id="shape" title="Nineteen million shares and a hundred and twelve billion of assets">
        <p>
          Fairfax is an insurance and reinsurance group that writes about $36bn of gross premiums a year through
          Northbridge, Crum &amp; Forster, Zenith, Odyssey, Brit, Allied World, Gulf Insurance and two dozen smaller
          companies, invests the resulting float, and owns a collection of operating businesses and associates on the
          side. At 30 September 2026 it had $111,751.8M of total assets, $26,911.8M of common shareholders&apos;
          equity, and 19,947,166 common shares effectively outstanding. That last number matters more than it usually
          does: book value per share is $1,349.15 because the share count is small, and the company has spent most of
          the last five years making it smaller.
        </p>
        <p>
          The structure is the same one at{" "}
          <Link href="/berkshire/analysis" className="underline hover:text-foreground">
            Berkshire
          </Link>
          , at a twentieth of the size and with considerably more debt. Insurance generates float, float is invested,
          and the investment results are the variable that makes reported earnings useless in any single period. The
          arithmetic below separates the two.
        </p>
      </Section>

      <Section id="ladder" title="The ladder, in Fairfax's own format">
        <Table
          head={["Nine months to 30 Sep 2026, $ millions", "Amount", "Note"]}
          rows={LADDER}
          foot="The company's sources-of-net-earnings table from the news release, which it has used consistently. The subtotal labelled 'operating income before investment marks' is mine, and so are the percentage changes; every other line and the comparatives are the company's."
        />
        <p>
          Read the two bold facts together. Operating income before the investment marks went from $3,768.9M to
          $5,017.5M, up 33%. Earnings before income taxes went from $4,684.3M to $4,428.4M, down 5%. The difference is
          $1,504.5M of swing in two lines, net losses on investments and the net finance expense from insurance
          contracts, which are two halves of the same thing: interest rates rose in 2026, so the bonds marked down and
          the discount on the claims reserves stopped widening. In 2025 rates fell and the pair moved the other way.
        </p>
        <p>
          Anyone reading the headline earnings here is reading a rate print, not a business. The number that describes
          the business is the $5,017.5M, and the honest caveat is that it leaves out the recurring cost of unwinding
          the discount on reserves, so it is a ceiling rather than a clean figure.
        </p>
      </Section>

      <Section id="float" title="Forty billion dollars that cost nothing">
        <Table
          head={["Year", "Underwriting profit $m", "Average float $m", "Cost (benefit) of float", "Long Canada bond yield"]}
          rows={FLOAT}
          foot="The company's float table from the 2025 MD&A, on an IFRS 17 basis for 2022 to 2025 and IFRS 4 for 2021. A negative cost is a benefit. Fairfax calculates float as property and casualty insurance contract liabilities plus insurance contract payables, both excluding risk adjustment and discounting, less reinsurance contract assets and insurance contract receivables."
        />
        <p>
          Consolidated float was $40,804.3M at 31 December 2025, against $27,836.9M at the end of 2021. It has grown
          10% a year and it has carried a negative cost every year, which is to say Fairfax has been paid to hold other
          people&apos;s money. On the 20,856,086 shares outstanding at that date that is $1,956 of float per share; on
          the 19,947,166 outstanding now it is $2,046. Both of those are my arithmetic, and the second one mixes
          dates, but it makes the point: the share price of $2,055 buys roughly a dollar of float per dollar paid,
          plus $1,349 of book value, plus the underwriting business that generates the float.
        </p>
        <p>
          The company&apos;s own summary of the record is worth quoting against that: a weighted average cost of float
          since inception of minus 1.7%, against a weighted average long Canada bond yield of 3.1%, for a net benefit
          of 4.8% a year over forty years. That is the Berkshire argument, and Fairfax has earned the right to make
          it, with the caveat that the forty years include the stretch from 2010 to 2020 when the investment side
          destroyed most of what the insurance side built.
        </p>
      </Section>

      <Section id="underwriting" title="The underwriting is the part that has actually improved">
        <Table
          head={["Segment", "Underwriting profit $m", "Combined ratio, undiscounted", "Combined ratio, discounted"]}
          rows={UNDERWRITING}
          foot="2025 and 2024 from the MD&A; the 2026 figures from the interim report and news release. Fairfax reports both a discounted combined ratio, which is the IFRS 17 basis, and an undiscounted one, which is comparable to pre-2023 figures and to most US peers. The 2026 nine-month combined ratio is not given on a comparable segment basis in the interim release."
        />
        <p>
          A 93.0% undiscounted combined ratio in a year carrying $1,242.1M of catastrophe losses, 4.8 points, is a good
          result, and the 2024 figure of 92.7% carried $1,099.3M including the California wildfires. Underwriting
          profit has gone from $801.2M in 2021 to $1,816.6M in 2025 and is running at $1,364.1M for the first nine
          months of 2026. The September 2026 quarter came in at 92.5% against 92.0%, with higher catastrophe losses at
          Northbridge from Canadian severe weather and worse attritional experience at Odyssey.
        </p>
        <p>
          Gross premiums written grew 9.3% in the quarter and net premiums written 5.4%, and the company is explicit
          that part of the gross figure is a fully ceded marine war contract at Gulf Insurance, so the net number is
          the one to watch. Growing net premiums 5% into a softening reinsurance market, without reaching for it, is
          the right behaviour and it is also a signal that the hard market is over.
        </p>
      </Section>

      <Section id="hidden" title="What book value leaves out, in both directions">
        <Table
          head={["At 30 Sep 2026, $ millions", "Carrying value", "Fair value", "Excess over cost or carrying"]}
          rows={HIDDEN}
          foot="Carrying and fair values from the face of the balance sheet, which discloses both. For bonds, common stocks and preferred stocks the final column is fair value less cost, since those are already carried at fair value. For associates and Fairfax India it is fair value less carrying value, which is the amount excluded from book value. My arithmetic on the company's figures."
        />
        <p>
          Associates are carried at the equity method, so the $4,433.5M by which their fair value exceeds their
          carrying value is simply absent from the $1,349.15 of book value per share. Fairfax India adds another
          $1,388.1M on the same basis. The company publishes its own narrower version of this gap, covering
          non-insurance associates and market-traded consolidated non-insurance subsidiaries, and puts it at $5.1bn at
          30 September against $3.1bn at 31 December 2025, with $3.6bn of that being Eurobank and $0.8bn Poseidon.
        </p>
        <p>
          Add the company&apos;s $5.1bn to common equity and book value per share becomes about $1,605, which takes
          the multiple from 1.52x to 1.28x. That is the number I use. The honest counterweight is that the same book
          value already contains $8,604.1M of goodwill and intangible assets, about $431 a share, accumulated across
          decades of acquisitions. Adjust in one direction and you should at least look at the other.
        </p>
      </Section>

      <Section id="capital" title="Buying its own stock at $1,630.87">
        <p>
          In the first nine months of 2026 Fairfax purchased 1,086,435 subordinate voting shares for cancellation at an
          aggregate cost of $1.8bn, an average of $1,630.87 a share, or about C$2,260 at the average exchange rate
          over those nine months, since the buying was done on the TSX in Canadian dollars. That is 5.2% of the
          company in nine months, and it
          took the effectively outstanding count from 20,856,086 to 19,947,166, down 4.4%. The purchases were made
          while the stock traded between $1,529 in June and $1,908 in January, against a book value per share that
          ended the period at $1,349.15. So the company bought at about 1.21x book and the stock is now at 1.52x.
        </p>
        <p>
          Almost all of it was bought early. Of the $1,771.8M spent on cancellations in the nine months, only $51.2M
          came in the third quarter, so 97% of the buyback was done in the first half while the stock was falling
          towards its 1 June low. Three things paid for it. Sales of investments in associates brought in $2,020.8M
          against $607.5M a year earlier, almost all of that the Poseidon disposal, which closed on 29 May, three days
          before the share price bottomed. The holding company issued $1,424.9M of notes net of costs against $429.0M
          of repayments, taking its own borrowings from $8,848.1M to $9,754.5M. And holding company cash and
          investments fell from $2,724.9M to $1,935.3M. My arithmetic, not theirs: the $906.4M of additional debt and
          the $789.6M of drawn-down cash come to $1.70bn between them, within 5% of the $1,771.8M spent, so the
          Poseidon proceeds and the balance sheet funded this buyback rather than the year&apos;s earnings.
        </p>
        <p>
          One line in the same cash flow statement looks far worse than it is. Cash provided by operating activities
          was $215.9M for the nine months against $3,718.0M a year earlier. IFRS puts net purchases of investments
          carried at fair value through profit or loss inside operating activities for an insurer, and that line was
          $4,122.0M. Add it back and operating cash flow was $4,337.9M. The premium was going into bonds, not out of
          the door.
        </p>
        <p>
          The sequencing is worth holding onto. Having spent $1.9bn on its own shares and run holding company cash
          down to $1,935.3M, Fairfax then committed roughly $7.9bn to IDBI Bank and Boots in October. Part of the IDBI
          consideration is settled by contributing Digit and IIFL Capital shares rather than cash, and the Eurolife
          sale brought in about $906M on 27 October, but the balance implies more debt or more disposals in 2027.
        </p>
        <p>
          It also holds long total return swaps on 1,341,560 of its own shares at an original notional of $396.59, and
          closed contracts on another 418,795 shares in the nine months for $516.6M of cash against $132.0M of
          original notional. The reported line for the swaps in those nine months is a net loss of $540.6M, which is
          an artefact of realised gains reversing out of unrealised. A new normal course issuer bid runs to 29
          September 2027 and authorises up to 2,025,315 further subordinate voting shares, roughly another tenth of
          the company.
        </p>
        <p>
          The capital structure is the part a Berkshire comparison flatters. Total debt to total capital excluding the
          non-insurance companies was 27.3% at 30 September, up from 26.2% at the end of 2025, with $11,416.4M of
          holding company and insurance borrowings plus $3,643.7M at the non-insurance subsidiaries. During 2026 the
          company issued $750.0M of 6.200% notes due 2056, C$700.0M of 4.40% notes due 2036 and C$250.0M of 5.10%
          notes due 2055, and redeemed C$450.0M of 4.70% notes. Holding company cash and investments were $1,935.3M,
          down from $2,724.9M, with the $2.0bn revolver undrawn.
        </p>
      </Section>

      <Section id="deals" title="Seven point nine billion committed in October">
        <Table
          head={["Transaction", "$ millions", "Status", "Note"]}
          rows={DEALS}
          foot="From the subsequent-events and business-developments disclosures in the interim report and news release. Negative figures are proceeds received rather than capital committed. The IDBI and Boots figures are the company's approximations; the $7.9bn total in this section's title is my addition of those two."
        />
        <p>
          The IDBI Bank transaction is the one that changes the shape of the company. Fairfax was selected on 14
          October 2026 as the strategic buyer for 60.72% of a bank in India for about $5.6bn, roughly 528.8 billion
          rupees, and Prem Watsa called it a once in a lifetime opportunity. The consideration is expected to come
          from cash, credit, potential asset sales and the contribution of the Digit and IIFL Capital stakes at market
          prices. No binding agreement had been signed as at the interim report, and the approvals list is long.
        </p>
        <p>
          Two things follow for a holder. The first is that $5.6bn against $26.9bn of common equity is a fifth of the
          company going into a single Indian bank that will be equity accounted and will therefore show up as a line
          in share of profit of associates rather than as float or underwriting. The second is that if Digit and IIFL
          Capital are contributed at market prices, a large part of the Indian portfolio is being rotated into one
          position rather than sold. The Boots commitment of up to $2.3bn for half the equity, with Wittington holding
          operational control, is the same shape: equity accounted, no float, and a UK pharmacy retailer is a long way
          from an insurance balance sheet.
        </p>
      </Section>

      <Section id="record" title="The record, including the part people skip">
        <Table
          head={["Year", "Net earnings to shareholders $m", "Basic EPS", "Diluted EPS", "Equity to owners $m"]}
          rows={DECADE}
          foot="From the SEC's XBRL company-facts data, which ties to the 40-F filings. The trailing row is mine: 2025 plus the nine months to September 2026 less the nine months to September 2025. Equity attributable to owners includes the preferred stock, so it is slightly above the common shareholders' equity on which book value per share is calculated."
        />
        <p>
          Five of the ten years in that table are excellent and three are close to worthless. Fairfax lost money in
          2016, earned $12.03 a share in 2018 and $6.59 in 2020. The 2016 to 2020 average was $765.3M of net earnings
          attributable to shareholders; the 2022 to 2025 average was $4,100.8M. Both of those are my averages. A
          company whose five-year average earnings quintupled did not get five times better at insurance. It got a
          combined ratio under 95% instead of over 100%, which is real and durable, and it got a 5% yield on $51.5bn
          instead of a 2% yield on $35bn, which is not something management controls.
        </p>
        <p>
          The equity column is the cleaner record. Equity attributable to owners went from $9,820.1M at the end of 2016
          to $27,143.5M at 30 September 2026, which is 11.0% a year compounded while the share count fell, and that is
          the number the long-term case rests on.
        </p>
      </Section>

      <Section id="price" title="What you are paying">
        <Table
          head={[
            "Price (US$)",
            "Market cap $m",
            "Price to stated book",
            "Price to adjusted book",
            "P/E on trailing earnings",
          ]}
          rows={PRICE}
          foot="On 19,947,166 common shares effectively outstanding at 30 September 2026, book value per basic share of $1,349.15, adjusted book of about $1,605 (book plus the company's disclosed $5.1bn excess of fair value over carrying value, divided by the same share count), and trailing earnings attributable to shareholders of $4,256.3M. All mine. Prices are in US dollars, the currency Fairfax reports in. The Canadian dollar figures beside them are TSX closes on the same date: C$2,950.00 on 23 December, which is also the highest close of the past year, and C$2,111.76 on 1 June, the lowest. The C$2,260 against the buyback price is not a traded price but my conversion at 1.3855, the average rate over the nine months, because Fairfax discloses the buyback in US dollars while the shares themselves were bought on the TSX in Canadian dollars."
        />
        <p>
          The 2026 round trip is worth seeing. The stock opened the year at $1,908, fell to $1,529 by 1 June, was
          $1,565 at the end of September, and is $2,055 now, a 34% move off the low with the IDBI announcement and the
          third quarter results in the middle of it. Book value per share rose 7.1% over the same nine months, 8.4%
          adjusted for the $15 dividend. The company itself told shareholders in March that book value per share had
          risen 97.9% since 2021 while the Canadian dollar share price had risen 320.4%, and 2026 has widened that gap
          again.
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
          Fairfax is a genuinely good insurance company that spent a decade being a poor investor and has spent five
          years being a very good one. The underwriting improvement is real and visible: combined ratios under 95%
          every year since 2021, float compounding at 10% a year at a negative cost, and $5,017.5M of operating income
          in nine months against $3,768.9M a year earlier. The capital allocation has been sharp, buying back 5.2% of
          the company in nine months at 1.21x book and taking profits on Poseidon and Eurolife at good prices. The
          swaps on its own stock, struck at $396.59, are one of the better trades in Canadian corporate history.
        </p>
        <p>
          Three things keep me from calling it cheap at $2,055. The earnings level depends on a 5% yield on $51.5bn of
          three-year paper, and the 2016 to 2020 record shows what the same company looks like when that yield is 2%.
          The company committed roughly $7.9bn in October, a fifth of its common equity, to an Indian bank and a
          British pharmacy chain, both equity accounted, both outside insurance, neither generating float, and the
          larger of the two without a signed agreement. And the re-rating has already happened: on the company&apos;s
          own figures the share price has risen more than three times as fast as book value since 2021, and the stock
          now sits within 0.4% of its 52-week high at 1.52x stated book against the 1.21x Fairfax itself was paying
          six months ago.
        </p>
        <p>
          At 1.28x book adjusted for the disclosed $5.1bn, and 9.6x trailing earnings, this is not expensive for the
          quality of what is underneath. It is simply no longer the obvious thing it was at $1,529 in June, when the
          company was buying and the market was not. The price I would want is the one Fairfax paid for itself.
        </p>
      </Section>

      <Section id="sources" title="Sources">
        <SourceList sources={SOURCES} />
        <p className="text-xs">
          Checked against the filings on 23 December 2026. The sources-of-net-earnings table, the balance sheet and
          its disclosed fair values, the float and cost-of-float history, the combined ratios and catastrophe losses,
          premium growth, the fixed income portfolio composition, term to maturity and yield, the share repurchases
          and their average price, the total return swaps on Fairfax shares, the normal course issuer bid, the debt
          issues and their coupons, the excess of fair value over carrying value, and the IDBI, Boots, Eurolife,
          Poseidon, Sleep Number, Andrew Peller and Evergood transactions all tie to the filings listed above. The
          operating-income subtotal, the trailing twelve-month figures, every multiple, the float-per-share and
          goodwill-per-share figures, the five-year and four-year earnings averages, the compound growth in equity,
          the rate sensitivity estimate and the $7.9bn October total are mine. Prices are Yahoo quotes on 23 December
          2026.
        </p>
        <p className="text-xs">Analysis for my own reference, not investment advice.</p>
      </Section>
    </div>
  );
}
