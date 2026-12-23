import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  alternates: { canonical: "/topicus/analysis" },
  title: "Topicus: the share count, the stake and the hurdle rate | Stuckless",
  description:
    "A value read of Topicus.com (TSXV:TOI) on its own filings: 84.0M listed shares against 129.8M fully diluted, €250.3M of trailing free cash flow available to shareholders, an Asseco stake carried €671M below market, 5% organic growth, and what is left of the business once both Polish stakes are taken out at market.",
};

/* Figures are from Topicus.com's Q3 2026 MD&A and unaudited interim financial
 * statements for the nine months to 30 September 2026, its Q4 2025 MD&A, and
 * Constellation's Q3 2026 MD&A, each cited in its own section. Arithmetic that
 * is mine rather than a company's is labelled. Prices and exchange rates are
 * from Yahoo on 23 December 2026: TOI.V CAD 87.53, CSU.TO CAD 2,745.43,
 * ACP.WA PLN 260.80, SGN.WA PLN 87.20, EUR/CAD 1.5329, EUR/PLN 4.4283,
 * USD/CAD 1.4362. */

const AS_AT = "Trailing twelve months to 30 September 2026; prices as at 23 December 2026";

type Cell = string | number;

function Table({ head, rows, foot }: { head: Cell[]; rows: Cell[][]; foot?: string }) {
  return (
    <div className="mt-4 overflow-x-auto">
      <table className="w-full min-w-[32rem] border-collapse text-sm">
        <thead>
          <tr className="border-b border-border text-left">
            {head.map((h, i) => (
              <th key={i} className={`py-2 pr-4 font-medium ${i === 0 ? "" : "text-right"}`}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-b border-border/50">
              {r.map((c, j) => (
                <td key={j} className={`py-2 pr-4 ${j === 0 ? "" : "text-right tabular-nums"}`}>
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {foot ? <p className="mt-2 text-xs text-muted-foreground">{foot}</p> : null}
    </div>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mt-12 scroll-mt-20">
      <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
      <div className="mt-3 space-y-4 text-sm leading-relaxed text-muted-foreground">{children}</div>
    </section>
  );
}

const UNITS = [
  ["Topicus.com Inc. (the listed company)", "83,998,873", "64.69%"],
  ["Joday Group", "38,148,221", "29.38%"],
  ["IJssel Group", "7,505,771", "5.78%"],
  ["Constellation, directly", "188,953", "0.15%"],
  ["Total Topicus Coop ordinary units", "129,841,818", "100%"],
];

const LADDER = [
  ["Revenue", "1,754.8", "Up 18% in the nine months. Organic growth was 5%."],
  ["Net income", "228.3", "Includes €25.4M of equity-accounted income from Asseco."],
  ["Less non-controlling interests", "(85.9)", "Mostly the 35.31% of Topicus Coop held outside the listed company."],
  ["Net income to Topicus.com shareholders", "142.4", "€1.70 a basic share, CAD 2.60 at today's rate."],
  ["Free cash flow available to shareholders", "250.3", "The company's own measure, already net of the minorities' share."],
  ["Of which the Asseco dividend", "(38.2)", "€59.0M received in Q2 2026, the shareholders' 64.69% of it. My split."],
  ["FCFA2S excluding the Asseco dividend", "212.1", "CAD 3.87 a diluted share. My arithmetic."],
];

const PRICE = [
  ["CAD 87.53 (23 Dec 2026)", "7,414", "7,719", "32.5x", "19.9x", "20.7x"],
  ["CAD 126.35 (a year ago)", "10,702", "11,007", "46.9x", "28.4x", "31.6x"],
  ["CAD 130.25 (52-week high)", "11,033", "11,337", "48.3x", "29.3x", "32.7x"],
  ["CAD 82.67 (52-week low)", "7,002", "7,307", "30.7x", "18.9x", "19.4x"],
];

const PARTS = [
  ["Asseco Poland, 23.14%", "1,131", "19,207,886 shares at PLN 260.80. Carried at €460.3M."],
  ["Sygnity, 72.68%", "326", "16,542,399 shares at PLN 87.20. Consolidated, not marked."],
  ["Net debt, leases and acquisition holdbacks", "(305)", "Debt €479.7M plus leases €89.9M plus holdbacks €77.3M less cash €342.4M."],
  ["Implied value of everything else", "6,262", "The Dutch Topicus business and the TSS group, 158 announced deals since 2016."],
  ["Enterprise value at CAD 87.53", "7,719", "My arithmetic, on 129,841,819 fully diluted shares."],
];

const FAMILY = [
  ["Sygnity", "PLN 87.20", "19.0x", "14.8x", "organic, not separately disclosed"],
  ["Topicus.com", "CAD 87.53", "32.5x", "19.9x", "5%"],
  ["Constellation Software", "CAD 2,745.43", "42.1x", "20.8x", "2%"],
];

const SPEND = [
  ["2023", "131.5", ""],
  ["2024", "135.3", ""],
  ["2025", "336.6", "plus €413.2M for the Asseco shares"],
  ["2026, nine months", "115.5", "against €279.2M in the same months of 2025"],
];

const QUESTIONS = [
  {
    q: "Why did deployment halve while the cash flow grew?",
    why: "Acquisitions took €115.5M in the nine months against €279.2M a year earlier, and €215.0M went to paying down the revolving credit facility instead. Free cash flow available to shareholders rose 19% over the same period. Either the pipeline thinned, or the hurdle rate is being held against a market that got more expensive, or the balance sheet was being tidied after the Asseco purchase. The MD&A does not say which.",
  },
  {
    q: "What is the plan for the Asseco stake?",
    why: "Topicus owns 23.14% and applies the equity method with three-month lag reporting, carrying the holding at cost less the dividend received. The filings disclose a fair value of €963.3M at 30 September against €460.3M carried. A 23% stake in a listed Polish group is neither a controlled operating business nor a passive investment, and nothing in the filings says which direction it is meant to go.",
  },
  {
    q: "What does the Vela relationship cost?",
    why: "GeoSoftware and Geoactive are 60% owned by Topicus and 40% by the Vela Software Group, another Constellation operating group. During the nine months Topicus paid pro-rata dividends of €3.1M and €1.8M to Vela out of those two subsidiaries. The amounts are small. The structure is a reminder that assets move between Constellation's arms on terms the listed minority does not set, which is the same pattern visible one level down at Sygnity.",
  },
  {
    q: "How much of the reported cash can Topicus actually spend?",
    why: "Cash was €342.4M at 30 September, of which Sygnity's balance sheet holds about €63.5M, and Sygnity is 72.68% owned and separately listed in Warsaw. That slice cannot be swept. The conversion is mine, at PLN 281.1M and EUR/PLN 4.4283.",
  },
];

const SOURCES = [
  { label: "Topicus Q3 2026 MD&A", url: "https://cdn.topicusplatform.nl/__/topicuscom/q3-2026/topicus-mda-q326-final.pdf" },
  { label: "Topicus Q3 2026 interim financial statements", url: "https://cdn.topicusplatform.nl/__/topicuscom/q3-2026/topicuscom-fs-q326-final.pdf" },
  { label: "Topicus Q4 2025 MD&A (the FY2025 figures)", url: "https://cdn.topicusplatform.nl/__/topicuscom/q4-2025/topicus-mda-q425-final.pdf" },
  { label: "Constellation Software Q3 2026 MD&A", url: "https://www.csisoftware.com/wp-content/uploads/2026/11/CSI-MDA-Q3-2026-Final.pdf" },
  { label: "Topicus statutory filings", url: "https://topicus.com/investor-relations/statutory-filings" },
  { label: "TSS transaction updates", url: "https://totalspecificsolutions.com/about-us/transaction-updates" },
];

export default function Page() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <nav className="text-sm text-muted-foreground">
        <Link href="/companies" className="hover:text-foreground">
          Companies
        </Link>
        <span className="px-2">/</span>
        <Link href="/topicus" className="hover:text-foreground">
          Topicus
        </Link>
      </nav>

      <h1 className="mt-4 text-3xl font-bold tracking-tight">Topicus: the share count, the stake and the hurdle rate</h1>
      <p className="mt-3 text-muted-foreground">
        A value read of Topicus.com (TSXV:TOI) on its own filings. Three things decide this one and none of them is
        the trailing P/E: there are 129.8 million fully diluted shares against 84.0 million listed, the Asseco stake is
        carried €671M below what the market pays for it, and the business deployed half as much capital in 2026 as in
        2025 while its cash flow grew. The stock is down 31% in a year, which is the first time since the spin-out that
        the price has done the interesting part of the work.
      </p>
      <p className="mt-2 text-xs text-muted-foreground">{AS_AT}</p>

      <div className="mt-6 flex flex-wrap gap-3 text-sm">
        <Link href="/topicus" className="rounded-md border border-border px-3 py-1.5 hover:bg-muted/40">
          Everything Topicus owns
        </Link>
        <Link href="/sygnity/analysis" className="rounded-md border border-border px-3 py-1.5 hover:bg-muted/40">
          Sygnity, valued the same way
        </Link>
        <Link href="/finance?ticker=TOI.V" className="rounded-md border border-border px-3 py-1.5 hover:bg-muted/40">
          Live price and five-factor view
        </Link>
      </div>

      <Section id="shares" title="Start with the share count, because most quotes get it wrong">
        <p>
          Topicus.com Inc. is the listed company, and it does not own the business directly. It owns 64.69% of Topicus
          Coop, which owns the operating companies. The rest of the Coop is held in ordinary units that are
          exchangeable one-for-one into subordinate voting shares, so they are shares in everything but name.
        </p>
        <Table head={["Holder of Topicus Coop ordinary units", "Units", "Share"]} rows={UNITS} foot="Note 19 to the Q3 2026 interim financial statements, at 30 September 2026." />
        <p>
          At 4 November 2026 there were 83,998,873 subordinate voting shares and one super voting share outstanding. The
          MD&amp;A states that if the exchangeable units were converted there would be{" "}
          <span className="font-medium text-foreground">129,841,819</span> shares. That is the number to value the
          company on, and the company itself uses it for diluted per-share figures. Multiply the listed count by the
          share price and you get a market capitalisation of about €4.8bn. Multiply the real count and you get €7.4bn.
          Any screener showing the first number against consolidated revenue or consolidated cash flow is mixing two
          different companies.
        </p>
        <p>
          The other half of the same point: net income of €228.3M in the trailing twelve months is the consolidated
          figure, and only €142.4M of it belongs to the listed shareholders. Pair consolidated earnings with diluted
          shares, or attributable earnings with the listed count, and the answer comes out the same. Pair consolidated
          earnings with the listed count and the company looks a third cheaper than it is.
        </p>
      </Section>

      <Section id="ladder" title="The ladder">
        <Table
          head={["Twelve months to 30 Sep 2026, € millions", "Amount", "Note"]}
          rows={LADDER}
          foot="Revenue, net income, the minority split and FCFA2S are the company's, summed from the Q3 2026 MD&A and the Q4 2025 MD&A. The trailing sums, the Asseco dividend split and the last line are mine. FCFA2S is defined by the company as operating cash flow less lease interest, other interest, lease repayments and equipment purchases, plus interest and dividends received, then net of the minorities' portion."
        />
        <p>
          The gap between €228.3M of net income and €250.3M of free cash flow available to shareholders is smaller than
          at most acquisitive software companies, and the reason is that amortisation of acquired intangibles, €138.4M
          in the nine months alone, is roughly offset by the minorities&apos; claim on the cash. The number worth
          carrying is the €250.3M, because it is struck after the minority deduction and is the measure the company
          manages to.
        </p>
        <p>
          One line in it needs taking out before it is used in a multiple. €59.0M of the twelve months&apos; cash came
          from a dividend paid by Asseco, an equity-accounted holding rather than an operating business. The company
          includes dividends received in FCFA2S, which is legitimate. It also means that if the Asseco stake is valued
          separately at market, as it is further down this page, its dividend cannot stay in the cash flow at the same
          time. Strip the shareholders&apos; 64.69% share of it and the trailing figure is €212.1M.
        </p>
      </Section>

      <Section id="price" title="What you are paying">
        <Table
          head={["Price", "Mkt cap €m", "EV €m", "P/E", "EV/FCFA2S", "Core, ex both stakes"]}
          rows={PRICE}
          foot="Each row applies the same 30 September balance sheet, the same trailing figures and today's exchange rates to a different share price, so the only thing changing is the price. P/E is consolidated net income over the fully diluted count. The last column divides the enterprise value, less both Polish stakes at today's market prices, by FCFA2S excluding the Asseco dividend and Sygnity's own owner earnings. All of it is my arithmetic."
        />
        <p>
          The headline that the screeners carry is about 113x earnings, and it is an artefact. Yahoo is using FY2025
          attributable earnings of €41.8M, or €0.50 a share, which is what remained after a €221.7M non-cash charge in
          Q3 2025. That charge was not an operating event. When Topicus moved its Asseco holding from fair value
          through other comprehensive income onto the equity method, it elected to record the investment at cost, which
          meant reversing the fair-value gains it had already booked. The asset did not fall in value. The accounting
          for it changed, and the income statement took €221.7M for the change.
        </p>
        <p>
          On the trailing twelve months the stock is at 32.5x consolidated earnings and 19.9x enterprise value to free
          cash flow available to shareholders. A year ago those were 46.9x and 28.4x at an unchanged business. The
          de-rating, not the operations, is what happened in 2026.
        </p>
      </Section>

      <Section id="asseco" title="The stake nobody marks">
        <p>
          In January 2025 Topicus bought 8,300,029 Asseco shares, 9.99%, at PLN 85 a share for €168.0M, and because the
          market price was above PLN 85 at the time it booked a €32.8M gain on day one. In February it agreed to buy
          12,318,863 Asseco treasury shares, another 14.84%, with the final regulatory approval arriving in September
          2025. Total outlay on Asseco shares in 2025 was €413.2M. The position is now 19,207,886 shares, 23.14% of
          Asseco, and it is carried under the equity method at cost less the dividend received.
        </p>
        <p>
          Note 5 of the interim statements gives both numbers side by side: a carrying value of €460.3M at 30 September
          2026 and a fair value, at Asseco&apos;s market price that day, of{" "}
          <span className="font-medium text-foreground">€963.3M</span>. Asseco has gone up since. At PLN 260.80 the
          stake is worth about €1,131M, against €413M of cash paid for it less than two years ago. The unrecognised gain
          is about €671M, which is €5.17 a fully diluted share, or CAD 7.92, roughly 9% of the share price, and none of
          it appears in book value or in earnings.
        </p>
        <p>
          Two cautions about treating that as free money. The equity method brings in €25.4M of Asseco&apos;s profit
          over nine months, so some of the value is already in reported earnings, and the €59.0M dividend is already in
          the cash flow. And a 23% holding in a Warsaw-listed company with its own controlling family is not a position
          that can be sold into the market at the screen price. It is still an asset the accounts understate by two
          thirds.
        </p>
      </Section>

      <Section id="parts" title="What is left once both Polish stakes come out">
        <Table head={["At 23 December 2026", "€ millions", "Note"]} rows={PARTS} foot="Market values and the enterprise value are mine, at the exchange rates listed at the top of this page. Sygnity is consolidated in Topicus's accounts rather than marked, so the €326M is what the market pays for Topicus's 72.68% of it, not a figure from the filings." />
        <p>
          So about €1.46bn of the €7.72bn enterprise value, roughly 19%, is two listed Polish holdings, and €6.26bn is
          the Dutch Topicus business plus the TSS group. Against core free cash flow of about €302M, after taking out
          both the Asseco dividend and Sygnity&apos;s own owner earnings, that is{" "}
          <span className="font-medium text-foreground">20.7x</span>. The core is therefore priced a little above the
          headline multiple, because the market is paying less per unit of cash flow for the stakes than for the
          operating business. Sygnity&apos;s stub in particular is on about 12.5x its own owner earnings, which is the
          argument made at more length on the{" "}
          <Link href="/sygnity/analysis" className="underline hover:text-foreground">
            Sygnity page
          </Link>
          .
        </p>
        <p>
          A footnote that connects the two sets of accounts. Sygnity reported PLN 75.9M of net profit for the nine
          months on its own books, about €17.8M at the average rate. Inside Topicus&apos;s accounts the same company
          contributes €13.7M before the 27.32% minority, because Topicus carries its own acquisition intangibles from
          2022 on top. The subsidiary is worth slightly less to the parent&apos;s income statement than to its own.
        </p>
      </Section>

      <Section id="organic" title="Five percent, and what is inside it">
        <p>
          Revenue grew 18% in the nine months and 5% of that was organic, which has been the pattern for nine straight
          quarters: 4%, 5%, 4%, 5%, 3%, 4%, 5%, 4%, 5%. The composition matters more than the total. Maintenance and
          other recurring revenue is €959.2M of the €1,318.0M, 73% of the business, and it grew 7% organically.
          Professional services, €291.9M, shrank 3% organically over the nine months and 5% in the quarter. Licences are
          volatile and small. The durable part is growing and the labour part is not, which is the shape you want from a
          vertical market software group.
        </p>
        <p>
          For scale, Constellation&apos;s own organic growth was 2% in the same quarter, 1% to 2% after adjusting for
          currency, with maintenance organic at 4%. Topicus is growing its recurring base about twice as fast as its
          parent.
        </p>
      </Section>

      <Section id="deployment" title="The hurdle rate, and the year it bought less">
        <p>
          A multiple like this is paid for redeployment, so what the company does with the money is the thesis. The
          MD&amp;A is explicit about the intent: &ldquo;While we could use the FCFA2S to pay dividends or repurchase
          shares, our objective is to invest all of our FCFA2S in acquisitions which meet our hurdle rate.&rdquo; No
          dividend is paid to shareholders.
        </p>
        <Table head={["Cash paid for acquisitions", "€ millions", "Note"]} rows={SPEND} foot="From the year-end MD&As and the Q3 2026 MD&A, including payments for holdbacks on earlier deals." />
        <p>
          In the nine months to September the company spent €115.5M on acquisitions and €215.0M repaying the revolving
          credit facility, against free cash flow available to shareholders of €199.1M and operating cash flow of
          €315.2M. Debt fell from €692.5M to €479.7M. That is a year of deleveraging rather than compounding, and it
          follows a year in which €749.8M went out of the door between acquisitions and Asseco shares. Subsequent to the
          quarter the company committed a further €16.5M across two small healthcare and real estate businesses.
        </p>
        <p>
          There is a benign reading and an unwelcome one, and the filings do not settle it. The benign one is that
          holding the hurdle rate while software assets are expensive is exactly the discipline you are paying for, and
          the revolver is now dry powder again. The unwelcome one is that a group earning roughly €250M a year of
          deployable cash, against 158 announced TSS deals since 2016 at an average size well under €10M, is running
          into the arithmetic that eventually catches every acquirer: the cash grows faster than the pipeline. Sygnity,
          one level down, has already hit it and said so out loud.
        </p>
      </Section>

      <Section id="family" title="Against the family, on one basis">
        <p>
          Comparing trailing P/Es across Constellation, Topicus and Sygnity produces nonsense, because each
          company&apos;s reported earnings are distorted differently: Constellation and Topicus both amortise the
          intangibles they keep buying, and Topicus&apos;s FY2025 also carries the Asseco reversal. Put all three on
          the cash measure the two Canadian companies publish themselves and the picture is much flatter.
        </p>
        <Table
          head={["", "Price", "Trailing P/E", "Price or EV to cash flow", "Organic growth"]}
          rows={FAMILY}
          foot="Trailing twelve months to 30 September 2026 in each case. Constellation and Topicus are on price to FCFA2S as each defines it: CSU at USD 1,912 against USD 91.77 a share, Topicus on enterprise value to FCFA2S. Sygnity has no equivalent disclosure, so it is on enterprise value to the owner earnings computed on its own page. The multiples are mine."
        />
        <p>
          Nineteen to twenty-one times free cash flow for the whole family, against trailing P/Es of 19x, 32x and 42x,
          is the useful version of the comparison. Within that band Topicus grows its recurring revenue faster than
          Constellation does and trades slightly cheaper, which is defensible given it is one region, carries a
          structural minority above it and has an opaque hurdle-rate year behind it. Sygnity is cheapest of the three
          and has the least say over its own capital.
        </p>
      </Section>

      <Section id="owners" title="Who you are in business with">
        <p>
          Constellation holds one super voting share carrying 50.1% of the votes, and about 31.3% of the fully diluted
          equity. The Joday Group holds 29.38% of the Coop and IJssel 5.78%. Control is settled permanently and is not
          up for discussion, which on Constellation&apos;s record is closer to an asset than a liability, but it does
          mean no event will ever be forced from outside.
        </p>
        <p>
          The related-party texture is the same one visible at Sygnity. GeoSoftware and Geoactive are 60/40 with Vela
          Software, another Constellation operating group, and paid Vela €4.9M of pro-rata dividends in the nine months.
          Sygnity bought a German business from its own parent in October. Assets and cash move around inside the group
          on terms set by people who are not the listed minority. None of it has been unfair so far.
        </p>
      </Section>

      <Section id="risks" title="What would break it">
        <ul className="ml-5 list-disc space-y-2">
          <li>
            <span className="font-medium text-foreground">Deployment stays slow.</span> At 5% organic growth, most of
            the return has to come from acquisitions at the hurdle rate. A second year like 2026 turns a compounder
            into a 5% grower with a 20x multiple, and the multiple is the part that moves.
          </li>
          <li>
            <span className="font-medium text-foreground">The professional services drag.</span> €291.9M of revenue
            shrinking 3% to 5% organically is a fifth of the business going backwards, and it is the labour-heavy part,
            so it drags margin as well as growth.
          </li>
          <li>
            <span className="font-medium text-foreground">Asseco is a 23% stake, not a business.</span> It is carried
            at cost, marked nowhere, equity-accounted on a three-month lag, and its value has roughly tripled in under
            two years on a Warsaw re-rating. That cuts both ways.
          </li>
          <li>
            <span className="font-medium text-foreground">The reported cash is not all reachable.</span> About €63.5M
            of the €342.4M sits inside a 72.68%-owned listed Polish subsidiary with its own board and its own
            shareholders.
          </li>
          <li>
            <span className="font-medium text-foreground">Currency.</span> Earnings in euros, Polish zloty and other
            European currencies, a listing in Canadian dollars, and a 31% price fall in a year during which the euro
            weakened against the Canadian dollar from 1.62 to 1.53.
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
          Topicus is a better business than its reported earnings show and a more expensive one than its listed share
          count suggests, and those two errors have been cancelling each other out in most of what gets written about
          it. Corrected, the position at CAD 87.53 is 19.9x enterprise value to free cash flow available to
          shareholders, or 20.7x for the operating core once both Polish stakes are taken out at market, on a business
          with 73% recurring revenue growing 7% organically and net debt of about 1.2 times trailing cash flow. That is
          a reasonable price for the asset. It is not a distressed one, and the 52-week low of CAD 82.67 is only 6%
          below.
        </p>
        <p>
          What makes it interesting rather than merely fair is the €671M of unmarked Asseco gain, worth CAD 7.92 a
          share, and the fact that the stock has fallen 31% in a year while cash flow rose 19%. What makes it risky is
          the thing the filings will not answer: a group that deploys all of its free cash at a hurdle rate spent half
          as much this year as last and paid down debt instead. One year proves nothing. Two would reprice it, because
          at 5% organic growth the acquisitions are the business. Worth owning at this price, and worth watching the
          2026 full-year acquisition line more closely than the revenue line.
        </p>
      </Section>

      <Section id="sources" title="Sources">
        <ul className="ml-5 list-disc space-y-1">
          {SOURCES.map((s) => (
            <li key={s.url}>
              <a href={s.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-foreground">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
        <p className="text-xs">
          Checked against the filings on 23 December 2026. The share and unit counts, the Coop ownership split, revenue
          and its organic breakdown, net income and the minority allocation, FCFA2S, the Asseco purchase history,
          carrying value and disclosed fair value, the €221.7M revaluation, cash, debt, leases, holdbacks, the Vela
          dividends, the Sygnity contribution to group revenue and income, the subsequent-event commitments and the
          capital allocation statement all tie to the Q3 2026 MD&amp;A or the interim financial statements. FY2025
          comparatives are from the Q4 2025 MD&amp;A and Constellation&apos;s figures from its own Q3 2026 MD&amp;A.
          The trailing sums, the enterprise values, every multiple, the sum-of-the-parts, the Asseco and Sygnity market
          values, the currency conversions and the per-share gain on Asseco are my arithmetic. Prices and exchange
          rates are Yahoo quotes on 23 December 2026 and will be stale by the time you read this.
        </p>
        <p className="text-xs">Analysis for my own reference, not investment advice.</p>
      </Section>
    </div>
  );
}
