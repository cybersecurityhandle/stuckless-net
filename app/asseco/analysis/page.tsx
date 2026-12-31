import type { Metadata } from "next";
import Link from "next/link";
import { Section, SourceList, Table } from "@/components/analysis";

export const metadata: Metadata = {
  alternates: { canonical: "/asseco/analysis" },
  title: "Asseco Poland: the Formula segment is 62% of revenue and 12% of the profit | Stuckless",
  description:
    "A value read of Asseco Poland (WSE:ACP) on its own filings: PLN 14.2bn of consolidated nine-month revenue but PLN 5.4bn on the company's own proportional basis, PLN 656.1m attributable to shareholders against PLN 932.6m of dividends paid to minorities, 6.7x EBITDA consolidated against 15.3x look-through, and 12.3m treasury shares sold to Topicus at PLN 85 when the stock was PLN 212.",
};

/* Figures are from Asseco Poland S.A.'s consolidated quarterly report for the
 * nine months ended 30 September 2026, published 26 November 2026, and the
 * Management Board's report on operations for the year ended 31 December 2025.
 * Both are IFRS, in Polish zlotys, from the company's investor site. Formula
 * Systems figures are from its own SEC filings, CIK 1045986, in US dollars.
 * Arithmetic that is mine rather than the company's is labelled as such.
 * Prices are Yahoo closes on 29 December 2026. */

const AS_AT = "Nine months to 30 September 2026; prices as at 29 December 2026";

const CASCADE = [
  ["Asseco Poland", "1,954.8", "13.8%", "476.8", "28.3%", "359.6", "54.8%", "5.4x"],
  ["Asseco International", "3,509.5", "24.7%", "447.1", "26.5%", "212.8", "32.4%", "16.5x"],
  ["Formula Systems", "8,772.0", "61.7%", "758.2", "45.0%", "79.9", "12.2%", "109.8x"],
  ["Eliminations", "(30.4)", "", "3.9", "", "3.8", "", ""],
  ["Group", "14,205.9", "100%", "1,686.0", "100%", "656.1", "100%", "21.7x"],
];

const PRIOR = [
  ["Asseco Poland", "1,696.8", "324.1", "238.5", "+50.8%"],
  ["Asseco International", "3,289.9", "349.1", "175.1", "+21.5%"],
  ["Formula Systems", "7,299.6", "549.4", "46.1", "+73.3%"],
  ["Eliminations", "(31.8)", "(9.3)", "(6.5)", ""],
  ["Group", "12,254.5", "1,213.3", "453.2", "+44.8%"],
];

const OWNERSHIP = [
  ["Asseco Central Europe", "92.33%", "Direct", "92.33%", "Heads 37 companies out of Slovakia."],
  ["Asseco South Eastern Europe (WSE:ASE)", "50.89%", "Direct", "50.89%", "Listed. Payten, ATMs and POS terminals across the Balkans and Turkey."],
  ["Asseco Business Solutions (WSE:ABS)", "47.69%", "Asseco Enterprise Solutions, inside ACE", "44.03%", "Listed. Polish ERP. Consolidated on a 47.69% voting interest."],
  ["Formula Systems (Nasdaq:FORTY)", "25.81%", "Direct", "25.81%", "Listed. Consolidated on a minority stake."],
  ["Matrix IT (TASE:MTRX)", "47.68%", "Formula Systems", "12.31%", "Listed. Israel's largest IT services group, 86 companies."],
  ["TSG IT Advanced Systems", "32.87%", "Formula Systems", "8.48%", "Listed. Diluted from 37.33% during the year."],
  ["SI Swan UK Topco", "18.68%", "Formula Systems", "4.82%", "The stub retained when Sapiens was sold in December 2025."],
  ["Michpal", "69.09%", "Formula Systems", "17.83%", "Israeli payroll and HR software."],
  ["NXTBK Inc.", "39.90%", "Nextbank Software", "under 39.90%", "Consolidated on a 39.9% voting interest."],
];

const CASH_OUT = [
  ["Dividend paid by Asseco Poland S.A. to its own shareholders", "(1,050.7)", "(268.7)", "PLN 13.05 a share, paid 22 May 2026."],
  ["Dividends paid to non-controlling interests", "(932.6)", "(385.6)", "Of which PLN 766.8m from the Formula Systems group."],
  ["Cash spent buying out non-controlling interests", "(294.9)", "(85.9)", "Purchases of minority stakes in subsidiaries."],
  ["Total paid to minorities", "(1,227.5)", "(471.5)", "My subtotal of the two rows above."],
  ["Net profit attributable to Asseco shareholders", "656.1", "453.2", "What the group earned for its own shareholders."],
];

const EARNINGS = [
  ["Nine months to 30 Sep 2025, continuing", "434.7", "", ""],
  ["Nine months to 30 Sep 2025, Sapiens as discontinued", "18.5", "", ""],
  ["Fourth quarter 2025, continuing", "183.1", "", ""],
  ["Fourth quarter 2025, including the Sapiens disposal", "685.5", "", "Asseco put the attributable gain on the sale at about PLN 499m."],
  ["Full year 2025, continuing", "617.8", "", "Company figure."],
  ["Full year 2025, total", "1,138.7", "14.14", "18.7x"],
  ["Nine months to 30 Sep 2026", "656.1", "8.15", ""],
  ["Trailing twelve months, continuing", "839.2", "10.42", "25.4x"],
  ["Trailing twelve months, total", "1,341.6", "16.66", "15.9x"],
];

const PROPORTIONAL = [
  ["Asseco Poland", "1,954.8", "1,921.0", "98.3%", "469.2", "24.4%"],
  ["Asseco International", "3,509.5", "2,495.5", "71.1%", "277.0", "11.1%"],
  ["Formula Systems", "8,772.0", "1,047.8", "11.9%", "83.2", "7.9%"],
  ["Group after eliminations", "14,205.9", "5,433.9", "38.3%", "833.3", "15.3%"],
];

const MULTIPLES = [
  ["Revenue", "18,731.2", "7,264.7", "2.93x", "1.14x"],
  ["EBITDA", "2,841.5", "1,341.6", "15.3x", "6.7x"],
  ["Operating profit", "2,087.7", "1,052.7", "19.5x", "9.1x"],
  ["Attributable net profit, continuing", "839.2", "839.2", "25.4x", "25.4x"],
  ["Attributable net profit, non-IFRS", "952.6", "952.6", "22.3x", "22.3x"],
  ["Net cash", "2,252.7", "773.9", "", ""],
];

const PUTS = [
  ["Asseco Poland segment", "22.7", "21.7"],
  ["Asseco International segment", "137.1", "220.7"],
  ["Formula Systems segment", "584.2", "439.0"],
  ["Put options granted to minority shareholders", "744.0", "681.4"],
  ["Deferred and conditional payments for controlling interests", "129.2", "106.9"],
  ["Total, all measured at level 3", "873.2", "788.3"],
];

const SOTP = [
  ["Asseco South Eastern Europe", "3,758.0", "50.89%", "1,912.4"],
  ["Asseco Business Solutions", "2,890.3", "44.03%", "1,272.6"],
  ["Formula Systems", "6,607.4", "25.81%", "1,705.3"],
  ["Three listed stakes", "", "", "4,890.3"],
  ["Asseco Poland itself", "17,067.8", "", "17,067.8"],
  ["Listed stakes as a share of the whole", "", "", "28.7%"],
];

const BALANCE = [
  ["Goodwill", "5,991.3", "5,558.7", "83.1% of equity attributable to shareholders."],
  ["Other intangible assets", "1,604.7", "1,524.3", "Goodwill plus intangibles is 105% of attributable equity."],
  ["Cash and bank deposits", "4,946.2", "7,246.0", "PLN 3,319.7m of it sits in the Formula segment."],
  ["Bank loans, borrowings and debt securities", "2,693.5", "2,462.6", "Net cash of PLN 2,252.7m before leases. My arithmetic."],
  ["Lease liabilities", "902.1", "846.0", ""],
  ["Equity attributable to shareholders", "7,210.4", "7,422.8", "Fell despite PLN 874.6m of comprehensive income, because of the dividend."],
  ["Non-controlling interests", "5,264.1", "5,446.3", "42.2% of total equity."],
  ["Total equity", "12,474.5", "12,869.1", ""],
];

const PRICE = [
  ["PLN 85.00 (what Topicus paid on 1 October 2025)", "6,843", "8.2x", "0.95x", "For 12,318,863 treasury shares."],
  ["PLN 160.80 (2026 low, 24 March)", "12,946", "15.4x", "1.80x", ""],
  ["PLN 219.00 (30 September 2026)", "17,632", "21.0x", "2.45x", ""],
  ["PLN 230.80 (2 January 2026)", "18,582", "22.1x", "2.58x", ""],
  ["PLN 264.30 (29 December 2026)", "21,279", "25.4x", "2.95x", "Dividend yield 4.9% on PLN 13.05."],
];

const QUESTIONS = [
  {
    q: "Why does the Formula segment produce 62% of revenue and 12% of the profit?",
    why: "Because Asseco owns 25.81% of it and consolidates 100% of it. IFRS 10 asks who controls, not who owns, and Asseco's management says it controls Formula Systems with a minority stake. So every zloty of Formula's revenue goes on Asseco's top line and roughly a quarter of Formula's profit reaches Asseco's shareholders. It compounds one level down: Formula holds 47.68% of Matrix IT, so an Asseco shareholder owns 25.81% of 47.68%, or 12.31%, of Matrix. A zloty of profit at Matrix IT is 12.3 groszy to an Asseco shareholder, while the whole zloty of Matrix revenue is in Asseco's revenue line. The accounting is correct and the consolidated revenue figure tells you almost nothing about what you own. Asseco agrees, which is why it publishes proportional accounts alongside the IFRS ones: on that basis the Formula segment contributes PLN 1,047.8m of revenue, not PLN 8,772.0m.",
  },
  {
    q: "Is the PLN 932.6m paid to minorities a fair measure of the leakage?",
    why: "Not for a normal year, no. PLN 766.8m of it came out of the Formula group, which had just sold Sapiens for cash in December 2025 and was distributing the proceeds. In the comparable nine months of 2025 the figure was PLN 385.6m against PLN 453.2m of attributable profit, which is the steadier ratio and is still high. The structural point survives the one-off: the minorities get paid in cash every year, from subsidiaries whose boards Asseco does not wholly control, and in 2026 that cash plus PLN 294.9m spent buying minority stakes out came to PLN 1,227.5m against PLN 1,050.7m paid to Asseco's own shareholders.",
  },
  {
    q: "What happened to 12.3 million treasury shares?",
    why: "Asseco bought back 14,808,872 shares in 2023 at PLN 80 each, carried at PLN 1,186.2m. On 1 October 2025 it sold 12,318,863 of them, 14.84% of the share capital, to TSS Europe B.V. at PLN 85 a share, PLN 1,047.1m in total. TSS Europe is Topicus.com's European operating group, and Topicus is controlled by Constellation Software. The price was agreed on 3 February 2025, when the stock closed at PLN 115.60 and had closed at PLN 107.40 before the first announcement. By the time the sale completed the stock was PLN 212.00, so the block went out at a 60% discount to the market on the day, and at PLN 264.30 it is worth PLN 3,256m against the PLN 1,047m paid. Whether that was a good trade for the other shareholders depends entirely on what the strategic partnership delivers, because the discount itself is not in dispute.",
  },
  {
    q: "What does the market actually think Formula is worth inside Asseco?",
    why: "Not much, which is the interesting part. Asseco discloses the market capitalisations of its three listed subsidiaries in the goodwill impairment note. At 30 September 2026, on quarterly average prices, Asseco's shares of them were worth PLN 4,890.3m against Asseco's own market capitalisation of PLN 17,067.8m on the same basis, so 28.7%. At 29 December closes it is about PLN 5,595m against PLN 21,279m, 26.3%. The remaining PLN 15.7bn is for the Asseco Poland segment and the unlisted parts of Asseco International, which together produced PLN 572.4m of the PLN 656.1m attributable in nine months. The market, in other words, is already pricing Asseco on the parts it owns outright and treating Formula as the minority stake it is.",
  },
  {
    q: "What is the case against?",
    why: "Three things. The multiple: 25.4x trailing attributable earnings from continuing operations for a business whose own segment with the best economics, Asseco Poland at a 24.4% operating margin, is 14% of revenue. The balance sheet: PLN 5,991.3m of goodwill and PLN 1,604.7m of other intangibles against PLN 7,210.4m of equity attributable to shareholders, so there is no tangible book value behind the attributable claim, and the statements do not split goodwill between parent and minorities. And the geography: 50% of revenue is in Israeli shekels and 16% in zlotys, so a Warsaw-listed Polish company is mostly an Israeli IT services business in currency terms, with Turkey treated as hyperinflationary under IAS 29.",
  },
];

const SOURCES = [
  {
    label: "Asseco Poland, consolidated quarterly report for the nine months ended 30 September 2026",
    url: "https://inwestor.asseco.com/files/investor/uploads/Consolidated_financial_report_for_Q1-Q3_2026.pdf",
  },
  {
    label: "Asseco Poland, Management Board's report on operations for the year ended 31 December 2025",
    url: "https://inwestor.asseco.com/files/investor/uploads/Management_Board_s_report_on_operations_of_the_Asseco_Group_and_Asseco_Poland_SA_2025.pdf",
  },
  {
    label: "Asseco Poland, regulatory filing 36/2025: exclusion of Sapiens group data",
    url: "https://inwestor.asseco.com/files/investor/uploads/36_2025_Information_on_exclusion_of_Sapiens_Group_s_data.pdf",
  },
  {
    label: "Formula Systems, Form 6-K with results for the nine months ended 30 September 2026",
    url: "https://www.sec.gov/Archives/edgar/data/1045986/000104598626000009/ea0313416-6k_formula.htm",
  },
  {
    label: "Formula Systems, Form 20-F for 2025",
    url: "https://www.sec.gov/Archives/edgar/data/1045986/000121390026055948/ea0289446-20f_formula.htm",
  },
  {
    label: "Constellation Software and Topicus.com, joint press release on the Asseco treasury share purchase, 1 October 2025",
    url: "https://topicus.com/news/joint-press-release-of-constellation-software-inc-and-topicuscom-inc-topicuscom-inc-completes-agreement-to-acquire-1484-of-treasury-shares-in-the-capital-of-asseco-poland-sa",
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
        <Link href="/asseco" className="hover:text-foreground">
          Asseco
        </Link>
        <span className="px-2">/</span>
        <span className="text-foreground">Analysis</span>
      </nav>

      <h1 className="mt-4 text-3xl font-bold tracking-tight">
        Asseco Poland: the Formula segment is 62% of revenue and 12% of the profit
      </h1>
      <p className="mt-3 text-muted-foreground">
        A value read of Asseco Poland (WSE:ACP) on its own filings. In the first nine months of 2026 the group booked
        PLN 14,205.9m of revenue and PLN 1,345.1m of net profit, and PLN 656.1m of that profit belonged to Asseco&apos;s
        shareholders. The other PLN 689.0m, 51.2% of it, belonged to minority shareholders in subsidiaries Asseco
        controls without owning. Over the same nine months the group paid PLN 932.6m of dividends to those minorities,
        more than its own shareholders earned. Asseco publishes the look-through version of its own accounts, and on
        that basis the PLN 14,205.9m of revenue becomes PLN 5,433.9m. There are 80,510,294 shares outstanding and the
        stock is PLN 264.30, or 25.4x trailing attributable earnings from continuing operations.
      </p>
      <p className="mt-2 text-xs text-muted-foreground">{AS_AT}</p>

      <div className="mt-6 flex flex-wrap gap-3 text-sm">
        <Link href="/asseco" className="rounded-md border border-border px-3 py-1.5 hover:bg-muted/40">
          Everything Asseco owns
        </Link>
        <Link href="/topicus/analysis" className="rounded-md border border-border px-3 py-1.5 hover:bg-muted/40">
          Topicus, which owns 23% of it
        </Link>
        <Link href="/sygnity/analysis" className="rounded-md border border-border px-3 py-1.5 hover:bg-muted/40">
          The other Polish one
        </Link>
      </div>

      <Section id="cascade" title="Where the revenue is and where the profit goes">
        <Table
          head={[
            "Segment",
            "Revenue PLN m",
            "Share",
            "Operating profit PLN m",
            "Share",
            "Attributable profit PLN m",
            "Share",
            "Revenue per PLN of attributable profit",
          ]}
          rows={CASCADE}
          foot="Segment revenue, operating profit and net profit attributable to the Parent Company are Asseco's own figures from the operating segments note. The share columns and the last column are my arithmetic on them."
        />
        <p>
          The last column is the whole argument. Every zloty of attributable profit from the Asseco Poland segment
          comes with PLN 5.40 of revenue attached. Every zloty from the Formula Systems segment comes with PLN 109.80
          of revenue attached. The group figure, PLN 21.70, is an average of two businesses that have almost nothing in
          common from a shareholder&apos;s point of view.
        </p>
        <p>
          The reason is not operating performance. Formula&apos;s operating margin is 8.6% against 24.4% at Asseco
          Poland and 12.7% at Asseco International, which accounts for some of the gap but not most of it. The rest is
          ownership. Asseco holds 25.81% of Formula Systems and consolidates all of it, so Formula&apos;s revenue
          passes through in full and Formula&apos;s profit is split with the 74.19% that belongs to other people before
          it reaches the attributable line. Asseco&apos;s share of the Formula segment is reduced further by the PLN
          120.8m of purchase price allocation amortisation charged against that segment, which Asseco recognised when
          it bought in.
        </p>
        <p>
          It is not a static picture. Formula&apos;s contribution to attributable profit rose from PLN 46.1m to PLN
          79.9m, a 73% increase, the fastest of the three. But it rose from a base so small that an increase of PLN
          33.8m on PLN 8,772.0m of revenue is the kind of improvement a shareholder would struggle to notice.
        </p>
        <Table
          head={["Segment, nine months to 30 Sep 2025", "Revenue PLN m", "Operating profit PLN m", "Attributable profit PLN m", "Change in attributable profit"]}
          rows={PRIOR}
          foot="The 2025 comparatives are restated to show Sapiens as a discontinued operation. The change column is mine."
        />
      </Section>

      <Section id="proportional" title="Asseco does this arithmetic for you">
        <p>
          The table above is my own cut of the segment note, and it turns out to be unnecessary, because Asseco
          publishes the look-through accounts itself. It calls them proportional data, and defines them as &quot;the
          recalculation of the standalone financial data of Asseco Group subsidiary companies by a percentage
          reflecting the effective equity interest held by Asseco Poland in these companies&quot;. That is the cascade,
          computed by the company, down every chain, and it runs to a full income statement, cash flow statement and
          net cash position by segment. Anyone screening Asseco on consolidated figures is using the wrong set, and
          the right set is in the same document.
        </p>
        <Table
          head={[
            "Nine months to 30 Sep 2026",
            "Consolidated revenue PLN m",
            "Proportional revenue PLN m",
            "Share retained",
            "Proportional operating profit PLN m",
            "Proportional margin",
          ]}
          rows={PROPORTIONAL}
          foot="Both revenue columns, the proportional operating profit and the segment margins are Asseco's own, from the consolidated accounts and from the proportional presentation in the same report. The share retained column and the group margin are mine. Segment proportional revenues include inter-segment sales and so sum to PLN 5,464.3m before the eliminations in the group row."
        />
        <p>
          Three readings come out of it. The first is the scale of the difference: PLN 5,433.9m of revenue against PLN
          14,205.9m consolidated, so 61.7% of the reported top line belongs to other people. The Formula segment
          retains 11.9%, which is lower than the 25.81% Asseco owns of Formula because Formula in turn consolidates
          Matrix IT at 47.68% and TSG at 32.87%. The company has multiplied the whole chain out.
        </p>
        <p>
          The second is that the look-through business is a better business than the consolidated one. The proportional
          operating margin is 15.3% against 11.9% on consolidated figures, because the revenue being stripped out is
          mostly the low-margin Israeli and infrastructure revenue. The part Asseco owns is 24.4% margin software sold
          to Polish institutions and 11.1% margin software and payments sold across Central and South Eastern Europe.
          Consolidation flatters the size of this company and understates its quality.
        </p>
        <p>
          The third is the balance sheet. Proportional cash was PLN 2,112.3m at 30 September 2026 against PLN 4,946.2m
          consolidated, and proportional net cash including leases was PLN 773.9m, down from PLN 2,020.7m at the start
          of the year after the dividend. Proportional free cash flow for the nine months was PLN 914.0m against PLN
          1,494.2m consolidated. Asseco flags that none of the proportional data is audited or reviewed, that it is not
          IFRS, and that it &quot;should not be considered more significant than financial data disclosed in the
          consolidated financial statements&quot;. For working out what a share is worth, it is the more significant
          set.
        </p>
      </Section>

      <Section id="ownership" title="What Asseco actually owns">
        <Table
          head={["Company", "Interest at that level", "Held through", "Effective interest for an Asseco shareholder", "What it is"]}
          rows={OWNERSHIP}
          foot="The interests at each level are Asseco's and Formula's own disclosures. The effective interest column is mine, multiplying the chain: Matrix IT is 25.81% of 47.68%, Asseco Business Solutions is 47.69% of 92.33%, and so on."
        />
        <p>
          Four entities on that list are consolidated in full on an interest below 50%, and Asseco says so plainly. Its
          professional judgement note lists Formula Systems, Matrix IT, Asseco Business Solutions at 47.69% of voting
          rights and NXTBK Inc. at 39.9%, and puts the whole question under the heading of estimates &quot;whose
          estimates, if changed, could significantly affect the Group&apos;s future results&quot;. That is a company
          telling you where the consolidated accounts carry the most judgement, and the answer is the part that
          produces most of the revenue.
        </p>
        <p>
          This is why the holdings map next door is worth more than the income statement. About 350 companies are in
          the group, and the question for each is not whether Asseco runs it but what fraction of its earnings reaches
          Warsaw. For Matrix IT, Israel&apos;s largest IT services group and the largest single business in the whole
          structure, the answer is 12.31 groszy in the zloty.
        </p>
      </Section>

      <Section id="minorities" title="The cash that left">
        <Table
          head={["Nine months", "2026 PLN m", "2025 PLN m", "Note"]}
          rows={CASH_OUT}
          foot="All four cash flow lines are Asseco's own, from the financing section of the consolidated cash flow statement. The total paid to minorities is my subtotal."
        />
        <p>
          The 2026 column is flattered by one event. Formula sold Sapiens on 17 December 2025 at USD 43.50 a share and
          spent the first nine months of 2026 distributing the proceeds, which is where PLN 766.8m of the PLN 932.6m
          came from, and it also paid PLN 453.5m of Israeli income tax on the sale in the first quarter. The 2025
          column is the one to reason from: PLN 385.6m to minorities against PLN 453.2m of attributable profit, in a
          year with nothing unusual in it.
        </p>
        <p>
          The dividend Asseco paid its own shareholders is the other half of the picture. PLN 13.05 a share, PLN
          1,050.7m in total, against a parent company standalone net profit for 2025 of PLN 432.7m. The difference came
          from reserves: the general meeting on 7 May 2026 resolved to distribute the whole of the 2025 result and then
          added PLN 618.0m out of prior years&apos; retained earnings to get to the number. A holding company whose
          dividend is two and a half times its own earnings is distributing the proceeds of an asset sale, which is a
          reasonable thing to do once and not a run rate.
        </p>
      </Section>

      <Section id="earnings" title="The earnings number a screen will show you">
        <Table
          head={["Attributable net profit", "PLN m", "Per share PLN", "At PLN 264.30"]}
          rows={EARNINGS}
          foot="The period figures are Asseco's, from the quarterly report and the Management Board's report for 2025. The trailing twelve month rows, the per share figures and the multiples are mine, on the 80,510,294 shares outstanding now. Asseco's own reported 2025 earnings per share was PLN 15.97, on the lower weighted average share count that applied before it sold 12.3m treasury shares in October 2025."
        />
        <p>
          A screen built on trailing twelve month earnings shows Asseco at 15.9x, and one built on its reported 2025
          earnings per share of PLN 15.97 shows 16.6x. Both are wrong for the same reason: about PLN 500m of the PLN
          1,138.7m reported for 2025 was the gain on selling Sapiens, which Asseco put at roughly PLN 499m
          attributable, and it came from a business the group no longer owns whose earnings are gone from the
          comparatives. Strip it out and the continuing figure is PLN 839.2m, PLN 10.42 a share, and the stock is
          25.4x.
        </p>
        <p>
          That is the real multiple, and it is being paid for a group growing attributable profit at 44.8% over nine
          months. Some of that growth is also one-off. Formula&apos;s nine-month operating income includes a USD 16.6m
          gain on the dilution of its TSG stake, and the group&apos;s 2025 comparative carried PLN 143.9m of impairment
          losses in the Asseco International segment against PLN 30.3m this year. Underneath it, revenue grew 15.9% and
          operating profit 39.0%, which is genuine operating leverage in the Polish and Israeli businesses both.
        </p>
      </Section>

      <Section id="topicus" title="The 12.3 million shares that went to Topicus">
        <p>
          Asseco ran a buyback in 2023 and ended up holding 14,808,872 of its own shares at PLN 80 each, PLN 1,186.2m,
          which is 17.8% of the company. On 1 October 2025 it sold 12,318,863 of them to TSS Europe B.V. at PLN 85 a
          share, PLN 1,047.1m. TSS Europe is the European operating group of Topicus.com, which Constellation Software
          controls through a super voting share. Topicus had already bought about 9.99% of Asseco from Cyfrowy Polsat
          in January 2025, and the two transactions together took it to roughly a quarter of the company.
        </p>
        <p>
          The price was fixed in February 2025 and the sale closed eight months later, and in between the stock almost
          doubled. On 30 January 2025, the day before the first announcement, Asseco closed at PLN 107.40. On 3
          February 2025, when the agreements were signed, it closed at PLN 115.60, so PLN 85 was a 26% discount. On 1
          October 2025, when the shares actually changed hands, it closed at PLN 212.00, a 60% discount. At PLN 264.30
          the block is worth PLN 3,256m against the PLN 1,047m paid. Those comparisons are mine, on Yahoo closes;
          the share counts and the PLN 85 price are from Asseco&apos;s filings and Topicus&apos;s press release.
        </p>
        <p>
          Two readings are available and the filings do not settle between them. The first is that a strategic partner
          with Constellation&apos;s record in vertical market software was worth a discount, that the alternative was
          cancelling the shares, and that the shareholders&apos; agreement with the Adam Góral Family Foundation caps
          TSS at 27.96% so control is not being handed over cheaply. The second is that PLN 1.56bn of market value
          moved from the float to one buyer on a price set eight months earlier, and that the holders who were diluted
          were not asked. What is not in dispute is the resulting register: TSS Europe holds 23.14% and the Góral
          Family Foundation 10.96%, and they act under a shareholders&apos; agreement, so 34.10% of the votes are
          coordinated. Allianz and Nationale-Nederlanden&apos;s Polish pension funds hold 9.99% and 9.12%, and 3.00%
          is still in treasury, so once those are counted the genuinely free float is about 44% of the company. That
          is my arithmetic on the shareholder table in the report.
        </p>
        <p>
          For anyone who already owns Topicus or Constellation, this is also the reason to read Asseco twice. A stake
          this size in a group of 350 companies with a 92.33% Slovak hub and a 25.81% Israeli one is the kind of
          structure Constellation has historically bought into and then simplified.
        </p>
      </Section>

      <Section id="sotp" title="What the listed stakes are worth on their own">
        <Table
          head={["Company", "Market capitalisation PLN m", "Asseco's effective interest", "Asseco's share PLN m"]}
          rows={SOTP}
          foot="The three subsidiary market capitalisations are Asseco's own figures from the goodwill impairment note at 30 September 2026, calculated on average prices during the quarter. Asseco's own market capitalisation is mine, on the same quarterly average price of PLN 211.99 and 80,510,294 shares, so the comparison is like for like. The effective interests and the share column are mine."
        />
        <p>
          Asseco publishes those market capitalisations for a reason that has nothing to do with valuation: it uses
          them to check whether the goodwill sitting on top of each listed subsidiary is impaired. The answer every
          time is no, and by a wide margin. Asseco South Eastern Europe carries net assets of PLN 1,380.2m against a
          market value of PLN 3,758.0m, Asseco Business Solutions PLN 373.6m against PLN 2,890.3m, and Formula PLN
          4,585.6m against PLN 6,607.4m.
        </p>
        <p>
          The unlisted units get the same test without the market price, and three of them failed the first screen. At
          30 September 2026 Asseco found indications of possible impairment at Asseco PST, Asseco Spain and Asseco
          Lietuva, all in the Asseco International segment, on &quot;the achievement of weaker than budgeted results
          for the first three quarters of 2026&quot;. The value-in-use tests cleared them, and the carrying amounts
          are small, PLN 184.4m, PLN 36.3m and PLN 15.1m. The sensitivity disclosure is the useful part: Asseco Spain
          breaks even at a 13.6% terminal discount rate against the 8.8% applied, and Asseco PST at free cash flows
          falling 45.4% a year. Those are wide margins, and the company publishes them rather than asserting the
          conclusion.
        </p>
        <p>
          Read as a sum of the parts rather than as an impairment test, the same table says the three listed stakes are
          28.7% of what Asseco is worth. At 29 December closes the figure is about PLN 5,595m against PLN 21,279m, or
          26.3%, which is my arithmetic using implied share counts of 51.8m for Asseco South Eastern Europe and 33.4m
          for Asseco Business Solutions, derived by dividing the company&apos;s disclosed market capitalisations by the
          quarter&apos;s average prices. The remaining PLN 15.7bn buys the Asseco Poland segment and the unlisted part
          of Asseco International, which between them produced PLN 572.4m of the nine-month attributable profit.
        </p>
      </Section>

      <Section id="balance" title="The balance sheet">
        <Table
          head={["", "30 Sep 2026 PLN m", "31 Dec 2025 PLN m", "Note"]}
          rows={BALANCE}
          foot="Balance sheet figures are Asseco's. The percentages of attributable equity, the net cash figure and the borrowings subtotal are mine."
        />
        <p>
          Two things stand out. The first is that goodwill alone is 83% of the equity attributable to Asseco&apos;s
          shareholders, and goodwill plus other intangibles exceeds it. The accounts do not split goodwill between
          parent and minorities, so this is a ratio of two numbers that are not on exactly the same footing, but the
          direction is not in doubt: there is no tangible book value behind the attributable claim, and the group is
          still buying, PLN 380.4m of acquisitions in nine months on top of PLN 294.9m spent on minority buyouts.
        </p>
        <p>
          The second is where the cash is. The group holds PLN 4,946.2m, which looks like a fortress, and PLN 3,319.7m
          of it is in the Formula segment, where an Asseco shareholder owns 25.81%. The Asseco Poland segment holds PLN
          568.9m. Asseco&apos;s own proportional statement of financial position puts look-through cash at PLN 2,112.3m
          and look-through net cash, after all borrowings and leases, at PLN 773.9m. That is the general rule for
          reading this balance sheet: every consolidated total needs the ownership percentage applied before it means
          anything, and for the balance sheet the company applies it for you.
        </p>
        <p>
          The third is not on the face of the balance sheet at all. Asseco has granted put options to minority
          shareholders in its subsidiaries, which let them sell their stakes back to the group at a price set by
          &quot;a given company&apos;s profit for the contractual term multiplied by a predetermined coefficient&quot;.
        </p>
        <Table
          head={["Liabilities to minority shareholders", "30 Sep 2026 PLN m", "31 Dec 2025 PLN m"]}
          rows={PUTS}
          foot="All figures are Asseco's, from the other financial liabilities note. The two totals are my subtotals of the rows above them. Level 3 means the fair value is modelled on inputs that are not observable in any market."
        />
        <p>
          PLN 744.0m of puts, up from PLN 681.4m, of which PLN 584.2m sits in the Formula segment and grew by a third
          over nine months. Add the PLN 129.2m of deferred and conditional payments owed for controlling interests
          already bought and the group owes PLN 873.2m of consideration measured entirely at level 3. None of it is
          debt and all of it is a claim on future cash, on top of the PLN 294.9m of minority buyouts already paid in
          the period and the PLN 932.6m of dividends. The carrying amounts of non-controlling interests in the equity
          note are already written down for these options, so the puts and the PLN 5,264.1m of minority equity are not
          additive.
        </p>
      </Section>

      <Section id="price" title="What you are paying">
        <Table
          head={["Price", "Market cap PLN m", "P/E on continuing TTM", "Price to attributable book", "Note"]}
          rows={PRICE}
          foot="On 80,510,294 shares outstanding, excluding the 2,490,009 treasury shares, PLN 839.2m of trailing twelve month attributable profit from continuing operations and PLN 7,210.4m of equity attributable to shareholders at 30 September 2026. The market capitalisations and both ratios are mine. Prices are Yahoo closes."
        />
        <p>
          The stock is up 175% from PLN 96.20 at the end of 2024 and up 14.5% in 2026, or 20.2% with the dividend,
          after a drawdown to PLN 160.80 in March. At PLN 264.30 it is 25.4x continuing attributable earnings and 2.95x
          the book value attributable to its own shareholders, in a year when that book value fell from PLN 7,422.8m to
          PLN 7,210.4m because the dividend exceeded the comprehensive income.
        </p>
        <p>
          The first row is there as a reference point, not as a fair value. PLN 85 was a negotiated price for a 14.84%
          block agreed in February 2025 and it carried obligations with it, so it is not a mark. It is still the most
          recent price at which a sophisticated buyer with full access to the company put PLN 1bn into these shares,
          and that buyer is now up 3.1x in fifteen months.
        </p>
        <p>
          Everything above the earnings line looks completely different depending on which set of accounts you use, and
          this is where screening Asseco goes wrong.
        </p>
        <Table
          head={[
            "Trailing twelve months",
            "Consolidated PLN m",
            "Proportional PLN m",
            "Multiple on proportional",
            "Multiple on consolidated",
          ]}
          rows={MULTIPLES}
          foot="Trailing twelve month figures are mine, built as full year 2025 less the nine months to 30 September 2025 plus the nine months to 30 September 2026, on Asseco's own consolidated and proportional disclosures for each of those periods. Revenue is on market capitalisation of PLN 21,278.9m; EBITDA and operating profit are on enterprise value, which is that market capitalisation less the relevant net cash figure. The consolidated enterprise value makes no allowance for the PLN 5,264.1m of minority interests: adding them at book value takes the consolidated EBITDA multiple from 6.7x to 8.5x, which is still barely half the proportional figure."
        />
        <p>
          A screen run on consolidated figures shows a Polish software group on 1.14x sales and 6.7x EBITDA, which
          against any Western European vertical software comparable looks like a mistake in the data. Run on the
          company&apos;s own proportional figures it is 2.93x sales and 15.3x EBITDA, which is a normal price for a
          decent business and not a bargain at all. The two numbers that do not move are the ones that were always
          attributable: 25.4x reported earnings, 22.3x on the company&apos;s non-IFRS measure. The cheapness of this
          company exists only in the consolidated accounts.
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
          Asseco is two companies wearing one set of accounts. The one that matters to a shareholder is the Asseco
          Poland segment: PLN 1,954.8m of revenue at a 24.4% operating margin, PLN 359.6m of attributable profit,
          growing 51%, selling software to Polish banks, hospitals and ministries, and owned outright. The one that
          dominates the presentation is Formula Systems: PLN 8,772.0m of revenue, an 8.6% margin, and 25.81% owned. The
          consolidated income statement adds them together and the result flatters the size and understates the
          quality.
        </p>
        <p>
          The company knows this and says so in its own numbers: PLN 5,433.9m of proportional revenue against PLN
          14,205.9m consolidated, at a 15.3% operating margin rather than 11.9%. Read on attributable earnings the
          shares are 25.4x, not the 16x a screen shows, and the difference is a disposal gain that will not repeat. Read on the balance sheet there is no tangible equity behind the
          attributable claim, two thirds of the cash sits at a subsidiary that is three quarters owned by other people,
          and the minorities were paid PLN 1,227.5m in nine months. Read on governance, four entities including the
          largest are consolidated on sub-50% interests by management judgement, and 34.10% of the votes are now
          coordinated between a Dutch Constellation subsidiary and the founder&apos;s family foundation.
        </p>
        <p>
          None of that is a reason to avoid it, and the operating numbers are genuinely good: 15.9% revenue growth,
          39.0% operating profit growth, PLN 914.0m of proportional free cash flow against PLN 1,494.2m consolidated,
          on the company&apos;s own definition of both. It is a reason to use the right set of accounts before paying
          the multiple. On consolidated figures this is a 6.7x EBITDA business. On the look-through figures Asseco
          itself publishes, it is 15.3x. The cleanest version of the bull case is that
          Constellation looked at this structure, concluded the Polish business alone justified PLN 1bn for a quarter
          of the company, and has an agreement in place that lets it push for the simplification the structure
          obviously needs. The cleanest version of the bear case is that you are paying 25x for a holding company whose
          largest asset is a minority stake in a listed Israeli business whose 15,332,667 shares you could buy
          directly on Nasdaq.
        </p>
      </Section>

      <Section id="sources" title="Sources">
        <SourceList sources={SOURCES} />
        <p className="mt-4">
          The segment revenue, operating profit and attributable profit figures, the equity interests and
          non-controlling interest percentages, the dividend and minority cash flow lines, the balance sheet, the
          consolidation judgement for entities held below 50%, the subsidiary market capitalisations in the impairment
          note, the proportional revenue, operating profit, margins, free cash flow and net cash by segment and for
          the group, the put option and deferred consideration liabilities, the impairment indications and their
          sensitivities, the PLN 13.05 dividend and its funding, the PLN 85 treasury share price, Formula&apos;s
          15,332,667 shares and the 2025 full year and fourth quarter attributable profits are Asseco&apos;s and
          Formula&apos;s own figures from the filings above.
          The effective ownership percentages down each chain, the revenue per zloty of attributable profit column,
          the trailing twelve month earnings and the multiples on them, the market capitalisations, the price to book
          ratios, the sum of the parts percentages, the implied share counts for the two Warsaw-listed subsidiaries,
          the consolidated net cash figure, the share of revenue retained on a proportional basis, the trailing twelve
          month consolidated and proportional aggregates and every multiple built on them, the free float and the
          comparisons of the PLN 85 price to market prices are my arithmetic on those figures. Prices are Yahoo closes on 29 December 2026, converted at USD 1 = PLN 4.1510 where needed.
        </p>
        <p className="mt-4 text-xs">Analysis for my own reference, not investment advice.</p>
      </Section>
    </main>
  );
}
