import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  alternates: { canonical: "/kelly-partners/analysis" },
  title: "Kelly Partners: what reaches a shareholder | Stuckless",
  description:
    "A read of Kelly Partners Group (ASX:KPG) FY2026 on an attributable basis: A$159.2M of revenue against A$3.5M of statutory profit to shareholders, the leverage corrected for matched receivables, the 1%-of-revenue CEO pay formula, the 12.09% director loan, and the Nasdaq Class B terms.",
};

/* Every figure below is from the FY2026 statutory accounts, the FY26 results
 * presentation or the Form 20-F, each cited in its own section. Arithmetic that
 * is mine rather than the company's is labelled. Items I could not verify in a
 * primary filing are labelled unverified and should be treated that way. */

const AS_AT = "FY2026 accounts (year to 30 June 2026); share prices as at 7 December 2026";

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
  ["Revenue", "159,200", "Up 18.2%. Of that, 15.3 points acquired and 2.9 points organic."],
  ["Operating cash flow", "38,900", "After interest and tax. Up 24%, 104.9% cash conversion."],
  ["Less lease payments", "(6,517)", "The AASB 16 gap. 43 offices, A$37.4M of lease liabilities."],
  ["Less distributions to the 49% partners", "(15,642)", "Gross. Partners repay buy-in loans out of this."],
  ["Less maintenance capex", "(6,800)", "Approximate, and management-defined."],
  ["Free cash flow attributable to shareholders", "10,000", "22.1c per share, up 18.4%. The company calls this parent owner earnings."],
  ["Statutory NPAT attributable to shareholders", "3,533", "7.81c per share, up 3.5% on FY25."],
];

const VALUATION = [
  ["A$10.77 (Dec 2025)", "488", "2.1%", "48.8x", "45.2x", "138x"],
  ["A$4.29 (late Oct 2026)", "194", "5.1%", "19.4x", "18.0x", "55.0x"],
  ["A$4.11 (7 Dec 2026)", "186", "5.4%", "18.6x", "17.2x", "52.7x"],
  ["A$3.79 (FY26 close)", "172", "5.8%", "17.2x", "15.9x", "48.6x"],
  ["A$3.35 (52-week low)", "152", "6.6%", "15.2x", "14.0x", "42.9x"],
];

const LEVERAGE = [
  ["Borrowings only, net of matched receivables", "47.8", "45.2", "1.06x"],
  ["Borrowings only, no netting", "70.8", "45.2", "1.57x"],
  ["Including leases, net of matched receivables", "85.3", "51.7", "1.65x"],
  ["Including leases, gross", "108.2", "51.7", "2.09x"],
];

const INTEREST_INCOME = [
  ["Brett Kelly director loan", "6,390", "675.0", "12.09%"],
  ["Employee Share Trust loan", "3,648", "279.8", "~8.25%"],
  ["Loans to partners", "12,619", "≤229.2 (residual)", "≤1.8%"],
];

const DISTRIBUTIONS = [
  ["FY2026", "14,095", "15,642", "111%"],
  ["FY2025", "13,023", "19,067", "146%"],
  ["Two years", "27,118", "34,709", "128%"],
];

const QUESTIONS = [
  {
    q: "What span and what series does the 34.3% adjusted book value CAGR measure?",
    why: "The chart beside it is labelled A$3.9M in 2009 to A$54.2M in 2026. That is 16.7% a year over 17 years, not 34.3%. To reach 34.3% from A$3.9M you need roughly a nine-year window or a terminal value near A$586M. The headline and the chart endpoints cannot both be right. Four of the seventeen years, 2009 to 2012, are unaudited.",
  },
  {
    q: "What is the definition of the 23.2% group return on invested capital?",
    why: "Hold it next to a 2.2% statutory net margin on A$159.2M of revenue. A business earning 12 points of spread over an 11% cost of capital does not return A$3.5M to its owners on that revenue base. Both can hold only if the numerator is struck before amortisation and before minorities while the denominator leaves out the premiums paid for the firms.",
  },
  {
    q: "Has the A$18.2M of term debt been refinanced?",
    why: "Note 2 discloses current borrowings of A$36,884,000, of which A$18,162,000 is term debt that was still being refinanced at the date of the report. That is why current borrowings jumped 67% and most of why the working capital deficit went from A$14.0M to A$30.5M.",
  },
  {
    q: "What interest rate is charged on the A$12.6M of loans to partners?",
    why: "The accounts give a rate for the director loan and for the Canberra property loan, and are silent on the largest related balance. Total group interest income of A$1,184K leaves no room for a full 8.48% pass-through on A$12.6M, which would be about A$1.07M on its own.",
  },
];

const SOURCES = [
  { label: "FY2026 annual report", url: "https://kpg.irmau.com/pdf/0556b5c5-63cb-47c7-8985-27532436180c/Platform/ListPage/Annual-Report-to-shareholders.pdf" },
  { label: "FY26 full-year results presentation", url: "https://kpg.irmau.com/pdf/d46dfbca-659a-4f82-87f6-b6e805958b53/Platform/ListPage/FY26-Full-Year-Results-Presentation.pdf" },
  { label: "FY26 letter to shareholders", url: "https://kpg.irmau.com/pdf/0440482d-7788-41ae-a0f9-32b9634d6530/Platform/ListPage/FY26-Letter-to-Shareholders.pdf" },
  { label: "Form 20-F (SEC)", url: "https://www.sec.gov/Archives/edgar/data/2154524/000121390026123880/ea0313555-20fr12ba2_kelly.htm" },
  { label: "ASX announcements", url: "https://kpg.irmau.com/site/investor-centre/asx-announcements" },
  { label: "Shareholder fact sheet", url: "https://www.kellypartnersgroup.com.au/shareholder-factsheet" },
];

export default function Page() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <nav className="text-sm text-muted-foreground">
        <Link href="/companies" className="hover:text-foreground">
          Companies
        </Link>
        <span className="px-2">/</span>
        <Link href="/kelly-partners" className="hover:text-foreground">
          Kelly Partners
        </Link>
      </nav>

      <h1 className="mt-4 text-3xl font-bold tracking-tight">Kelly Partners: what reaches a shareholder</h1>
      <p className="mt-3 text-muted-foreground">
        An attributable read of Kelly Partners Group (ASX:KPG) on its FY2026 filings. The business grew revenue 18.2% to
        A$159.2M and delivered A$3.5M of statutory profit to the shareholders of the listed parent. Everything here is
        about the distance between those two numbers, and who stands in it.
      </p>
      <p className="mt-2 text-xs text-muted-foreground">{AS_AT}</p>

      <div className="mt-6 flex flex-wrap gap-3 text-sm">
        <Link href="/kelly-partners" className="rounded-md border border-border px-3 py-1.5 hover:bg-muted/40">
          Everything Kelly Partners owns
        </Link>
        <Link href="/finance?ticker=KPG.AX" className="rounded-md border border-border px-3 py-1.5 hover:bg-muted/40">
          Live price and five-factor view
        </Link>
      </div>

      <Section id="ladder" title="The ladder">
        <p>
          The group collects A$159.2M and the parent keeps A$3.5M of statutory profit. The steps in between are not
          irregularities, they are the model: the operating firms are 51% owned, so about half of every dollar of
          operating profit belongs to the local partners, and the client books that were bought have to be amortised.
        </p>
        <Table
          head={["FY2026, A$000", "Amount", "Note"]}
          rows={LADDER.map((r) => [r[0], r[1], r[2]])}
          foot="Operating cash flow, revenue and FCFA2S are the company's figures. The reconciliation between them is mine, from the cash flow statement and the statement of changes in equity, and it ties to A$10.0M."
        />
        <p>
          Two numbers from that table carry the whole valuation. Free cash flow attributable to shareholders is A$10.0M
          and statutory attributable profit is A$3.5M. The A$6.5M between them is principally the parent&apos;s share of amortisation of acquired
          customer relationships, which was A$9,431K in FY26 against A$7,132K in FY25, with one-off acquisition items
          alongside it. Total amortisation of intangible assets, including software, was A$9,579K against A$7,432K. If bought client books hold their
          revenue indefinitely, that amortisation is not an economic cost and A$10.0M is the right number. If they decay
          and have to be replaced by buying more firms, it is a real cost and A$3.5M is closer to the truth. With organic
          growth at 2.9 points of the 18.2, FY2026 does not settle it, and leans toward the second reading.
        </p>
      </Section>

      <Section id="price" title="What you are paying">
        <Table
          head={["Price", "Mkt cap A$M", "FCFA2S yield", "x FCFA2S", "x underlying NPATA", "x statutory"]}
          rows={VALUATION}
          foot="On 45,274,957 shares. Underlying NPATA attributable is A$10.8M (23.82c). After the approved one-for-three consolidation the multiples are unchanged: A$10.0M over ~15.1M shares is 66.3c per share."
        />
        <p>
          The fall from 49x to 19x removed an absurdity. It did not by itself create a bargain. A required yield derived
          rather than anchored: an Australian 10-year near 4.5% plus a 5% equity risk premium gives about 9.5%, and
          9.5% less 2.9% organic growth asks for roughly 6.6% on attributable free cash flow, which is about A$3.40 a
          share. Capitalising the reported 17.5% per-share growth instead gets you a much lower required yield, but that
          growth was bought, and the next section is about whether it can be bought again.
        </p>
      </Section>

      <Section id="debt" title="The debt is better than the headline, not worse">
        <p>
          The first version of this analysis treated the leverage as the problem. That was wrong, and the correction
          matters more than the original point. Two things were missed.
        </p>
        <p>
          First, comparing lease-inclusive debt to an EBITDA struck after rent is apples to oranges. Capitalise the
          leases and the A$6,517K of lease payments has to go back into EBITDA. Second, and larger: A$22.9M of the
          borrowings is matched by a loan receivable, A$12.6M of it lent to incoming partners to fund their 49% buy-ins.
          Note 12 is explicit that as those receivables amortise there is a corresponding amortisation in the financial
          liability. That slice is self-liquidating against a matching asset.
        </p>
        <Table
          head={["Basis", "Net debt A$M", "EBITDA A$M", "Leverage"]}
          rows={LEVERAGE}
          foot="Underlying EBITDA A$45.2M; A$51.7M adds back lease payments where leases are capitalised. The netting and the ratios are mine, from Notes 12 and 27. The company reports gearing of 1.52x; that implies a denominator nearer A$46.6M than the A$45.2M used here, and the annual report does not give its definition, so these rows are on one consistent basis rather than on the company&apos;s."
        />
        <p>
          The company&apos;s reported 1.52x sits at the low end of a defensible range rather than outside it, and on the
          most conservative sensible basis the figure is 1.65x. Interest cover is 3.2x on total finance costs and 5.1x on
          borrowings interest alone. Operating cash flow is A$38.9M after interest and tax at 104.9% conversion, which
          is the cash profile of a firm that bills ahead and collects fast. Westpac kept lending through a year in which
          the share price fell about 65%. This is not a stretched balance sheet.
        </p>
        <p>
          What survives is not a credit question but a growth one. Total facilities are A$89.4M against A$74.7M drawn.
          Of the A$14.7M unused, A$12.3M is overdraft and only{" "}
          <span className="font-medium text-foreground">A$2.4M is unused term loan</span>. With A$3.9M of cash, that is
          roughly one more deal of internal capacity for a strategy built on programmatic acquisition of firms with A$2M
          to A$10M of revenue, and the Nasdaq listing raises no capital. Finance costs also rose 28.0% to A$8,977K on
          14.4% more debt: they are refinancing into higher rates as facilities roll.
        </p>
      </Section>

      <Section id="order" title="Who the business pays first">
        <p>
          Finance costs were A$8,977K against A$3,533K of statutory attributable profit, so lenders receive 2.54x what
          shareholders earn, and interest consumes about 90% of the A$10.0M of attributable free cash flow. Amortisation
          of intangible assets, at A$9,579K, is a claim of similar size. Each of the two largest items ahead of a shareholder
          is nearly three times what reaches one.
        </p>
        <p className="font-medium text-foreground">The CEO is paid on revenue, not on profit or return</p>
        <p>
          Form 20-F Item 6.B, on the chairman and chief executive&apos;s service agreement: &ldquo;Total fixed annual
          remuneration based on 1% of the actual audited revenues of the Kelly Partners Group.&rdquo; Cash
          salary and fees were A$1,564,204, up 17.8% as revenue rose 18.2%. One percent of A$159.17M is A$1.592M, so the
          formula checks out. At-risk remuneration is 0% in both years, there is no short or long-term incentive, and
          the 20-F states he has never been granted or gifted equity. The filing says the quiet part itself: for fiscal
          2026 there was no link between performance and key management remuneration other than for the chairman and
          chief executive, whose remuneration is a percentage of total revenue.
        </p>
        <p>
          A$1.56M is not a large absolute number for a company of this size. The issue is the base. The formula pays on
          acquired revenue with no profit, return or integration hurdle, in a company where 15.3 of 18.2 points of
          revenue growth were bought with debt. The incentive points at exactly the behaviour the balance sheet shows.
          He also sits on the nomination and remuneration committee, and in FY25 the company engaged a remuneration
          consultant and adopted none of its recommendations.
        </p>
        <p className="font-medium text-foreground">The company lends to its CEO at 12.09%</p>
        <p>
          Note 28 and 20-F Item 7.B: a board-approved facility from 30 October 2022, limit A$6.5M, secured over ordinary
          shares held by Kelly Investments 1 Pty Ltd and personally guaranteed. The annual report says only
          &ldquo;commercial rates&rdquo;; the 20-F gives 12.09% per annum. In FY26, A$5,303,180 was advanced and
          A$3,621,661 repaid, with A$675,015 of interest charged, taking the balance to A$6,389,743 from A$4,210,753,
          and to about A$6.5M at 30 September 2026, which is the cap. Repayment was originally the earlier of October
          2026 or five business days after a US listing, and was extended in June 2026 to October 2028. It is to be
          settled by set-off against the price of shares sold by Kelly Investments 1 to the employee share trust.
          Lonergan Edwards called that fair and reasonable to non-associated shareholders, and section 13(k) of the
          Exchange Act will prohibit the facility once the shares are registered, which is why it has to go.
        </p>
        <p>
          The context, from secondary reporting rather than from filings I have read, is that roughly 34% of his stake was
          pledged to an outside lender for personal borrowings taken when the stock traded between A$7.79 and A$13.60,
          margin calls began in March 2026, and over seven million shares were taken by lenders. His holding fell from
          21,086,704 at 1 July 2025 to 16,836,118 at 30 June 2026 and then by a further 2,658,000, at A$3.66 a share. So
          while an outside lender was calling on pledged stock, the company was lending against the same asset at
          12.09%, the balance reached its cap, the deadline was pushed out two years in the middle of that episode, and
          the facility is now retired by the company&apos;s own employee share trust buying his shares.
        </p>
        <p className="font-medium text-foreground">The partners are funded at a negative spread</p>
        <p>
          Interest income was A$1,184K, up from A$227K. Allocating it from the related party notes:
        </p>
        <Table
          head={["Source", "Balance A$000", "Interest FY26 A$000", "Implied rate"]}
          rows={INTEREST_INCOME}
          foot="The allocation and implied rates are mine. The residual must also cover A$274K of third-party loans and all bank deposit interest, so the return on partner loans is lower than 1.8% and may be nil. FY25 does not allocate cleanly: interest on the Kelly loan was A$296,353 against total interest income of A$227K, so some interest is capitalised or the notes are struck on different bases."
        />
        <p>
          The group borrows at 8.48% and recovers at most 1.8% on the A$12.6M it has on-lent to partners. The most
          likely mechanic, on the numbers, is that the partner owes principal only and the interest sits as a finance
          cost in the operating entity, where the 51/49 split then shares it. On that reading the partner bears 49% of
          the financing cost of their own buy-in and the listed shareholder bears 51%, roughly A$0.5M to A$1.1M a year
          against A$3.5M of attributable profit. That is a defensible way to recruit accountants. It is not what the
          company&apos;s own description of the model says, which is that partners buy their 49%{" "}
          <span className="italic">with their own money</span>. Cash contributed by non-controlling interests in FY26,
          across eight acquisitions, was A$61,000.
        </p>
        <p>
          On partner distributions, the frequently cited claim that partners are paid more than they earn is correct and
          was understated for FY25:
        </p>
        <Table
          head={["", "NCI profit A$000", "Distributions A$000", "Ratio"]}
          rows={DISTRIBUTIONS}
          foot="The segment note warns that profit attributable to non-controlling interests excludes income tax expense and other direct costs of the parent, and partners fund their own tax from distributions, so part of the excess is tax funding rather than over-payment. FY26 at 111% is a clear improvement on FY25."
        />
      </Section>

      <Section id="classb" title="The Nasdaq move hard-codes control">
        <p>
          Shareholders approved the move on 23 October 2026 by about 99%: delist from the ASX, consolidate one-for-three,
          adopt new Class B terms, and list in the United States under the proposed ticker KPGH, raising no capital. The
          Class B terms are the part worth reading.
        </p>
        <ul className="ml-5 list-disc space-y-2">
          <li>Ten votes per Class B share on a poll, issued as a pro rata bonus of one per seven post-consolidation ordinary shares: about 2,155,950 Class B against 15,091,652 ordinary.</li>
          <li>At completion that is 12.5% of shares and <span className="font-medium text-foreground">58.8% of total voting power</span>.</li>
          <li>Class B is unlisted and cannot be transferred without company consent; any other purported transfer is void. To sell, a holder must first reclassify one-for-one into ordinary, which destroys the ten votes.</li>
          <li>No sunset, in the filing&apos;s own words: they do not convert on the passage of time, on any change in the shareholding of the founder entities, or on the death or incapacity of any person.</li>
          <li>The chairman must be a Class B director while any Class B director is willing to serve, and the chairman has a casting vote at board and general meetings. Class B directors are elected by Class B holders voting as a separate class, cannot be removed by shareholders generally unless a replacement has been appointed, and only they may increase the maximum number of directors. A board quorum requires one.</li>
          <li>Further Class B shares may be issued with the approval of Class B holders voting as a separate class, without a vote of ordinary holders.</li>
        </ul>
        <p>
          The bonus issue looks egalitarian and is not, because the only way an ordinary holder realises value from Class
          B is to reclassify it into ordinary and surrender the ten votes. That asymmetry is the mechanism, and the
          filing describes it plainly: because Class B carries ten votes each, the voting power of the founder entities
          &ldquo;will increase as other holders reclassify their Class B Shares into Ordinary Shares in order to sell
          them, even if the Founder Entities acquire no further shares.&rdquo;
        </p>
        <p>
          The numbers need care, and I had them pitched too high on a first pass. At the capital restructure completion
          date the founder entities&apos; voting power is expected to be about{" "}
          <span className="font-medium text-foreground">28.5%</span>, because the employee share trust reclassifies the
          Class B it receives. That is roughly in line with their economic holding, which falls from 14,178,118 ordinary
          shares (31.32%) at 30 October 2026 to about 12,680,422 (about 28.01%) after the trust purchase. The higher
          figures are a ceiling under a stated and extreme assumption: if the founder entities retained all of their
          ordinary and Class B shares and <span className="italic">every other holder</span> reclassified all of theirs,
          their voting power would reach about 49.2%, or about 45.3% after the trust purchase. So the honest reading is
          not that control jumps to 45% at listing. It is that the ceiling is 45% and the path there is other people
          selling.
        </p>
        <p>
          Two qualifications belong next to that, both from the same filing and both cutting against the strongest
          version of the case. Class B holders keep a majority of total voting power only while Class B represents more
          than about 9.1% of shares on issue, which means they lose it if more than roughly 27% of the Class B
          originally issued is reclassified. And a majority of voting power alone does not carry a special resolution,
          which needs at least 75% of votes cast, or any resolution that also requires separate class approval. Ordinary
          holders are not left with nothing.
        </p>
        <p>
          One more line from the same document: 20-F Item 16J, insider trading policies, reads{" "}
          <span className="font-medium text-foreground">&ldquo;Not applicable.&rdquo;</span>
        </p>
      </Section>

      <Section id="principles" title="The principles against the year">
        <p>
          The company publishes ten shareholders&apos; principles. Several were honoured in FY2026, and the strongest
          fact on its investor site is a true one: 45.3M shares on issue, fewer than at listing in 2017, which is rare
          for a serial acquirer and means principle 8 has been kept. The flip side is that not issuing equity is exactly
          why debt did the work. The anti-dilution discipline and the leverage are one decision, not two. Three
          principles do not survive the filings.
        </p>
        <ul className="ml-5 list-disc space-y-2">
          <li>
            <span className="font-medium text-foreground">Principle 6, debt isolated to the immediate businesses.</span>{" "}
            A$28.5M of the A$74.7M of borrowings sits at the parent, at 1.96x parent EBITDA, and Note 19 records a
            parent guarantee over all existing and future assets and undertakings. A parent guarantee is standard in
            bank facilities and does not make the structure imprudent. It does make the principle inaccurate.
          </li>
          <li>
            <span className="font-medium text-foreground">Principle 7, performance measured on EPS and owner earnings.</span>{" "}
            After the restructure there are about 15.09M ordinary plus 2.16M Class B ranking equally for dividends, so
            about 17.25M economic securities. Attributable free cash flow per security goes from 66.3c to 58.0c: a
            12.5% reset to the company&apos;s own chosen scoreboard, from its own capital restructure.
          </li>
          <li>
            <span className="font-medium text-foreground">Principle 10, complete transparency, calling a spade a spade.</span>{" "}
            The FY2026 summary panel on the investor site carries six metrics and not one of them is statutory profit
            attributable to shareholders or statutory EPS. It is all in the filings, so this is selection rather than
            concealment. But a page that promises to call a spade a spade and then picks those six is making a choice.
          </li>
        </ul>
        <p>
          A detail that is easy to miss: Lawrence Cunningham resigned as a non-executive director on 31 March 2025. He
          edited The Essays of Warren Buffett and wrote Quality Shareholders, and the entire framing of the investor
          site, the owners&apos; manual, the &ldquo;dear quality shareholder&rdquo; address, the voting machine quote,
          the Omaha meetup, is his vocabulary. He left the board about a year before the margin calls and roughly two
          years before a restructure that creates a permanent ten-vote share class with no sunset. The branding stayed.
        </p>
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
          Operationally the business is not broken, and the balance sheet is not the problem. On a matched-receivable
          basis leverage is about 1.06x with 3.2x interest cover and 104.9% cash conversion, which is conservative for a
          consolidator. Strip the credit argument out and three things decide the price: organic growth of 2.9 points
          with roughly one deal of internal capacity left, the unresolved A$3.5M-versus-A$10.0M question about whether
          purchased client books decay, and the governance stack.
        </p>
        <p>
          The last of those is the one that does not get refinanced. A 1%-of-revenue pay formula with nothing at risk, a
          12.09% company loan to the CEO at its cap with a two-year extension and a trust buying his shares to retire
          it, partner buy-ins funded at a negative spread, and a permanent ten-vote class whose ceiling is about 45% of
          the votes and whose path there is other holders selling, are the same fact appearing in different places. A
          low multiple compensates for a cheap asset. It compensates less well for a structure in which the founder, on
          the filing&apos;s own wording, &ldquo;could in time control the outcome of substantially all matters submitted
          to shareholders.&rdquo; Ordinary holders keep a blocking position on special resolutions, so this is not a
          company without recourse. It is a controlled company at roughly 19x attributable free cash flow, which is a
          different thing from a compounder with a governance blemish, and should be priced as one.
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
          Checked against the primary filings on 15 December 2026: the 1% remuneration formula, the 12.09% loan and its
          balances, the Class B voting and transfer terms, the founder voting percentages, Item 16J, statutory
          attributable profit, the borrowings and lease balances, finance costs and rates, interest income, partner
          loans, the A$18.2M unrefinanced term debt, the A$2.4M of unused term facility and the Cunningham resignation
          date all tie to the Form 20-F or the FY2026 annual report. Margin call and share disposal details do not: they
          are from secondary reporting and from Appendix 3Y notices as summarised by aggregators, not read off the
          originals. The
          claim that the 1% revenue base includes booked work in progress is an inference from AASB 15 revenue
          recognition, not a disclosure, and is unverified. Implied rates on partner loans, the leverage netting and the
          cash flow ladder are my arithmetic, not the company&apos;s.
        </p>
        <p className="text-xs">Analysis for my own reference, not investment advice.</p>
      </Section>
    </div>
  );
}
