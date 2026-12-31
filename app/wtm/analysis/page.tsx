import type { Metadata } from "next";
import Link from "next/link";
import { Section, SourceList, Table } from "@/components/analysis";

export const metadata: Metadata = {
  alternates: { canonical: "/wtm/analysis" },
  title: "White Mountains: $296.7m into Bamboo, $1.1bn out 23 months later | Stuckless",
  description:
    "A value read of White Mountains Insurance Group (NYSE:WTM) on its own filings: the Bamboo trade, an 83% combined ratio at Ark, 42% of book value sitting in holding company assets, 4.2% of the shares bought back at 93% of book, and a stock at 0.90x book.",
};

/* Figures are from White Mountains Insurance Group, Ltd.'s Form 10-Q for the
 * quarter ended 30 September 2026, filed 5 November 2026, and its Form 10-K
 * for 2025, filed 27 February 2026. CIK 776867, reporting under US GAAP in
 * US dollars. Multi-period equity and share series are from the SEC's XBRL
 * company-facts API for the same CIK. Arithmetic that is mine rather than the
 * company's is labelled. Prices are Yahoo quotes on 30 December 2026. */

const AS_AT = "Nine months to 30 September 2026; price as at 30 December 2026";

const BAMBOO = [
  ["2 January 2024", "Acquired a controlling interest in Bamboo", "(296.7)", "Cash consideration, including $36.0m to retire Bamboo's credit facility and $20.0m of primary capital. 72.8% of basic shares, 63.7% fully diluted."],
  ["5 December 2025", "Sold 77.3% of that interest to CVC funds", "848.0", "Net cash proceeds at closing."],
  ["5 December 2025", "Retained the balance through the Bamboo SPV", "250.0", "Carried at the value ascribed in the transaction, not cash."],
  ["Total value realised", "", "1,098.0", "3.70x the initial consideration in 23 months. My arithmetic."],
  ["Net gain recognised", "", "816.0", "The company's figure: an $849.0m net gain on sale less $33.0m of parent company compensation. About $320 a share."],
];

const SEGMENTS = [
  ["Ark / WM Outrigger", "1,197.6", "22.4%", "502", "Specialty insurance and reinsurance, plus the WM Outrigger collateralised reinsurance vehicles."],
  ["Kudu", "863.9", "16.1%", "362", "Minority stakes in asset and wealth managers, carried at fair value."],
  ["HG Global", "664.2", "12.4%", "278", "Reinsures BAM, the mutual municipal bond insurer."],
  ["Distinguished", "196.0", "3.7%", "82", "A specialty MGA and program administrator, bought 2 September 2025."],
  ["WTM Partners", "192.5", "3.6%", "81", "Non-insurance operating businesses, including Enterprise Solutions, Basesix and Hawkeye Electric."],
  ["Other Operations", "2,238.9", "41.8%", "938", "The holding company: cash, investments, MediaAlpha, the retained Bamboo interest, undeployed capital."],
  ["Total common shareholders' equity", "5,353.1", "100%", "2,243", ""],
];

const ARK = [
  ["Gross written premiums", "2,254", "2,289"],
  ["Net written premiums", "1,466", "1,510"],
  ["Net earned premiums", "1,256", "1,202"],
  ["Combined ratio", "83%", "84%"],
  ["Catastrophe losses, in points", "4", "7"],
  ["Favourable prior year development, in points", "5", "5"],
  ["Combined ratio before prior year development", "88%", "89%"],
];

const RECORD = [
  ["31 Dec 2023", "4,240.5", "about 1,650", ""],
  ["31 Dec 2024", "4,483.7", "1,746", "+6%"],
  ["31 Dec 2025", "5,425.4", "2,188", "+25%"],
  ["30 Sep 2026", "5,353.1", "2,243", "+3%"],
];

const PRICE = [
  ["$2,378.94 (52-week high)", "5,679", "1.06x", ""],
  ["$2,088.39 (2026 buyback average)", "4,985", "0.93x", "What the company itself paid."],
  ["$2,078.03 (31 Dec 2025)", "4,960", "0.93x", ""],
  ["$2,011.01 (30 Dec 2026)", "4,800", "0.90x", ""],
  ["$1,944.90 (52-week low)", "4,642", "0.87x", ""],
];

const QUESTIONS = [
  {
    q: "Is the Bamboo trade repeatable or was it one good break?",
    why: "It is the fourth time. White Mountains sold OneBeacon, then Sirius, then NSM, now Bamboo, each time to a buyer paying a full price for a business it had bought cheaply and scaled. The structure that makes it repeatable is the one on the balance sheet: $2,238.9m of the $5,353.1m of book value, 42% of it, sits in Other Operations as cash, investments and undeployed capital rather than in an operating business. A holding company with $0.8bn of undeployed capital and no obligation to deploy it can wait for the price it wants on both sides. Whether the next one works is a question about the people, and the people have done it four times.",
  },
  {
    q: "What did they do with the money?",
    why: "Three things, in order of size. They bought Distinguished, another specialty MGA, for $224.8m of cash on 2 September 2025, which is the same shape of asset as Bamboo at the same stage. They repurchased 103,827 shares for $217m at an average of $2,088.39, which the company states is 93% of book value per share. And they are sitting on roughly $0.8bn of undeployed capital. Buying a comparable asset, retiring stock below book, and holding cash is the full range of what a capital allocator can do, and they did all three in the same year.",
  },
  {
    q: "Is Ark actually a good underwriter?",
    why: "On this evidence yes, and not marginally. The combined ratio was 83% for the nine months and 75% in the third quarter, with four points of catastrophe losses from the Iran war in the nine months and seven points from the California wildfires in the comparable period of 2025. Strip out the five points of favourable prior year development and it is 88%, against 89% a year earlier on the same adjustment. For comparison, the equivalent figure for Markel Insurance on the page next door is 98.3%. Ark wrote $2,254m of gross premium and kept $1,466m of it, so it is retaining the risk rather than fronting it.",
  },
  {
    q: "Where is book value understated?",
    why: "In two places that the filings let you see. Kudu's stakes in asset managers are carried at fair value, which moves with public comparables rather than with the cash those managers distribute, and the segment produced $61m of net investment income in nine months against an $863.9m carrying value. HG Global's position in BAM is the harder one: BAM is a mutual, so its surplus belongs to its policyholders, and White Mountains's economics run through surplus notes and a reinsurance treaty rather than through equity. The company says its own intrinsic value estimate adjusts book value for exactly these differences, but it publishes the adjustment only in the shareholder letter, not the 10-K, so nothing here quantifies it.",
  },
  {
    q: "What is the case against?",
    why: "Three things. Comprehensive income attributable to common shareholders was $134m for the nine months against $272m a year earlier, so outside the Bamboo gain the business is not compounding quickly. Distinguished has produced a pre-tax loss of $41m across the nine months while its managed premiums grew 14%, which is the usual shape for an MGA being scaled but is a cost today. And MediaAlpha, a 29% stake in a listed company, cost $54m of unrealised losses in the third quarter alone and is now worth $170.9m against $231.2m at the end of 2025, which is a reminder that the holding company account is not all cash.",
  },
];

const SOURCES = [
  { label: "White Mountains, Form 10-Q, quarter ended 30 September 2026", url: "https://www.sec.gov/Archives/edgar/data/776867/000162828026070628/wtm-20260930.htm" },
  { label: "White Mountains, Form 10-K for 2025", url: "https://www.sec.gov/Archives/edgar/data/776867/000162828026012603/wtm-20251231.htm" },
  { label: "SEC XBRL company facts, CIK 776867", url: "https://data.sec.gov/api/xbrl/companyfacts/CIK0000776867.json" },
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
        <span className="text-foreground">White Mountains</span>
      </nav>

      <h1 className="mt-4 text-3xl font-bold tracking-tight">
        White Mountains: $296.7m into Bamboo, $1.1bn out 23 months later
      </h1>
      <p className="mt-3 text-muted-foreground">
        A value read of White Mountains Insurance Group (NYSE:WTM) on its own filings. It bought control of Bamboo, a
        California homeowners MGA, on 2 January 2024 for $296.7m of cash. On 5 December 2025 it sold 77.3% of that
        interest for $848m and kept the rest at a value of $250m, booking a gain of $816m, about $320 a share. That is
        the fourth time it has done this. There are 2,386,823 shares outstanding, book value is $2,243 a share, 42% of
        it is holding company cash and investments rather than an operating business, and the stock is $2,011.
      </p>
      <p className="mt-2 text-xs text-muted-foreground">{AS_AT}</p>

      <div className="mt-6 flex flex-wrap gap-3 text-sm">
        <Link href="/screener" className="rounded-md border border-border px-3 py-1.5 hover:bg-muted/40">
          Where it sits on the watchlist
        </Link>
        <Link href="/mkl/analysis" className="rounded-md border border-border px-3 py-1.5 hover:bg-muted/40">
          The same read on Markel
        </Link>
        <Link href="/berkshire/analysis" className="rounded-md border border-border px-3 py-1.5 hover:bg-muted/40">
          And on Berkshire
        </Link>
      </div>

      <Section id="bamboo" title="The trade">
        <Table head={["Date", "Event", "$m", "Terms"]} rows={BAMBOO} />
        <p>
          Two things make this worth the attention. The first is the speed: 23 months from acquisition to sale, in a
          business White Mountains had to build rather than buy finished. Bamboo writes California homeowners
          insurance through an MGA, a market most carriers were leaving, and the 2024 and 2025 wildfire seasons
          happened in the middle of the holding period. The second is that the buyer was CVC, a private equity firm
          paying a private equity price for a scaled platform. White Mountains has made a business out of being on the
          other side of that trade.
        </p>
        <p>
          It is the fourth time. OneBeacon, Sirius, NSM and now Bamboo were all bought or built cheaply, scaled, and
          sold to someone who wanted the finished article. The $1,098.0m of total value against $296.7m of initial
          consideration is my arithmetic and is a simple multiple, not a return: the $250m retained stake is a
          valuation rather than cash, and Bamboo carried its own debt and retained its own earnings over the period.
          The company&apos;s own figure, the $816m net gain and the roughly $320 a share, is the cleaner statement and
          is in the 10-K.
        </p>
      </Section>

      <Section id="shape" title="Where the book value actually sits">
        <Table
          head={["Segment", "Common shareholders' equity $m", "Share of total", "Per share $", "What it is"]}
          rows={SEGMENTS}
          foot="Segment equity is White Mountains's, from the segment note in the 10-Q at 30 September 2026. The share of total and the per share columns are mine, on 2,386,823 shares outstanding. The company reports book value per share of $2,243 and that figure is theirs."
        />
        <p>
          The last row before the total is the one that matters. $2,238.9m, or $938 a share, is not in an insurance
          company or an MGA or an asset manager. It is in Other Operations: cash, fixed income, the MediaAlpha stake,
          the retained Bamboo interest, and what the company calls undeployed capital, which it puts at roughly $0.8
          billion. On a share price of $2,011, holding company assets alone are 47% of what you pay.
        </p>
        <p>
          That is the structural reason this looks like early Berkshire rather than like an insurer. The operating
          businesses are small enough that any one of them can be sold without breaking the company, the holding
          account is large enough to buy the next one outright, and there are only 2.39 million shares, so a $200m
          decision moves book value per share by $84. Total debt to total capital is 13.0%, so there is no leverage
          doing the work either.
        </p>
      </Section>

      <Section id="ark" title="Ark, which is the part that has to keep working">
        <Table head={["Ark / WM Outrigger ($m except ratios)", "9M 2026", "9M 2025"]} rows={ARK} />
        <p>
          The combined ratios before prior year development are mine, by adding back the development points the
          company discloses. Everything else in that table is Ark&apos;s. An 88% accident-year combined ratio is a
          genuinely good number, and it is being achieved while carrying four points of losses from the war in Iran,
          $52m net of reinsurance and reinstatement premiums across the nine months, with ongoing exposure in the
          specialty and marine and energy lines. Hurricane Isaias made landfall in October and the company does not
          expect its losses to be significant.
        </p>
        <p>
          Gross written premium fell slightly, from $2,289m to $2,254m, while net written premium fell from $1,510m to
          $1,466m and net earned premium rose from $1,202m to $1,256m. A specialty writer holding premium flat in a
          softening market, rather than growing into it, is behaving the way the rest of the company behaves. The
          equity in the segment fell from $1,360.4m to $1,197.6m over the nine months, which, against a profitable nine
          months, implies capital moving out to the holding company rather than losses. That inference is mine; the
          filing states the segment equity, not the reason it fell.
        </p>
      </Section>

      <Section id="rest" title="The other four, briefly">
        <p>
          <span className="font-medium text-foreground">Kudu</span> buys minority stakes in asset and wealth managers
          and holds them at fair value, so its reported revenue swings with public comparables: $(5)m in the third
          quarter against $54m a year earlier, and $127m for the nine months against $139m. The cash underneath is
          steadier, $61m of net investment income across the nine months against $57m, on an $863.9m carrying value.
        </p>
        <p>
          <span className="font-medium text-foreground">HG Global</span> reinsures BAM, the mutual municipal bond
          insurer. It assumed $2,264m of par value in the nine months against $2,208m, and the gross pricing went from
          170 to 208 basis points in the third quarter year on year, which is the clearest sign in the filing that
          municipal bond insurance is getting paid better. The complication is that BAM is a mutual, so White
          Mountains&apos;s economics run through surplus notes and a reinsurance treaty rather than ownership.
        </p>
        <p>
          <span className="font-medium text-foreground">Distinguished</span>, bought for $224.8m in September 2025, is
          the Bamboo replacement: a specialty MGA split into established programs and start-ups. Managed premiums grew
          20% in the quarter and 14% across the nine months, commission and fee revenues were $151m, and it made a
          pre-tax loss of $41m. That combination is normal for an MGA carrying acquisition intangibles while it
          scales, and it is also what Bamboo looked like in 2024.
        </p>
        <p>
          <span className="font-medium text-foreground">WTM Partners</span> is the least Berkshire-like name for the
          most Berkshire-like thing: non-insurance operating businesses, with revenue up from $97m to $243m across the
          nine months on organic growth at Enterprise Solutions and the acquisitions of Basesix and Hawkeye Electric in
          the second quarter. Adjusted EBITDA went from $4m to $19m. Segment equity went from $60.0m to $192.5m, so
          this is where new money is going.
        </p>
      </Section>

      <Section id="buyback" title="Buying its own stock at 93 cents on the dollar">
        <p>
          In the first nine months of 2026 White Mountains repurchased and retired 103,827 common shares for $217m at
          an average price of $2,088.39, which the company states was 93% of its 30 September book value per share.
          That is 4.2% of the shares outstanding at the start of the year, and the count went from 2,479,677 to
          2,386,823, down 3.7% after issuance. In the same nine months of 2025 it bought 5,097 shares for $10m. The
          buyback went up roughly twentyfold in the year it sold Bamboo.
        </p>
        <p>
          Retiring stock below book value at a company whose book value is 42% cash and marketable assets is close to
          arbitrage, and the average price it paid is now the most useful single benchmark on the page. The stock is
          $2,011, which is below the $2,088.39 the company was willing to pay.
        </p>
      </Section>

      <Section id="record" title="The record, such as the filings show">
        <Table
          head={["Date", "Common shareholders' equity $m", "Book value per share $", "Growth including dividends"]}
          rows={RECORD}
          foot="Equity is from the XBRL company facts. The book value per share figures for 2024, 2025 and September 2026, and the growth percentages, are White Mountains's own statements from the 10-K and 10-Q. The 2023 figure is my estimate, derived from the stated 6% growth in 2024, and is marked approximate for that reason."
        />
        <p>
          Three years is not a record, and the honest reading of that table is that 2025 carried the whole period. Book
          value per share grew 6% in 2024, 25% in 2025 with about $320 a share of it from Bamboo, and 3% across the
          first nine months of 2026. Strip Bamboo out and the compounding is unremarkable. The counter-argument is that
          stripping out the asset sales is stripping out the business: this is a company whose stated job is buying and
          selling, and the lumpy years are where the return lives. Both readings are true, which is why the share price
          sits where it does.
        </p>
      </Section>

      <Section id="price" title="What you are paying">
        <Table
          head={["Price", "Market cap $m", "Price to book", "Note"]}
          rows={PRICE}
          foot="On 2,386,823 shares outstanding at 30 September 2026 and the company's stated book value per share of $2,243 at the same date. The market capitalisations and the price to book column are mine. Prices are Yahoo closes; the 52-week high and low are intraday figures."
        />
        <p>
          The stock opened 2026 at $2,078.03, reached $2,376.30 and is $2,011.01 now, down 3.2% on the year while book
          value per share rose 3% in nine months. At 0.90x book, with 42% of that book in holding company cash and
          investments and no meaningful leverage, the market is valuing the five operating businesses at less than the
          carrying value of their equity. The company disagrees, and has spent $217m saying so.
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
          This is the closest thing on the watchlist to Berkshire in 1975, and the resemblance is structural rather
          than aspirational. A small share count, 2.39 million and falling. A holding company account holding 42% of
          book value and $0.8bn of it undeployed. An insurance subsidiary writing at an 88% accident-year combined
          ratio, so the float is free. Four completed cycles of buying something unfinished, scaling it and selling it
          to someone who pays up. And a management team that just retired 4.2% of the shares at 93 cents on the dollar
          of book while doing it.
        </p>
        <p>
          The case against is that the compounding outside the asset sales is slow. Comprehensive income was $134m for
          nine months on $5,353.1m of equity. Distinguished loses money while it scales. Kudu&apos;s marks move with
          markets rather than with cash. MediaAlpha has cost $60m this year. If the next Bamboo does not appear, the
          holder owns a decent insurer and a pile of cash at a 10% discount to its carrying value, which is a fine
          outcome and not a great one.
        </p>
        <p>
          What tips it is the price the company itself paid. $2,088.39 is a number set by people who can see the
          intrinsic value estimate that the 10-K only alludes to, and the stock is below it. Buying alongside a
          capital allocator inside his own discount, with the proceeds of a 3.7x trade still partly unspent, is the
          whole thesis. The thing to watch is where the $0.8bn goes, because that decision, not this quarter&apos;s
          combined ratio, is what the next five years turn on.
        </p>
      </Section>

      <Section id="sources" title="Sources">
        <SourceList sources={SOURCES} />
        <p className="mt-4">
          The Bamboo and Distinguished transaction terms, the segment equity and results, Ark&apos;s premiums,
          combined ratios, catastrophe and development points, the buyback detail and the average price paid, the
          undeployed capital figure, book value per share and its growth rates are White Mountains&apos;s own figures
          from the filings above. The total value realised on Bamboo and its multiple, the combined ratios before
          prior year development, the per share and share-of-total columns in the segment table, the market
          capitalisations, the price to book ratios and the 2023 book value per share estimate are my arithmetic on
          those figures. Prices are Yahoo closes on 30 December 2026.
        </p>
        <p className="mt-4 text-xs">Analysis for my own reference, not investment advice.</p>
      </Section>
    </main>
  );
}
