import type { Metadata } from "next";
import Link from "next/link";
import { Section, SourceList, Table } from "@/components/analysis";
import { Movements, Tiles, Waterfall } from "@/components/bridge";

export const metadata: Metadata = {
  alternates: { canonical: "/lvmh/analysis" },
  title: "LVMH: 29.5x to 16.7x in one year, on earnings that barely moved | Stuckless",
  description:
    "A value read of LVMH (EPA:MC) on its own filings: a 43% fall in 2026 against a 4% fall in recurring profit, Fashion and Leather Goods at 47% of revenue and 71% of profit, a €6,416m put granted to Diageo, and Arnault buying out the Christian Dior minorities at €426 while the stock sits 59% below its peak.",
};

/* Figures are from LVMH SE's 2026 Interim Financial Report for the six months
 * ended 30 June 2026, published 27 July 2026, its Q3 2026 revenue presentation
 * of 12 October 2026, and its 2025 Full Year Results of 27 January 2026. All
 * are IFRS, in euros, from lvmh.com. Christian Dior figures are from Christian
 * Dior SE's annual report to 31 December 2025 and its simplification release of
 * 20 November 2026, both in French, from dior-finance.com. Arithmetic that is
 * mine rather than the company's is labelled as such. Prices are Yahoo quotes
 * on 31 December 2026. */

const AS_AT = "Six months to 30 June 2026, revenue to 30 September 2026; prices as at 31 December 2026";

const DERATING = [
  ["31 December 2024", "635.50", "500,341,700", "317,967", "12,550", "25.3x"],
  ["31 December 2025", "645.00", "497,686,940", "321,008", "10,878", "29.5x"],
  ["31 December 2026", "367.45", "495,811,080", "182,186", "10,877", "16.7x"],
];

const INCOME = [
  ["Revenue", "84,683", "80,807", "39,810", "38,644", "79,641"],
  ["Profit from recurring operations", "19,571", "17,755", "9,012", "8,691", "17,434"],
  ["Other operating income and expenses", "(664)", "(656)", "(14)", "23", "(619)"],
  ["Operating profit", "18,907", "17,099", "8,998", "8,714", "16,815"],
  ["Net profit before minority interests", "12,958", "11,222", "5,915", "6,019", "11,326"],
  ["Net profit, Group share", "12,550", "10,878", "5,698", "5,697", "10,877"],
  ["Basic earnings per share, Group share (EUR)", "", "21.86", "11.43", "11.52", "21.95"],
];

const PROFIT_BRIDGE = [
  { label: "Operating profit fell", value: -284 },
  { label: "Financial expense lower", value: 323 },
  { label: "Tax charge lower", value: 65 },
  { label: "Minorities took more", value: -105 },
];

const FCF_WATERFALL = [
  { label: "Cash from operations, before working capital", total: 12055 },
  { label: "Interest paid on net financial debt", delta: -139 },
  { label: "Interest paid on lease liabilities", delta: -252 },
  { label: "Tax paid", delta: -1571 },
  { label: "Change in working capital", delta: -2446 },
  { label: "Net cash from operating activities", total: 7647 },
  { label: "Operating investments", delta: -2061 },
  { label: "Repayment of lease liabilities", delta: -1486 },
  { label: "Operating free cash flow", total: 4100 },
];

const FCF_MOVES = [
  { label: "Tax paid", value: 472 },
  { label: "Operating investments", value: 298 },
  { label: "Interest on lease liabilities", value: 17 },
  { label: "Repayment of lease liabilities", value: 4 },
  { label: "Interest on net financial debt", value: -35 },
  { label: "Cash from operations, before working capital", value: -233 },
  { label: "Change in working capital", value: -456 },
];

const WORKING_CAPITAL = [
  { label: "Inventories rose", value: -1412 },
  { label: "Other receivables and payables", value: -1040 },
  { label: "Trade payables fell", value: -450 },
  { label: "Trade receivables fell", value: 415 },
];

const SEGMENTS = [
  ["Fashion and Leather Goods", "18,146", "47.0%", "6,195", "71.3%", "34.1%", "-1%"],
  ["Selective Retailing", "8,406", "21.8%", "893", "10.3%", "10.6%", "5%"],
  ["Watches and Jewelry", "5,225", "13.5%", "831", "9.6%", "15.9%", "9%"],
  ["Perfumes and Cosmetics", "3,914", "10.1%", "417", "4.8%", "10.7%", "0%"],
  ["Wines and Spirits", "2,598", "6.7%", "582", "6.7%", "22.4%", "5%"],
  ["Other activities and eliminations", "356", "0.9%", "(228)", "-2.6%", "", ""],
  ["Total", "38,644", "100%", "8,691", "100%", "22.5%", "2%"],
];

const CASH = [
  ["Net cash from operating activities", "18,874", "7,881", "7,647", "18,640"],
  ["Operating investments", "(4,567)", "(2,360)", "(2,061)", "(4,268)"],
  ["Repayment of lease liabilities", "(2,974)", "(1,489)", "(1,486)", "(2,971)"],
  ["Operating free cash flow", "11,333", "4,032", "4,100", "11,401"],
  ["Minorities' share of profit", "(344)", "(217)", "(322)", "(449)"],
  ["Free cash flow after minorities", "10,989", "3,815", "3,778", "10,952"],
  ["Dividends paid, Group share", "(6,463)", "", "(3,706)", ""],
  ["LVMH shares acquired, net", "(1,617)", "", "(1,659)", ""],
];

const OBLIGATIONS = [
  ["Long-term borrowings", "13,041", "12,418", "Fixed and floating bonds and bank debt."],
  ["Short-term borrowings", "7,444", "7,925", ""],
  ["Cash, equivalents and current financial assets", "(12,202)", "(13,502)", "Cash of €6,803m plus €5,399m of current available for sale financial assets."],
  ["Net financial debt as the company reports it", "8,245", "6,857", "Not quite the sum of the three rows above, which give €8,283m and €6,841m; the company's measure also nets derivatives. 11.8% of equity, against 9.9%."],
  ["Lease liabilities", "16,261", "16,018", "Against €14,987m of right-of-use assets. Store and office leases."],
  ["Purchase commitments for minority interests' shares", "6,416", "6,331", "Mainly Diageo's put on 34% of Moet Hennessy."],
  ["All three together", "30,922", "29,206", "My subtotal."],
];

const DIOR = [
  ["Christian Dior SE stake in LVMH, capital", "42.17%", "At 31 December 2025, from the group structure chart."],
  ["Christian Dior SE stake in LVMH, voting rights", "56.26%", "Double voting rights on shares held over two years."],
  ["Agache SCA direct stake in LVMH, capital and votes", "7.60% / 9.63%", "The family holding above Christian Dior."],
  ["Arnault family group total in LVMH", "50.33% / 66.27%", "Stated in the 20 November 2026 release."],
  ["Agache SCA stake in Christian Dior SE", "97.50% / 98.63%", "Public holds 2.45% of the capital and 1.37% of the votes."],
  ["LVMH shares behind one Christian Dior share", "1.1627", "My arithmetic: 42.17% of 497,686,940 LVMH shares, over 180,507,516 Christian Dior shares."],
  ["Offer price for the Christian Dior minorities", "EUR 426.00", "Fixed 23 December 2026, being 95% of revalued net assets."],
  ["Revalued net assets the offer implies", "EUR 448.42", "My arithmetic: €426.00 divided by 0.95."],
  ["Look-through value of one Christian Dior share today", "EUR 427.23", "My arithmetic: 1.163 LVMH shares at €367.45."],
];

const PRICE = [
  ["EUR 902.00 (24 April 2023, the high)", "447,222", "41.1x", "", "The peak, on 495.8m shares for comparability."],
  ["EUR 645.00 (31 December 2025)", "319,798", "29.4x", "2.02%", ""],
  ["EUR 484.10 (30 June 2026)", "240,022", "22.1x", "2.69%", ""],
  ["EUR 390.00 (30 September 2026)", "193,366", "17.8x", "3.33%", ""],
  ["EUR 367.45 (31 December 2026)", "182,186", "16.7x", "3.54%", "6.0% free cash flow yield after minorities, 2.7x book."],
  ["EUR 357.15 (52-week low)", "177,049", "16.3x", "3.64%", ""],
];

const QUESTIONS = [
  {
    q: "Did anything actually go wrong in 2026?",
    why: "Not in the results. Revenue was down 3% as reported in the first half and up 2% organic, with a 5-point currency drag and a 1-point scope drag. Over nine months it was down 2% reported and up 2% organic. Profit from recurring operations fell 4% in the half, and net profit Group share was flat at €5,697m against €5,698m. Operating free cash flow rose to €4,100m from €4,032m. LVMH's own headline for the half was \"accelerating growth in the second quarter\", and for the third quarter it was \"continued growth\". The only announcement of substance in the fourth quarter was that Damien Bertrand becomes CEO of Louis Vuitton on 1 January 2027 with Pietro Beccari staying as Chairman, which is a succession, not a shock. The share price fell 43% anyway.",
  },
  {
    q: "So is the derating the opportunity or the correct answer?",
    why: "The honest position is that 29.5x was indefensible and 16.7x is arguable. At the end of 2025 the market was paying €321bn for €10.9bn of profit that had just fallen 13%, which only works if you assume the 2021 to 2023 earnings level returns quickly. It has not. Profit from recurring operations is €17.4bn on a trailing basis against €19.6bn in 2024 and a peak above €21bn, and Asia excluding Japan, 27% of revenue, is still declining. What 16.7x prices is roughly today's earnings continuing, with a 6.0% free cash flow yield after minorities and a 3.5% dividend. That is not a distressed price for the best collection of luxury brands in existence, but it is no longer a price that requires heroic assumptions either.",
  },
  {
    q: "How dependent is this on one division?",
    why: "Almost entirely. Fashion and Leather Goods was 47% of first-half revenue and 71.3% of profit from recurring operations, at a 34.1% margin against 22.5% for the group. Louis Vuitton and Christian Dior Couture sit inside it and LVMH does not disclose either separately. Selective Retailing, which is Sephora and the remains of DFS, is 21.8% of revenue and 10.3% of profit at a 10.6% margin. Perfumes and Cosmetics, at 10.1% of revenue, earns a 10.7% margin. The group multiple is therefore mostly a Louis Vuitton multiple with a diversified-looking wrapper, and the division that carries it had organic revenue down 1% in the half and down 2% over nine months.",
  },
  {
    q: "What is not in the net debt figure?",
    why: "Three things worth €22.7bn. Lease liabilities of €16,261m, which for a business with 6,217 stores are an operating obligation rather than a financing choice, and which the company excludes from net financial debt. Purchase commitments for minority interests' shares of €6,416m, mainly the put LVMH granted Diageo over its 34% of Moet Hennessy at 80% of fair value, exercisable at any time on six months' notice, so LVMH does not control the timing of a multi-billion euro cash call on its own Wines and Spirits business. And the DFS divestment, carried as €2,074m of assets and €1,025m of liabilities held for sale. Reported net financial debt of €8,245m is 11.8% of equity and genuinely modest. Add the leases and the Diageo put and the figure is €30,922m, which is still comfortable against €17.4bn of recurring profit, but it is a different balance sheet.",
  },
  {
    q: "Why not buy it through Christian Dior?",
    why: "Because that trade has just been closed, by the family. Christian Dior SE holds 42.17% of LVMH's capital and 56.26% of its votes, and for years it traded at a discount to that stake. On 30 December 2026 its shareholders approved absorbing Agache and converting Christian Dior into a societe en commandite par actions, which makes the family's management position essentially unremovable, and the family will file a cash buyout offer at €426 in January 2027. One Christian Dior share stands behind about 1.163 LVMH shares, worth €427.23 at €367.45, so the discount is gone. The offer was set at 95% of revalued net assets using LVMH's volume-weighted average price from 24 November to 23 December, a window in which LVMH averaged roughly €383. LVMH has fallen since, so the 5% discount has been eaten by the market and the minorities are being offered close to 100 cents on today's look-through euro. The offer is not followed by a squeeze-out, so anyone refusing it keeps about 1.9% of a commandite with no liquidity and no governance. There is no longer a cheaper door into LVMH than LVMH.",
  },
];

const SOURCES = [
  {
    label: "LVMH, 2026 Interim Financial Report, six months ended 30 June 2026",
    url: "https://lvmh-com.cdn.prismic.io/lvmh-com/CmJbUDA5Jzsdufho_LVMH_2026Firsthalffinancialreport.pdf",
  },
  {
    label: "LVMH, Q3 2026 revenue presentation, 12 October 2026",
    url: "https://lvmh-com.cdn.prismic.io/lvmh-com/XaBcZxt5bk9LlGo__LVMHQ32026presentation.pdf",
  },
  {
    label: "LVMH, 2025 Full Year Results, 27 January 2026",
    url: "https://lvmh-com.cdn.prismic.io/lvmh-com/aXjo4AIvOtkhB_7H_LVMH-2025FullYearresults.pdf",
  },
  {
    label: "LVMH, Announcement regarding Louis Vuitton, 30 November 2026",
    url: "https://www.lvmh.com/en/publications/announcement-regarding-louis-vuitton",
  },
  {
    label: "Christian Dior SE, Rapport annuel au 31 decembre 2025 (French)",
    url: "https://www.dior-finance.com/pdf/d/1/1186/CD%20SE%20-%20Rapport%20annuel%20au%2031%20d%C3%A9cembre%202025.pdf",
  },
  {
    label: "Christian Dior, Information sur le projet de simplification, 20 November 2026 (French)",
    url: "https://www.dior-finance.com/pdf/d/1/1385/Christian%20Dior%20SA%20-%20Information%20sur%20le%20projet%20de%20simplification%20-%2020-11-2026.pdf",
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
        <span className="text-foreground">LVMH</span>
      </nav>

      <h1 className="mt-4 text-3xl font-bold tracking-tight">
        LVMH: 29.5x to 16.7x in one year, on earnings that barely moved
      </h1>
      <p className="mt-3 text-muted-foreground">
        A value read of LVMH (EPA:MC) on its own filings. The shares fell 43% in 2026, from €645.00 to €367.45, and are
        59% below the €902.00 they touched in April 2023. Over the same year net profit attributable to shareholders
        went from €10,878m to €10,877m on a trailing basis, revenue fell 2% with organic growth of 2%, and operating
        free cash flow rose. Nothing in the accounts broke. The multiple did. On 495,811,080 shares the market
        capitalisation is €182,186m, which is 16.7x trailing earnings, 10.9x recurring operating profit before leases,
        and a 6.0% free cash flow yield after minorities.
      </p>
      <p className="mt-2 text-xs text-muted-foreground">{AS_AT}</p>

      <div className="mt-6 flex flex-wrap gap-3 text-sm">
        <Link href="/screener" className="rounded-md border border-border px-3 py-1.5 hover:bg-muted/40">
          Where it sits on the watchlist
        </Link>
        <Link href="/ko/analysis" className="rounded-md border border-border px-3 py-1.5 hover:bg-muted/40">
          The other great consumer franchise
        </Link>
        <Link href="/dpz/analysis" className="rounded-md border border-border px-3 py-1.5 hover:bg-muted/40">
          And a smaller one
        </Link>
      </div>

      <Section id="derating" title="What actually happened">
        <Table
          head={["At", "Price EUR", "Shares outstanding", "Market cap EUR m", "Net profit Group share EUR m", "Multiple"]}
          rows={DERATING}
          foot="Share counts and net profit are LVMH's own, from the statement of changes in equity and the income statement; the 2026 figure is trailing twelve months, being full year 2025 less the first half of 2025 plus the first half of 2026. The market capitalisations and multiples are mine. Prices are Yahoo quotes."
        />
        <p>
          Three dates, three prices, and almost no change in the profit. Between the end of 2024 and the end of 2025 the
          earnings fell 13% and the multiple went up, from 25.3x to 29.5x, because the market was still paying for a
          recovery. Between the end of 2025 and the end of 2026 the earnings were flat and the multiple went from 29.5x
          to 16.7x. The second move is roughly as large as the first was unjustified.
        </p>
        <p>
          This matters for how the position is framed. A stock that has fallen 59% from its peak because the business
          deteriorated is one problem. A stock that has fallen because it was priced at 29.5x a cyclical peak and is now
          priced at 16.7x a trough is a different one, and the filings say it is the second. The place to check that is
          the income statement rather than the share price.
        </p>
        <Table
          head={["EUR millions", "FY 2024", "FY 2025", "H1 2025", "H1 2026", "Trailing twelve months"]}
          rows={INCOME}
          foot="All period figures are LVMH's own. The trailing twelve month column is mine, computed as full year 2025 less the first half of 2025 plus the first half of 2026."
        />
        <p>
          Note the gap between profit from recurring operations and operating profit, which is what LVMH charges for
          impairments, restructuring and disposals. In 2024 and 2025 it was €664m and €656m, about 3.5% of recurring
          profit; in the first half of 2026 it was a small credit of €23m. Unlike most companies that publish an
          adjusted figure, LVMH&apos;s adjustment is immaterial, so the recurring number can be used without much
          argument. The effective tax rate in the half was 30.0%, which is high and is not flattering anything.
        </p>
        <p>
          The line that needs explaining is why operating profit fell 4% and the profit belonging to shareholders did
          not move at all. Four things, between €5,698m and €5,697m:
        </p>
        <Movements
          rows={PROFIT_BRIDGE}
          caption="From €5,698m to €5,697m of profit for shareholders, first half (EUR m)"
          foot="Each movement is the difference between the two half-year income statements as LVMH reports them. Grouping them into these four steps is mine. A bar to the right added to shareholders' profit, a bar to the left took away."
        />
        <p>
          The operating business got worse by €284m and a €323m swing in the financial line covered it almost exactly.
          That swing is mostly &quot;other financial income&quot; going from €54m to €341m, which is LVMH&apos;s
          investment portfolio being marked up rather than anything to do with trading. Interest costs barely moved. At
          the bottom, minority interests went from €217m to €322m, up 48%, because the divisions that recovered are
          the part-owned ones: Wines and Spirits, where Diageo holds 34% of Moet Hennessy, and Loro Piana, which has 6%
          minorities. Same reported profit, less of it from operations, more from markets and tax, and a bigger slice
          to partners.
        </p>
      </Section>

      <Section id="segments" title="It is one division wearing five">
        <Table
          head={[
            "Six months to 30 June 2026",
            "Revenue EUR m",
            "Share of revenue",
            "Recurring profit EUR m",
            "Share of profit",
            "Margin",
            "Organic revenue change",
          ]}
          rows={SEGMENTS}
          foot="Revenue, recurring profit and the organic revenue change are LVMH's own figures from the business group tables. The share columns and the margins are mine."
        />
        <p>
          Fashion and Leather Goods is 47.0% of the revenue and 71.3% of the profit, at a 34.1% margin against 22.5% for
          the group. Louis Vuitton and Christian Dior Couture are inside that line and neither is disclosed separately.
          Everything else is either structurally lower margin, Selective Retailing at 10.6% and Perfumes and Cosmetics
          at 10.7%, or too small to matter, Wines and Spirits at 6.7% of revenue.
        </p>
        <p>
          So the apparent diversification does less work than it looks like it does, and the division carrying the
          valuation is the one that is not growing: organic revenue down 1% in the half and down 2% over nine months,
          with LVMH attributing the third quarter to &quot;the impact of a weaker macro economic environment in
          China&quot; and a one-off logistics problem at Louis Vuitton. The parts that are growing, Watches and Jewelry
          at 9% organic on Bvlgari and Tiffany, Wines and Spirits at 5%, and Sephora inside Selective Retailing at 5%,
          are between them a quarter of the profit.
        </p>
        <p>
          Geographically the nine-month revenue split is the United States 25%, Asia excluding Japan 27%, Europe
          excluding France 18%, other markets 14%, France 8% and Japan 8%. Asia excluding Japan is the problem and it is
          the largest region. The store count is going the right way for a company in a downturn: 6,217 at 30 June 2026
          against 6,313 a year earlier.
        </p>
      </Section>

      <Section id="cash" title="Where the cash actually goes">
        <p>
          LVMH publishes the full bridge from operating cash to free cash flow, so this is its arithmetic, not mine.
          Read top to bottom: the blue bars are the level of cash at each stage, the red bars are what comes out of it
          between one level and the next.
        </p>
        <Waterfall
          rows={FCF_WATERFALL}
          caption="From operating cash to free cash flow, six months to 30 June 2026 (EUR m)"
          foot="Every figure is LVMH's own, from section 8 of the interim report. The three blue bars are levels the company states; the red bars are the deductions between them and tie to those levels exactly."
        />
        <p>
          Two of those deductions are larger than most readers expect. Working capital took €2,446m, more than tax did.
          And the two lease lines together, €252m of interest and €1,486m of principal, take €1,738m, which is most of
          what the dividend costs. That is the price of 6,217 shop leases and it is why LVMH&apos;s own definition of
          free cash flow, which deducts lease principal, is the conservative one and can be used as published.
        </p>
        <Table
          head={["EUR millions", "FY 2025", "H1 2025", "H1 2026", "Trailing twelve months"]}
          rows={CASH}
          foot="All period figures are LVMH's own, except free cash flow after minorities, which is my subtraction. The trailing twelve month column and the implied full year 2025 lease repayment are also mine. The dividend and share purchase rows are for the stated periods only."
        />
        <p>
          LVMH&apos;s free cash flow is the whole group&apos;s, including the part that belongs to Diageo and the other
          outside holders. Taking off their €449m share of trailing profit leaves €10,952m for LVMH shareholders, a
          6.0% yield rather than 6.3%. I use their share of profit rather than the dividends they were actually paid,
          €175m in the first half, because profit is what they are owed. On this basis first-half free cash flow fell
          1% instead of rising 2%.
        </p>
        <p>
          What the company does with the money is worth stating plainly, because it is not aggressive. €6,463m of
          dividends to its own shareholders in 2025 at €13.00 a share, held flat, with a €5.50 interim paid on 3
          December 2026. And €1,659m of its own shares bought in the first half of 2026 against €1,617m in the whole of
          2025, with 1,875,860 shares retired in the half and 2,654,760 in 2025. That is a 0.9% reduction in the share
          count over eighteen months, from 500,341,700 to 495,811,080. A company this cheap on its own numbers, with
          this balance sheet, buying back less than 1% a year is a choice, and it tells you the family is not treating
          the price as an opportunity.
        </p>
      </Section>

      <Section id="problems" title="Where the problems are">
        <p>
          Free cash flow rose 2%, from €4,032m to €4,100m, which sounds like a half that went fine. It did not. Here is
          every line that moved, on LVMH&apos;s own change column, sorted from the biggest help to the biggest hurt.
        </p>
        <Movements
          rows={FCF_MOVES}
          caption="What changed in free cash flow against the first half of 2025 (EUR m)"
          foot="LVMH's own change column from the same table. A bar to the right of the line added to free cash flow, a bar to the left took away from it. The seven movements net to the €67m improvement the company reports."
        />
        <p>
          <span className="font-medium text-foreground">The tax bill did the heavy lifting, and only because profit
          fell.</span> LVMH says so directly: tax paid was lower &quot;in connection with the change in profit&quot;.
          That is €472m of cash handed to them by earning less. Operating cash still fell €235m after receiving it.
        </p>
        <p>
          <span className="font-medium text-foreground">Working capital was the biggest drag, and it is nearly all
          inventory.</span> These are the components the company gives for the half.
        </p>
        <Movements
          rows={WORKING_CAPITAL}
          caption="What moved inside the €2,446m working capital outflow (EUR m)"
          foot="LVMH's own components. They sum to €2,487m against a stated total of €2,446m; the company does not itemise the €41m difference. Fashion and Leather Goods, Wines and Spirits and Perfumes and Cosmetics were named as the main contributors."
        />
        <p>
          Inventory on the balance sheet went from €22,659m to €24,184m. Building €1.4bn of stock in a half when
          revenue fell 3% and China was weak is the thing worth asking about. LVMH&apos;s explanation is that it
          reflects &quot;a balance between the ongoing actions taken to manage inventory levels and to meet anticipated
          future demand&quot;, naming Wines and Spirits, Fashion and Leather Goods and Selective Retailing. That may
          well be right. It is still cash out, and it is a bet on demand returning.
        </p>
        <p>
          <span className="font-medium text-foreground">The improvement came from spending less.</span> Operating cash
          fell €235m and capital expenditure fell €298m, on what LVMH names as investments by Louis Vuitton, Christian
          Dior, Tiffany and Sephora in their stores and production. The whole of the €67m rise in free cash flow, and
          more, is that cut.
        </p>
        <p>So the headline figure depends on two things that are not operating improvements. Hold both flat:</p>
        <Tiles
          tiles={[
            { value: "+2%", label: "Reported operating free cash flow, €4,100m", tone: "up" },
            { value: "-10%", label: "Holding tax paid flat at €2,043m, €3,628m", tone: "down" },
            { value: "-17%", label: "Also holding capex flat at €2,360m, €3,330m", tone: "down" },
          ]}
        />
        <p className="text-xs text-muted-foreground">
          The two adjusted figures are my arithmetic on LVMH&apos;s own lines, not alternative measures the company
          publishes.
        </p>
        <p>
          That is the honest shape of it. Cash generation deteriorated by roughly a tenth before any investment
          decision, and by about a sixth if you also insist they keep investing at last year&apos;s rate.
        </p>
        <p>
          <span className="font-medium text-foreground">One thing that looks bad and is not.</span> Below free cash
          flow, equity-related transactions took €5,978m against €4,100m of free cash flow, and net financial debt rose
          from €6,857m to €8,245m. That is the dividend calendar, not a funding problem: LVMH pays its final dividend
          in the first half, and the same comparison a year earlier was €5,366m against €4,032m. Across the whole of
          2025, free cash flow of €11,333m covered €6,463m of dividends and €1,617m of buybacks 1.4 times over.
        </p>
      </Section>

      <Section id="obligations" title="What the balance sheet owes">
        <Table
          head={["EUR millions", "30 June 2026", "31 December 2025", "What it is"]}
          rows={OBLIGATIONS}
          foot="All line items are LVMH's own, from the consolidated balance sheet and notes 7, 19 and 21. The combination of the three in the last row is mine."
        />
        <p>
          Reported net financial debt of €8,245m against €69,694m of equity is nothing, and LVMH is one of the few
          businesses of its size that genuinely does not need leverage. But two items sit outside that figure and both
          are real. The lease liabilities of €16,261m are the cost of 6,217 stores in the most expensive retail
          locations in the world, and for a luxury retailer they are not optional.
        </p>
        <p>
          The second is more specific. LVMH granted Diageo a put option over its 34% of Moet Hennessy, the entity
          holding the group&apos;s Wines and Spirits businesses, at 80% of Moet Hennessy&apos;s fair value at the
          exercise date, exercisable at any time subject to six months&apos; notice. LVMH carries €6,416m for that and
          the other minority commitments, valued on discounted cash flows. Diageo, not LVMH, chooses when. It is a
          well-disclosed obligation rather than a hidden one, but a shareholder should know that the timing of a
          multi-billion euro cash payment on a division producing 6.7% of revenue is not in the company&apos;s hands.
        </p>
      </Section>

      <Section id="dior" title="The family just closed the back door">
        <Table head={["", "", "Note"]} rows={DIOR} foot="The ownership percentages, the share counts, the €426.00 offer price and its basis of 95% of revalued net assets are from Christian Dior SE's annual report to 31 December 2025 and its release of 20 November 2026. The LVMH shares behind one Christian Dior share, the implied revalued net assets and the look-through value are my arithmetic on those figures." />
        <p>
          For years the cheapest way to own LVMH was to own Christian Dior SE, which holds 42.17% of LVMH&apos;s capital
          and 56.26% of its votes and little else, and which traded at a discount to that stake. That is over. On 23
          September 2026 the Arnault family announced a simplification. On 26 October the AMF granted a derogation from
          a mandatory offer. On 20 November, Financiere Agache was absorbed into Agache and the Christian Dior board
          approved both the absorption of Agache into Christian Dior and the conversion of Christian Dior into a
          societe en commandite par actions. On 30 December 2026 the shareholders approved all of it.
        </p>
        <p>
          Two things follow. The first is governance: in a French commandite the managing partner is appointed and
          removed under the partnership rules, not by the ordinary shareholders, so the conversion makes the
          family&apos;s position effectively permanent. The merged entity will hold 49.76% of LVMH&apos;s capital and
          65.55% of its votes directly, consolidating what is currently split between Christian Dior and Agache.
        </p>
        <p>
          The second is the price. The conversion obliges the family to make a cash buyout offer to the Christian Dior
          minorities, who are 2.44% of the capital, and that price was fixed on 23 December 2026 at €426.00, being 95%
          of revalued net assets computed from LVMH&apos;s volume-weighted average price over 24 November to 23
          December. That implies net assets of €448.42 a share, which is my arithmetic, and it reconciles with a
          one-month LVMH average of roughly €383. LVMH closed 2026 at €367.45. So the 5% discount the family wrote into
          the formula has been consumed by LVMH&apos;s own decline, and the minorities are being offered approximately
          the full look-through value of what they hold, €426.00 against €427.23.
        </p>
        <p>
          Crucially the offer is not followed by a squeeze-out. Nobody is forced to sell. But a shareholder who refuses
          keeps about 1.91% of a commandite controlled by one family, with no liquidity and no mechanism to change
          anything. The practical effect is that the holding company discount route into LVMH has been shut, which is
          why Christian Dior at €423.00 and LVMH at €367.45 now describe the same thing. If you want this asset, buy
          the asset.
        </p>
      </Section>

      <Section id="price" title="What you are paying">
        <Table
          head={["Price", "Market cap EUR m", "Multiple of trailing earnings", "Dividend yield", "Note"]}
          rows={PRICE}
          foot="On 495,811,080 shares outstanding at 30 June 2026 and €10,877m of trailing twelve month net profit Group share. The market capitalisations, multiples and yields are mine, all on the current share count so the rows are comparable; the market capitalisation at the 2023 high was therefore larger than stated, because more shares were outstanding then. Yields are on the €13.00 declared for 2025. Prices are Yahoo quotes; the 52-week low is an intraday figure."
        />
        <p>
          At €367.45 the shares are 16.7x trailing earnings, 2.29x trailing revenue, 2.7x the €68,095m of equity
          attributable to shareholders, and 10.9x trailing recurring operating profit on enterprise value including net
          financial debt. Add the leases and the Diageo put to enterprise value and the last figure becomes 12.2x. The
          free cash flow yield is 6.0% after minorities, or 6.3% on the figure LVMH reports, and the dividend yield is 3.5%.
        </p>
        <p>
          For context on what that multiple has been: the same trailing earnings at the April 2023 high of €902.00
          would be 41.1x. The market has spent three and a half years taking LVMH from a price that assumed permanent
          mid-teens growth to one that assumes roughly none. Neither is obviously right. The second is a great deal
          less demanding.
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
          The 2026 fall was a derating, not a deterioration. Revenue was up 2% organic over nine months, profit from
          recurring operations fell 4% in the half, net profit attributable to shareholders was flat, operating free
          cash flow rose, the store count shrank, the balance sheet carries 11.8% net debt to equity, and the only
          fourth-quarter announcement was a Louis Vuitton succession. Against that, the multiple went from 29.5x to
          16.7x and the share price fell 43%.
        </p>
        <p>
          The case for buying is that 16.7x, a 6.0% free cash flow yield after minorities and a 3.5% dividend is a reasonable price for
          Louis Vuitton, Dior, Tiffany, Bvlgari, Hennessy, Moet, Sephora and Loro Piana, held by an owner with 50.33%
          of the capital and 66.27% of the votes who has compounded this collection for forty years. The case against
          is concentration and China: 71.3% of the profit comes from one division whose organic revenue is falling, and
          27% of revenue comes from the region causing the fall. On top of that, €22.7bn of leases and the Diageo put
          sit outside the headline net debt, and the family is buying back less than 1% of the shares a year while
          telling the market, by its actions at Christian Dior, that it thinks the structure is worth simplifying at
          these prices.
        </p>
        <p>
          That last point is the one to sit with. The Arnault family has chosen this moment, with LVMH 59% below its
          peak, to consolidate its stake into a single permanently controlled vehicle and buy out the last Christian
          Dior minorities at 95% of net assets. Read charitably, that is a controlling owner tidying up a structure at
          a sensible price. Read less charitably, it is a controlling owner using a depressed market to buy the last
          minority claim on his own asset at a discount and then making his position unremovable. Either reading leads
          to the same practical conclusion: own LVMH directly, because the holding company route no longer pays, and
          size the position for the fact that you will never outvote the man who decides.
        </p>
      </Section>

      <Section id="sources" title="Sources">
        <SourceList sources={SOURCES} />
        <p className="mt-4">
          Revenue, profit from recurring operations, other operating income and expenses, operating profit, net profit
          and earnings per share, the business group revenue, profit and organic growth figures, the geographic and
          store breakdowns, net cash from operating activities, operating investments, operating free cash flow, the
          dividend, share purchases and retirements, the share counts, the balance sheet lines, the lease liabilities,
          the Diageo put over 34% of Moet Hennessy and its 80% of fair value terms, the DFS held for sale amounts, the
          Christian Dior and Agache ownership percentages, the merger and conversion terms and the €426.00 offer price
          and its 95% basis are LVMH&apos;s and Christian Dior&apos;s own figures from the filings above. The trailing
          twelve month columns, the segment share and margin columns, the market capitalisations, all multiples and
          yields, free cash flow after minorities, the combined obligations subtotal, the LVMH shares standing behind one Christian Dior share, the
          implied revalued net assets of €448.42 and the look-through value of €427.23 are my arithmetic on those
          figures. The one-month LVMH average of roughly €383 is my own volume-weighted calculation over the stated
          window from Yahoo data, not the official figure, which will use Euronext volumes. Prices are Yahoo quotes on
          31 December 2026, a half trading session on Euronext Paris.
        </p>
        <p className="mt-4 text-xs">Analysis for my own reference, not investment advice.</p>
      </Section>
    </main>
  );
}
