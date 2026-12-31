import type { Metadata } from "next";
import Link from "next/link";
import { Section, SourceList, Table } from "@/components/analysis";

export const metadata: Metadata = {
  alternates: { canonical: "/vici/analysis" },
  title: "VICI Properties: net income down 20%, operating cash flow up 11% | Stuckless",
  description:
    "A value read of VICI Properties (NYSE:VICI) on its own filings: a $610.3m non-cash credit charge against losses it has never taken, $313.2m of it from the Fertitta take-private of Caesars, lease renewal periods starting in 2035 inside the estimate, and a stock at 0.89x book and 9.5x AFFO.",
};

/* Figures are from VICI Properties Inc.'s Form 10-Q for the quarter ended
 * 30 September 2026, filed 28 October 2026; its Form 10-K for 2025, filed
 * 25 February 2026; and the earnings release and supplemental data furnished
 * as exhibits 99.1 and 99.2 to its Form 8-K of 28 October 2026. CIK 1705696,
 * reporting under US GAAP in US dollars. The status and terms of the Caesars
 * take-private are from Caesars Entertainment's own SEC filings, CIK 1590895.
 * Arithmetic that is mine rather than the company's is labelled. Prices are
 * Yahoo quotes on 30 December 2026. */

const AS_AT = "Nine months to 30 September 2026; price as at 30 December 2026";

const BRIDGE = [
  ["Net income attributable to common stockholders", "1,741,445", "2,170,726", "-20%"],
  ["Real estate depreciation", "0", "0", "A REIT with none."],
  ["Funds from operations", "1,741,445", "2,170,726", "-20%"],
  ["Non-cash leasing and financing adjustments", "(401,130)", "(393,240)", "Rent booked but not received."],
  ["Non-cash change in allowance for credit losses", "610,314", "24,803", "The charge, added back."],
  ["Non-cash stock-based compensation", "13,629", "11,758", ""],
  ["Transaction and acquisition expenses", "2,176", "7,488", ""],
  ["Amortisation of debt issuance costs and discount", "52,759", "54,909", ""],
  ["Capitalised interest on development", "(339)", "0", ""],
  ["Other depreciation", "2,445", "2,284", ""],
  ["Capital expenditures", "(3,420)", "(939)", "For a landlord that pays for nothing."],
  ["Other losses (gains)", "595", "(792)", ""],
  ["Deferred income tax provision", "1,486", "2,848", ""],
  ["Non-cash adjustments to non-controlling interests", "(4,212)", "3,884", ""],
  ["AFFO attributable to common stockholders", "2,015,748", "1,883,729", "+7%"],
  ["Net cash provided by operating activities", "2,015,249", "1,818,047", "+11%"],
];

const ALLOWANCE = [
  ["Investments in leases, sales-type", "1,282.4", "919.2", "+363.2"],
  ["Investments in leases, financing receivables", "884.9", "769.9", "+115.0"],
  ["Investments in loans and securities", "159.0", "56.4", "+102.6"],
  ["Other assets, sales-type sub-leases", "29.7", "23.9", "+5.8"],
  ["Total allowance for credit losses", "2,356.0", "1,769.4", "+586.6"],
  ["Charge-offs since inception", "0", "0", ""],
  ["Recoveries since inception", "0", "0", ""],
];

const RENT_ROLL = [
  ["Caesars Regional Master and Joliet", "16", "740.5", "22.3%", "46.3"],
  ["MGM Master", "10", "736.2", "22.2%", "73.6"],
  ["Caesars Las Vegas Master", "2", "505.7", "15.3%", "252.8"],
  ["MGM Grand and Mandalay Bay Master", "2", "328.8", "9.9%", "164.4"],
  ["The Venetian Resort Las Vegas", "1", "308.7", "9.3%", "308.7"],
  ["Hard Rock Mirage", "1", "95.5", "2.9%", "95.5"],
  ["Golden Entertainment Master", "7", "87.0", "2.6%", "12.4"],
  ["PENN Master", "2", "81.5", "2.5%", "40.8"],
  ["JACK Entertainment Master", "2", "74.0", "2.2%", "37.0"],
  ["Century Master", "8", "63.4", "1.9%", "7.9"],
  ["Clairvest Northfield Park", "1", "54.0", "1.6%", "54.0"],
  ["Hard Rock Cincinnati", "1", "50.4", "1.5%", "50.4"],
  ["CNE Gold Strike", "1", "43.3", "1.3%", "43.3"],
  ["EBCI Southern Indiana", "1", "35.8", "1.1%", "35.8"],
  ["Lucky Strike Master", "38", "33.2", "1.0%", "0.9"],
  ["PURE Master", "6", "27.3", "0.8%", "4.5"],
  ["Foundation Gaming Master", "2", "25.4", "0.8%", "12.7"],
  ["Chelsea Piers", "1", "24.3", "0.7%", "24.3"],
  ["Club Med St. Croix, under development", "1", "0.0", "0.0%", "0.0"],
  ["Total", "103", "3,315.0", "100%", "32.2"],
];

const PROPERTIES = [
  {
    lease: "Caesars Las Vegas Master, expires 31 July 2035",
    list: "Caesars Palace Las Vegas, Harrah's Las Vegas",
  },
  {
    lease: "Caesars Joliet, 31 July 2035",
    list: "Harrah's Joliet, held in a joint venture of which VICI LP owns 80% and is managing member",
  },
  {
    lease: "Caesars Regional Master, 31 July 2035",
    list: "Caesars Atlantic City, Caesars New Orleans, Caesars Republic Lake Tahoe, Harrah's Atlantic City, Harrah's Council Bluffs, Harrah's Gulf Coast, Harrah's Lake Tahoe, Harrah's Laughlin, Harrah's Metropolis, Harrah's North Kansas City, Harrah's Philadelphia, Horseshoe Bossier City, Horseshoe Council Bluffs, Horseshoe Hammond, Horseshoe Tunica",
  },
  {
    lease: "MGM Master, 30 April 2047",
    list: "Beau Rivage, Borgata, Empire City, Excalibur, Luxor, MGM Grand Detroit, MGM National Harbor, MGM Springfield, New York-New York and The Park, Park MGM",
  },
  {
    lease: "MGM Grand and Mandalay Bay Master, 28 February 2050",
    list: "MGM Grand Las Vegas, Mandalay Bay",
  },
  {
    lease: "The Venetian, 29 February 2052",
    list: "The Venetian Resort, Las Vegas",
  },
  {
    lease: "Hard Rock, 31 December 2047 on both leases",
    list: "The Mirage, Las Vegas; Hard Rock Cincinnati",
  },
  {
    lease: "Golden Entertainment Master, 30-year initial term from April 2026",
    list: "Aquarius Casino Resort, Arizona Charlie's Boulder, Arizona Charlie's Decatur, Edgewater Casino Resort, Lakeside RV Park and Casino, Pahrump Nugget, STRAT Hotel",
  },
  {
    lease: "Century Master, 30 September 2038",
    list: "Century Casino and Hotel Edmonton, Century Casino Cape Girardeau, Century Casino Caruthersville, Century Casino St. Albert, Century Downs Racetrack, Century Mile Racetrack, Mountaineer Casino Resort, Rocky Gap Casino Resort",
  },
  {
    lease: "PURE Master, 31 January 2048",
    list: "PURE Casino Calgary, PURE Casino Edmonton, PURE Casino Lethbridge, PURE Casino Yellowhead, plus Deerfoot Inn and Casino and Great Northern Casino acquired in the June 2026 Gamehost transaction",
  },
  {
    lease: "JACK Master, 31 January 2040",
    list: "JACK Cleveland, JACK Thistledown Racino",
  },
  {
    lease: "PENN Master, 23 May 2034",
    list: "Hollywood Casino at Greektown, Margaritaville Resort Casino",
  },
  {
    lease: "Foundation Master, 31 December 2037",
    list: "Fitz, WaterView",
  },
  {
    lease: "Single-property gaming leases",
    list: "Gold Strike Tunica, leased to Cherokee Nation Businesses to 30 April 2048; Caesars Southern Indiana, leased to the Eastern Band of Cherokee Indians to 31 August 2036; Northfield Park, leased to a Clairvest affiliate after MGM sold the operations",
  },
  {
    lease: "Other experiential",
    list: "38 Lucky Strike bowling entertainment centres across various US cities to 18 October 2048; Chelsea Piers, New York, to 31 December 2055; and Club Med St. Croix, a build-to-suit still under development",
  },
];

const TERMS = [
  ["Caesars Regional Master and Joliet", "Caesars Entertainment", "740.5", "above 2% or CPI", "18 years, four 5-year options"],
  ["MGM Master", "MGM Resorts International", "736.2", "2% to year 10, then above 2% or CPI, capped at 3%", "25 years, three 10-year options"],
  ["Caesars Las Vegas Master", "Caesars Entertainment", "505.7", "above 2% or CPI", "18 years, four 5-year options"],
  ["MGM Grand and Mandalay Bay Master", "MGM Resorts International", "328.8", "2% to year 15, then above 2% or CPI, capped at 3%", "30 years, two 10-year options"],
  ["The Venetian Resort Las Vegas", "Funds managed by Apollo affiliates", "308.7", "above 2% or CPI, capped at 3%", "30 years, two 10-year options"],
  ["Hard Rock Mirage", "Hard Rock Entertainment", "95.5", "2% to year 10, then above 2% or CPI, capped at 3%", "25 years, three 10-year options"],
  ["Golden Entertainment Master", "Golden Entertainment", "87.0", "2% from year 3", "30 years, four 5-year options"],
  ["PENN Master", "PENN Entertainment", "81.5", "up to 1% subject to a minimum rent coverage ratio", "15 years, four 5-year options"],
  ["JACK Entertainment Master", "JACK Entertainment", "74.0", "above 1.5% or CPI, capped at 2.5%", "20 years, three 5-year options"],
  ["Nine smaller leases", "Century, Clairvest, Hard Rock, Cherokee Nation, EBCI, Lucky Strike, IGP, Foundation, Chelsea Piers", "357.1", "mostly above 1.5% or CPI with caps", "15 to 32 years"],
];

const PRICE = [
  ["$30.49 (52-week high)", "33,572", "50,520", "1.16x", "12.3x", "6.03%"],
  ["$28.12 (31 Dec 2025)", "30,962", "47,910", "1.07x", "11.4x", "6.54%"],
  ["$23.55 (30 Dec 2026)", "25,931", "42,878", "0.89x", "9.5x", "7.81%"],
  ["$22.53 (2026 low close)", "24,807", "41,755", "0.86x", "9.1x", "8.17%"],
];

const QUESTIONS = [
  {
    q: "Has VICI ever lost a dollar of rent?",
    why: "No. The allowance rollforward in the 10-Q shows charge-offs of zero and recoveries of zero, in both periods presented, and the accounting policy note says so in terms: \u201cWe are unable to use our historical data to estimate losses as we have no loss history to date.\u201d The $2,356.0m of allowance now carried against the lease and loan book is therefore built entirely from a third-party analytics firm's probability of default and loss given default estimates, drawn from 40 years of public companies with similar credit profiles. That is a defensible way to meet ASC 326. It is not evidence about VICI's tenants.",
  },
  {
    q: "What is the 2035 problem?",
    why: "GAAP requires the credit loss estimate to run over the full lease term, and for the Caesars Regional Master Lease and the Joliet Lease the term under GAAP includes tenant renewal periods that begin on 1 August 2035. So a material part of the charge taken in the third quarter of 2026 is an estimate of losses during option periods nine years out, against estimated market rent at that time. The company says as much. Whatever one thinks of the number, nobody is in a position to know it, and it moves reported earnings today.",
  },
  {
    q: "How exposed is VICI to the Fertitta deal?",
    why: "Caesars is 38% of contractual rent across 18 properties on two master leases, and the credit rating agency downgrade that triggered $313.2m of the quarter's charge was explicitly about the capital structure Caesars will have after the Fertitta take-private closes. The leases themselves do not change: they are triple-net, parent-guaranteed, with 18-year initial terms and four renewal options each. What changes is the parent guarantee's quality. Caesars shareholders approved the $31.00 a share deal on 22 September 2026, and as at 30 December the stock was $29.73, a spread of about 4% that says the market still sees regulatory risk.",
  },
  {
    q: "Is AFFO a fair measure here, or is it the usual REIT flattery?",
    why: "For nine months AFFO was $2,015,748 thousand and net cash provided by operating activities was $2,015,249 thousand, a difference of $499 thousand, or 0.02%. That is as close as these two numbers get in any REIT I have looked at, and it is the strongest argument that VICI's AFFO is cash rather than a construction. The reason is the absence of the usual suspects: no real estate depreciation to add back, almost no maintenance capital expenditure, and a non-cash leasing adjustment that runs against the company rather than for it.",
  },
  {
    q: "What does the stock price imply about the rent?",
    why: "At $23.55 the market capitalisation is $25,931m and, with net debt of $16,947.5m, the enterprise value is $42,878m. Total annualised contractual rent plus loan income is $3,619.0m, which is 8.4% of that enterprise value. Buying the whole company at today's price would be buying 39.4 years of contractual, mostly CPI-linked rent from 16 tenants at an 8.4% initial yield, with 88% of the rent parent-guaranteed and occupancy at 100%. The question the discount is asking is whether two tenants being 70% of that rent, and one of them being levered up, is worth the gap.",
  },
];

const SOURCES = [
  { label: "VICI Properties, Form 10-Q, quarter ended 30 September 2026", url: "https://www.sec.gov/Archives/edgar/data/1705696/000170569626000120/vici-20260930.htm" },
  { label: "VICI Properties, third quarter 2026 earnings release", url: "https://www.sec.gov/Archives/edgar/data/1705696/000170569626000119/viciq32026earningsrelease.htm" },
  { label: "VICI Properties, third quarter 2026 supplemental financial and operating data", url: "https://www.sec.gov/Archives/edgar/data/1705696/000170569626000119/vici3q26financialsupplem.htm" },
  { label: "VICI Properties, Form 10-K for 2025", url: "https://www.sec.gov/Archives/edgar/data/1705696/000170569626000034/vici-20251231.htm" },
  { label: "Caesars Entertainment SEC filings, including the 22 September 2026 vote result", url: "https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001590895&type=8-K&dateb=&owner=include&count=40" },
  { label: "SEC XBRL company facts, CIK 1705696", url: "https://data.sec.gov/api/xbrl/companyfacts/CIK0001705696.json" },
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
        <span className="text-foreground">VICI Properties</span>
      </nav>

      <h1 className="mt-4 text-3xl font-bold tracking-tight">
        VICI Properties: net income down 20%, operating cash flow up 11%
      </h1>
      <p className="mt-3 text-muted-foreground">
        A value read of VICI Properties (NYSE:VICI) on its own filings. The gap in that headline is one line: a
        $610.3m non-cash increase in the allowance for expected credit losses, $313.2m of it because a rating agency
        downgraded Caesars over the capital structure it will have after Tilman Fertitta takes it private. VICI has
        never charged off a dollar of rent. It now carries $2,356.0m of reserves against the possibility, part of it
        covering lease renewal periods that begin in 2035. Meanwhile the rent arrived, the dividend rose for the ninth
        straight year, and the stock fell 16% to 0.89x book.
      </p>
      <p className="mt-2 text-xs text-muted-foreground">{AS_AT}</p>

      <div className="mt-6 flex flex-wrap gap-3 text-sm">
        <Link href="/screener" className="rounded-md border border-border px-3 py-1.5 hover:bg-muted/40">
          Where it sits on the watchlist
        </Link>
        <Link href="/mkl/analysis" className="rounded-md border border-border px-3 py-1.5 hover:bg-muted/40">
          The same read on Markel
        </Link>
      </div>

      <Section id="shape" title="A landlord that the accounting treats as a lender">
        <p>
          VICI owns 103 properties across 26 states, a US territory and a Canadian province, of which 63 are gaming facilities, 38 are Lucky Strike bowling entertainment centres, one is Chelsea Piers in Manhattan and one is a Club Med being built in St. Croix. It also owns about 33 acres
          of undeveloped and underdeveloped land around the Las Vegas Strip. Occupancy is 100%, there are 16 tenants,
          88% of the rent carries a parent guarantee, and the weighted average lease term is 39.4 years. Caesars
          Palace, the Venetian, MGM Grand and Mandalay Bay are in there. The tenants pay everything: taxes, insurance,
          maintenance, capital expenditure. Capital expenditures for the nine months were $3,420 thousand, on a
          $48bn balance sheet.
        </p>
        <p>
          Because the leases are so long relative to the assets&apos; useful lives, almost none of the portfolio is
          accounted for as owned real estate. $24,370,572 thousand sits in investments in leases, sales-type, and
          $19,235,774 thousand in investments in leases, financing receivables. Only $148,002 thousand of land and
          $25,499 thousand of development is carried as property. The consequence shows up in the income statement,
          where the top lines read like a credit portfolio: income from sales-type leases of $1,642,668 thousand and
          income from lease financing receivables, loans and securities of $1,412,990 thousand for the nine months.
        </p>
        <p>
          Two things follow that matter for reading the numbers. Real estate depreciation is zero, so funds from
          operations and net income are the same figure, which is unheard of in a REIT. And the lease investments fall
          under ASC 326, so VICI must book an allowance for expected credit losses over the life of every lease and
          run it through the income statement every quarter. One other quirk is worth knowing: other income of $56,783
          thousand and other expenses of $56,783 thousand are the same number, a required gross-up of tenant-paid
          property costs that inflates both revenue and expenses by an identical amount and means nothing.
        </p>
      </Section>

      <Section id="cecl" title="The $610.3m charge against a loss that has never happened">
        <Table
          head={["Allowance for credit losses ($m)", "30 Sep 2026", "31 Dec 2025", "Change"]}
          rows={ALLOWANCE}
          foot="The four balances and both zero lines are VICI's, from the balance sheet note and the allowance rollforward in the 10-Q. The totals and the change column are mine, as is this: the allowance is 4.8% of the $48,917m of gross lease and loan investments, the balances above being stated net of it. One figure does not tie and the filing does not explain it. The income statement charge for the nine months is $610.3m against a $586.6m increase in the balance, a difference of $23.7m that is not charge-offs, since those are zero."
        />
        <p>
          The method is a discounted cash flow model using probability of default and loss given default estimates for
          each tenant and parent guarantor, supplied with the help of a nationally recognised data analytics firm.
          Defaults are projected over a two-year reasonable and supportable period using current tenant financials,
          then reverted to the average historical default and loss rates of public companies with similar credit
          profiles over roughly the past 40 years. VICI says plainly why it uses other companies&apos; history: it has
          none of its own.
        </p>
        <p>
          Of the $458.0m booked in the third quarter, $313.2m relates to Caesars. Two causes are given. A rating
          agency downgraded Caesars&apos; senior secured debt in anticipation of the capital structure it will carry
          after its pending acquisition, which raised the long-term default probability in the model. And the
          allowance on the Caesars Regional Master Lease and the Joliet Lease rose on revised estimates of credit
          losses during the tenant renewal periods, which commence on 1 August 2035 and which GAAP includes in the
          lease term. The rest of the charge came from tenant equity market performance, which feeds the two-year
          default probability, from loan assumptions, and from annual model updates and a weaker macroeconomic
          forecast.
        </p>
        <p>
          That is worth sitting with. A model fed partly by tenants&apos; share prices and partly by forty-year
          averages for comparable credits produced a charge, a fifth of which concerns what rent might be worth during
          option periods beginning nine years from now, and it cut reported earnings per share for the nine months
          from something like $2.16 to $1.60. None of it touched the bank account. VICI&apos;s own guidance makes the
          point for me: the company says it cannot reconcile AFFO guidance to GAAP net income because it cannot
          predict the change in the allowance. The company that computes the number will not forecast it.
        </p>
      </Section>

      <Section id="bridge" title="From net income to cash, for the nine months">
        <Table head={["($ thousands)", "9M 2026", "9M 2025", "Note"]} rows={BRIDGE} />
        <p>
          The last two rows are the test. AFFO of $2,015,748 thousand against net cash provided by operating activities
          of $2,015,249 thousand is a difference of $499 thousand, two hundredths of one percent. For once a REIT&apos;s
          adjusted measure is not a story. The reason is structural rather than virtuous: there is no depreciation to
          add back, no maintenance capital expenditure to ignore, and the one large soft adjustment runs the
          uncomfortable way.
        </p>
        <p>
          That adjustment is the $401,130 thousand of non-cash leasing and financing adjustments, deducted rather than
          added. It is the amount by which the effective interest method books more income than the cash rent the
          tenants actually paid, and it is 12.8% of total revenues. Anyone reading VICI off the revenue line is reading
          about an eighth more income than arrived. AFFO takes it out. GAAP leaves it in. On this particular item the
          non-GAAP measure is the conservative one, which is not the usual direction of travel.
        </p>
      </Section>

      <Section id="caesars" title="Caesars, Fertitta, and 38% of the rent">
        <p>
          Caesars Entertainment agreed on 28 May 2026 to be acquired by Tilman Fertitta&apos;s Fertitta Gaming for
          $31.00 a share in cash, a transaction valued at roughly $17.6bn including about $11.9bn of assumed debt, at a
          premium of about 49% to the unaffected price in February. Shareholders approved it on 22 September 2026 with
          65.4% of outstanding shares in favour. It has not closed: Caesars was still filing as a public company in
          December and the stock was $29.73 on 30 December, about 4% below the deal price, which is the market pricing
          the remaining antitrust and state gaming approvals. The agreement carries a $450m reverse termination fee
          tied to regulatory outcomes.
        </p>
        <p>
          For VICI the leases do not change. Caesars pays $1,246.2m a year across 18 properties on two triple-net
          master leases with 18-year initial terms, four five-year renewal options each, and escalators of the greater
          of 2% or CPI. What changes is the credit behind the guarantee, and the rating agencies have already said
          what they think of a more levered Caesars. VICI&apos;s rent claim sits ahead of $11.9bn of acquisition debt
          on assets the tenant cannot operate without, which is the position a net-lease landlord is paid to
          occupy. It is also the position that
          goes wrong slowly and then quickly, which is why the concentration matters: Caesars at 38% and MGM at 32% of
          contractual rent are 70% of the company between them, and Las Vegas Strip properties were 46% of it in the quarter, 47% across the nine months.
        </p>
      </Section>

      <Section id="portfolio" title="The rent roll and what escalates it">
        <Table
          head={["Lease", "Properties", "Annual rent $m", "Share of rent", "Rent per property $m"]}
          rows={RENT_ROLL}
          foot="Property counts and rents are VICI's, from the lease schedule in the third quarter supplemental data, stated as at October 2026. The share of rent and the rent per property columns are mine. The 103 properties are 63 gaming facilities, 38 Lucky Strike bowling entertainment centres, Chelsea Piers and the Club Med build-to-suit. The leases sum to $3,315.0m and the loan and security book adds $304.0m, giving the $3,619.0m of total annualised contractual rent and loan income the company reports."
        />
        <p>
          The right-hand column is the concentration stated plainly. The Venetian on its own pays $308.7m, which is
          more than the 38 bowling centres, the eight Century casinos, the six PURE casinos and the seven Golden
          properties put together. Two Las Vegas properties, Caesars Palace and Harrah&apos;s Las Vegas, pay $505.7m
          between them. At the other end, a Lucky Strike centre pays $0.9m and a PURE casino $4.5m, so about
          two-fifths of the properties produce about a fortieth of the rent.
        </p>
        <Table
          head={["Lease", "Tenant", "Annual rent $m", "Escalator", "Initial term"]}
          rows={TERMS}
          foot="Escalators and terms are VICI's, from the same schedule. The bottom row aggregates nine leases ranging from $63.4m to $24.3m; that total is mine."
        />
        <p>
          The escalator structure is the asset. Most of the big leases move at the greater of 2% or CPI, several with
          a 3% cap, which gives real protection against moderate inflation and gives it up in severe inflation. Two
          leases are weaker: PENN escalates up to 1% and only if a minimum rent coverage ratio is met, and Golden
          Entertainment does not escalate until year three. Against those, the Caesars leases have no cap on the CPI
          link at all, which in the 2021 to 2023 period was worth a great deal.
        </p>
        <p>
          The 2026 additions were bought at better yields than the existing book. The Golden Entertainment
          sale-leaseback closed on 30 April for $1.16bn with $87.0m of rent, which is a 7.5% initial yield on my
          arithmetic, and the operating business went to a new entity controlled by Golden&apos;s former chairman.
          The Gamehost real estate in Alberta closed on 24 June for C$200.6m with C$16.1m of rent, an 8.0% yield. VICI
          issued 24,296,255 shares for the Golden transaction, which is most of the increase in the share count from
          1,068,811,371 to 1,101,083,124 across the nine months.
        </p>
        <p>
          One date is worth separating out. All three Caesars leases, covering 18 properties and 38% of the rent,
          expire on 31 July 2035, and the renewal periods that the credit loss model is estimating losses for begin
          the following day. The concentration is not only in a tenant. It is in a tenant and a date.
        </p>
        <h3 className="mt-8 font-medium text-foreground">Every property, by lease</h3>
        <dl className="mt-3 space-y-3">
          {PROPERTIES.map((p) => (
            <div key={p.lease}>
              <dt className="font-medium text-foreground">{p.lease}</dt>
              <dd className="mt-1">{p.list}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4">
          Property names, locations and initial expiration dates are from the lease and property tables in Item 2 of
          the 2025 annual report, updated for the transactions that have closed since: the Golden portfolio in April
          2026, the Gamehost properties in June 2026, and the move of Northfield Park from the MGM Master Lease to a
          new Clairvest lease. Locations are omitted here for length and are in the annual report.
        </p>
      </Section>

      <Section id="loans" title="The part that is becoming a credit fund">
        <p>
          Alongside the leases VICI runs a loan and security book: $4,128.0m committed, $3,162.5m funded, a weighted
          average term of 2.5 years, a weighted average yield of 9.6%, and $304.0m of annualised income. It funded
          $1,158,733 thousand of new loans in the nine months and took $589,501 thousand of repayments, so the balance
          grew from $2,525,457 thousand to $2,984,010 thousand. At 9.6% against lease cap rates in the sevens and
          eights, this is the highest-yielding thing VICI does.
        </p>
        <p>
          It is also where the credit risk is least disguised. The allowance against loans and securities went from
          $56.4m to $159.0m across the nine months, nearly tripling, and $39.9m of that was the initial allowance on
          new lending rather than deterioration. Short-dated construction and mezzanine lending to casino developers
          at 9.6% is a different business from collecting rent from Caesars Palace on a 39-year lease, and it is
          growing faster than the leases are.
        </p>
      </Section>

      <Section id="capital" title="Debt, and a REIT buying its own stock">
        <p>
          Net debt was $16,947.5m at quarter end against last quarter annualised adjusted EBITDA, giving net leverage
          of 4.8x. The ratings are Baa3 from Moody&apos;s, BBB- from S&amp;P and BBB- from Fitch, all stable, all the
          lowest rung of investment grade. The covenant cushions are wide: net debt to adjusted total assets is 34%
          against a 60% limit, senior secured net debt is 6% against 40%, interest coverage is 4.1x against a 1.5x
          minimum, and unencumbered assets cover unsecured debt 322% against a 150% minimum. VICI issued $1.75bn of
          senior notes in the quarter to refinance the 2026 maturities and added a $500m term loan A due January 2032
          in November.
        </p>
        <p>
          The more interesting line is the one after quarter end: the board authorised a share repurchase programme of
          up to $2.0 billion, which is 7.7% of the market capitalisation. REITs do not usually buy back stock, because
          the whole model is issuing equity above net asset value to fund acquisitions below it. Authorising a
          buyback is a statement that the equity is no longer the cheap currency, and at 0.89x book and a 7.81%
          dividend yield that statement is defensible. Whether they use it is the thing to watch, because a REIT that
          retains only 26% of AFFO after the dividend has to choose between repurchases and growth.
        </p>
      </Section>

      <Section id="price" title="What you are paying">
        <Table
          head={["Price", "Market cap $m", "Enterprise value $m", "Price to book", "Price to AFFO", "Dividend yield"]}
          rows={PRICE}
          foot="On 1,101,083,124 shares outstanding at 30 September 2026, book value attributable to VICI stockholders of $29,011,715 thousand, which is $26.35 a share, net debt of $16,947.5m as the company reports it, AFFO guidance for 2026 of $2.47 to $2.48 a diluted share, and the declared quarterly dividend of $0.46 annualised at $1.84. Every column except the price is mine. Prices are Yahoo closes; the 52-week low of $22.43 is an intraday figure."
        />
        <p>
          The stock opened 2026 at $28.12, reached $30.36 in the first half, fell to $22.53 at the end of September,
          and is $23.55 now, down 16% on the year. Over the same period AFFO per share rose from $1.78 to $1.86 for
          the nine months and the dividend went up for the ninth consecutive year since the 2018 IPO. On the
          company&apos;s guidance the shares now change hands at 9.5x AFFO with a 7.81% dividend yield covered 1.35
          times.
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
          VICI at $23.55 is 0.89x book, 9.5x AFFO and a 7.81% dividend yield covered 1.35 times, on 39.4 years of
          contractual rent from 16 tenants at 100% occupancy with 88% of it parent-guaranteed and most of it linked to
          CPI. AFFO and cash from operations agree to within two hundredths of a percent, which is the best evidence
          available that the earnings are real. The business did not get worse in 2026: cash from operations rose 11%,
          AFFO per share rose 4.3% in the quarter, two portfolios were added at 7.5% and 8.0% initial yields, and the
          loan book earns 9.6%.
        </p>
        <p>
          What got worse is the reported number and the concentration risk behind it. A $610.3m charge took earnings
          per share for the nine months from about $2.16 to $1.60, and the largest single piece of it is a rating
          agency&apos;s view of what Caesars will look like after an $11.9bn debt-financed take-private closes.
          Caesars is 38% of the rent, MGM is 32%, and the Las Vegas Strip is 46%. The discount in the share price is
          the market&apos;s price for that, and for the fact that a 7.81% yield competes with a long Treasury rather
          than with a growth story: VICI retains 26% of AFFO, so growth requires capital markets access, and the
          board has just signalled it would rather buy its own stock than issue more.
        </p>
        <p>
          Nothing in the nine months suggests VICI will fail to collect its rent, and nothing in them suggests it can grow
          quickly from here. At 9.5x AFFO you are paid 10.5% a year on the
          current cash flow to find out which of those matters more, with inflation escalators on most of the rent and
          a tenant roster whose worst case is well understood. The $2.0bn repurchase authorisation is the first thing
          VICI has done that only makes sense if management thinks the same.
        </p>
      </Section>

      <Section id="sources" title="Sources">
        <SourceList sources={SOURCES} />
        <p className="mt-4">
          Revenues, the allowance balances and rollforward, the AFFO and EBITDA reconciliations, the lease schedule
          and escalators, the portfolio statistics, the loan book figures, the leverage and covenant ratios, the
          guidance and the buyback authorisation are VICI&apos;s own figures from the filings above. The Caesars deal
          terms and vote result are from Caesars Entertainment&apos;s filings. The allowance totals, the percentages
          of revenue and of the lease book, the aggregate of the nine smaller leases, the cap rates on the 2026
          acquisitions, the market capitalisations, enterprise values and all of the ratio columns are my arithmetic on
          those figures. Prices are Yahoo closes on 30 December 2026.
        </p>
        <p className="mt-4 text-xs">Analysis for my own reference, not investment advice.</p>
      </Section>
    </main>
  );
}
