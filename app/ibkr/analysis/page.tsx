import type { Metadata } from "next";
import Link from "next/link";
import { Section, SourceList, Table } from "@/components/analysis";

export const metadata: Metadata = {
  alternates: { canonical: "/ibkr/analysis" },
  title: "Interactive Brokers: 26.6% of a very good business | Stuckless",
  description:
    "A value read of Interactive Brokers (IBKR) on its own filings: the Up-C structure that leaves public holders with 26.6% of IBG LLC, why the 8.7% tax rate makes consolidated earnings look cheaper than they are, 5.6M accounts growing 35% while revenue per account falls 14%, and what 32x asks for.",
};

/* Figures are from Interactive Brokers Group's Form 10-Q for the quarter ended
 * 30 September 2026 and its Form 10-K for 2025, with the series behind the
 * history table taken from the SEC's XBRL company-facts API for CIK 1381197.
 * Arithmetic that is mine rather than the company's is labelled. Prices are
 * Yahoo quotes on 23 December 2026. */

const AS_AT = "Trailing twelve months to 30 September 2026; price as at 23 December 2026";

const STRUCTURE = [
  ["IBG, Inc., the listed company", "453,172,548", "26.6%"],
  ["IBG Holdings LLC", "1,248,237,849", "73.4%"],
  ["Total IBG LLC membership interests", "1,701,410,397", "100.0%"],
];

const LADDER = [
  ["Net revenues", "7,122", "Up 16% on the prior twelve months. Net interest income is 4,081 of it, 57%."],
  ["Non-interest expenses", "(1,582)", "A 78% pretax margin in the September quarter, against 79% a year earlier."],
  ["Income before income taxes", "5,540", ""],
  ["Income tax expense", "(482)", "8.7%. IBG, Inc. pays tax on its 26.6% share; the rest is allocated to members who pay their own."],
  ["Consolidated net income", "5,058", "This is the number that tempts people, and it is not available to you."],
  ["Less non-controlling interests", "(3,881)", "Holdings' 73.4% of IBG LLC, taxed in its members' hands rather than here."],
  ["Net income available to common stockholders", "1,177", "$2.60 a Class A share. Up 29% on the prior twelve months."],
];

const PRICE = [
  ["$82.13 (23 Dec 2026)", "37,213", "31.6x", "6.0x"],
  ["$98.75 (52-week high)", "44,744", "38.0x", "7.2x"],
  ["$65.98 (a year ago)", "29,896", "25.4x", "4.8x"],
  ["$63.02 (52-week low)", "28,555", "24.3x", "4.6x"],
];

const GROWTH = [
  ["2021", "2,714", "308", "1.5", "n/a"],
  ["2022", "3,067", "380", "2.0", "n/a"],
  ["2023", "4,340", "600", "2.6", "n/a"],
  ["2024", "5,185", "755", "3.1", "n/a"],
  ["2025", "6,205", "984", "3.9", "n/a"],
  ["TTM to Sep 2026", "7,122", "1,177", "5.6", "35%"],
];

const CUSTOMER = [
  ["Total accounts (thousands)", "5,576", "4,127", "+35%"],
  ["Customer equity ($bn)", "965", "758", "+27%"],
  ["Total customer DARTs (thousands)", "4,273", "3,616", "+18%"],
  ["Commission per cleared commissionable order", "$2.59", "$2.70", "-4%"],
  ["Cleared average DARTs per account, annualised", "168", "195", "-14%"],
  ["Annualised net revenue per account", "$1,373", "$1,604", "-14%"],
];

const QUESTIONS = [
  {
    q: "What happens to the 26.6% from here, and at what price?",
    why: "IBG, Inc.'s share of IBG LLC has climbed from 15.7% in 2015 to 26.6% now, and Class A shares went from 445.4 million at the end of 2025 to 453.7 million issued at 30 September 2026. The mechanism is that the listed company issues shares and uses the proceeds to buy membership interests from Holdings. Done at market it is value-neutral per share and it steadily converts insider economics into public float. It is also a permanent supply of stock, and the price at which each tranche happens is the thing that decides whether existing holders gain or lose.",
  },
  {
    q: "How much of the earnings is the rate cycle?",
    why: "Net interest income is 57% of net revenues. The 10-Q quantifies the sensitivity: a 0.25% move in US dollar rates is worth $83 million of annualised net interest income, and the same move in non-dollar benchmarks another $35 million. A full point in both directions is therefore about $332 million, 6% of pretax income. Smaller than the narrative suggests, because balances have been growing faster than rates have been falling, but it is one-way exposure.",
  },
  {
    q: "Why is revenue per account falling 14% while accounts grow 35%?",
    why: "Cleared average DARTs per account fell from 195 to 168 annualised and commission per order from $2.70 to $2.59. Each cohort of new accounts is smaller and trades less than the base it joins, which is what you would expect from international retail expansion. The company's growth therefore needs roughly 20% account growth to stand still on a revenue-per-account basis, and it is getting 35%.",
  },
  {
    q: "Is the 8.7% tax rate durable?",
    why: "It is a feature of the structure rather than a tax position: most of the income is allocated to pass-through members. Nothing in the filings suggests it changes, but it means the consolidated income statement is not comparable to a normal C-corporation's, and any analysis that capitalises consolidated net income without adjusting is overstating what an owner receives.",
  },
];

const SOURCES = [
  { label: "Form 10-Q, quarter ended 30 September 2026", url: "https://www.sec.gov/Archives/edgar/data/1381197/000138119726000163/ibkr-20260930.htm" },
  { label: "Form 10-K for 2025", url: "https://www.sec.gov/Archives/edgar/data/1381197/000138119726000062/ibkr-20251231.htm" },
  { label: "SEC company facts (XBRL) for CIK 1381197", url: "https://data.sec.gov/api/xbrl/companyfacts/CIK0001381197.json" },
  { label: "All IBKR filings on EDGAR", url: "https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001381197&type=10-&dateb=&owner=include&count=40" },
];

export default function Page() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <nav className="text-sm text-muted-foreground">
        <Link href="/screener" className="hover:text-foreground">
          Screener
        </Link>
        <span className="px-2">/</span>
        <Link href="/finance?ticker=IBKR" className="hover:text-foreground">
          IBKR
        </Link>
      </nav>

      <h1 className="mt-4 text-3xl font-bold tracking-tight">Interactive Brokers: 26.6% of a very good business</h1>
      <p className="mt-3 text-muted-foreground">
        A value read of Interactive Brokers Group (Nasdaq:IBKR) on its own filings. The consolidated business earned
        $5,058M in the twelve months to September on a 78% pretax margin, and $1,177M of that was available to the
        people who own the listed shares. Both numbers are correct and only the second one is yours. What you are
        buying at $82 is 26.6% of IBG LLC, a 35% account growth rate, and a 57% dependence on interest income.
      </p>
      <p className="mt-2 text-xs text-muted-foreground">{AS_AT}</p>

      <div className="mt-6 flex flex-wrap gap-3 text-sm">
        <Link href="/finance?ticker=IBKR" className="rounded-md border border-border px-3 py-1.5 hover:bg-muted/40">
          Live price and five-factor view
        </Link>
        <Link href="/screener" className="rounded-md border border-border px-3 py-1.5 hover:bg-muted/40">
          Where it sits on the watchlist
        </Link>
      </div>

      <Section id="structure" title="You are buying a quarter of a partnership">
        <p>
          IBG, Inc. is the listed company and it does not own the broker. It is the sole managing member of IBG LLC,
          which it consolidates, and its only material asset is a minority of that LLC&apos;s membership interests. The
          rest is held by IBG Holdings LLC, owned by the founder and chairman Thomas Peterffy, his affiliates,
          management and certain other members, who also hold the 400 Class B shares that carry votes in proportion to
          their LLC interest.
        </p>
        <Table head={["Holder of IBG LLC membership interests", "Interests", "Share"]} rows={STRUCTURE} foot="Note 4 to the 10-Q, at 30 September 2026. There were 453,103,399 Class A shares outstanding at 3 November 2026 and 400 Class B shares." />
        <p>
          This cuts the opposite way from the structure at{" "}
          <Link href="/topicus/analysis" className="underline hover:text-foreground">
            Topicus
          </Link>
          , where mixing the listed share count with consolidated figures makes the company look cheap. Here the
          consolidated income statement is struck before most of the tax, because 73.4% of the income is allocated to
          members who pay in their own hands. Capitalise consolidated net income and IBKR looks like 27.6x. Capitalise
          what reaches a Class A holder and it is 31.6x. Tax the whole thing at a normal 21% corporate rate and value
          every unit at the Class A price and you get 31.9x, which tells you the structure is not hiding anything in
          either direction once it is handled consistently. All three of those are my arithmetic.
        </p>
      </Section>

      <Section id="ladder" title="The ladder">
        <Table
          head={["Twelve months to 30 Sep 2026, $ millions", "Amount", "Note"]}
          rows={LADDER}
          foot="Built from the quarterly figures in the 10-Q and the 10-K, via the SEC's company-facts data. The trailing sums are mine; the line items are the company's. Net revenues are after interest expense, which is how IBKR reports them."
        />
        <p>
          There is very little to argue with inside that ladder, which is unusual on this site. No amortisation of
          acquired intangibles, no leases worth the name, no capitalised development, no minority partners inside the
          operating business, and capital expenditure that rounds to nothing against the revenue. What the broker earns
          it earns in cash. The only two judgements that matter are the ones in the first and last lines: how much of
          the revenue is a rate phenomenon, and how little of the earnings belongs to you.
        </p>
      </Section>

      <Section id="price" title="What you are paying">
        <Table
          head={["Price", "Class A market cap $m", "P/E on attributable earnings", "Price to book"]}
          rows={PRICE}
          foot="On 453,103,399 Class A shares, trailing attributable earnings of $1,177M and attributable book value of $6,215M, which is $13.72 a share. Each row applies the same trailing figures to a different price. The screener's 36.8x uses 2025's $984M; the twelve months to September are $1,177M. My arithmetic."
        />
        <p>
          Thirty-two times earnings for a broker is a number that needs defending, and the defence is in the growth
          table rather than in the multiple. Return on attributable equity is 21%, the pretax margin is 78%, and the
          business has compounded net revenues at 21% a year since 2021 without acquisitions, without leverage of the
          sort that sinks brokers, and while handing an increasing share of the economics to public holders.
        </p>
      </Section>

      <Section id="growth" title="The record">
        <Table
          head={["Year", "Net revenues $m", "Available to common $m", "Accounts (m)", "Account growth"]}
          rows={GROWTH}
          foot="Revenues and attributable earnings from the 10-Ks and the SEC company-facts data; accounts from the 10-Q customer statistics. Earlier account counts are not given on the same basis in this table, so only the current year-over-year figure is shown."
        />
        <p>
          Net revenues went from $2,714M in 2021 to $7,122M in the trailing year, which is 21% a year, and attributable
          earnings from $308M to $1,177M, which is 31% a year. The gap between those two rates is the operating
          leverage of an automated broker: the cost of serving the five millionth account is close to the cost of
          serving the four millionth. Non-interest expenses rose 22% in the September quarter, faster than usual, on
          execution and clearing fees that are passed through and on advertising.
        </p>
      </Section>

      <Section id="accounts" title="Thirty-five percent more accounts, fourteen percent less from each">
        <Table head={["September quarter", "2026", "2025", "Change"]} rows={CUSTOMER} foot="The company's customer statistics table, except the last line, which is annualised quarterly net revenues divided by period-end accounts and is mine." />
        <p>
          This is the central operating question. Accounts are compounding at 35% and customer equity at 27%, which is
          the best growth rate of any large broker and the reason for the multiple. But each new account brings less:
          trades per account are down 14% and commission per order down 4%. The mix is shifting toward smaller
          international accounts that hold cash and trade rarely, which is good for net interest income and poor for
          commissions.
        </p>
        <p>
          The arithmetic is still strongly favourable. Thirty-five percent more accounts earning fourteen percent less
          each is sixteen percent more revenue, and that is roughly what the quarter delivered. The thing to watch is
          the day the account growth rate falls toward the decay rate in revenue per account, because at that point the
          revenue line stops growing without help from interest rates.
        </p>
      </Section>

      <Section id="rates" title="Fifty-seven percent of the revenue is interest">
        <p>
          Net interest income was $4,081M of $7,122M of net revenues. The September quarter is instructive: the average
          federal funds rate fell to 3.67% from 4.30% a year earlier and net interest margin fell to 1.99% from 2.16%,
          and net interest income still rose 19%, because average interest-earning assets went from $163bn to $213bn.
          Volume has been beating price.
        </p>
        <p>
          The 10-Q gives the sensitivity plainly: 0.25% on US dollar rates is $83M of annualised net interest income,
          and 0.25% on the relevant non-dollar benchmarks is another $35M. A full percentage point in both is about
          $332M, which is 6% of pretax income. On 16 September 2026 the Federal Reserve raised rates for the first time
          since August 2023, by 25 basis points to a 3.75% to 4.00% range, so the direction of that exposure has just
          turned. A broker whose earnings are 57% interest income is a leveraged bet on the short end of the curve
          either way, and this one is at least a bet with 5.6 million accounts growing underneath it.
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
          The business is as good as its reputation: 78% pretax margins, 21% return on the equity that belongs to
          public holders, net revenues compounding at 21% a year with no acquisitions, and an account base growing 35%.
          There is no accounting to unpick, which is rare enough to be worth saying twice. The Up-C structure is a
          governance fact rather than a valuation trick, and once tax is handled consistently it changes the multiple
          by almost nothing.
        </p>
        <p>
          The price is the argument. At $82.13 you pay 31.6x attributable earnings and 6.0x book for a business whose
          revenue is 57% interest income, whose revenue per account is falling 14% a year, and in which you own a
          quarter of the economics next to a founder who owns most of the rest. A year ago the same business cost
          25.4x and the 52-week low was 24.3x. Nothing in the filings has deteriorated, which means the move has been
          multiple rather than news. At 24x this is straightforwardly attractive. At 32x it is a fair price for
          exceptional growth, and it needs the 35% to keep coming.
        </p>
      </Section>

      <Section id="sources" title="Sources">
        <SourceList sources={SOURCES} />
        <p className="text-xs">
          Checked against the filings on 23 December 2026. The membership-interest split, the Class A and Class B share
          counts, net revenues, pretax income, the tax charge, the minority allocation, attributable earnings, book
          value, net interest income, net interest margin, average interest-earning assets, the rate sensitivities, the
          customer statistics and the September Federal Reserve move all tie to the 10-Q or the 10-K. The trailing
          twelve-month sums, every multiple, the normalised-tax comparison, revenue per account, the compound growth
          rates and the account-growth arithmetic are mine. Prices are Yahoo quotes on 23 December 2026.
        </p>
        <p className="text-xs">Analysis for my own reference, not investment advice.</p>
      </Section>
    </div>
  );
}
