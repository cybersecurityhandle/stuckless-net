import type { Metadata } from "next";
import Link from "next/link";
import { Section, SourceList, Table } from "@/components/analysis";
import { Movements, Waterfall } from "@/components/bridge";

export const metadata: Metadata = {
  alternates: { canonical: "/hermes/analysis" },
  title: "Hermès: 49x to 28x, and all of the growth is now leather | Stuckless",
  description:
    "A value read of Hermès (EPA:RMS) on its own filings: a 44% fall in 2026 on flat earnings, leather goods supplying all of the revenue growth, an 18% rise in free cash flow that was working capital, and €12.9bn of net cash.",
};

/* Figures are from Hermès International's half-year financial report to 30 June
 * 2026, its Q3 2026 revenue release of 22 October 2026, its 2025 full-year
 * results of 12 February 2026 and its 2025 universal registration document. All
 * are IFRS, in euros, from finance.hermes.com. LVMH figures are the ones worked
 * out on /lvmh/analysis. The 2027 surtax rate is from EY's note of 22 December
 * 2026. Arithmetic that is mine rather than the company's is labelled as such.
 * Prices are Yahoo quotes on 31 December 2026. */

const AS_AT = "Six months to 30 June 2026, revenue to 30 September 2026; prices as at 31 December 2026";

const DERATING = [
  ["31 December 2023", "1,918.80", "41.19", "46.6x", ""],
  ["31 December 2024", "2,322.00", "43.93", "52.9x", "25.3x"],
  ["31 December 2025", "2,122.00", "43.15", "49.2x", "29.5x"],
  ["31 December 2026", "1,193.50", "43.08", "27.7x", "16.7x"],
];

const INCOME = [
  ["Revenue", "15,170", "16,002", "8,034", "8,163", "16,131"],
  ["Recurring operating income", "6,150", "6,569", "3,327", "3,351", "6,593"],
  ["Recurring operating margin", "40.5%", "41.0%", "41.4%", "41.0%", "40.9%"],
  ["Net financial income", "283", "207", "148", "90", "149"],
  ["Income tax", "(1,845)", "(2,263)", "(1,230)", "(1,217)", "(2,250)"],
  ["Net profit, Group share", "4,603", "4,524", "2,246", "2,238", "4,516"],
  ["Basic earnings per share (EUR)", "43.93", "43.15", "21.43", "21.36", "43.08"],
];

const PROFIT_BRIDGE = [
  { label: "Recurring operating income rose", value: 24 },
  { label: "Minorities took less", value: 16 },
  { label: "Tax charge lower", value: 13 },
  { label: "Associates earned less", value: -3 },
  { label: "Net financial income fell", value: -58 },
];

const SECTOR_MOVES = [
  { label: "Leather Goods and Saddlery", value: 395 },
  { label: "Silk and Textiles", value: 27 },
  { label: "Jewellery and home", value: 11 },
  { label: "Other products", value: 9 },
  { label: "Perfume and Beauty", value: -6 },
  { label: "Watches", value: -19 },
  { label: "Ready-to-wear and Accessories", value: -72 },
];

const REGION_MOVES = [
  { label: "Americas", value: 54 },
  { label: "Unallocated", value: 34 },
  { label: "Europe excluding France", value: 21 },
  { label: "Japan", value: 5 },
  { label: "France", value: 2 },
  { label: "Other (Middle East)", value: -21 },
  { label: "Asia-Pacific excluding Japan", value: -71 },
];

const FCF_WATERFALL = [
  { label: "Operating cash flows", total: 2694 },
  { label: "Change in working capital", delta: 6 },
  { label: "Cash from operating activities", total: 2699 },
  { label: "Operating investments", delta: -344 },
  { label: "Repayment of lease liabilities", delta: -173 },
  { label: "Adjusted free cash flow", total: 2182 },
];

const FCF_MOVES = [
  { label: "Change in working capital", value: 409 },
  { label: "Repayment of lease liabilities", value: -6 },
  { label: "Operating investments", value: -28 },
  { label: "Operating cash flows", value: -39 },
];

const GROWTH = [
  ["Leather Goods and Saddlery", "5,278", "5,673", "+395", "10.2%", "10.8%"],
  ["Ready-to-wear and Accessories", "3,412", "3,340", "(72)", "0.6%", "(2.0%)"],
  ["Other Hermès sectors (jewellery, home)", "1,540", "1,551", "+11", "3.3%", "(1.1%)"],
  ["Silk and Textiles", "656", "683", "+27", "7.0%", "1.4%"],
  ["Watches", "412", "393", "(19)", "(1.9%)", "(6.0%)"],
  ["Perfume and Beauty", "367", "361", "(6)", "(0.7%)", "7.5%"],
  ["Other products", "251", "260", "+9", "5.4%", "10.5%"],
  ["Group", "11,916", "12,260", "+344", "5.5%", "4.3%"],
];

const REGIONS = [
  ["Asia-Pacific excluding Japan", "3,533", "1,653", "47%", "1,724", "(71)", "0.0%"],
  ["Americas", "1,585", "581", "37%", "527", "+54", "8.8%"],
  ["Europe excluding France", "1,165", "374", "32%", "353", "+21", "9.5%"],
  ["Japan", "798", "333", "42%", "328", "+5", "9.6%"],
  ["France", "753", "273", "36%", "271", "+2", "3.6%"],
  ["Other (Middle East)", "330", "128", "39%", "149", "(21)", "(4.5%)"],
  ["Six regions together", "8,163", "3,342", "", "3,352", "(10)", ""],
  ["Unallocated", "", "9", "", "(25)", "+34", ""],
  ["Group", "8,163", "3,351", "41.0%", "3,327", "+24", "4.3%"],
];

const CASH = [
  ["Operating cash flows", "5,607", "2,733", "2,694", "5,568"],
  ["Change in working capital", "(233)", "(403)", "6", "176"],
  ["Operating investments", "(1,161)", "(316)", "(344)", "(1,189)"],
  ["Repayment of lease liabilities", "(332)", "(167)", "(173)", "(338)"],
  ["Adjusted free cash flow", "3,880", "1,847", "2,182", "4,215"],
  ["The same before working capital", "4,113", "2,250", "2,176", "4,039"],
];

const WORKING_CAPITAL = [
  ["Inventories and work in progress", "(21)", "(99)", "(78)"],
  ["Trade and other receivables", "(67)", "(36)", "+31"],
  ["Trade and other payables", "(109)", "(52)", "+57"],
  ["Other receivables and payables, mainly tax and employees", "(206)", "193", "+399"],
  ["Total", "(403)", "6", "+409"],
];

const VERSUS = [
  ["Fall in the share price in 2026", "44%", "43%"],
  ["Multiple of trailing earnings", "27.7x", "16.7x"],
  ["Enterprise value to recurring operating profit, before leases", "17.0x", "10.9x"],
  ["Free cash flow yield, after minorities", "3.4%", "6.0%"],
  ["Dividend yield", "1.5%", "3.5%"],
  ["Trailing recurring operating margin", "40.9%", "21.9%"],
  ["Nine-month growth at constant rates", "5.5%", "2%"],
  ["Net cash (debt), before leases, EUR m", "12,926", "(8,245)"],
];

const PRICE = [
  ["EUR 2,957.00 (14 February 2025, the high)", "309,722", "68.6x", "1.4%", "0.6%"],
  ["EUR 2,122.00 (31 December 2025)", "222,262", "49.2x", "1.9%", "0.8%"],
  ["EUR 1,598.00 (30 June 2026)", "167,378", "37.1x", "2.5%", "1.1%"],
  ["EUR 1,193.50 (31 December 2026)", "125,009", "27.7x", "3.4%", "1.5%"],
  ["EUR 1,154.50 (52-week low)", "120,925", "26.8x", "3.5%", "1.6%"],
  ["EUR 900.00 (hypothetical)", "94,268", "20.9x", "4.5%", "2.0%"],
];

const RETURNS = [
  ["0% a year", "(2.4%)", "0.2%", "1.6%"],
  ["4% a year", "1.5%", "4.2%", "5.7%"],
  ["7% a year", "4.5%", "7.2%", "8.7%"],
  ["10% a year", "7.4%", "10.2%", "11.8%"],
];

const QUESTIONS = [
  {
    q: "Did anything break in 2026?",
    why: "Growth slowed. At constant exchange rates revenue rose 8.9% in 2025, 5.6% in the first quarter of 2026, 6.7% in the second and 4.3% in the third. Net profit was flat in the half and the operating margin slipped from 41.4% to 41.0%. That is a slower company, not a damaged one, but 49x earnings was a price for a company that did not slow.",
  },
  {
    q: "How much of the earnings stall is French tax?",
    why: "Some of it. The surtax on large companies cost roughly €0.3bn in 2025, and Hermès puts its net margin without it at 30.3% rather than 28.3%. Adding it back to trailing profit gives roughly €4.85bn and a multiple near 26x. I would not lean on that figure. The tax was introduced as a one-year measure, was renewed for 2026 at 41.2% of the corporation tax due, and Parliament has adopted a third year at 35.8%. It is an expense until it stops.",
  },
  {
    q: "Is the cash pile being used?",
    why: "Not much. Restated net cash is €12,926m, or about €123 a share and 10% of the market capitalisation. The exceptional €10.00 dividend paid in both 2024 and 2025 was not repeated in 2026, so the payout fell from €26.00 to €18.00 a share. The company bought back 94,846 shares for €160m, an average of about €1,687, to cover employee share plans. The issued share count has been 105,569,412 in every year from 2021. There is no dilution, and there is no shrinkage either.",
  },
  {
    q: "Who decides?",
    why: "The family. It holds 66.7% of the capital and 78.6% of the exercisable votes at general meetings, H51 alone holding 54.3% of the capital. The company is a partnership limited by shares, and its Active Partner, Émile Hermès SAS, is owned by the family and receives 0.67% of distributable profits each year before shareholders are paid. An outside shareholder is buying the economics and has no route to influence.",
  },
];

const SOURCES = [
  {
    label: "Hermès, Half-year financial report, June 2026",
    url: "https://assets-finance.hermes.com/s3fs-public/node/pdf_file/2026-09/1789652378/hermes_20260729_rfs_en_eaccessible.pdf",
  },
  {
    label: "Hermès, Third quarter 2026 revenue, 22 October 2026",
    url: "https://assets-finance.hermes.com/s3fs-public/node/pdf_file/2026-10/1792602512/hermes_20261022_revenue_q3_en.pdf",
  },
  {
    label: "Hermès, 2025 full-year results, 12 February 2026",
    url: "https://assets-finance.hermes.com/s3fs-public/node/pdf_file/2026-02/1770842738/hermes_20260212_pr_2025fullyearresults_va.pdf",
  },
  {
    label: "Hermès, 2025 Universal Registration Document",
    url: "https://assets-finance.hermes.com/s3fs-public/node/pdf_file/2026-04/1777391712/260320_hermes_urd2025_en.pdf",
  },
  {
    label: "EY, French Parliament approves Finance Bill for 2027, 22 December 2026",
    url: "https://taxnews.ey.com/news/2026-2742-french-parliament-approves-finance-bill-for-2027",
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
        <span className="text-foreground">Hermès</span>
      </nav>

      <h1 className="mt-4 text-3xl font-bold tracking-tight">
        Hermès: 49x to 28x, and all of the growth is now leather
      </h1>
      <p className="mt-3 text-muted-foreground">
        A value read of Hermès (EPA:RMS) on its own filings. The shares fell 44% in 2026, from €2,122.00 to €1,193.50,
        and are 60% below their February 2025 high. Trailing net profit barely moved, from €4,524m to €4,516m. On
        104,741,925 shares outstanding the market capitalisation is €125,009m: 27.7x trailing earnings, 17.0x recurring
        operating income after net cash, and a 3.4% free cash flow yield. The business is still exceptional. The price
        has gone from indefensible to full.
      </p>
      <p className="mt-2 text-xs text-muted-foreground">{AS_AT}</p>

      <div className="mt-6 flex flex-wrap gap-3 text-sm">
        <Link href="/screener" className="rounded-md border border-border px-3 py-1.5 hover:bg-muted/40">
          Where it sits on the watchlist
        </Link>
        <Link href="/lvmh/analysis" className="rounded-md border border-border px-3 py-1.5 hover:bg-muted/40">
          The same exercise on LVMH
        </Link>
      </div>

      <Section id="derating" title="What actually happened">
        <Table
          head={["At", "Price EUR", "Earnings per share EUR", "Hermès multiple", "LVMH multiple"]}
          rows={DERATING}
          foot="Prices to 2025 and basic earnings per share are Hermès's own. The 2026 earnings figure is trailing twelve months: full year 2025, less the first half of 2025, plus the first half of 2026. Multiples are mine. LVMH multiples are from the LVMH write-up."
        />
        <p>
          The earnings have not grown since 2024 and the multiple has nearly halved. The LVMH column matters too. At
          the end of 2025 Hermès traded at 1.67 times LVMH&apos;s multiple, and at the end of 2026 it trades at 1.66
          times. The market repriced luxury as a whole. It has not changed its mind about how much better Hermès is.
        </p>
        <Table
          head={["EUR millions", "FY 2024", "FY 2025", "H1 2025", "H1 2026", "Trailing twelve months"]}
          rows={INCOME}
          foot="All period figures are Hermès's own. The trailing twelve month column is mine."
        />
        <p>
          Currency took 4.5 points off first-half revenue growth, turning 6.1% into 1.6%. Below the operating line,
          financial income fell from €148m to €90m, as the cash earned less and other financial items turned
          negative. Hermès reports no non-recurring items, so there is no adjusted operating profit to argue with.
        </p>
        <Movements
          rows={PROFIT_BRIDGE}
          caption="From €2,246m to €2,238m of profit for shareholders, first half (EUR m)"
          foot="Each movement is the difference between Hermès's two half-year income statements, and the subtraction is mine. A bar to the right added to shareholders' profit, a bar to the left took away."
        />
      </Section>

      <Section id="leather" title="All of the growth is leather">
        <Table
          head={["EUR millions", "9M 2025", "9M 2026", "Change", "9M constant rates", "Q3 constant rates"]}
          rows={GROWTH}
          foot="Revenue and growth rates are Hermès's own, for the nine months to 30 September. The change column is mine."
        />
        <Movements
          rows={SECTOR_MOVES}
          caption="Where the €344m of extra revenue came from, nine months, as reported (EUR m)"
          foot="The change column of the table above, sorted. It includes currency movements."
        />
        <p>
          Leather Goods and Saddlery is 46% of revenue. Over nine months it added €395m while the whole group added
          €344m, so everything else put together shrank by €51m as reported. Currency explains that: at constant rates
          the rest grew by roughly 2% over the nine months. It does not explain the third quarter. There, leather
          added about €184m at constant rates and the group added about €167m, so the other 53% of the business was
          down a little under 1%.
        </p>
        <p>
          This has two readings. Leather is still growing at 10% in a poor market, with a twenty-fifth workshop open and three more planned by 2030. That is the moat, visible in the
          numbers. But ready-to-wear, jewellery and watches are where Hermès competes for a normal luxury customer, and
          there it is having the same year as everyone else.
        </p>
      </Section>

      <Section id="asia" title="Half the profit comes from the region that stopped">
        <Table
          head={["EUR millions", "H1 2026 revenue", "H1 2026 profit", "Margin", "H1 2025 profit", "Change", "Q3 constant rates"]}
          rows={REGIONS}
          foot="Profit is recurring operating income by region, from note 3 of the half-year report. The change column and the six-region subtotal are mine. Half-year regional margins exclude internal price adjustments that are booked in the second half and mainly affect France and Asia-Pacific; both half-years are on that same basis."
        />
        <Movements
          rows={REGION_MOVES}
          caption="Where the €24m of extra operating income came from, first half (EUR m)"
          foot="The change column of the table above, sorted."
        />
        <p>
          Asia-Pacific excluding Japan is 43% of revenue and 49% of regional profit, at the highest margin in the group.
          Its profit fell €71m in the half and its revenue growth was zero in the third quarter. Hermès describes
          Greater China as stable over nine months &quot;in a more difficult context&quot;.
        </p>
        <p>
          Group operating income rose €24m, but the six regions together earned €10m less than a year earlier. The
          increase came from the unallocated line, which holds free share plans, central costs and internal billings,
          and which swung from a €25m cost to a €9m credit. Nothing improper is implied, but the stores did not produce
          the increase.
        </p>
      </Section>

      <Section id="cash" title="The 18% rise in free cash flow was working capital">
        <Waterfall
          rows={FCF_WATERFALL}
          caption="From operating cash to free cash flow, six months to 30 June 2026 (EUR m)"
          foot="Every figure is Hermès's own. The bars that start at zero are levels the company states; the others are the movements between them. The working capital step is €1m out because the company rounds each line."
        />
        <Table
          head={["EUR millions", "FY 2025", "H1 2025", "H1 2026", "Trailing twelve months"]}
          rows={CASH}
          foot="The first five rows are Hermès's own for the reported periods, including its definition of adjusted free cash flow, which deducts lease repayments. The last row and the trailing column are mine."
        />
        <p>
          The headline is adjusted free cash flow up 18%, from €1,847m to €2,182m. Before working capital it fell 3%,
          from €2,250m to €2,176m.
        </p>
        <Movements
          rows={FCF_MOVES}
          caption="What changed in free cash flow against the first half of 2025 (EUR m)"
          foot="My subtraction of Hermès's two half-years. The four movements net to €336m against €335m on the reported totals, which is rounding."
        />
        <p>
          The company credits good inventory management. Its own note says otherwise:
        </p>
        <Table
          head={["EUR millions", "H1 2025", "H1 2026", "Swing"]}
          rows={WORKING_CAPITAL}
          foot="Note 4.5.2 of the half-year report. The swing column is mine."
        />
        <p>
          Inventory absorbed more cash than the year before, €99m against €21m. Almost all of the improvement is the
          line for tax and employee balances. The balance sheet shows current tax liabilities rising from €452m to
          €787m over the same six months. Tax owed and not yet paid is timing, so I would treat about €4.0bn as the
          cleaner run rate, which is a 3.2% yield rather than 3.4%.
        </p>
        <p>
          None of this makes the business weak. It funds its workshops and stores from its own cash flow, carries
          €2,279m of lease liabilities and essentially no borrowings, and holds €12,926m of restated net cash.
          Inventory is also carried cautiously: €1,536m of impairment against €4,240m of gross stock, or 36%.
        </p>
      </Section>

      <Section id="lvmh" title="Against LVMH">
        <Table
          head={["", "Hermès", "LVMH"]}
          rows={VERSUS}
          foot="LVMH figures are from the LVMH write-up, on the same date and method. LVMH's growth figure is its own organic measure, which also strips out changes in scope. Multiples and yields are mine."
        />
        <p>
          Hermès has nearly twice the margin, more than twice the growth and net cash instead of debt. For that you pay
          about two-thirds more per euro of earnings and accept a little over half the free cash flow yield. The better business
          is clear. The cheaper stock is also clear, and they are not the same one.
        </p>
      </Section>

      <Section id="price" title="What you are paying, and what it needs">
        <Table
          head={["Price", "Market cap EUR m", "Multiple of trailing earnings", "Free cash flow yield", "Dividend yield"]}
          rows={PRICE}
          foot="On 104,741,925 shares, being 105,569,412 issued less 827,487 held in treasury at 30 June 2026, €4,516m of trailing net profit, €4,215m of trailing free cash flow and the €18.00 ordinary dividend. All rows use current earnings and shares so they are comparable. The high and the 52-week low are intraday prices."
        />
        <p>
          A yield of 3.4% needs growth to become a good return. This is the annual return over ten years from €1,193.50,
          depending on how fast earnings grow and what multiple the market pays at the end.
        </p>
        <Table
          head={["Earnings growth", "Sold at 18x", "Sold at 24x", "Sold at 28x"]}
          rows={RETURNS}
          foot="My arithmetic, not a forecast. Starts from trailing earnings of about €43.1 a share, grows the €18.00 dividend with earnings, and assumes no exceptional dividends, buybacks or taxes on the holder."
        />
        <p>
          To earn about 10% a year you need earnings to compound at 10% for a decade and the multiple to stay around
          24x. Operating income grew 16.8% a year from 2021 to 2025, but 6.8% in 2025 and 0.7% in the latest half. At 7%
          growth the return is about 7%. Any screen that shows a much higher figure is assuming a return to the 47x to
          53x of recent years, and that multiple is the thing that just proved unreliable.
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
          This is the best business in luxury at the first price in years that can be discussed seriously. The leather
          franchise is still growing at 10%, the margin is 41%, the balance sheet is close to unbreakable and the
          share count does not creep.
        </p>
        <p>
          It is not yet cheap. At 27.7x flat earnings the buyer is still paying for growth to resume, while half the
          profit comes from a region that has stopped growing and everything outside leather shrank slightly in the latest quarter. The
          margin of safety is in the quality of the company, not in the price. Around €900, or 21x earnings and a 4.5%
          free cash flow yield, it would no longer need a recovery to work.
        </p>
        <p>
          Three things would change that view: Asia-Pacific returning to growth, the non-leather lines turning positive
          at constant rates, or the cash being returned at these prices. Full-year results in February 2027 are the
          first test of all three.
        </p>
      </Section>

      <Section id="sources" title="Sources">
        <SourceList sources={SOURCES} />
        <p className="mt-4">
          Trailing twelve month figures, market capitalisations, multiples, yields, regional subtotals, leather&apos;s
          share of growth, free cash flow before working capital, the surtax add-back and the return table are my
          arithmetic on those filings. The surtax add-back is approximate because Hermès discloses it through rounded
          margins. The 2027 surtax rate is as adopted by Parliament; I have not confirmed its promulgation.
        </p>
        <p className="mt-4 text-xs">Analysis for my own reference, not investment advice.</p>
      </Section>
    </main>
  );
}
