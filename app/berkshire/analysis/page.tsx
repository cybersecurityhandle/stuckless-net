import type { Metadata } from "next";
import Link from "next/link";
import { Section, SourceList, Table } from "@/components/analysis";

export const metadata: Metadata = {
  alternates: { canonical: "/berkshire/analysis" },
  title: "Berkshire Hathaway: $41bn deployed in Abel's first nine months | Stuckless",
  description:
    "A value read of Berkshire Hathaway (BRK.B) on its own filings: the capital allocation regime that changed on 1 January 2026, the two-column valuation that puts the operating businesses at about 15x after-tax earnings, GEICO's combined ratio going from 82.6% to 90.0% in a catastrophe-free year, and what 1.64x book asks for.",
};

/* Figures are from Berkshire Hathaway's Form 10-Q for the quarter ended
 * 30 September 2026 and its Form 10-K for the year ended 31 December 2025.
 * Trailing sums, per-share figures, multiples and the two-column arithmetic
 * are mine and are labelled. Prices are Yahoo quotes on 23 December 2026. */

const AS_AT = "Balance sheet at 30 September 2026; trailing twelve months to the same date; price as at 23 December 2026";

const DEPLOY = [
  ["Acquisitions of businesses, net of cash", "16,205", "918", "OxyChem on 2 January 2026 for about $9.4bn and Taylor Morrison on 24 July 2026 for about $6.8bn"],
  ["Purchases of equity securities", "41,771", "13,447", ""],
  ["Sales of equity securities", "(30,572)", "(24,046)", ""],
  ["Net purchases (sales) of equity securities", "11,199", "(10,599)", "A net buyer of $11.2bn, against a net seller of $10.6bn a year earlier"],
  ["Acquisitions of treasury stock", "13,757", "0", "Not one share was repurchased in the whole of 2025"],
  ["Total deployed into businesses, stocks and own shares", "41,161", "(9,681)", "My addition of the three lines"],
  ["Capital expenditure", "16,137", "14,725", "Mostly BNSF and BHE, which is where it always is"],
  ["Cash from operations", "33,914", "34,777", ""],
];

const TWOCOLUMN = [
  ["Cash and cash equivalents, insurance and other", "36,034"],
  ["Short-term investments in U.S. Treasury Bills", "336,735"],
  ["Less unsettled Treasury Bill purchases", "(20,489)"],
  ["Cash, railroad, utilities and energy", "4,666"],
  ["Investments in fixed maturity securities", "17,082"],
  ["Investments in equity securities", "335,515"],
  ["Equity method investments (Kraft Heinz and Occidental)", "20,650"],
  ["Total investments", "730,193"],
];

const COLUMNS = [
  ["Investments gross", "$343.08", "$242.34", "14.5x"],
  ["Less insurance and other borrowings of $45,767M", "$321.58", "$263.84", "15.7x"],
  ["Also less deferred tax at 21% on $227,053M of unrealised equity gains", "$299.17", "$286.25", "17.1x"],
];

const LADDER = [
  ["Insurance, underwriting", "6,361", "7,258", "GEICO's combined ratio went from 82.6% to 90.0% in a year with no catastrophes at all"],
  ["Insurance, investment income", "11,544", "12,513", "Falling with short rates, on $230.9bn of insurance cash and bills"],
  ["BNSF", "6,011", "5,476", "Up 13% in the nine months. Revenue per car and volume both up"],
  ["Berkshire Hathaway Energy", "4,308", "3,979", "Reported after a tax benefit of $1,337M in nine months from wind credits"],
  ["Manufacturing, service and retailing", "15,081", "13,647", "Now includes OxyChem and Taylor Morrison"],
  ["Other", "3,929", "1,613", "Currency movements, equity method earnings, corporate interest"],
  ["Operating earnings", "47,234", "44,486", "My sum. This is the number that describes the business"],
  ["Investment gains (losses)", "34,345", "30,737", "Mark to market on the equity portfolio. Not earnings in any useful sense"],
  ["Kraft Heinz and Occidental impairment", "(4,495)", "(8,255)", "A Q4 2025 charge, in the trailing period only"],
  ["Net earnings attributable to Berkshire shareholders", "77,084", "66,968", ""],
];

const PRICE = [
  ["$585.42 (23 Dec 2026)", "1,245,979", "1.64x", "26.4x", "14.5x"],
  ["$596.92 (52-week high)", "1,270,452", "1.67x", "26.9x", "15.1x"],
  ["$501.34 (a year ago)", "1,066,977", "1.40x", "22.6x", "9.4x"],
  ["$464.01 (52-week low)", "987,528", "1.30x", "20.9x", "7.2x"],
];

const GEICO = [
  ["Premiums earned", "33,882", "33,080", "+2.4%"],
  ["Losses and loss adjustment expenses", "25,654", "23,416", "+9.6%"],
  ["Loss ratio", "75.7%", "70.8%", "+4.9 points"],
  ["Underwriting expense ratio", "14.3%", "11.8%", "+2.5 points"],
  ["Combined ratio", "90.0%", "82.6%", "+7.4 points"],
  ["Pre-tax underwriting earnings", "3,392", "5,767", "-41%"],
];

const RECORD = [
  ["2023", "37,350", "58,873", "n/a", "1,441,483"],
  ["2024", "47,437", "41,558", "$451,504", "1,438,223"],
  ["2025", "44,486", "30,737", "$498,824", "1,438,223"],
  ["TTM to Sep 2026", "47,234", "34,345", "$536,590", "1,418,900"],
];

const QUESTIONS = [
  {
    q: "Is $41bn in nine months a change of policy or a change of opportunity?",
    why: "Both readings are available and the filings do not settle it. Buffett stopped repurchasing shares after 2024 and bought none in 2025, while the cash and Treasury bill pile reached about $373bn at December 2025. In Abel's first nine months Berkshire bought two businesses for $16.2bn, turned from a $10.6bn net seller of stocks into an $11.2bn net buyer, and repurchased $13.8bn of its own shares. The repurchase mandate now reads that the Chief Executive Officer may buy when he, after consultation with the Chairman of the Board, believes the price is below intrinsic value, so Buffett has a voice and not a veto. The cleanest fact is the price: the shares retired went at roughly $475 to $495 a B share against $585.42 today, which is both a good outcome and a statement about what the new allocator thinks the thing is worth.",
  },
  {
    q: "What is GEICO doing?",
    why: "Trading margin for growth, visibly. Premiums written rose 0.8% in the nine months with policies in force growing and average premium per policy falling, which is a price cut. Underwriting expenses went from 11.8% of premiums to 14.3%, which is advertising. And the loss ratio rose 4.9 points on claims frequency up two to six percent and bodily injury severity up nine to eleven percent. The result is a 90.0% combined ratio in a year with no catastrophe losses at all, against 82.6% in a year that had $850M of them after tax. Whether that is a sensible land grab or the 2017 problem returning is the most consequential open question in the operating businesses.",
  },
  {
    q: "How much of the earnings is the Treasury bill rate?",
    why: "Insurance investment income was $11,544M after tax in the trailing year against $12,513M in 2025, and the company attributes the decline to lower short-term rates. Berkshire holds about $357bn of cash and Treasury bills. Every percentage point off the front end of the curve is roughly $3.5bn of pre-tax income, about $2.8bn after tax, which is 6% of operating earnings. That exposure is the price of holding the optionality, and it has been running the wrong way through 2026.",
  },
  {
    q: "Does the deferred tax matter?",
    why: "The equity portfolio cost $108,462M and is worth $335,515M, so $227,053M of the position is unrealised gain, and there is a $92,322M line on the balance sheet for income taxes, principally deferred. If the portfolio were liquidated the tax would be roughly $47.7bn at 21%, or $22.40 a B share. It will not be liquidated, so treating the full market value as owner value is defensible for a holder and not for an acquirer. The third row of the two-column table shows what the arithmetic looks like if you insist on charging it.",
  },
];

const SOURCES = [
  { label: "Form 10-Q, quarter ended 30 September 2026", url: "https://www.sec.gov/Archives/edgar/data/1067983/000119312526452412/brka-20260930.htm" },
  { label: "Form 10-K for the year ended 31 December 2025", url: "https://www.sec.gov/Archives/edgar/data/1067983/000119312526083899/brka-20251231.htm" },
  { label: "Quarterly reports on berkshirehathaway.com", url: "https://www.berkshirehathaway.com/reports.html" },
  { label: "Shareholder letters", url: "https://www.berkshirehathaway.com/letters/letters.html" },
  { label: "All Berkshire filings on EDGAR", url: "https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001067983&type=10-&dateb=&owner=include&count=40" },
];

export default function Page() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <nav className="text-sm text-muted-foreground">
        <Link href="/berkshire" className="hover:text-foreground">
          Berkshire
        </Link>
        <span className="px-2">/</span>
        <Link href="/finance?ticker=BRK-B" className="hover:text-foreground">
          BRK.B
        </Link>
      </nav>

      <h1 className="mt-4 text-3xl font-bold tracking-tight">Berkshire Hathaway: $41bn deployed in Abel&apos;s first nine months</h1>
      <p className="mt-3 text-muted-foreground">
        A value read of Berkshire Hathaway (NYSE:BRK.B) on its own filings. Greg Abel became chief executive on 1
        January 2026 and the 10-K says plainly that major capital allocation and investment decisions are his. In the
        nine months that followed, Berkshire bought two businesses for $16.2bn, went from a net seller of stocks to a
        net buyer of $11.2bn, and repurchased $13.8bn of its own shares after buying none at all in 2025. That is the
        most informative thing in the filing, and it is not in the earnings line.
      </p>
      <p className="mt-2 text-xs text-muted-foreground">{AS_AT}</p>

      <div className="mt-6 flex flex-wrap gap-3 text-sm">
        <Link href="/berkshire" className="rounded-md border border-border px-3 py-1.5 hover:bg-muted/40">
          Everything Berkshire owns
        </Link>
        <Link href="/finance?ticker=BRK-B" className="rounded-md border border-border px-3 py-1.5 hover:bg-muted/40">
          Live price and five-factor view
        </Link>
      </div>

      <Section id="allocator" title="The regime changed on 1 January 2026">
        <Table
          head={["Cash flow, $ millions", "9M 2026", "9M 2025", "Note"]}
          rows={DEPLOY}
          foot="From the consolidated statements of cash flows in the 10-Q. The acquisition prices are from Note 2. The net equity purchase line and the total are my arithmetic on the company's figures."
        />
        <p>
          Set the two columns beside each other. In the first nine months of 2025 Berkshire sold $10.6bn more stock
          than it bought, acquired almost nothing, and repurchased no shares, while cash and Treasury bills climbed to
          roughly $373bn by December. In the first nine months of 2026 it did the opposite on all three counts. Cash
          and bills fell $16.2bn, which is almost exactly the cost of OxyChem and Taylor Morrison, because operating
          cash flow covered the stock purchases and the buyback.
        </p>
        <p>
          Berkshire retired 19,323 equivalent Class A shares in those nine months, 1.34% of the count, paying $13,757M
          in cash and adding $14,409M to treasury stock. That works out somewhere between $712,000 and $746,000 an
          equivalent Class A share, which is $475 to $495 a B share. The stock is $585.42. Whatever else is true of the
          new arrangement, the first repurchases under it were made well.
        </p>
        <p>
          The spending did not stop at the quarter end. On 29 October Berkshire closed a $330M purchase of 10 million
          newly issued ordinary shares of{" "}
          <Link href="/bsp/analysis" className="underline hover:text-foreground">
            Bending Spoons
          </Link>
          , the Milan software acquirer that listed on Nasdaq in July, at $33.00 against a market price of $40.36
          today. It is a rounding error against $730bn of assets and it is the sort of position that would not have
          appeared at all in the nine months before this one. The selling side of the same ledger includes{" "}
          <Link href="/dpz/analysis" className="underline hover:text-foreground">
            Domino&apos;s Pizza
          </Link>
          , a position built to 3,350,000 shares, 10.0% of that company, by December 2025 and absent from every 13F
          filed since.
        </p>
      </Section>

      <Section id="twocolumn" title="The two columns">
        <p>
          Buffett&apos;s own way of valuing Berkshire was to look at it in two parts: the investments per share, and
          the earnings of the businesses that are not investments. The method still works and it is still the only
          honest way to put a multiple on this company, because a price-to-earnings ratio built on net earnings is
          built on mark-to-market movements that have nothing to do with a year&apos;s operations.
        </p>
        <Table
          head={["Column one: investments at 30 Sep 2026, $ millions", "Amount"]}
          rows={TWOCOLUMN}
          foot="From the consolidated balance sheet in the 10-Q. The total is mine. Unsettled Treasury Bill purchases are deducted because the same amount sits in liabilities."
        />
        <p>
          That is $730,193M across 1,418,900 equivalent Class A shares, or $514,619 a Class A share and $343.08 a B
          share. Column two is operating earnings excluding insurance investment income, because that income is
          already earned on column one and counting both is counting twice. Trailing operating earnings were $47,234M,
          of which $11,544M was insurance investment income, leaving $35,690M, or $16.77 a B share after tax.
        </p>
        <Table
          head={["Treatment", "Investments per B share", "Residual paid for the businesses", "Multiple of their earnings"]}
          rows={COLUMNS}
          foot="My arithmetic, at $585.42 a B share and on trailing after-tax operating earnings of $16.77 a B share excluding insurance investment income. Each row deducts one more thing from column one."
        />
        <p>
          So the market is paying somewhere between fourteen and eighteen times the after-tax earnings of BNSF, BHE,
          the manufacturing, service and retailing group and the insurance underwriting result, and taking the
          $730bn of investments at face. Fourteen and a half times after tax is a 6.9% earnings yield on those
          businesses, which for a railroad, two regulated utility groups and a collection of industrials is a fair
          price rather than a cheap one. The thing the two-column view makes obvious is that the valuation argument is not about the stock
          portfolio at all.
        </p>
      </Section>

      <Section id="ladder" title="Operating earnings, after tax">
        <Table
          head={["$ millions, after tax and after minority interests", "TTM to Sep 2026", "2025", "Note"]}
          rows={LADDER}
          foot="The components are the company's own disaggregation from the MD&A. The trailing column is built by adding the nine months to 30 September 2026 to the fourth quarter of 2025, derived from the 10-K less the nine months to 30 September 2025, and the operating earnings subtotal is mine."
        />
        <p>
          The composition is worth holding in mind. Manufacturing, service and retailing is now the largest piece at
          $15,081M and is growing, partly by acquisition. BNSF at $6,011M is the best it has looked in years. BHE at
          $4,308M is reported after a large tax benefit from wind production credits, which is real money but is a
          policy that can change. Insurance underwriting at $6,361M is down, and insurance investment income at
          $11,544M is down with short rates. Two of the six lines are shrinking and neither of them is an operating
          business getting worse.
        </p>
      </Section>

      <Section id="price" title="What you are paying">
        <Table
          head={["Price per B share", "Market cap $m", "Price to book", "Price to operating earnings", "Residual / business earnings"]}
          rows={PRICE}
          foot="On 1,418,900 equivalent Class A shares, book value of $761,368M, trailing operating earnings of $47,234M and the two-column residual on investments gross. Each row applies the same trailing figures to a different price. My arithmetic."
        />
        <p>
          A year ago the same balance sheet and roughly the same earnings cost 1.40 times book and the 52-week low was
          1.30 times. Book value per equivalent Class A share has gone from $498,824 at December 2025 to $536,590, up
          7.6% in nine months while 1.34% of the shares were retired, so the business has done its part. The multiple
          has done the rest. At 1.64 times book Berkshire is at the expensive end of anything it has traded at in the
          last decade outside brief spikes.
        </p>
        <p>
          The last column is the one that moves most. At $464 a B share the market was paying about seven times the
          after-tax earnings of the operating businesses, after crediting the investments in full. At $585 it is paying
          fourteen and a half. That is the whole of this year&apos;s return and none of it came from the businesses.
        </p>
      </Section>

      <Section id="geico" title="GEICO gave back seven points">
        <Table head={["Nine months, $ millions", "2026", "2025", "Change"]} rows={GEICO} foot="GEICO's pre-tax underwriting table from the 10-Q MD&A. The combined ratio line is the company's total of losses and expenses to premiums earned." />
        <p>
          This happened in a period with no catastrophe losses whatsoever, against a comparable period that carried
          about $850M of them after tax. So the entire deterioration is the auto book. Claims frequency rose two to six
          percent depending on coverage and bodily injury severity rose nine to eleven percent, average premium per
          policy fell, and the expense ratio rose two and a half points on advertising. Policies in force are growing.
        </p>
        <p>
          A 90% combined ratio is still a good result and still produces float at negative cost, which is the point of
          the exercise. But $2.4bn of pre-tax underwriting earnings went out of the door in nine months, and the
          decision to buy policies with price and advertising is exactly the decision GEICO got wrong once before. The
          filings describe what is happening and do not say why.
        </p>
      </Section>

      <Section id="cash" title="The cash and the float">
        <p>
          Cash and Treasury bills net of unsettled purchases stood at $356,946M at 30 September 2026, down from about
          $373bn at December 2025. Float, which the company defines and discloses, was approximately $178.5bn, up
          $2.1bn in nine months, and its cost was negative in both periods. The insurance businesses alone held
          $585,113M of cash, bills, equities and bonds.
        </p>
        <p>
          The usual framing is that the cash is a problem. It is not quite that. $357bn earning the bill rate is
          roughly $14bn a year of pre-tax income with short rates near 4%, which is not nothing, and the repurchase programme
          is explicitly constrained only by a $30bn floor, so there is nothing structural stopping it being spent. The
          genuine cost is the gap between the bill rate and what Berkshire&apos;s businesses earn on capital, and 2026
          is the first year in three that anything material has been done about it.
        </p>
        <p>
          The equity portfolio is also worth looking at by cost rather than value. It cost $108,462M and is marked at
          $335,515M, and the five largest holdings are 65% of it: Alphabet, American Express, Apple, Bank of America
          and{" "}
          <Link href="/ko/analysis" className="underline hover:text-foreground">
            Coca-Cola
          </Link>
          . Alphabet is the new name there. The cost of the commercial, industrial and other bucket rose $26.4bn in
          nine months, which is most of where the $41.8bn of equity purchases went.
        </p>
      </Section>

      <Section id="record" title="The record">
        <Table
          head={["Year", "Operating earnings $m", "Investment gains $m", "Book value per equivalent A share", "Equivalent A shares"]}
          rows={RECORD}
          foot="Operating earnings are the MD&A disaggregation less investment gains and the Kraft Heinz and Occidental impairments; the subtotals are mine. Book value per share is mine, from shareholders' equity and the share counts in the common stock note. The 2023 book value is not shown because the 10-K in hand reports equity only for 2025 and 2024."
        />
        <p>
          Three things in four lines. Operating earnings have gone sideways since 2024, from $47,437M to $44,486M to
          $47,234M, because the insurance result fell while the operating businesses grew. Investment gains have
          swung between $30bn and $59bn a year and tell you only what the stock market did. And the share count was
          flat for two full years and then fell 1.34% in nine months.
        </p>
      </Section>

      <Section id="risks" title="What would actually hurt">
        <ul className="ml-5 list-disc space-y-3">
          <li>
            <span className="font-medium text-foreground">The multiple.</span> At 1.64 times book and fourteen and a
            half times the operating businesses&apos; after-tax earnings, a return to the 1.30 times of the 52-week low
            is a 21% fall with nothing happening to the business at all. This is the largest risk in the name and it is
            not a business risk.
          </li>
          <li>
            <span className="font-medium text-foreground">GEICO.</span> Seven points of combined ratio in a
            catastrophe-free year, by choice. If frequency and severity keep running ahead of price the underwriting
            line goes to zero, which is about $6.4bn of after-tax earnings.
          </li>
          <li>
            <span className="font-medium text-foreground">Short rates.</span> About $357bn earns the front end. Each
            point off it is roughly $2.8bn after tax, 6% of operating earnings.
          </li>
          <li>
            <span className="font-medium text-foreground">Succession, in the direction nobody discusses.</span> The
            risk is not that Abel is a worse allocator than Buffett. It is that a new chief executive with $357bn and a
            mandate has every incentive to be seen to act. The first year looks disciplined: two businesses bought in
            cash, a buyback executed below today&apos;s price, no equity issuance. Buffett remains Chairman and is 95.
            The real test arrives the first time Berkshire pays up for something.
          </li>
          <li>
            <span className="font-medium text-foreground">The things already written down.</span> Kraft Heinz has
            been impaired, Berkshire&apos;s representatives left its board in May 2025, and the equity method
            accounting now runs a quarter in arrears off public information. Occidental was impaired in the fourth
            quarter of 2025. Neither is large against $1.3 trillion of assets and both are reminders that the
            concentrated positions are not all working.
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
          The interesting thing about Berkshire in 2026 is not the earnings, which went sideways, nor the stock
          portfolio, which went up. It is that the capital allocation stopped being a question of whether and became a
          question of what. For two years Berkshire sold stock, bought nothing and repurchased no shares. In nine
          months it put $41bn to work across three channels and still has $357bn. That is new information about the
          company, available in the cash flow statement, and it reads well.
        </p>
        <p>
          The price is the problem, as it has been on every page here this week. At $585.42 you pay 1.64 times book,
          the high end of a decade, and about fourteen and a half times the after-tax earnings of the operating
          businesses once the investments are credited in full and before any charge for the $47.7bn of deferred tax
          sitting under them. Charge the tax and it is about seventeen times. Those businesses are a railroad, two
          regulated utility groups and a set of industrials, and a 6.9% after-tax earnings yield is a full price for
          that collection even run by people this good.
        </p>
        <p>
          A year ago the same company cost 1.40 times book and seven times the business earnings on the same basis.
          Nothing has deteriorated and nothing has improved enough to explain the move. Somewhere around 1.3 to 1.4
          times book, which is the low $460s to low $500s on these figures, this is an obvious thing to own. At 1.64
          times it is a good company at a price that requires the operating businesses to grow into it.
        </p>
      </Section>

      <Section id="sources" title="Sources">
        <SourceList sources={SOURCES} />
        <p className="text-xs">
          Checked against the filings on 23 December 2026. The balance sheet lines, the cash flow lines, the OxyChem
          and Taylor Morrison acquisitions and their prices, the treasury stock movement and share counts, the earnings
          disaggregation by component, the GEICO underwriting table and its frequency and severity commentary, the
          float figure and its negative cost, the insurance cash and investment summary, the equity portfolio cost and
          fair value and the five largest holdings, the Kraft Heinz and Occidental equity method disclosures, the
          repurchase programme terms and the appointment of Mr Abel as chief executive effective 1 January 2026 all
          tie to the 10-Q or the 10-K. The trailing twelve-month sums, the operating earnings subtotal, every per-share
          figure, the two-column arithmetic, the multiples, the implied repurchase price and the deferred tax estimate
          are mine. Prices are Yahoo quotes on 23 December 2026.
        </p>
        <p className="text-xs">Analysis for my own reference, not investment advice.</p>
      </Section>
    </div>
  );
}
