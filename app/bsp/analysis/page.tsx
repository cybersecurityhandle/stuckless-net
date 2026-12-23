import type { Metadata } from "next";
import Link from "next/link";
import { Section, SourceList, Table } from "@/components/analysis";

export const metadata: Metadata = {
  alternates: { canonical: "/bsp/analysis" },
  title: "Bending Spoons: adjusted EPS up 98%, reported EPS down 3% | Stuckless",
  description:
    "A value read of Bending Spoons (Nasdaq:BSP) on its own filings: revenue up 125% and organic growth of 3%, $189M of acquired-intangible amortisation in one quarter against $586M of trailing operating income, $8.95bn of debt at 8.6% to 9.6%, and $3.68bn for the Mailchimp business Intuit bought for $12.0bn.",
};

/* Figures are from Bending Spoons S.p.A.'s Form 6-K for the quarter ended
 * 30 September 2026 (furnished 19 November 2026), its IPO prospectus on Form
 * 424B4 dated 1 July 2026, and the Forms 6-K covering the placements, the note
 * issues and the Mailchimp purchase agreement. Mailchimp's own economics come
 * from Intuit's Form 10-Q for the quarter ended 31 October 2026 and its Form
 * 10-K for fiscal 2022. Arithmetic that is mine rather than a company's is
 * labelled. Prices are Yahoo quotes on 23 December 2026. */

const AS_AT = "Trailing twelve months to 30 September 2026; price as at 23 December 2026";

const LADDER = [
  ["Revenue", "2,475", "Up 125% in the September quarter. Organic growth in that quarter was 3%."],
  ["Cost of revenue and operating expenses", "(1,889)", "Includes $341M of intangible amortisation and impairment in the nine months, running at $189M in the September quarter alone."],
  ["Operating income", "586", "A 23.7% margin. Adjusted Operating Income margin for the September quarter was 54%."],
  ["Interest expense", "(356)", "61% of operating income. The September quarter implies an 8.8% annualised cost on $4.91bn of debt."],
  ["Other income, net", "37", ""],
  ["Income before income taxes", "266", ""],
  ["Income tax expense", "(9)", "A 3.6% effective rate, helped by a $57M benefit from releasing a valuation allowance on Vimeo losses."],
  ["Net income", "257", "Diluted EPS in the September quarter was $0.13, down 3%. Adjusted EPS was $0.42, up 98%."],
];

const GAAP_VS_ADJ = [
  ["Operating income", "171,731", "423,839"],
  ["Operating margin", "22%", "54%"],
  ["Net income", "90,215", "281,646"],
  ["Diluted earnings per share", "$0.13", "$0.42"],
  ["Change on the September 2025 quarter", "Down 3%", "Up 98%"],
];

const BRIDGE = [
  ["Operating income", "171,731"],
  ["Amortisation and impairment of acquired intangible assets", "189,046"],
  ["Transaction-related costs", "19,286"],
  ["Reorganisation-related costs", "25,122"],
  ["Other adjustments", "18,655"],
  ["Adjusted Operating Income", "423,839"],
];

const HISTORY = [
  ["Revenue", "387,067", "671,053", "1,306,404", "2,475,388"],
  ["Operating income", "84,267", "127,352", "277,851", "585,736"],
  ["Interest expense", "(17,173)", "(32,605)", "(142,601)", "(356,230)"],
  ["Income before income taxes", "57,509", "104,837", "111,178", "266,272"],
  ["Income tax expense (benefit)", "103,134", "(15,840)", "(111,382)", "(9,469)"],
  ["Net income (loss)", "160,643", "88,997", "(204)", "256,803"],
  ["Diluted earnings per share", "$0.31", "$0.15", "$(0.00)", "n/a"],
  ["Net cash from operating activities", "59,154", "204,895", "290,600", "595,376"],
];

const DEBT = [
  ["Term loans drawn at 30 September 2026", "4,907", "Floating", "2031"],
  ["USD term loan B add-on, drawn in the fourth quarter", "1,250", "Floating", "2031"],
  ["Euro term loan B add-on, EUR 395M", "422", "Floating", "2031"],
  ["USD senior secured notes, settled 4 November", "1,250", "9.625%", "2032"],
  ["Euro senior secured notes, EUR 500M, settled 4 November", "534", "8.625%", "2032"],
  ["Euro senior secured notes tap, EUR 550M at 102.5, priced 2 December", "587", "8.625%", "2032"],
  ["Total principal", "8,950", "", ""],
];

const PROFORMA = [
  ["Cash and cash equivalents at 30 September 2026", "1,021"],
  ["Berkshire Hathaway placement, 10.0M shares at $33.00, closed 29 October", "330"],
  ["Institutional placement, 32.5M shares at $40.00, closed 4 December", "1,300"],
  ["Notes and term loan add-ons", "4,058"],
  ["Miro, cash portion of a $1.36bn enterprise value", "(1,065)"],
  ["Mailchimp, $3.68bn less Intuit's $368M reinvestment", "(3,312)"],
  ["Estimated pro forma cash", "2,332"],
  ["Less total debt principal", "(8,950)"],
  ["Estimated pro forma net debt", "(6,618)"],
];

const PRICE = [
  ["$59.50 (high since listing)", "41,010", "16.6x", "160x"],
  ["$40.36 (23 Dec 2026)", "27,818", "11.2x", "108x"],
  ["$33.00 (Berkshire's price, 29 Oct 2026)", "22,745", "9.2x", "89x"],
  ["$30.11 (low since listing)", "20,753", "8.4x", "81x"],
  ["$29.00 (IPO price, 1 Jul 2026)", "19,988", "8.1x", "78x"],
];

const MAILCHIMP = [
  ["What Intuit paid, 1 November 2021", "$12.0bn", "$5.7bn cash and 10.1M Intuit shares worth about $6.3bn at $625.99."],
  ["What Bending Spoons is paying", "$3.68bn", "All cash, with Intuit reinvesting about $368M of it in new Bending Spoons shares at closing."],
  ["Mailchimp segment revenue, quarter to 31 Oct 2026", "$313M", "Down from $317M a year earlier."],
  ["Mailchimp segment operating income, same quarter", "$202M", "Up from $139M, on segment expenses cut from $178M to $111M."],
  ["Goodwill Intuit assigns to the Mailchimp segment", "$641M", "Out of $14,077M group goodwill. Intuit's accumulated goodwill impairment across the whole company is $114M."],
];

const EQUITY = [
  ["IPO, 1 July 2026", "34.4M new shares at $29.00", "$998M gross to the company, with another 23.6M shares sold by existing holders."],
  ["Miro sellers, closed 26 October 2026", "About 6.2M new shares at about $47.58", "About $295M of a $1.36bn enterprise value reinvested."],
  ["Berkshire Hathaway, closed 29 October 2026", "10.0M new shares at $33.00", "$330M, for general corporate purposes and to invest in new acquisitions."],
  ["Institutional placement, closed 4 December 2026", "32.5M new shares at $40.00", "$1.30bn gross, for general corporate purposes and to fund future acquisitions."],
  ["Intuit, on closing of Mailchimp", "About $368M of new shares", "Share count fixed at signing, subject to a six-month sale restriction."],
];

const QUESTIONS = [
  {
    q: "Is the acquired-intangible amortisation a real cost?",
    why: "On this site the answer for a serial acquirer is yes, and here the number decides the whole argument. The September quarter carried $189.0M of amortisation and impairment of acquired intangibles, up 371% on the year, which annualises to about $756M. Trailing operating income for the whole company is $585.7M. The intangibles being written off are the customer relationships and technology of businesses like Evernote, Vimeo, WeTransfer, Brightcove, Eventbrite, Airtable and now Miro, and the company has to keep buying more of them to keep revenue growing, because the organic rate is 3%. Add back what you spend every year to stand still and you are not measuring earnings.",
  },
  {
    q: "What does the purchase price allocation choice do to reported profit?",
    why: "Goodwill is not amortised and acquired intangibles are. At 30 September the balance sheet carried $4,157.6M of goodwill and $3,311.5M of net intangibles, and the split between those two lines on each deal is an estimate made by the buyer. A $7.47bn pile that is 78% of total assets, allocated by management, directly sets how much amortisation flows through the income statement in the years that follow. That is normal purchase accounting and it is also a lever, and it is why the adjusted figure is the one management leads with.",
  },
  {
    q: "What happens to the 3% when the acquisitions stop?",
    why: "Revenue grew 125% in the September quarter and 3% organically. The 2026 guide is $3.07bn to $3.09bn of revenue, up about 136% on 2025, and 4% organic. Organic growth was 13% in 2025, so the underlying rate has slowed by two thirds in a year. Remini revenue declined in the September quarter. Mailchimp revenue at Intuit went from $317M to $313M. The model does not require the acquired businesses to grow, it requires them to throw off cash under lower costs, but a buyer paying 11x revenue is paying a growth price for a portfolio whose own growth is close to nothing.",
  },
  {
    q: "Who decides, and on whose votes?",
    why: "There are two classes. Ordinary shares carry one vote and are not convertible. Class A shares carry five votes and convert one for one into ordinary. The four co-founders, Matteo Danieli, Luca Ferrari, Francesco Patarnello and Luca Querella, hold the Class A and 82.71% of total voting power as set out in the prospectus. Public holders own economics and no control, in a company whose central activity is deciding what to buy and how much debt to borrow to buy it.",
  },
  {
    q: "Where is the disclosure you need?",
    why: "Bending Spoons is a foreign private issuer. It files annual reports on Form 20-F and furnishes interim results on Form 6-K, with no 10-Q obligation and no US proxy rules. The $2.37bn of senior secured notes are issued by Bending Spoons US Inc. and Bending Spoons Operations S.p.A., are not guaranteed by the listed parent, and are listed on the Luxembourg Euro MTF rather than registered with the SEC. The covenant package and the subsidiary-level financials that the noteholders see are not in the filings an equity holder reads.",
  },
];

const SOURCES = [
  { label: "Form 6-K, results for the quarter ended 30 September 2026", url: "https://www.sec.gov/Archives/edgar/data/2004711/000200471126000027/bsp-20260930x6k.htm" },
  { label: "Form 424B4, IPO prospectus dated 1 July 2026", url: "https://www.sec.gov/Archives/edgar/data/2004711/000110465926079884/tm2613674-14_424b4.htm" },
  { label: "Form 6-K, Mailchimp equity and asset purchase agreement, 19 November 2026", url: "https://www.sec.gov/Archives/edgar/data/2004711/000200471126000026/bsp-20261119x6k.htm" },
  { label: "Form 6-K, Berkshire Hathaway placement closing, 29 October 2026", url: "https://www.sec.gov/Archives/edgar/data/2004711/000200471126000024/bsp-20261029x6k.htm" },
  { label: "Form 6-K, institutional placement closing, 7 December 2026", url: "https://www.sec.gov/Archives/edgar/data/2004711/000200471126000030/bsp-20261207x6k.htm" },
  { label: "Form 6-K, euro notes tap priced 2 December 2026", url: "https://www.sec.gov/Archives/edgar/data/2004711/000200471126000029/bsp-20261202x6k.htm" },
  { label: "Intuit Form 10-Q, quarter ended 31 October 2026", url: "https://www.sec.gov/Archives/edgar/data/896878/000089687826000045/intu-20261031.htm" },
  { label: "Intuit Form 10-K for fiscal 2022, Mailchimp purchase price", url: "https://www.sec.gov/Archives/edgar/data/896878/000089687822000028/intu-20220731.htm" },
  { label: "All Bending Spoons filings on EDGAR", url: "https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0002004711&type=&dateb=&owner=include&count=40" },
];

export default function Page() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <nav className="text-sm text-muted-foreground">
        <Link href="/screener" className="hover:text-foreground">
          Screener
        </Link>
        <span className="px-2">/</span>
        <Link href="/finance?ticker=BSP" className="hover:text-foreground">
          BSP
        </Link>
      </nav>

      <h1 className="mt-4 text-3xl font-bold tracking-tight">
        Bending Spoons: adjusted EPS up 98%, reported EPS down 3%
      </h1>
      <p className="mt-3 text-muted-foreground">
        A value read of Bending Spoons S.p.A. (Nasdaq:BSP) on its own filings. In the September quarter revenue rose
        125% and organic revenue rose 3%. Diluted earnings per share fell 3% to $0.13 while Adjusted Earnings per Share
        rose 98% to $0.42. The difference between those two sentences is $189M of amortisation and impairment of
        acquired intangibles in a single quarter, against $586M of operating income for the whole trailing year, in a
        company that has just borrowed another $4.1bn at 8.6% to 9.6% to buy more of them.
      </p>
      <p className="mt-2 text-xs text-muted-foreground">{AS_AT}</p>

      <div className="mt-6 flex flex-wrap gap-3 text-sm">
        <Link href="/finance?ticker=BSP" className="rounded-md border border-border px-3 py-1.5 hover:bg-muted/40">
          Live price and five-factor view
        </Link>
        <Link href="/screener" className="rounded-md border border-border px-3 py-1.5 hover:bg-muted/40">
          Where it sits on the watchlist
        </Link>
      </div>

      <Section id="shape" title="What the company is">
        <p>
          Bending Spoons buys mature software businesses, cuts their costs, raises their prices and runs them with very
          few people. The names it has bought are familiar to anyone who has used a computer for twenty years: Evernote,
          WeTransfer, Vimeo, Brightcove, komoot, Remini, Eventbrite, AOL, Tractive, MileIQ, Harvest, Loomly, Airtable
          and, since 26 October, Miro. It is headquartered in Milan, it listed on Nasdaq on 1 July 2026 at $29.00 a
          share, and it closed the first day at $40.50.
        </p>
        <p>
          The operating idea is real and the evidence for it is in the prospectus. Revenue per employee, or Spooner in
          the company&apos;s language, went from $1.12M in 2023 to $1.64M in 2024 to $2.57M in 2025. The share of pull
          requests authored with AI went from under 10% in the first quarter of 2025 to over 90% by the end of the first
          quarter of 2026, with about 70% written by AI alone, and pull requests per engineer more than quadrupled over
          2026 at roughly half the inference cost per request. A company that can run acquired software with a fraction
          of the headcount the seller needed is a genuine edge, and it is the reason the margin on the adjusted figures
          is 54%.
        </p>
        <p>
          The question this page is about is what that edge is worth after the cost of buying the software, and whether
          the figure management leads with measures it.
        </p>
      </Section>

      <Section id="ladder" title="The ladder">
        <Table
          head={["Twelve months to 30 Sep 2026, $ millions", "Amount", "Note"]}
          rows={LADDER}
          foot="Built from the 6-K for the September quarter and the full-year figures in the prospectus: 2025 plus the nine months to September 2026 less the nine months to September 2025. The trailing sums and the implied interest rate are mine; the line items, the organic growth rate and the adjusted margin are the company's."
        />
        <p>
          Read downward and the business loses most of itself on the way. A 23.7% operating margin is respectable for
          software bought at the end of its life. Interest takes 61% of what is left. Tax takes almost nothing, because
          of loss positions inside acquired companies rather than because of anything repeatable, and the net figure of
          $257M is what $2,475M of revenue produced for the people who own the shares.
        </p>
      </Section>

      <Section id="adjusted" title="Two true sentences about the same quarter">
        <Table
          head={["September 2026 quarter, $ thousands", "As reported", "As adjusted"]}
          rows={GAAP_VS_ADJ}
          foot="Both columns are the company's, from the 6-K furnished 19 November 2026. Nothing here is my arithmetic."
        />
        <p>
          Earnings per share fell and Adjusted Earnings per Share nearly doubled, in the same three months, in the same
          business. Both are correctly calculated. The bridge between them is short and it is worth reading line by
          line.
        </p>
        <Table
          head={["From operating income to Adjusted Operating Income, $ thousands", "Amount"]}
          rows={BRIDGE}
          foot="The company's reconciliation in the 6-K. The largest line, amortisation and impairment of acquired intangible assets, grew 371% on the year."
        />
        <p>
          Three of those four add-backs are the costs of being an acquirer. Transaction costs are what you pay advisers
          to buy a company. Reorganisation costs are what you pay to cut the headcount out of the company you bought,
          which is the entire source of the margin. Amortisation of acquired intangibles is the purchase price of the
          software itself, spread over the years it earns. A business whose only growth comes from buying things is
          being asked to report as if buying things were unusual.
        </p>
        <p>
          The scale settles it. $189.0M in one quarter annualises to about $756M, which is more than the $585.7M of
          operating income the whole company earned in the trailing year. That calculation is mine, and the quarter is
          not yet a full run rate because Airtable closed on 4 September and Miro on 26 October, so the figure goes up
          from here before it goes down.
        </p>
      </Section>

      <Section id="organic" title="One hundred and twenty-five percent, and three percent">
        <Table
          head={["$ thousands", "2023", "2024", "2025", "TTM Sep 2026"]}
          rows={HISTORY}
          foot="2023 to 2025 from the prospectus summary financial data; the trailing column is mine, built as 2025 plus nine months to September 2026 less nine months to September 2025. Tax is shown as a charge, so the 2023 benefit of $103,134 appears positive against the convention in the prospectus."
        />
        <p>
          Revenue grew 237% between 2023 and 2025 and diluted earnings per share went from $0.31 to nothing. The
          prospectus says so itself: the compound growth rate from 2023 to 2025 &ldquo;was not meaningful for diluted
          earnings (loss) per share and was 82% for Adjusted Earnings per Share&rdquo;. Operating cash flow is the one
          line that compounds cleanly, from $59M to $595M, and it is also the line that flatters an acquirer most,
          because the price of the acquisitions sits in investing activities. The nine months to September show
          $515.6M of operating cash flow against $3,496.9M spent on acquisitions.
        </p>
        <p>
          Organic growth was 13% in 2025, 3% in the September quarter, and the 2026 guide of $3.07bn to $3.09bn implies
          about 4% for the year. The company is not pretending otherwise; it reports the organic figure plainly in every
          release. But a portfolio growing 3% to 4% a year is a bond with software risk, and what you pay for it has to
          be set on that basis rather than on the 125%.
        </p>
      </Section>

      <Section id="debt" title="Eight point six to nine point six percent">
        <Table head={["Instrument", "$ millions", "Rate", "Due"]} rows={DEBT} foot="Term loan balances from the 30 September balance sheet; the add-ons, the notes and their coupons from the Forms 6-K of 28 October, 2 December and the September quarter release. Euro amounts converted at 1.0677, the Yahoo rate on 23 December 2026. The conversion and the total are mine." />
        <p>
          A 9.625% coupon on senior secured paper is a high-yield rate, and it is the market&apos;s view rather than
          mine. The November issue was upsized from about $1.5bn to about $1.8bn equivalent on demand, and the euro tap
          in December priced at 102.5, so the paper has been well received. It is still the cost of the model. The
          September quarter&apos;s $107.4M of interest expense on $4.91bn of debt is an 8.8% annualised cost, and
          applying that rate to $8.95bn of principal gives about $787M a year. That is my arithmetic, and it compares
          with $585.7M of trailing operating income and $585M of trailing free cash flow after $9.6M of capital
          expenditure.
        </p>
        <p>
          The company&apos;s own leverage figure is 2.1x, which it states on a pro forma, synergy-adjusted Adjusted
          EBITDA. Each of those three qualifiers is doing work. On trailing operating income the same debt is 15x, and
          on trailing net income it is 35x.
        </p>
        <Table head={["My estimate of pro forma net debt, $ millions", "Amount"]} rows={PROFORMA} foot="Mine, not the company's. It takes the 30 September cash balance and adds or deducts each announced transaction at its stated amount, ignoring fees, purchase price adjustments and anything announced after 23 December 2026. Mailchimp has not closed and is expected to close in early 2027." />
      </Section>

      <Section id="mailchimp" title="$3.68bn for what Intuit paid $12.0bn for">
        <Table head={["Mailchimp", "Figure", "Note"]} rows={MAILCHIMP} foot="Purchase price and consideration mix from Intuit's fiscal 2022 Form 10-K; segment figures and goodwill from Intuit's Form 10-Q for the quarter ended 31 October 2026, the first period in which Mailchimp was reported as a separate segment. Multiples below are mine." />
        <p>
          This is the deal that explains the model. Intuit bought Mailchimp on 1 November 2021 for $12.0 billion,
          funding it with $5.7bn of cash, a $4.7bn term loan and 10.1 million of its own shares. Five years later it is
          selling the business for $3.68 billion, and is keeping about $368M of that in Bending Spoons stock rather
          than cash.
        </p>
        <p>
          At an annualised $1.25bn of segment revenue, Bending Spoons is paying about 2.9x revenue and about 4.6x
          segment operating income. Those are my figures and the second one needs a caveat: Intuit&apos;s segment
          operating income is struck after Mailchimp&apos;s direct selling, marketing, product development and customer
          success costs but before share-based compensation, amortisation of acquired intangibles and unallocated
          corporate overhead, so it overstates what the business earns standing alone.
        </p>
        <p>
          The most instructive line in Intuit&apos;s filing is the expense one. Mailchimp segment expenses fell from
          $178M to $111M in the year while revenue fell from $317M to $313M. Intuit took a third of the cost out of
          Mailchimp in the twelve months before agreeing to sell it, which is the same operation Bending Spoons buys
          these businesses to perform. Some of the easy work has already been done by the seller, and the price is
          being paid on the post-cut earnings.
        </p>
        <p>
          Intuit, for its part, expects to book a pre-tax gain on the sale and carries only $641M of goodwill against
          the segment, out of $14,077M group goodwill, having recorded $8,101M of goodwill on the original purchase and
          taken $114M of goodwill impairment across the entire company since. The sale price is the number that settles
          what Mailchimp turned out to be worth.
        </p>
      </Section>

      <Section id="equity" title="Everyone keeps putting equity back in">
        <Table head={["Issue", "Shares and price", "Note"]} rows={EQUITY} foot="From the prospectus and the Forms 6-K of 26 October, 29 October, 7 December and 19 November 2026. The Miro share count and price are the company's as disclosed in the Miro announcement." />
        <p>
          Berkshire Hathaway bought 10 million ordinary shares at $33.00 on 29 October for $330M, which is 1.5% of the
          656.7 million shares then outstanding and 2.9% of the ordinary class, although the company&apos;s own
          announcement describes the investor as holding about 4% of the outstanding ordinary shares. At $40.36 the
          stake is worth about $404M. That purchase came three weeks after the 30 September balance sheet on the{" "}
          <Link href="/berkshire/analysis" className="underline hover:text-foreground">
            Berkshire page
          </Link>
          , and it belongs with the $41.2bn Greg Abel deployed in his first nine months rather than with the years in
          which nothing happened.
        </p>
        <p>
          The pattern in the table is worth sitting with. The sellers of Miro reinvested about 22% of their price in
          shares. Intuit is reinvesting about 10% of its price in shares. Berkshire bought at $33.00 in October and
          institutions bought at $40.00 in December. Between the IPO and 4 December the company raised about $2.63bn of
          new equity and drew about $4.06bn of new debt, roughly $6.7bn in five months, against the $4.70bn it has
          agreed to spend on Miro and Mailchimp. A serial acquirer that can issue stock at 11x revenue and debt at 9%
          has a working engine for as long as both markets stay open, and the share count is the thing to watch: 656.7
          million at the end of October, 689.2 million now, and about 9 million more due to Intuit at closing.
        </p>
      </Section>

      <Section id="balance" title="What is on the balance sheet">
        <p>
          At 30 September total assets were $9,594.6M, of which goodwill was $4,157.6M and net acquired intangibles
          $3,311.5M. Those two lines are 78% of the company. Property and equipment is $21.0M, which for a business
          that generated $2.57M of revenue per employee in 2025 and runs no data centres of its own is the correct
          answer. Shareholders&apos; equity was
          $2,608.3M, so tangible equity is negative $4,860.8M, and the gap is the accumulated purchase price of
          software written off against borrowings.
        </p>
        <p>
          None of that is a scandal and all of it is the ordinary shape of a leveraged roll-up. It does mean two
          things. Book value tells you nothing here, so the usual value anchors are unavailable and the whole case has
          to rest on cash. And an impairment in any one of these businesses runs straight through the income statement
          with no cushion underneath it. The September quarter already contains impairment inside that $189.0M line.
        </p>
      </Section>

      <Section id="price" title="What you are paying">
        <Table
          head={["Price", "Market cap $m", "On trailing revenue", "On trailing net income"]}
          rows={PRICE}
          foot="On 689,239,155 shares: 346,498,470 ordinary plus 310,240,685 Class A outstanding after the Berkshire placement closed on 29 October, plus the 32,500,000 issued on 4 December. Trailing revenue of $2,475M and trailing net income of $257M are mine. Each row applies the same trailing figures to a different price. The trailing earnings were earned on about 648 million average diluted shares, and the $1.63bn of equity raised since has not earned anything yet."
        />
        <p>
          Add my estimated pro forma net debt of $6.6bn to the $27.8bn of market value and the enterprise is about
          $34.4bn, with roughly $0.4bn of further stock going to Intuit at closing. Against the company&apos;s own
          guide of $1.58bn to $1.60bn of 2026 Adjusted Operating Income that is about 21.7x. Against $585.7M of
          trailing reported operating income it is about 59x. Against the $3.08bn revenue guide it is about 11.2x. All
          of those are mine.
        </p>
      </Section>

      <Section id="dcf" title="What $34bn asks for">
        <p>
          Start from the company&apos;s best number and work down. Take the 2026 guide of $1.59bn of Adjusted Operating
          Income at the midpoint, which excludes Mailchimp and includes Miro only from 26 October. Deduct the roughly
          $787M of interest that $8.95bn of principal costs at the rate the September quarter implies. That leaves
          about $803M before tax, and $27.8bn of equity value is about 35x it. Tax it at 20% and it is about 43x. Those
          are my figures on the company&apos;s guide, and they are the friendly version, because the adjusted number
          has already removed the amortisation and the reorganisation costs that the model runs on.
        </p>
        <p>
          The unfriendly version is the reported one. Trailing free cash flow was $585M after capital expenditure, a
          2.1% yield on the market value and 1.7% on the enterprise. For $34.4bn to be a fair price at a 7% required
          return with no growth at all, the business needs about $2.4bn of annual owner earnings. It is producing
          between $0.6bn and $0.8bn depending on which costs you accept as real, and closing that gap requires either
          several more Mailchimps bought at these prices or an organic growth rate several times the current 3%.
        </p>
        <p>
          The bull case is coherent and does not need the accounting to be wrong. If the AI-driven cost structure is
          durable, the company can keep buying tired software at 3x revenue, run it at a 54% contribution margin and
          fund the next purchase from the last one, in a market where almost nobody else wants these assets. That is a
          real advantage, it is visible in the revenue-per-Spooner numbers, and it is worth a high multiple of whatever
          it eventually earns. The uncertainty is not whether the machine works. It is that the price already assumes
          it works for a long time, with debt at 9% and the organic base growing 3%.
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
          Bending Spoons is doing something interesting and doing it well. Buying software nobody else wants, running
          it with a tenth of the people and a tenth of the marketing, and funding the next purchase with the cash from
          the last is a strategy with real returns in it, and the Mailchimp price against what Intuit paid shows how
          wide the spread can be. The 54% adjusted margin is not fiction. The cost discipline is visible in every
          disclosure the company makes.
        </p>
        <p>
          The reported numbers are where I stop. Revenue up 125% and organic revenue up 3%. Earnings per share down 3%
          and adjusted earnings per share up 98%. $189M of acquired-intangible amortisation in one quarter against
          $586M of operating income for the year, with that quarter not yet a full run rate. Interest at 61% of
          operating income before the newest $4.1bn was drawn at 8.6% to 9.6%. A 3.6% tax rate that will not last.
          Negative tangible equity of $4.9bn. Founders holding 82.71% of the votes on a five-to-one class while public
          holders fund the acquisitions.
        </p>
        <p>
          At $40.36 the market is paying 108x reported earnings and 11.2x revenue, and about 35x the company&apos;s own
          2026 adjusted operating income after the interest that debt actually costs. Berkshire paid $33.00 in October
          and institutions paid $40.00 in December, so there is no shortage of informed money taking the other side.
          For me the price needs the roll-up to keep compounding at these terms indefinitely, and the one number that
          would make me reconsider is organic growth: at 3%, the whole return has to come from buying things, and the
          cost of buying things has gone up.
        </p>
      </Section>

      <Section id="sources" title="Sources">
        <SourceList sources={SOURCES} />
        <p className="text-xs">
          Checked against the filings on 23 December 2026. The quarterly and nine-month income statements, the balance
          sheet, the cash flow statement, the Adjusted Operating Income reconciliation, the organic growth rates, the
          2026 guidance, the share counts after each placement, the note coupons and maturities, the term loan add-ons,
          the voting power of the Class A holders, the Mailchimp purchase agreement terms and Intuit&apos;s segment and
          goodwill figures all tie to the filings listed above. The trailing twelve-month sums, every multiple, the
          implied interest rate, the pro forma net debt estimate, the enterprise value, the annualised amortisation
          figure, the Mailchimp revenue and earnings multiples and the owner-earnings arithmetic are mine. Euro amounts
          are converted at 1.0677 and prices are Yahoo quotes, both on 23 December 2026.
        </p>
        <p className="text-xs">Analysis for my own reference, not investment advice.</p>
      </Section>
    </div>
  );
}
