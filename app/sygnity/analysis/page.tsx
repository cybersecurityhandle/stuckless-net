import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  alternates: { canonical: "/sygnity/analysis" },
  title: "Sygnity: what you pay and what you own | Stuckless",
  description:
    "A value read of Sygnity (WSE:SGN) on its own filings: PLN 443.5M of trailing revenue, PLN 104.5M of statutory profit with no minorities, PLN 281.1M of cash earning 1.9%, and a 72.68% parent that cannot spend it. Owner earnings, a reverse DCF at the company's own 12.2% discount rate, and the related-party ledger.",
};

/* Every figure below comes from Sygnity's own filings: the nine-month report to
 * 30 September 2026, the H1 2026 report, the FY2025 annual report and the
 * company's published "selected financial data 2013-2026" workbook, each cited
 * in its own section. The filings are in Polish; translations are mine.
 * Arithmetic that is mine rather than the company's is labelled. */

const AS_AT =
  "Trailing twelve months to 30 September 2026 (Q4 2025 plus the nine months to 30 September 2026); share price as at 23 December 2026";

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

const LADDER = [
  ["Revenue", "443,513", "The nine months to September were up 38.4%. FY2025 was up 19.5%, and the CEO says almost all of it was organic."],
  ["Gross profit", "214,579", "48.4% of revenue. It was 30.0% in FY2019 and 19.6% in FY2013."],
  ["EBITDA", "136,552", "The company's own trailing figure in its data workbook."],
  ["Depreciation and amortisation", "(17,148)", "About 10,290 of it is amortisation of intangibles recognised on acquisitions (PPA)."],
  ["Operating profit", "119,404", "26.9% of revenue."],
  ["Net finance result and joint venture", "3,409", "Almost all of it interest on bank deposits."],
  ["Profit before tax", "122,813", ""],
  ["Income tax", "(18,265)", "14.9% effective against a 19% statutory rate, from R&D relief and IP Box, already capped by Pillar Two."],
  ["Statutory net profit", "104,548", "PLN 4.59 a share. There are no minority interests: every zloty of it is attributable."],
  ["Add back D&A, less capex (1,450) and lease repayments (4,677)", "11,021", "Capex is 0.3% of revenue and no development costs are capitalised."],
  ["Owner earnings", "115,569", "PLN 5.08 a share. My arithmetic, not a company measure."],
];

const PRICE = [
  ["PLN 87.20 (23 Dec 2026)", "1,985", "1,713", "19.0x", "14.3x", "6.7%"],
  ["PLN 97.90 (52-week high)", "2,228", "1,957", "21.3x", "16.4x", "5.9%"],
  ["PLN 88.40 (a year ago)", "2,012", "1,740", "19.2x", "14.6x", "6.6%"],
  ["PLN 65.60 (52-week low)", "1,493", "1,221", "14.3x", "10.2x", "9.5%"],
  ["PLN 12.00 (TSS tender, Apr 2022)", "273", "—", "—", "—", "—"],
];

const HISTORY = [
  ["FY2013", "480.9", "36.0", "10.3", "213.6", "23.9"],
  ["FY2017", "322.3", "(111.4)", "(123.3)", "34.8", "39.8"],
  ["FY2019", "234.6", "37.4", "15.9", "65.8", "18.5"],
  ["FY2021", "204.1", "61.0", "46.6", "141.6", "24.8"],
  ["FY2022", "211.6", "36.2", "27.0", "169.2", "34.5"],
  ["FY2023 (15 months)", "291.2", "65.2", "49.9", "220.6", "102.9"],
  ["FY2024", "293.2", "81.7", "60.5", "283.6", "131.1"],
  ["FY2025", "350.3", "103.4", "77.3", "363.8", "187.7"],
  ["9M 2026", "336.3", "102.2", "75.9", "440.5", "281.1"],
];

const DCF = [
  ["10.0%", "71", "85", "102", "122"],
  ["11.0%", "65", "77", "92", "109"],
  ["12.2% (the company's own)", "59", "69", "82", "97"],
];

const QUESTIONS = [
  {
    q: "What did TSS Europe pay for g.on, and when?",
    why: "On 2 October 2026 Sygnity's new Dutch subsidiary Tessara Blue bought 100% of g.on experience from TSS Europe, Sygnity's own 72.68% shareholder, for about €7.2M before a post-closing adjustment. The same report says Sygnity had announced its interest in g.on in current reports 40/2022, 25/2023, 9/2024 and 15/2024. So the asset the subsidiary had been chasing since 2022 ended up in the parent's hands and was then sold down to the subsidiary. The parent's own cost is not disclosed, no fairness opinion was published, and the nine-month report's statement that no related-party transactions were on non-market terms covers the period to 30 September, which ends two days before the deal.",
  },
  {
    q: "What is in the PLN 11.1M of purchases from TSS Europe, and how is it priced?",
    why: "Note 28 of the nine-month report shows purchases of services and goods from TSS Europe of 11,058 against 8,284 a year earlier, up 33%, with sales to TSS of 250 the other way. It is much the largest related-party line, it is growing faster than profit, and the notes give no breakdown of what it buys.",
  },
  {
    q: "Why does PLN 281M earn 1.9%?",
    why: "Note 10 gives bank deposit interest of 3,333 for the nine months. On average balances of about 234M that annualises to roughly 1.9% before tax, which is my arithmetic. Polish ten-year government paper yielded above 6% in September 2026. On a 281M balance the gap is worth on the order of PLN 13M a year pre-tax, about an eighth of statutory profit.",
  },
  {
    q: "What happens to the cash if the pipeline stays dry?",
    why: "The CEO's FY2025 letter says that for the second year running the company did not manage to reinvest all of its free cash, and that capital investment came to just under half of the free cash generated in 2025. The response was to widen the search to new foreign markets rather than to distribute. A reserve earmarked for dividends exists and PLN 80.7M of 2025 profit was voted into it in 2026, but no dividend has been declared.",
  },
];

const SOURCES = [
  { label: "Q3 2026 report (nine months to 30 September 2026)", url: "https://www.sygnity.pl/wp-content/uploads/2026/11/SSF-i-JSF-SGN-Q326.pdf" },
  { label: "H1 2026 report", url: "https://www.sygnity.pl/wp-content/uploads/2026/09/SSF-i-JSF-SGN-H126.pdf" },
  { label: "FY2025 annual report (archive: accounts, management report, letter to shareholders)", url: "https://www.sygnity.pl/wp-content/uploads/2026/03/FY2025.7z" },
  { label: "Selected financial data for the group, 2013-2026 (workbook)", url: "https://www.sygnity.pl/wp-content/uploads/2026/11/Wybrane-dane-finansowe-Grupy-SGN-za-lata-2013-2026.xlsx" },
  { label: "Current report 15/2026: the board's 2025 profit distribution proposal", url: "https://www.sygnity.pl/wp-content/uploads/2026/05/RB_15_2026_Wniosek-Zarzadu-dot.-podzialu-zysku-i-opinia-Rady-Nadzorczej.pdf" },
  { label: "Current report 27/2026: the g.on purchase from TSS Europe", url: "https://www.sygnity.pl/wp-content/uploads/2026/10/RB_27_2026_Informacja-nt.-nabycia-udzialow-podmiotu-zagranicznego-przez-spolke-zalezna.pdf" },
  { label: "Board position on the 2022 TSS Europe tender offer (PLN 12.00)", url: "https://www.sygnity.pl/wp-content/uploads/2022/04/Stanowisko-Zarzadu-Sygnity-S.A.-dot.-wezwania-do-zapisywania-si%C4%99-na-sprzeda%C5%BC-akcji-Sygnity-S.A.-og%C5%82oszonego-przez-TSS-Europe-B.V.pdf" },
  { label: "FY2025 results presentation (English)", url: "https://www.sygnity.pl/wp-content/uploads/2026/04/Financial-results-of-the-Sygnity-Group-for-the-financial-year-2025.pdf" },
  { label: "Investor reports", url: "https://www.sygnity.pl/dla-inwestorow/" },
];

export default function Page() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <nav className="text-sm text-muted-foreground">
        <Link href="/companies" className="hover:text-foreground">
          Companies
        </Link>
        <span className="px-2">/</span>
        <Link href="/sygnity" className="hover:text-foreground">
          Sygnity
        </Link>
      </nav>

      <h1 className="mt-4 text-3xl font-bold tracking-tight">Sygnity: what you pay and what you own</h1>
      <p className="mt-3 text-muted-foreground">
        A value read of Sygnity (WSE:SGN) on its own filings. The group earned PLN 104.5M of statutory profit on PLN
        443.5M of revenue in the twelve months to September, every zloty of it attributable to shareholders, with no
        debt and PLN 281.1M of cash. The business is better than the market usually prices in Warsaw. The question is
        what the 72.68% parent does with the money, and how much of that quality is already in the PLN 87.20 share
        price.
      </p>
      <p className="mt-2 text-xs text-muted-foreground">{AS_AT}</p>

      <div className="mt-6 flex flex-wrap gap-3 text-sm">
        <Link href="/sygnity" className="rounded-md border border-border px-3 py-1.5 hover:bg-muted/40">
          Everything Sygnity owns
        </Link>
        <Link href="/topicus" className="rounded-md border border-border px-3 py-1.5 hover:bg-muted/40">
          Topicus, its parent
        </Link>
        <Link href="/finance?ticker=SGN.WA" className="rounded-md border border-border px-3 py-1.5 hover:bg-muted/40">
          Live price and five-factor view
        </Link>
      </div>

      <Section id="ladder" title="The ladder">
        <p>
          Sygnity is the rare case where the ladder from revenue to the shareholder is short. There are no minority
          interests, no partner distributions, no holdco debt and no lease-heavy footprint to argue about. What
          complicates it instead is that two of the last three years of earnings were not comparable: the fiscal year
          used to end on 30 September, FY2023 was a fifteen-month transition period to 31 December 2023, and the
          calendar year has only been the fiscal year since 2024. The trailing figures below stitch Q4 2025 onto the
          nine months to September 2026.
        </p>
        <Table
          head={["Twelve months to 30 Sep 2026, PLN 000", "Amount", "Note"]}
          rows={LADDER.map((r) => [r[0], r[1], r[2]])}
          foot="Revenue, gross profit, EBITDA, D&A, operating profit, pre-tax profit, tax and net profit are the company's, taken from the nine-month report and from its own quarterly workbook for Q4 2025. The trailing sums, the owner-earnings line and the PPA split are mine."
        />
        <p>
          Two things in that table do most of the work. The first is that statutory profit and cash profit sit close
          together: capex is PLN 1.5M on PLN 443.5M of revenue, no development spend is capitalised at all (the cash
          flow statement carries a line for it and it reads zero), and the only reason owner earnings exceed statutory
          profit is the PLN 10.3M of amortisation on intangibles booked when subsidiaries were bought. Whether that
          add-back is real depends on whether purchased customer relationships decay. Here the honest answer is that it
          barely matters: the group spent PLN 34.3M on acquisitions in 2024 and PLN 35.7M in 2025, roughly three times
          the amortisation charge, so if you add the charge back you should also treat the deal spend as a cost of
          staying in business. Lead with the statutory PLN 104.5M.
        </p>
        <p>
          The second is what is <span className="italic">not</span> in it. Operating cash flow for the nine months was
          PLN 108.1M, but PLN 44.5M of that came from a swing in deferred revenue and customer prepayments, which rose
          from PLN 41.3M to PLN 85.8M. That is cash collected ahead of work, not profit, and it can run the other way.
          It is excluded from owner earnings above and belongs in the mental note that Q4 is the seasonally heavy
          quarter in a business selling to Polish public tenders.
        </p>
      </Section>

      <Section id="price" title="What you are paying">
        <Table
          head={["Price", "Mkt cap PLN m", "EV PLN m", "P/E (TTM)", "EV/EBIT", "Owner-earnings yield on EV"]}
          rows={PRICE}
          foot="Each row applies the same 30 September balance sheet and the same trailing earnings to a different share price. On 22,759,947 shares, of which 3,283 are held in treasury. Net cash of PLN 271.6M is cash and deposits of 281.1M at 30 September less 9.5M of leases and bonds; it is before the roughly €7.2M paid for g.on on 2 October. The multiples and the enterprise values are mine."
        />
        <p>
          A note on the screener, because this page contradicts it. The{" "}
          <Link href="/screener" className="underline hover:text-foreground">
            watchlist
          </Link>{" "}
          shows Sygnity on about 26x earnings, because Yahoo&apos;s trailing EPS is still FY2025&apos;s PLN 3.40. The
          trailing twelve months to September is PLN 4.59 a share, which is 19.0x. Both are right about their own
          period; the gap is the eight months of growth that the data vendor has not caught up with.
        </p>
        <p>
          Strip the cash out and the operating business is on 14.3x EBIT and about 17x its own after-tax earnings,
          since roughly PLN 3.6M of the trailing net profit is after-tax interest on the deposits rather than anything
          the software did. For a debt-free business compounding revenue at 19% to 38% a year with a 27% operating
          margin, that is not expensive. It is also not, on its face, the kind of discount that makes the decision
          obvious, and the next sections are about what sits behind both of those statements.
        </p>
      </Section>

      <Section id="quality" title="Why this is a better business than the sector multiple suggests">
        <p>
          The clearest tell is the capital employed. At 30 September equity was PLN 440.5M, of which PLN 281.1M was
          cash, PLN 163.3M goodwill and PLN 66.1M other intangibles. Subtract all three and the operating business runs
          on <span className="font-medium text-foreground">minus PLN 70.0M</span> of tangible equity: the PLN 85.8M of
          customer prepayments more than funds the receivables and the work in progress. Growth consumes no capital, so
          the return on incremental invested capital is not a number you can compute, which is the arithmetic signature
          of the software businesses Constellation buys. That calculation is mine; the components are from the balance
          sheet.
        </p>
        <p>
          The margin history is the other tell, and it is worth seeing against the wreckage it came out of.
        </p>
        <Table
          head={["Fiscal year", "Revenue", "EBITDA", "Net profit", "Equity", "Cash"]}
          rows={HISTORY}
          foot="PLN m, from the company's published 2013-2026 workbook. Years to 2022 end on 30 September, FY2023 is the fifteen-month transition period to 31 December 2023, and from FY2024 the fiscal year is the calendar year. FY2026 figures are the nine months to September; equity and cash are balances at that date."
        />
        <p>
          Gross margin went from 19.6% in FY2013 to 30.0% in FY2019, 40.3% in FY2024, 46.5% in FY2025 and 47.8% in the
          nine months to September 2026. Operating margin went from 12.5% in FY2019 to 25.5% in FY2025. Revenue is
          barely above where it stood in FY2016 while profit has gone from a PLN 123.3M loss in FY2017 to a PLN 77.3M
          profit in FY2025. The company threw away about PLN 150M of hardware resale and low-margin integration work
          and kept the products. FY2025 revenue of PLN
          350.3M came from 875 separate projects, against 582 in FY2024, split 37% public sector, 28% banking and
          finance, 21% utilities, 7% retail and 7% other. There is no single contract holding the number up.
        </p>
        <p>
          Headcount at the end of 2025 was 876, so revenue per employee is about PLN 400k and operating profit per
          employee a little over PLN 100k, which for a Polish IT services firm is product economics rather than
          body-shop economics. Service and maintenance revenue grew 43% in the nine months, to PLN 147.1M, and revenue
          recognised over time nearly tripled to PLN 101.7M. The qualifier is that 70% of revenue is still recognised
          at a point in time, which is milestone-based implementation work, not subscription.
        </p>
        <p>
          The company&apos;s own view of its future is on file, in the goodwill impairment test: a 12.2% discount rate,
          1.0% terminal growth, and operating margins of 24.4% to 25.7% in 2026 and 2027 rising to 26.7% to 28.0% in
          2028 to 2030. The test was last performed at 31 December 2025 and was not redone at 30 September 2026,
          because management saw no indication that would change the answer.
        </p>
      </Section>

      <Section id="cash" title="The cash is the whole argument">
        <p>
          PLN 281.1M of cash is PLN 12.35 a share and about 14% of the market capitalisation, against total debt of PLN
          0.1M of legacy bonds and PLN 9.4M of leases. The balance has gone 34.5, 102.9, 131.1, 187.7, 281.1 over four
          years. No dividend has been paid. The board&apos;s 2026 resolution routed the parent company&apos;s PLN
          90.69M of 2025 profit into two reserves, PLN 80.69M to one earmarked for dividends, interim dividends or
          investment and PLN 10.0M to one for buying back shares, and the stated dividend policy is that the company
          intends to reinvest free cash in the shares of IT companies.
        </p>
        <p>
          The problem is in the CEO&apos;s own letter with the FY2025 report, and he states it plainly: for the second
          year running the company did not manage to reinvest all of its free cash, and capital investment came to just
          under half of the free cash generated in 2025. The remedy announced was to extend the acquisition search to
          new foreign markets, which is what the Lithuanian, Latvian and now German subsidiaries are. Meanwhile the
          idle balance earns about 1.9% before tax, on my arithmetic from the interest income note, at a time when
          Polish government ten-year paper yielded above 6%. On PLN 281M the gap is worth roughly PLN 13M a year
          pre-tax, about an eighth of statutory profit, and it is a cost that compounds in reverse against Polish
          inflation.
        </p>
        <p>
          The buyback is not an offset. Between 19 February and 10 April 2026 the company bought 90,806 shares for
          about PLN 6.4M, an average near PLN 70.5, and then delivered 56,266 of them to management in May under the
          2024-2028 incentive plan. Treasury holdings are 3,283 shares, 0.01% of the capital. The share-based payment
          charge for the nine months was PLN 7.7M, more than the cash spent buying the shares, and the plan permits
          settlement with newly issued shares or subscription warrants as well as with repurchased ones, for up to 149
          participants. So the buyback funds compensation rather than shrinking the count, and the count can still go
          up.
        </p>
      </Section>

      <Section id="parent" title="Who you are in business with">
        <p>
          TSS Europe B.V. holds 16,542,399 shares, 72.68%. Barca Global Master Fund holds 9.01%. Everything else, 18.31%,
          is the float. Topicus.com consolidates Sygnity and Constellation Software is the ultimate parent, which is the
          reason the margin line looks the way it does and also the reason the capital allocation is not a Warsaw
          decision.
        </p>
        <p>
          It is worth remembering what control cost. TSS Europe&apos;s tender in April 2022 was at{" "}
          <span className="font-medium text-foreground">PLN 12.00</span> a share, against a three-month volume-weighted
          average of PLN 9.42 and a six-month average of PLN 9.13, and the board called it within the range of fair. At
          that price the whole company was worth PLN 273M. Today the cash alone is PLN 281M, the stock is PLN 87.20, and
          net cash per share of PLN 11.93 is roughly what the parent paid for the entire equity four and a half years
          ago. Anyone buying today is paying seven times what the controlling shareholder paid, which is not an argument
          against the price but is the right frame for judging whose compounding this has been.
        </p>
        <p>
          Three related-party facts belong next to that. The parent charges the subsidiary: purchases of services and
          goods from TSS Europe were PLN 11.1M in the nine months against PLN 8.3M a year earlier, up 33%, with PLN
          0.25M going the other way, and the notes do not say what the money buys. The parent sells assets to the
          subsidiary: g.on experience came from TSS Europe itself on 2 October 2026 for about €7.2M, an asset Sygnity
          had named as a target in four current reports between 2022 and 2024. And the parent is the only party that can
          decide how the PLN 281M gets used. None of this is improper, and Constellation&apos;s record is that minority
          holders of its subsidiaries have generally done well. It does mean the valuation question is not only what the
          business earns but what share of it a 27% float ever sees as cash.
        </p>
        <p>
          One structural comfort: Polish law puts the compulsory squeeze-out threshold at 95% of votes, so at 72.68%
          the parent cannot force out the minority, and Barca&apos;s 9.01% makes assembling 95% in the market awkward.
          A buyer also has to pay at least the statutory minimum price based on market averages, which at this level of
          earnings is a different problem from 2022.
        </p>
      </Section>

      <Section id="dcf" title="What the price implies">
        <p>
          Take the company&apos;s own 12.2% discount rate from its impairment test, grow owner earnings of PLN 115.6M
          for five years and capitalise them at 2% thereafter. The table is value per share in zloty, including net
          cash, at three discount rates and four growth rates. All of it is my arithmetic.
        </p>
        <Table
          head={["Discount rate", "0% for 5 yrs", "5%", "10%", "15%"]}
          rows={DCF}
          foot="Owner earnings of PLN 115.6M growing at the stated rate for five years, then 2% in perpetuity, plus PLN 271.6M of net cash, over 22,759,947 shares."
        />
        <p>
          Read backwards from PLN 87.20, the price asks for about 11.9% owner-earnings growth a year for five years at
          the company&apos;s 12.2% rate, 8.6% at 11%, and 5.6% at 10%. On statutory earnings rather than owner earnings
          those become 14.5%, 11.1% and 8.0%. Against a business that just grew pre-tax profit 53% in nine months, on
          margins its own impairment model expects to keep rising, those are not heroic assumptions. They are also not
          a margin of safety. At PLN 87.20 you are paying a fair price for continued execution. The discount only
          appears lower down: the 52-week low of PLN 65.60 put the operating business at 10.2x EBIT.
        </p>
      </Section>

      <Section id="family" title="Against the rest of the family">
        <p>
          The screener shows Topicus at about 113x trailing earnings and Constellation at about 87x against
          Sygnity&apos;s 26x, and that comparison gets quoted a lot. Very little of it is real. Both of those figures
          use a reported EPS that is distorted twice over: the parents amortise the intangibles they keep buying, and
          Topicus&apos;s 2025 earnings also absorbed a €221.7M non-cash charge for reclassifying its Asseco stake. On
          the actual twelve months to September the trailing ratios are 32x for Topicus and 42x for Constellation,
          against 19x here.
        </p>
        <p>
          Both Canadian companies publish their own cash measure, free cash flow available to shareholders, which is
          operating cash flow after leases and equipment and net of minorities, so no earnings add-back is needed to
          compare them. On the twelve months to September, Constellation is at about 20.8x that measure and Topicus at
          about 19.9x on enterprise value. Sygnity, on the owner earnings in the ladder above, is at 14.8x. That is the
          real ladder: fifteen, twenty, twenty-one, against trailing price-earnings ratios of 19x, 32x and 42x. The
          figures are worked through on the{" "}
          <Link href="/topicus/analysis" className="underline hover:text-foreground">
            Topicus page
          </Link>
          . Sygnity is genuinely the cheapest of the three, by about a quarter rather than by a factor of four, and
          three things explain that quarter.
        </p>
        <p className="font-medium text-foreground">Somewhere to put the money</p>
        <p>
          Constellation&apos;s multiple is paid for its ability to place a billion dollars a year into vertical
          software at its own hurdle rates, and to do it again the next year. That is what a reinvestment multiple is:
          a claim that a retained dollar comes back as more than a dollar. Sygnity&apos;s retained zloty earns 1.9% in
          a deposit account. Its chief executive has now written twice that he could not find enough to buy, and by his
          own account the company placed just under half of 2025&apos;s free cash. Deal spend has run at roughly PLN
          35M a year against free cash above PLN 100M, in tickets between €2.7M and €7.2M. Until that changes this is
          an operating business that happens to generate cash, and those get priced on what they earn.
        </p>
        <p className="font-medium text-foreground">The discount rate</p>
        <p>
          Management discounts its own cash flows at 12.2%. A Canadian acquirer discounts at something nearer 9%.
          Capitalised in perpetuity on the same growth those two rates are worth 9.8x and 14.3x, so about four and a
          half turns of the gap is the zloty and nothing else. That calculation is mine; the 12.2% is the
          company&apos;s own, from its impairment test.
        </p>
        <p className="font-medium text-foreground">What the revenue does when nobody is selling</p>
        <p>
          Constellation&apos;s maintenance base renews. Seventy percent of Sygnity&apos;s revenue is recognised at a
          point in time, much of it implementation work won in public tenders that have to be won again, and a good
          part of the last two years came from regulatory programmes that land once: the EBA reporting packages, DPM
          2.0, TARGET, Elixir in XML, the goAML changes, the CSIRE energy market integration. That revenue is worth
          having. It is not worth the multiple of revenue that renews itself.
        </p>
        <p>
          The useful comparison is next door rather than in Toronto. Asseco Poland trades at about 17.4x, on earnings
          already attributable to its own shareholders rather than consolidated. Sygnity at 19x is a small premium to
          that, and it earns the premium on margin, on net cash and on growth. Measured against the company it actually
          resembles, Sygnity is priced about where it should be, and nothing in the parents&apos; multiples argues for
          paying more.
        </p>
      </Section>

      <Section id="risks" title="What would break it">
        <ul className="ml-5 list-disc space-y-2">
          <li>
            <span className="font-medium text-foreground">Polish state budgets.</span> Public sector is 37% of revenue
            and utilities another 21%, much of the latter being state-controlled energy groups. The order book moves
            with public tenders, which the company says itself is why seasonality is unstable.
          </li>
          <li>
            <span className="font-medium text-foreground">Milestone revenue.</span> 70% of revenue is still recognised
            at a point in time. A slipped acceptance moves profit between quarters, and the PLN 44.5M deferred-revenue
            inflow that flattered nine-month cash flow is the same mechanism in reverse.
          </li>
          <li>
            <span className="font-medium text-foreground">The litigation.</span> A private-sector client that walked
            away from an implementation contract sued for about PLN 24.0M in March 2026. Sygnity counter-sued, both
            actions are suspended for mediation, and management calls the risk of losing negligible. No provision is
            carried. Outstanding performance guarantees are PLN 12.1M.
          </li>
          <li>
            <span className="font-medium text-foreground">The tax rate is already at its floor.</span> The 14.9%
            effective rate comes from R&D relief and IP Box, and the FY2025 accounts state that the relief was claimed
            only up to the effective-rate limit imposed by the Pillar Two global minimum, with unused relief
            deliberately not recognised as a deferred tax asset. There is no further tax tailwind to come, and the
            floor is 15%.
          </li>
          <li>
            <span className="font-medium text-foreground">Cost of people.</span> Wages and employee benefits were PLN
            141.6M for the nine months, up 22.7%, against revenue up 38.4%, and purchased services were PLN 79.6M, up
            46%. The operating leverage is real while revenue outruns payroll, and it works the other way the moment
            it stops.
          </li>
          <li>
            <span className="font-medium text-foreground">Liquidity.</span> This is a PLN 2bn company with an 18%
            genuine free float. Position sizing, not the thesis, is where that bites.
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
          On business quality the filings make the case without help. Negative tangible capital employed, 48% gross
          margins, 27% operating margins, no debt, 875 projects rather than one, systems of record in sectors where
          regulation keeps writing the next order, growth the CEO describes as overwhelmingly organic, and a cost
          discipline that took gross margin from 19.6% to 47.8%. The old Sygnity that lost PLN 123M in FY2017 is
          the same legal entity and a useful reminder of what Polish IT contracting can do to a shareholder, but the
          company that exists now is not that one.
        </p>
        <p>
          On price, 19.0x trailing statutory earnings, 14.3x EV/EBIT and a 6.7% owner-earnings yield on enterprise
          value is a fair price for that, not a cheap one, in a currency where the risk-free rate is above 6%. The
          decision therefore rests entirely on the thing a minority holder does not control: PLN 281M of cash, earning
          1.9%, held by a company whose chief executive has twice written that he could not find enough to buy with
          it, inside a group that takes a growing service fee from the subsidiary and sells the subsidiary assets it
          bought itself. Minorities in Constellation subsidiaries have generally done well out of that arrangement,
          so this is a question of terms rather than of trust. The quality is real and the float does not set the terms
          on which it gets shared. A fair price for a very good business whose capital allocation belongs to someone
          else is a hold at PLN 87, and a buy nearer PLN 65.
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
          Checked against the primary filings on 23 December 2026. Revenue, margins, profit, equity, cash, deferred
          revenue, the acquisition accounting, the 12.2% discount rate and margin assumptions in the impairment test,
          the shareholder register, the related-party purchases from TSS Europe, the g.on purchase, the buyback and
          incentive plan, the litigation, the guarantees, the tax reconciliation and the Pillar Two limitation all tie
          to the nine-month report, the H1 2026 report or the FY2025 annual report. The PLN 12.00 tender price and the
          two volume-weighted averages are from the board&apos;s April 2022 position on the TSS Europe tender. The
          trailing twelve-month sums, enterprise values, multiples, owner earnings, the negative tangible capital
          figure, the 1.9% deposit yield, the per-employee numbers and the discounted cash flow table are my
          arithmetic. The Polish ten-year yield above 6% is a September 2026 reading from Trading Economics, not a
          filing, and not a December figure. Translations from the Polish filings are mine.
        </p>
        <p className="text-xs">Analysis for my own reference, not investment advice.</p>
      </Section>
    </div>
  );
}
