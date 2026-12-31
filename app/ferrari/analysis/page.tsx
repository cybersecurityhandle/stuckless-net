import type { Metadata } from "next";
import Link from "next/link";
import { Section, SourceList, Table } from "@/components/analysis";
import { Movements, Waterfall } from "@/components/bridge";

export const metadata: Metadata = {
  alternates: { canonical: "/ferrari/analysis" },
  title: "Ferrari: 41x earnings for a plan that grows 4% | Stuckless",
  description:
    "A value read of Ferrari (RACE) on its reported figures: fewer cars at higher prices, free cash flow that leaves out the lending arm, capitalised development ahead of amortisation, and a 2030 plan the share price has already passed.",
};

/* Annual figures are from Ferrari N.V.'s 20-F data for 2023 to 2025, as tagged in
 * the SEC's XBRL company facts. Nine-month figures are from the Q3 2026 results
 * release of 3 November 2026, read in a newswire copy. 2030 targets are from the
 * Capital Markets Day release of 9 October 2025. All are IFRS, in euros. Hermès
 * figures are the ones worked out on /hermes/analysis. Arithmetic that is mine
 * rather than the company's is labelled as such. Prices are Yahoo quotes for the
 * Milan line; its last 2026 close in that data is 30 December.
 *
 * Trailing twelve months = FY 2025 less 9M 2025 plus 9M 2026. Market cap uses the
 * Q3 2026 basic weighted average of 175,730 thousand common shares. */

const AS_AT = "Nine months to 30 September 2026; Milan price as at 30 December 2026";

const RATING = [
  ["End of 2023", "305.20", "6.90", "44.2x", "46.6x"],
  ["End of 2024", "412.40", "8.46", "48.7x", "52.9x"],
  ["End of 2025", "318.70", "8.96", "35.6x", "49.2x"],
  ["End of 2026", "388.75", "9.53", "40.8x", "27.7x"],
];

const INCOME = [
  ["Net revenues", "6,677", "7,146", "5,344", "5,682", "7,484"],
  ["Operating profit (EBIT)", "1,888", "2,110", "1,597", "1,716", "2,229"],
  ["EBIT margin", "28.3%", "29.5%", "29.9%", "30.2%", "29.8%"],
  ["Income tax", "(363)", "(464)", "(344)", "(390)", "(510)"],
  ["Effective tax rate", "19.2%", "22.5%", "22.0%", "23.0%", ""],
  ["Net profit, owners' share", "1,522", "1,597", "1,217", "1,305", "1,685"],
  ["Diluted earnings per share (EUR)", "8.46", "8.96", "6.82", "7.39", "9.53"],
];

const PROFIT_BRIDGE = [
  { label: "Operating profit rose", value: 119 },
  { label: "Net financial expense fell", value: 15 },
  { label: "Tax charge higher", value: -46 },
];

const SHIPMENTS = [
  ["EMEA", "4,796", "4,801", "+5", "+38"],
  ["Americas", "3,060", "2,867", "(193)", "+5"],
  ["Mainland China, Hong Kong and Taiwan", "759", "583", "(176)", "(105)"],
  ["Rest of Asia-Pacific", "1,873", "1,919", "+46", "+29"],
  ["Total", "10,488", "10,170", "(318)", "(33)"],
];

const SHIPMENT_MOVES = [
  { label: "Rest of Asia-Pacific", value: 46 },
  { label: "EMEA", value: 5 },
  { label: "Mainland China, Hong Kong and Taiwan", value: -176 },
  { label: "Americas", value: -193 },
];

const FCF_WATERFALL = [
  { label: "Cash from operating activities", total: 2037 },
  { label: "Investments in plant and intangibles", delta: -715 },
  { label: "Free cash flow, whole company", total: 1322 },
  { label: "Add back: outflow at the lending arm", delta: 174 },
  { label: "Industrial free cash flow", total: 1496 },
];

const FCF_MOVES = [
  { label: "Cash from operating activities", value: 207 },
  { label: "Larger lending outflow, excluded", value: 97 },
  { label: "Investments in plant and intangibles", value: -22 },
];

const CASH = [
  ["Cash from operating activities", "2,349", "1,830", "2,037", "2,556"],
  ["Investments in plant and intangibles", "(943)", "(693)", "(715)", "(965)"],
  ["Free cash flow, whole company", "1,406", "1,137", "1,322", "1,591"],
  ["Outflow at the lending arm", "(132)", "(77)", "(174)", "(229)"],
  ["Industrial free cash flow", "1,538", "1,214", "1,496", "1,820"],
];

const RND = [
  ["Development costs capitalised", "326", "352"],
  ["Amortisation of capitalised development", "236", "263"],
  ["Spending not yet charged to profit", "90", "89"],
  ["EBIT as reported", "1,597", "1,716"],
  ["EBIT with all development expensed", "1,507", "1,627"],
];

const PLAN = [
  ["Net revenues, EUR bn", "7.15", "about 7.65", "about 9.0", "4.1%"],
  ["Adjusted EBIT, EUR bn", "2.11", "at least 2.285", "at least 2.75", "4.7%"],
  ["Adjusted diluted earnings per share, EUR", "8.96", "at least 9.85", "at least 11.50", "3.9%"],
  ["Industrial free cash flow, EUR bn", "1.54", "up to 1.65", "about 8.0 over five years", "none"],
];

const VERSUS = [
  ["Share price in 2026", "+22%", "(44%)"],
  ["Multiple of trailing earnings", "40.8x", "27.7x"],
  ["Enterprise value to operating profit, before leases", "30.6x", "17.0x"],
  ["Free cash flow yield", "2.4%", "3.4%"],
  ["Dividend yield", "0.9%", "1.5%"],
  ["Trailing operating margin", "29.8%", "40.9%"],
  ["Growth in nine-month revenue, as reported", "6%", "3%"],
  ["Net cash, before leases, EUR m", "219", "12,926"],
];

const PRICE = [
  ["EUR 492.80 (18 February 2025, the high)", "86,600", "51.7x", "1.9%", "0.7%"],
  ["EUR 388.75 (30 December 2026)", "68,315", "40.8x", "2.4%", "0.9%"],
  ["EUR 318.70 (end of 2025)", "56,005", "33.4x", "2.9%", "1.1%"],
  ["EUR 269.00 (52-week low)", "47,271", "28.2x", "3.5%", "1.3%"],
  ["EUR 235.00 (hypothetical)", "41,297", "24.7x", "4.0%", "1.5%"],
];

const RETURNS = [
  ["0% a year", "(5.6%)", "(2.6%)", "0.7%"],
  ["4% a year", "(1.8%)", "1.3%", "4.8%"],
  ["7% a year", "1.0%", "4.2%", "7.8%"],
  ["10% a year", "3.9%", "7.2%", "10.8%"],
  ["13% a year", "6.7%", "10.1%", "13.8%"],
];

const QUESTIONS = [
  {
    q: "Is the 2030 plan simply too cautious?",
    why: "Probably, to some degree. The targets are mostly floors, and Ferrari said its raised 2025 guidance already passed the profitability goals it had set for 2026. It also raised 2026 guidance again in November. But the plan has to be beaten by a wide margin for this price to work, and a plan that is habitually beaten is not the same as one that is beaten by double.",
  },
  {
    q: "Does the Luce change the picture?",
    why: "Not yet. Management says 2027 deliveries of its first electric car are fully allocated and that the first few cars arrive in the fourth quarter of 2026. It has given no volumes, no regional split and no figure for deposits, and would not say how many buyers are new. Fully allocated is a statement about a number Ferrari chose and did not publish.",
  },
  {
    q: "Is China a problem?",
    why: "It is small. Mainland China, Hong Kong and Taiwan took 583 of 10,170 cars in nine months, or 6%, down 23%. The third quarter was down 42%. Management puts that down to the model changeover. Hermès earns about half its regional profit in Asia-Pacific excluding Japan, so Ferrari is far less exposed to the thing that hurt Hermès.",
  },
  {
    q: "Where does the cash go?",
    why: "Back to shareholders. In 2025 Ferrari paid €530m of dividends and bought back €785m of shares, together 86% of industrial free cash flow. The average share count has fallen 3.0% since 2023. The new programme of about €3.5bn to 2030 is worth 5% of the market capitalisation at this price, or about 1% a year. Buybacks at 41x earnings do not retire many shares.",
  },
];

const SOURCES = [
  {
    label: "Ferrari N.V., annual accounts 2023 to 2025, SEC XBRL company facts",
    url: "https://data.sec.gov/api/xbrl/companyfacts/CIK0001648416.json",
  },
  {
    label: "Ferrari, Q3 2026 results, 3 November 2026 (newswire copy)",
    url: "https://www.stocktitan.net/news/RACE/strong-mix-and-personalizations-sustain-q3-growth-and-further-2026-6a51fjoaj7z3.html",
  },
  {
    label: "Ferrari, Q3 2026 earnings call transcript",
    url: "https://www.fool.com/earnings/call-transcripts/2026/11/03/ferrari-race-q3-2026-earnings-call-transcript/",
  },
  {
    label: "Ferrari, 2025 full-year results, 10 February 2026 (newswire copy)",
    url: "https://www.finviz.com/news/305317/strong-performance-in-2025-sets-the-foundation-for-continued-growth-in-2026",
  },
  {
    label: "Ferrari, Capital Markets Day 2030 targets, 9 October 2025 (newswire copy)",
    url: "https://finviz.com/news/187817/ferrari-capital-markets-day-targeting-new-heights",
  },
  {
    label: "Ferrari, results of the 2026 annual general meeting (newswire copy)",
    url: "https://finviz.com/news/344640/ferrari-announces-voting-results-from-its-annual-general-meeting",
  },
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
        <span className="text-foreground">Ferrari</span>
      </nav>

      <h1 className="mt-4 text-3xl font-bold tracking-tight">Ferrari: 41x earnings for a plan that grows 4%</h1>
      <p className="mt-3 text-muted-foreground">
        A value read of Ferrari (NYSE and Milan: RACE) on its reported figures. The Milan shares rose 22% in 2026, from
        €318.70 to €388.75, while trailing earnings per share rose 6%, from €8.96 to €9.53. The market capitalisation is
        about €68.3bn: 40.8x trailing earnings, 30.6x operating profit, and a 2.4% free cash flow yield on this
        year&apos;s guidance. The business is doing what it said it would. The price needs more than twice that growth.
      </p>
      <p className="mt-2 text-xs text-muted-foreground">{AS_AT}</p>

      <div className="mt-6 flex flex-wrap gap-3 text-sm">
        <Link href="/screener" className="rounded-md border border-border px-3 py-1.5 hover:bg-muted/40">
          Where it sits on the watchlist
        </Link>
        <Link href="/hermes/analysis" className="rounded-md border border-border px-3 py-1.5 hover:bg-muted/40">
          The same exercise on Hermès
        </Link>
      </div>

      <Section id="rating" title="What actually happened">
        <Table
          head={["At", "Price EUR", "Earnings per share EUR", "Ferrari multiple", "Hermès multiple"]}
          rows={RATING}
          foot="Milan closing prices. Diluted earnings per share are Ferrari's own to 2025; the 2026 figure is trailing twelve months and mine, as are the multiples. Hermès multiples are from the Hermès write-up."
        />
        <p>
          For three years Hermès carried the higher multiple. During 2026 the two swapped places: Hermès went from 49x to
          28x and Ferrari from 36x to 41x. Most of Ferrari&apos;s gain in the year was the multiple rather than the
          earnings.
        </p>
        <Table
          head={["EUR millions", "FY 2024", "FY 2025", "9M 2025", "9M 2026", "Trailing twelve months"]}
          rows={INCOME}
          foot="Period figures are Ferrari's own. The trailing column and the full-year tax rates are mine."
        />
        <Movements
          rows={PROFIT_BRIDGE}
          caption="From €1,217m to €1,305m of profit for shareholders, nine months (EUR m)"
          foot="The subtraction is mine. A bar to the right added to shareholders' profit, a bar to the left took away."
        />
        <p>
          Tax is taking back part of the progress. The rate has gone from 19.2% in 2024 to 23.0% in 2026. Earnings per
          share grew 8% in nine months against 7% for net profit, and the difference is the buyback. Ferrari puts EBIT
          growth at 15% at constant currency, on a basis that also strips out hedges. I could not rebuild that figure
          from the release, so I use the reported 7%.
        </p>
      </Section>

      <Section id="mix" title="Fewer cars, dearer cars">
        <Table
          head={["Cars shipped", "9M 2025", "9M 2026", "Change", "Q3 change"]}
          rows={SHIPMENTS}
          foot="Shipments are Ferrari's own."
        />
        <Movements
          rows={SHIPMENT_MOVES}
          unit="Cars"
          caption="Where the 318 fewer cars came from, nine months (cars)"
          foot="The change column of the table above, sorted."
        />
        <p>
          Shipments fell 3.0% while revenue from cars and spare parts rose 5.5%, from €4,522m to €4,771m. Per car shipped
          that is roughly €469,000 against €431,000, up about 9%. The figure includes spare parts, so it is not a selling
          price, but the direction is clear. All of the growth is price, mix and options.
        </p>
        <p>
          That is what pricing power looks like, and it is the case for owning the company. Two parts of it deserve
          care. The company credits the F80, a limited-run car delivered at about 50 a quarter, which will end at some
          point. And personalisation has passed 21% of revenue from cars and spare parts, above the 20% or so management
          guided to. Both carry high margins, and neither has been tested in a bad year at this level.
        </p>
      </Section>

      <Section id="cash" title="The free cash flow leaves out the lending arm">
        <Waterfall
          rows={FCF_WATERFALL}
          caption="From operating cash to the headline, nine months to 30 September 2026 (EUR m)"
          foot="Every figure is Ferrari's own. The bars that start at zero are levels the company states."
        />
        <Table
          head={["EUR millions", "FY 2025", "9M 2025", "9M 2026", "Trailing twelve months"]}
          rows={CASH}
          foot="Nine-month figures are Ferrari's own, with 2025 as re-presented for the timing of withholding taxes. The full-year lending outflow is the gap between the cash flow statement and the industrial figure, and is mine, as is the trailing column."
        />
        <p>
          Ferrari reports free cash flow from industrial activities, which excludes the business that finances
          customers&apos; cars. Those loans absorbed €174m in nine months, against €77m a year earlier. The headline rose
          23%. For the whole company, free cash flow rose 16%.
        </p>
        <Movements
          rows={FCF_MOVES}
          caption="What changed in industrial free cash flow, nine months (EUR m)"
          foot="My subtraction. The three movements add to the €282m rise in the headline. The middle bar is cash that did leave the company."
        />
        <p>
          Separating the two is standard, and loans are assets rather than losses. But the lending supports the
          sales, and shareholders fund part of it.
        </p>
        <p>
          The trailing figure of €1,820m also flatters. Guidance is for up to €1.65bn in 2026, which leaves at most about
          €154m for the fourth quarter. Customer deposits helped too: advances on the balance sheet rose from €554m to
          €775m during 2025, against a €511m rise in industrial free cash flow that year, and the finance chief
          again named the collection of advances as the main working capital support in the third quarter. I use the
          €1.65bn, which is a 2.4% yield. The whole-company trailing figure gives 2.3%.
        </p>
      </Section>

      <Section id="development" title="About 5% of operating profit is development not yet charged">
        <Table
          head={["EUR millions", "9M 2025", "9M 2026"]}
          rows={RND}
          foot="The first two rows and reported EBIT are Ferrari's own. The other two are mine."
        />
        <p>
          Accounting rules require some development spending to be capitalised and charged to profit over the life of the
          model. Ferrari capitalised €352m in nine months and amortised €263m. The €89m gap is 5% of EBIT. Charging it all
          at once would put the shares on about 43x earnings rather than 41x.
        </p>
        <p>
          The gap was the same size a year ago, so it does not flatter the growth rate. It does mean amortisation has
          further to climb, and management expects depreciation and amortisation to keep growing in the fourth quarter as
          new models start production.
        </p>
      </Section>

      <Section id="plan" title="The plan is slower than the price">
        <Table
          head={["", "2025 actual", "2026 guidance", "2030 target", "Growth a year, 2026 to 2030"]}
          rows={PLAN}
          foot="Actuals, guidance and targets are Ferrari's own. Growth rates are mine and run from the 2026 guidance figure to the 2030 target figure. Most are stated as minimums."
        />
        <p>
          At €388.75 the shares are on 33.8x the minimum earnings Ferrari targets for 2030. The cash flow target is the
          more striking one. About €8.0bn over 2026 to 2030, less up to €1.65bn this year, leaves roughly €1.6bn a year
          for the four years after. That is no growth at all. The five-year total is 12% of the market capitalisation.
        </p>
      </Section>

      <Section id="hermes" title="Against Hermès">
        <Table
          head={["", "Ferrari", "Hermès"]}
          rows={VERSUS}
          foot="Hermès figures are from the Hermès write-up. Ferrari's free cash flow is 2026 guidance, before about €24m a year of lease repayments; Hermès's is trailing and after lease repayments. Ferrari's net cash is industrial only and excludes €1,612m of net debt in financial services. Multiples and yields are mine."
        />
        <p>
          Ferrari is growing faster and has less in China. Hermès has a margin 11 points higher, €12.9bn of cash and a
          multiple a third lower. A year ago the market paid 14 more turns of earnings for Hermès. Now it pays 13 more for Ferrari.
          Between the two, at these prices, I would rather own Hermès.
        </p>
      </Section>

      <Section id="price" title="What you are paying, and what it needs">
        <Table
          head={["Price", "Market cap EUR m", "Multiple of trailing earnings", "Free cash flow yield", "Dividend yield"]}
          rows={PRICE}
          foot="On 175,730 thousand shares, the basic average for the third quarter of 2026, trailing diluted earnings of €9.53 a share, €1,650m of free cash flow and the €3.615 dividend paid in 2026. The high and the 52-week low are intraday prices."
        />
        <p>
          This is the annual return over ten years from €388.75, depending on how fast earnings per share grow and what
          multiple the market pays at the end.
        </p>
        <Table
          head={["Earnings growth", "Sold at 20x", "Sold at 28x", "Sold at 40x"]}
          rows={RETURNS}
          foot="My arithmetic, not a forecast. Starts from €9.53 a share and grows the €3.615 dividend with earnings. The growth rate is per share, so buybacks are already inside it. Ignores taxes on the holder."
        />
        <p>
          At the plan&apos;s 4% you earn about 5% a year if the multiple holds at 40x, and about 1% if it falls to where
          Hermès is now. To earn 10% you need either 10% growth for a decade with no change in the multiple, or 13% growth
          with a multiple of 28x. The watchlist screen shows a much higher implied return because it carries forward a
          past earnings growth rate of about 22%. Earnings per share grew 6% in 2025 and 8% in the latest nine months.
        </p>
      </Section>

      <Section id="questions" title="Four questions worth asking">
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
          This is a superb company. It sells fewer cars for more money, has orders reaching into 2028, earns a 30% margin
          and hands most of its cash to shareholders.
        </p>
        <p>
          It is also priced so that being superb is not enough. The buyer pays 41x for single-digit growth and a 2.4%
          yield, a year after the same kind of multiple came off Hermès without anything breaking there. That is the risk
          here: not a bad car or a bad year, but an ordinary one. Around €235, or 25x earnings and a 4% yield, 7% growth
          and an exit at 28x would return about 10% a year.
        </p>
        <p>
          Three things would change that view: earnings growth back in double digits without help from limited-run cars, a
          raised 2030 cash flow target, or a price in the €200s. Full-year results in February 2027 are the first test.
        </p>
      </Section>

      <Section id="sources" title="Sources">
        <SourceList sources={SOURCES} />
        <p className="mt-4">
          Trailing twelve month figures, market capitalisations, multiples, yields, revenue per car, the development
          adjustment, implied fourth-quarter cash flow and the return table are my arithmetic. The nine-month figures
          were read in a newswire copy of the release rather than the filed interim report, and part of the call
          transcript was read in summary.
        </p>
        <p className="mt-4 text-xs">Analysis for my own reference, not investment advice.</p>
      </Section>
    </main>
  );
}
