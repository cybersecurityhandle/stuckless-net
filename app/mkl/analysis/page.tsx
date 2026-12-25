import type { Metadata } from "next";
import Link from "next/link";
import { Section, SourceList, Table } from "@/components/analysis";

export const metadata: Metadata = {
  alternates: { canonical: "/mkl/analysis" },
  title: "Markel Group: the share price is 63% of its own intrinsic value method | Stuckless",
  description:
    "A value read of Markel Group (NYSE:MKL) on its own filings: the intrinsic value calculation Markel publishes, rebuilt and rolled forward to September 2026, a $2.4bn adverse development cover with Enstar, a $205.3m credit provision on a bankrupt capacity provider, and $13.1bn of equities held at 3.17x cost.",
};

/* Figures are from Markel Group Inc.'s Form 10-Q for the quarter ended
 * 30 September 2026, filed 28 October 2026; its Form 10-K for 2025, filed
 * 26 February 2026; and the Forms 8-K filed 8 September, 28 October and
 * 18 November 2026. CIK 1096343, reporting under US GAAP in US dollars.
 * Markel publishes the components of its intrinsic value calculation and the
 * five-year growth rate, not the per-share level; the per-share figures here
 * are mine, built from its components, and are checked against its published
 * growth rates. Other arithmetic that is mine rather than the company's is
 * labelled. Prices are Yahoo quotes on 24 December 2026. */

const AS_AT = "Nine months to 30 September 2026; price as at 24 December 2026";

const IV = [
  ["Adjusted earnings, three-year average", "1,598,177", "1,821,905", "Operating income, add back amortisation and impairment, deduct investment gains, then deduct dividends on equities and interest on cash, all of which the balance sheet half counts separately."],
  ["Earnings valuation at 12x", "19,178,124", "21,862,860", "Markel's stated midpoint multiple. It also publishes 8x and 16x."],
  ["Equity securities", "13,004,312", "13,110,683", "At market, held at a cost of $4,131,183."],
  ["Cash and short-term investments", "5,998,367", "6,370,636", "Excludes restricted cash, as Markel's own table does."],
  ["Senior long-term debt and other debt", "(4,303,811)", "(4,359,807)", "At carrying value. Its fair value is $3,632,000."],
  ["Preferred stock", "0", "0", "Redeemed in full in the second quarter of 2025 for $600.0m."],
  ["Redeemable and other non-controlling interests", "(504,433)", "(504,774)", ""],
  ["Balance sheet valuation", "14,194,435", "14,616,738", ""],
  ["Total valuation at 12x", "33,372,559", "36,479,598", ""],
  ["Shares outstanding", "12,590", "12,250", "Thousands."],
  ["Intrinsic value a share at 12x", "$2,650.72", "$2,978.01", "My division of Markel's own components. The company publishes the growth rate, not this number."],
];

const IV_CHECK = [
  ["8x", "$1,088.42", "$2,142.96", "14.5%", "14.5%"],
  ["12x", "$1,304.93", "$2,650.72", "15.2%", "15.2%"],
  ["16x", "$1,521.44", "$3,158.48", "15.7%", "15.7%"],
];

const LADDER = [
  ["Markel Insurance", "1,166,877", "980,345", "+19%"],
  ["Industrial", "255,862", "263,579", "-3%"],
  ["Financial", "(32,661)", "219,440", "to a loss"],
  ["Consumer and Other", "193,122", "151,283", "+28%"],
  ["Corporate and eliminations", "58,064", "63,237", "-8%"],
  ["Adjusted operating income", "1,641,264", "1,677,884", "-2%"],
  ["Less amortisation of acquired intangibles", "(130,070)", "(142,216)", ""],
  ["Add net investment gains", "159,054", "864,038", "-82%"],
  ["Operating income", "1,670,248", "2,399,706", "-30%"],
  ["Interest expense", "(154,140)", "(155,894)", ""],
  ["Net foreign exchange gains (losses)", "79,041", "(245,263)", ""],
  ["Income tax expense", "(343,904)", "(428,230)", ""],
  ["Non-controlling interests", "(35,440)", "(40,121)", ""],
  ["Net income to shareholders", "1,215,805", "1,530,198", "-21%"],
  ["Other comprehensive income (loss)", "(611,244)", "478,109", ""],
  ["Comprehensive income to shareholders", "604,561", "2,008,307", "-70%"],
];

const UNDERWRITING = [
  ["Earned premiums", "6,151,944", "6,207,809"],
  ["Combined ratio as reported", "92%", "95%"],
  ["Favourable development on prior accident years", "387,100", "356,900"],
  ["That development, in points of the combined ratio", "6.3", "5.7"],
  ["Combined ratio before prior-year development", "98.3%", "100.7%"],
  ["Catastrophe and war losses", "150,600", "56,600"],
  ["Those losses, in points", "2.4", "0.9"],
];

const SEGMENTS = [
  ["Markel Insurance", "9,353", "1,379", "14%", "95%"],
  ["Industrial", "3,928", "343", "12%", ""],
  ["Financial", "737", "327", "16%", ""],
  ["Consumer and Other", "1,383", "175", "12%", ""],
];

const RECORD = [
  ["2021", "10,868", "1,424", "90%", "9%", "6%"],
  ["2022", "13,271", "1,761", "92%", "12%", "3%"],
  ["2023", "14,280", "1,585", "99%", "19%", "6%"],
  ["2024", "14,814", "2,087", "95%", "17%", "9%"],
  ["2025", "15,513", "2,304", "95%", "15%", "16%"],
];

const PRICE = [
  ["$2,200.00 (52-week high)", "26,905", "1.46x", "0.74x", "14.3x"],
  ["$2,149.65 (31 Dec 2025)", "26,289", "1.42x", "0.72x", "13.9x"],
  ["$1,885.89 (24 Dec 2026)", "23,063", "1.25x", "0.63x", "12.2x"],
  ["$1,847.45 (third quarter buyback average)", "22,593", "1.22x", "0.62x", "12.0x"],
  ["$1,712.45 (2026 low, 30 September)", "20,942", "1.13x", "0.58x", "11.1x"],
];

const QUESTIONS = [
  {
    q: "Is a 92% combined ratio an underwriting result or a reserve release?",
    why: "Both, and the proportions matter. The nine months carried $387.1m of favourable development on prior accident years, which is 6.3 points of a 92% combined ratio. Before those releases the figure is 98.3%. The same adjustment on 2025 gives 100.7%, so the improvement of 2.4 points is real and survives the correction. What does not survive is the idea that this is a 92% underwriter. It is a company earning a thin accident-year margin while releasing reserves set in harder years, and it has just paid Enstar to take the tail off the worst of them.",
  },
  {
    q: "What happened in the Financial segment?",
    why: "One capacity provider in Markel's State National fronting business went bankrupt. At the end of 2025 Markel held collateral from that provider in excess of the related recoverables. In the second quarter of 2026 a third-party actuarial study increased the gross and ceded losses on those programs, and the company does not expect to get more collateral against the increase. It booked a $205.3m provision for expected credit losses, which took the allowance on fronting recoverables from $1.5m at the end of 2025 to $206.8m. Fronting earns a few points of fee on premium that passes through; this is what the other side of that trade looks like.",
  },
  {
    q: "What does the Enstar deal actually cost?",
    why: "The headline premium is $2.4bn, but $2.3bn of that is assets moving out against reserves moving out, so the economic price is the $120m risk premium for $1.2bn of cover above the $4.8bn of subject reserves. Markel says the net effect on fourth quarter underwriting results will be immaterial, because the cover lets it hold less prudency in its own best estimate. Read plainly: it will release margin from the retained reserves to pay for the cover, the income statement will show nothing much, and $2.3bn of tail risk on business it no longer writes will belong to somebody else.",
  },
  {
    q: "How much of the share price is the equity portfolio?",
    why: "$13,110,683 thousand of equity securities across 12,249,676 shares is $1,070 a share, or 57% of the $1,885.89 price, held at a cost of $4,131,183 thousand. The portfolio is 3.17x cost and barely trades: $298.6m of purchases in nine months against a $13.1bn book. Buying Markel here is buying that portfolio at market and getting the insurance company, $17.3bn of bonds, and four industrial and consumer businesses earning about $770m a year for the remaining $816 a share.",
  },
  {
    q: "Why did a company with $1.2bn of net income see its book value go nowhere?",
    why: "Total shareholders' equity fell from $18,597,756 thousand to $18,507,308 thousand across the nine months. Net income of $1,215,805 thousand went in, $611,244 thousand of other comprehensive losses came out as rates rose and the bond book marked down, and $685.3m went out in buybacks. The buyback is why book value per share still rose, from $1,473.61 to $1,510.84, a 2.5% gain on flat equity. That is the whole argument for repurchasing below intrinsic value, visible in one line.",
  },
];

const SOURCES = [
  { label: "Markel Group, Form 10-Q, quarter ended 30 September 2026", url: "https://www.sec.gov/Archives/edgar/data/1096343/000109634326000080/mkl-20260930.htm" },
  { label: "Markel Group, Form 10-K for 2025", url: "https://www.sec.gov/Archives/edgar/data/1096343/000109634326000020/mkl-20251231.htm" },
  { label: "Form 8-K, 28 October 2026: adverse development cover with Cavello Bay", url: "https://www.sec.gov/Archives/edgar/data/1096343/000109634326000082/mkl-20261027.htm" },
  { label: "Form 8-K, 18 November 2026: $2.5bn increase to the repurchase authorisation", url: "https://www.sec.gov/Archives/edgar/data/1096343/000109634326000088/mkl-20261118.htm" },
  { label: "Form 8-K, 8 September 2026: chairman succession and co-presidents", url: "https://www.sec.gov/Archives/edgar/data/1096343/000109634326000074/mkl-20260903.htm" },
  { label: "SEC XBRL company facts, CIK 1096343", url: "https://data.sec.gov/api/xbrl/companyfacts/CIK0001096343.json" },
];

export default function Page() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-10 text-sm leading-6 text-muted-foreground">
      <nav className="text-xs text-muted-foreground">
        <Link href="/" className="hover:text-foreground">
          Home
        </Link>
        <span className="px-2">/</span>
        <Link href="/screener" className="hover:text-foreground">
          Watchlist
        </Link>
        <span className="px-2">/</span>
        <span className="text-foreground">Markel</span>
      </nav>

      <h1 className="mt-4 text-3xl font-bold tracking-tight">
        Markel Group: the share price is 63% of its own intrinsic value method
      </h1>
      <p className="mt-3 text-muted-foreground">
        A value read of Markel Group (NYSE:MKL) on its own filings. Markel is unusual in publishing the arithmetic of
        its own intrinsic value estimate: a multiple on three-year average adjusted earnings, plus cash and the equity
        portfolio, minus debt and minority interests. It publishes the inputs and the five-year growth rate but not the
        per-share answer. Doing that division gives $2,978 a share at the company&apos;s midpoint multiple against a
        share price of $1,885.89. Meanwhile the quarter brought a $2.4bn reinsurance deal with Enstar, a $205.3m credit
        provision against a bankrupt counterparty, a $2.5bn increase to the buyback, and the last Markel leaving the
        board. All figures are in US dollars.
      </p>
      <p className="mt-2 text-xs text-muted-foreground">{AS_AT}</p>

      <div className="mt-6 flex flex-wrap gap-3 text-sm">
        <Link href="/screener" className="rounded-md border border-border px-3 py-1.5 hover:bg-muted/40">
          Where it sits on the watchlist
        </Link>
        <Link href="/berkshire/analysis" className="rounded-md border border-border px-3 py-1.5 hover:bg-muted/40">
          The same read on Berkshire
        </Link>
      </div>

      <Section id="shape" title="What Markel is now">
        <p>
          The three-engine description that Markel used for a decade, insurance plus investments plus Ventures, no
          longer matches the filings. From the 2025 annual report the reportable segments are Markel Insurance,
          Industrial, Financial, and Consumer and Other. Markel Ventures as a reporting unit is gone, broken into the
          three non-insurance segments, and the investment result is pushed out of segment profit altogether and shown
          as a separate line. Anyone who has complained for years that Ventures was a black box got what they asked
          for: three segments with their own revenue, profit, organic growth and capital employed.
        </p>
        <p>
          Two large books of business left in the same period. Markel sold the renewal rights to its Global
          Reinsurance division in August 2025 and put the division into run-off; its gross premium in 2025 was $1.0bn.
          And from 1 January 2026 the Hagerty business became a fronting arrangement, so Markel writes it and cedes it
          to Hagerty Re for a fee instead of keeping the risk. Gross premium attributable to Hagerty was $918.1m in the
          nine months, of which $880.5m was ceded. Against those two departures, earned premiums fell only 0.9%, which
          means the business that remains grew enough to replace them.
        </p>
      </Section>

      <Section id="intrinsic" title="Markel's own intrinsic value calculation, rolled forward">
        <p>
          This is the part worth the time. In Item 7 of the 10-K Markel sets out a method for estimating intrinsic
          value per share: take a three-year average of adjusted earnings, apply a multiple with 12x as the midpoint,
          then add cash, short-term investments and the equity portfolio and subtract debt, preferred stock and
          minority interests. It publishes every input and the resulting five-year compound growth rate. It does not
          publish the per-share level. The division is left to the reader, so here it is, for the company&apos;s own
          year-end figures and then for 30 September 2026.
        </p>
        <Table
          head={["Component ($ thousands)", "31 Dec 2025, company figures", "30 Sep 2026, my roll-forward", "Note"]}
          rows={IV}
          foot="The 2025 column is entirely Markel's, taken from the intrinsic value tables in Item 7 of the 2025 10-K. The 2026 column applies the same definitions to the 10-Q: adjusted operating income on a trailing twelve month basis is $2,267,158 (full year 2025 of $2,303,778, less the first nine months of 2025 at $1,677,884, plus the first nine months of 2026 at $1,641,264), from which I deduct $176,745 of dividends on equities and $202,572 of interest on cash and short-term investments on the same basis, giving trailing adjusted earnings of $1,887,841 and a three-year average with 2024 and 2025 of $1,821,905. The totals and the per-share figures are mine."
        />
        <p>
          Before relying on that, it is worth checking that my reconstruction is the same calculation Markel is doing.
          The test is whether the per-share figures reproduce the growth rates the company publishes. They do, at all
          three multiples, to the stated decimal.
        </p>
        <Table
          head={["Multiple", "Intrinsic value a share, 31 Dec 2020", "31 Dec 2025", "Implied five-year CAGR", "CAGR Markel publishes"]}
          rows={IV_CHECK}
          foot="Left two columns are my division of Markel's published components for those dates; the last column is the company's own figure from the 10-K. The match at all three multiples is the reason the September 2026 roll-forward above can be read as Markel's method rather than mine."
        />
        <p>
          On that basis the stock at $1,885.89 is 79% of the conservative 8x figure of $2,383, 63% of the $2,978
          midpoint, and 53% of the 16x figure of $3,573. A year ago the same arithmetic on the company&apos;s year-end
          numbers put the price at 100% of the 8x figure and 81% of the midpoint. The discount widened in 2026 because
          the share price fell 12% while the company&apos;s own measure of value rose about 12%.
        </p>
        <p>
          The method is not above criticism and two objections are worth stating. A 12x multiple on adjusted earnings
          is an assumption, not a measurement, and adjusted earnings add back $185m a year of amortisation and
          impairment that is a real cost of the acquisitions that built the non-insurance segments. And the balance
          sheet half counts the equity portfolio at market while the earnings half counts an insurance business whose
          accident-year margin is thinner than the headline combined ratio suggests. What the method does have is
          consistency: the same formula every year since 2018, published by the company, and therefore a thing that can
          be checked rather than argued about.
        </p>
      </Section>

      <Section id="ladder" title="The earnings ladder for the nine months">
        <Table head={["($ thousands)", "9M 2026", "9M 2025", "Change"]} rows={LADDER} />
        <p>
          The top of that table and the bottom tell opposite stories, which is the usual problem with reading Markel
          from the net income line. Adjusted operating income was almost flat at $1,641,264 against $1,677,884, and
          net income to shareholders fell 21%, entirely because net investment gains collapsed from $864,038 to
          $159,054. In the third quarter alone the investment line swung from a $432,886 gain to a $280,909 loss, which
          is why a quarter with adjusted operating income up 14% reported earnings down 65%. Markel moved the
          investment result out of segment profit for exactly this reason, and the move is the right one.
        </p>
        <p>
          The flat total also hides a large rotation. Markel Insurance earned $1,166,877 against $980,345, up 19%,
          which is the best news in the filing. Consumer and Other was up 28%. Those gains were cancelled by the
          Financial segment going from $219,440 of profit to a $32,661 loss, a swing of $252m, of which $205.3m is a
          single credit provision discussed below. Industrial fell 3% and has now earned less in each of three
          consecutive years, $378m then $365m then $343m, on revenue that rose from $3,729m to $3,928m.
        </p>
        <p>
          One more line deserves attention because it does not appear in earnings at all. Other comprehensive losses of
          $611,244 took accumulated other comprehensive loss from $109,460 to $720,704 as rates rose and the $17.3bn
          bond book marked down. Comprehensive income, which is the honest measure of what a shareholder gained, was
          $604,561 against $2,008,307.
        </p>
      </Section>

      <Section id="underwriting" title="What the combined ratio looks like without the releases">
        <Table head={["Markel Insurance ($ thousands)", "9M 2026", "9M 2025"]} rows={UNDERWRITING} />
        <p>
          The points and the adjusted combined ratios in that table are mine; the earned premiums, the reported
          combined ratios, the development and the catastrophe figures are Markel&apos;s. The improvement from 95% to
          92% is genuine, and it survives the adjustment: before prior-year releases the ratio went from 100.7% to
          98.3%. That is 2.4 points of real progress, driven by a lower attritional loss ratio in international marine
          and energy, and it arrives while the company is also absorbing $150.6m of losses from the Middle East
          conflict against $56.6m of California wildfire losses a year earlier.
        </p>
        <p>
          What the adjustment does rule out is treating 92% as the run rate. A business that needs 6.3 points of
          releases to get from 98.3% to 92% is a business whose current underwriting is close to break-even before
          investment income. Markel Insurance&apos;s return on equity was 14% in 2025 and has averaged 13% over five
          years, which is a perfectly good insurance company, but the return is coming from the float and the
          portfolio more than from the underwriting.
        </p>
      </Section>

      <Section id="enstar" title="The $2.4bn deal with Enstar">
        <p>
          On 27 October five Markel insurance subsidiaries entered an adverse development cover with Cavello Bay
          Reinsurance, a subsidiary of Enstar. It covers $4.8bn of net reserves from the run-off Global Reinsurance
          business and from exited lines in US Wholesale and Specialty and Programs and Solutions: risk-managed
          professional liability, architects and engineers, and others, all 2025 and prior underwriting years. Markel
          retains the first $2.6bn. Enstar takes the next $2.3bn, plus $1.2bn of cover above the $4.8bn. The premium
          is $2.4bn, of which $500m goes to Enstar outright and the rest into a trust for the ceding companies&apos;
          benefit. Markel keeps claims control. Closing is expected in the fourth quarter, subject to regulatory
          approval.
        </p>
        <p>
          Most of that $2.4bn is not a cost. It is assets moving out against reserves moving out. The price of the
          protection is the $120m risk premium for the $1.2bn layer above the subject reserves, which is about 10% of
          the limit and about $9.80 a share. Markel says the net effect on fourth quarter underwriting will be
          immaterial, and explains why in a sentence worth quoting: the cover &quot;reduces the level of prudency
          management requires in its best estimate of ultimate losses&quot;. So margin held back inside the retained
          reserves will be released to offset the premium, the income statement will show close to nothing, and the
          balance sheet will have moved $2.3bn of tail risk to a third party. For anyone who worried about the Global
          Reinsurance run-off, this is the answer, and the fact that it cost roughly $120m to buy says management did
          not think the reserves were badly wrong.
        </p>
        <p>
          The cost that does not show up as a premium is the float. Markel&apos;s insurance float was $18,827m at the
          end of 2025, and the company&apos;s definition subtracts reinsurance recoverables. Recoverables rose from
          $14,616,279 to $17,300,376 across the nine months, and the Enstar transfer will add to that again. Markel is
          buying certainty with the thing it gets paid to hold.
        </p>
      </Section>

      <Section id="statenational" title="The $205.3m that went the other way">
        <p>
          The Financial segment contains State National, which fronts insurance for third-party capacity providers:
          Markel writes the policy, cedes substantially all of it, collects a fee, and takes collateral against the
          recoverable. One of those capacity providers is now in bankruptcy. At 31 December 2025 Markel held collateral
          from it in excess of the related recoverables, and carried an allowance on fronting recoverables of
          $1,454 thousand. In the second quarter of 2026 a third-party actuarial study on the affected programs
          increased both gross and ceded losses, the extra recoverable is not collateralised, and Markel does not
          expect to obtain more collateral. The allowance is now $206,801 thousand.
        </p>
        <p>
          That single provision is the difference between the Financial segment earning $219,440 thousand and losing
          $32,661 thousand, and it is most of the reason the first quarter and the nine months look weak. Markel says
          there were no other material changes in credit exposure in the fronting operations. Taken at face value the
          loss is contained, and it is 63% of what the Financial segment earned in the
          whole of 2025, and 11% of one year of the group&apos;s three-year average adjusted earnings. It is still the clearest statement available of what
          fee income from fronting actually is: a few points of premium in exchange for a credit exposure that is
          fully collateralised until the day it is not.
        </p>
      </Section>

      <Section id="equities" title="The portfolio you are buying at market">
        <p>
          Equity securities were $13,110,683 thousand at 30 September against a cost of $4,131,183 thousand, so the
          book is at 3.17x cost with $8,979,500 thousand of accumulated gains inside it. Spread across 12,249,676
          shares that is $1,070 a share of listed equities, 57% of the $1,885.89 share price. Markel bought $298.6m of
          equities in the nine months, about 2% of the book, which is the behaviour of an owner rather than a manager.
        </p>
        <p>
          Two smaller items sit outside that number. Markel&apos;s stake in Hagerty was carried at $276.9m at the end
          of 2025 under the equity method and was worth $1.0bn at the closing share price, a gap of about $723m, or
          $59 a share, that book value does not contain. Hagerty&apos;s shares are up 17% since, so the gap is wider
          now; that comparison is mine, from market prices, not from the filings. And the $4,359,807 thousand of debt
          on the balance sheet has a fair value of $3,632,000 thousand, $727,807 thousand below carrying, another $59
          a share of value that only shows up if the debt is retired early. Against both, the same balance sheet holds
          $2,835,373 thousand of goodwill and $1,425,582 thousand of intangibles, about $348 a share, so the
          adjustments do not run one way.
        </p>
      </Section>

      <Section id="record" title="Five years, as the company reports them">
        <Table
          head={["Year", "Operating revenues $m", "Adjusted operating income $m", "Combined ratio", "5-yr CAGR in intrinsic value", "5-yr CAGR in share price"]}
          rows={RECORD}
          foot="All six columns are Markel's own, from the key financial metrics table in the 2025 10-K."
        />
        <p>
          The two right-hand columns are the story of the last five years in two lines. Intrinsic value growth
          decelerated from 19% to 15% while the share price growth rate accelerated from 6% to 16%, which is what
          happens when a persistent discount closes. By the end of 2025 the stock had caught up, trading at roughly the
          8x intrinsic value figure. Then 2026 reopened the gap from the other direction.
        </p>
        <Table
          head={["2025 segment", "Operating revenues $m", "Adjusted operating income $m", "Return on capital", "Combined ratio"]}
          rows={SEGMENTS}
          foot="Revenues, income and the combined ratio are Markel's. The return column is mine: for Markel Insurance it is the company's own 14% return on equity; for the other three it is adjusted operating income over the total capital Markel discloses for each segment, being $2,772m for Industrial, $2,012m for Financial and $1,423m for Consumer and Other. On tangible capital the same three earn 23%, 29% and 27%."
        />
      </Section>

      <Section id="capital" title="Buying back stock, with a bigger licence to do it">
        <p>
          Markel repurchased $685.3m of stock in the nine months against $344.0m in the same period of 2025 and
          $429.5m in the whole of 2025. Shares outstanding went from 12,620,512 at the end of 2025 to 12,249,676 at 30
          September and 12,229,365 by 21 October. In the third quarter it bought 166,130 shares at an average of
          $1,847.45, and the monthly detail shows it buying more as the price fell: 30,612 shares at $1,958.69 in
          July, 104,858 at $1,834.79 in August, 30,660 at $1,779.70 in September.
        </p>
        <p>
          Then on 18 November the board added $2.5bn to the authorisation, taking the amount available to about
          $3.1bn. That is 13% of the company at the current price, against a programme that had been running at roughly
          $500m a year. Read next to the intrinsic value arithmetic above, the signal is not subtle. Debt to capital
          was 19% at the end of 2025 and the balance sheet carries $6.4bn of cash and short-term investments, so the
          capacity is there.
        </p>
      </Section>

      <Section id="governance" title="The last Markel leaves the board">
        <p>
          On 3 September Steven A. Markel gave notice that he will not stand for re-election at the 2027 annual
          meeting and will retire as chairman. Thomas S. Gayner, already chief executive, took the chairman&apos;s
          role on 8 September, combining the two jobs. The same announcement named two co-presidents: Simon Wilson,
          who runs Markel Insurance, and Andrew G. Crowley, who runs what used to be Ventures. Both keep their
          operating titles.
        </p>
        <p>
          Two things follow. The family name stays on the door and leaves the boardroom after four decades, which
          removes the informal check that a founding family provides. And the co-president structure is a succession
          race run in public, with the insurance business and the non-insurance businesses each represented by a
          candidate. For a company whose central question is whether the four segments belong under one roof, it is
          worth noticing that the two people next in line each run one half of that question.
        </p>
      </Section>

      <Section id="price" title="What you are paying">
        <Table
          head={["Price", "Market cap $m", "Price to book", "Price to intrinsic value at 12x", "P/E on trailing adjusted earnings"]}
          rows={PRICE}
          foot="On 12,229,365 shares outstanding at 21 October 2026, book value per share of $1,510.84 at 30 September, intrinsic value of $2,978.01 a share at Markel's midpoint multiple, and trailing adjusted earnings of $1,887,841 thousand, which is $154.37 a share. The market cap and the three ratio columns are mine. Prices are Yahoo closes. The 52-week low of $1,704.17 is an intraday figure; the lowest close of 2026 was $1,712.45, on 30 September."
        />
        <p>
          The 2026 path is worth seeing. The stock opened the year at $2,149.65, fell to $1,712.45 on the last day of
          September, and is $1,885.89 now, 12% below where it started and 10% above the low. The turn came with the
          Enstar announcement on 27 October and the buyback increase on 18 November. On the company&apos;s own method
          its value per share rose over the same period, which is the entire reason the page exists.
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
          Markel at $1,885.89 is 1.25x book, 12.2x trailing adjusted earnings, and 63% of what its own published
          method says it is worth. The method reproduces the company&apos;s stated growth rates exactly, so it is not a
          number I invented to reach a conclusion. $1,070 a share of the price is covered by listed equities at market,
          and the insurance business behind the rest earns a 14% return on equity with float of roughly $1,500 a share.
          The quarter removed two genuine worries, putting $2.3bn of run-off tail risk with Enstar for a $120m premium
          and quantifying the fronting credit loss at $205.3m, and the board responded by tripling the money available
          for buybacks.
        </p>
        <p>
          The case against is that the insurance engine is thinner than it looks. A 92% combined ratio is 98.3% before
          prior-year releases, Industrial has earned less in each of three years on higher revenue, the Financial
          segment just demonstrated that fronting fees carry credit risk, and a 12x multiple on adjusted earnings that
          add back $185m a year of amortisation is a choice rather than a fact. Shrink the multiple to 8x and the
          discount narrows from 37% to 21%, which is a reasonable discount for a conglomerate whose capital allocator
          has just taken the chairman&apos;s seat with no family counterweight left on the board.
        </p>
        <p>
          What makes it interesting rather than merely cheap is that the discount is measurable against a formula the
          company publishes and has not changed, and that the company is now buying stock inside it with $3.1bn of
          authorisation. On the 8x figure the stock has gone from 100% of value at the start of the year to 79%, and
          nothing in the nine months explains a 12% fall except the investment line, which is the one line Markel has
          spent two years teaching its shareholders to ignore.
        </p>
      </Section>

      <Section id="sources" title="Sources">
        <SourceList sources={SOURCES} />
        <p className="mt-4">
          Earned premiums, combined ratios, prior-year development, segment revenues and profits, the intrinsic value
          components, the reserve and recoverable balances, the credit loss allowance, the Enstar terms, the buyback
          detail and the governance changes are Markel&apos;s own figures from the filings above. The intrinsic value
          per share at each multiple, the roll-forward of adjusted earnings to a trailing twelve month basis, the
          combined ratios before prior-year development, the per-share conversions, the market capitalisations and the
          returns on segment capital are my arithmetic on those figures. Prices are Yahoo closes on 24 December 2026.
        </p>
        <p className="mt-4 text-xs">Analysis for my own reference, not investment advice.</p>
      </Section>
    </main>
  );
}
