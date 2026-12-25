/**
 * Spanish for /peru.
 *
 * The page is about a Peruvian exchange and most of the people who would use
 * it read Spanish first, so it carries both languages behind a toggle. The
 * dictionary is keyed by the English it replaces rather than by an invented
 * key, for two reasons: the components stay readable in English, which is the
 * language the rest of this codebase is written in, and a string nobody has
 * translated yet falls back to English instead of rendering `peru.board.title`
 * at a reader.
 *
 * Interpolation uses `{name}` placeholders so that a translated sentence can
 * put its numbers in a different order from the English one, which Spanish
 * regularly needs to.
 *
 * Terms follow the exchange's own vocabulary rather than a dictionary's:
 * `nemónico` for the ticker (the BVL's API calls the field exactly that), PER
 * and P/VL for the two multiples, `acciones comunes` and `acciones de
 * inversión` for the two kinds of share.
 */

export type Lang = "en" | "es";

export const LANGS: { id: Lang; label: string; title: string }[] = [
  { id: "en", label: "EN", title: "Read this page in English" },
  { id: "es", label: "ES", title: "Leer esta página en español" },
];

const ES: Record<string, string> = {
  /* ── Shell and navigation ── */
  "Lima Stock Exchange": "Bolsa de Valores de Lima",
  Board: "Tablero",
  Screen: "Valorización",
  Watchlist: "Seguimiento",
  "← All Lima listings": "← Todos los valores de Lima",
  "No instrument called {ticker} on the Lima boards.":
    "No hay ningún instrumento llamado {ticker} en los tableros de Lima.",
  "Loading…": "Cargando…",

  "Every share listed on the BVL's own boards, priced from the exchange's public feed. Yahoo serves no data for Lima tickers, so nothing here comes through the usual stock page. The multiples in this table come from the exchange's quarterly bulletin, which prints parent-company accounts: subsidiaries are equity-accounted, so profit and equity are the shareholders' share. Open a ticker for the filings themselves, where the balance sheet, income statement, cash flow statement and capital structure are available on both the parent and the group basis, back to 2011.":
    "Todas las acciones listadas en los tableros de la BVL, con precios del feed público de la bolsa. Yahoo no entrega datos de los nemónicos de Lima, así que nada de esto pasa por la página de acciones habitual. Los múltiplos de esta tabla vienen del boletín trimestral de la bolsa, que publica los estados individuales: las subsidiarias se registran por participación patrimonial, de modo que la utilidad y el patrimonio son los atribuibles a los accionistas. Abra un nemónico para ver los estados financieros mismos, donde el balance, el estado de resultados, el flujo de efectivo y la estructura de capital están disponibles tanto en base individual como consolidada, desde 2011.",
  "Session {date}. {count} instruments, {traded} traded. History from {since}.":
    "Sesión {date}. {count} instrumentos, {traded} negociados. Historial desde {since}.",

  /* ── Board table ── */
  Ticker: "Nemónico",
  Company: "Empresa",
  Sector: "Sector",
  Last: "Último",
  Day: "Día",
  "1y": "1 año",
  "5y p.a.": "5 años anual",
  "52w range": "Rango 52 sem",
  "P/E": "PER",
  "P/B": "P/VL",
  ROE: "ROE",
  Traded: "Negociado",
  History: "Historial",
  "{shown} of {total} instruments": "{shown} de {total} instrumentos",
  "Search ticker or company": "Buscar nemónico o empresa",
  "All sectors": "Todos los sectores",
  "Hide names with no trade in {days} days":
    "Ocultar los valores sin negociación en {days} días",
  "Traded recently": "Negociadas hace poco",
  "All listings": "Todos los valores",
  "Nothing matches that filter.": "Nada coincide con ese filtro.",
  "Quoted in US dollars": "Cotizada en dólares",
  "no trades": "sin negociación",
  "Last trade {date}": "Última negociación {date}",
  "{days} days": "{days} días",
  "{low} to {high}": "{low} a {high}",
  "No filed earnings for this line": "No hay utilidades reportadas para este valor",
  "Quoted in dollars, earnings filed in soles":
    "Cotizada en dólares, utilidades reportadas en soles",
  "FY{year} earnings of {eps} a share": "Utilidad de {eps} por acción en {year}",

  /* ── Featured card ── */
  "The exchange itself": "La bolsa misma",
  "{name}. The holding company that runs this market, listed on it. It trades a handful of times a year, so the liquidity filter would otherwise hide it.":
    "{name}. El holding que opera este mercado, listado en él. Negocia un puñado de veces al año, así que el filtro de liquidez lo escondería.",
  " Figures below are the {basis} accounts for {year}.":
    " Las cifras de abajo son los estados {basis} de {year}.",
  group: "consolidados",
  parent: "individuales",
  "1 year": "1 año",
  "Market cap": "Capitalización",
  Revenue: "Ingresos",
  "Net profit": "Utilidad neta",
  "Free cash flow": "Flujo de caja libre",
  "FCF yield": "Rend. FCL",
  "Dividend yield": "Rend. dividendo",
  "Per-share figures use {shares} shares, read off capital issued ({source}): the bulletin's own count for this company is unusable.":
    "Las cifras por acción usan {shares} acciones, leídas del capital emitido ({source}): el conteo del propio boletín para esta empresa no sirve.",

  /* ── Board footnotes ── */
  "Files:": "Archivos:",
  "daily OHLCV": "OHLCV diario",
  "full statements": "estados completos",
  "Prices from the Lima exchange's own public feed ({api}), refreshed by {command}. Turnover is in soles for every instrument, including the ones quoted in dollars, and returns use the last traded close, which for a thin name can be months old.":
    "Precios del feed público de la propia bolsa de Lima ({api}), actualizados por {command}. El monto negociado está en soles para todos los instrumentos, incluidos los cotizados en dólares, y los retornos usan el último cierre negociado, que en un valor ilíquido puede tener meses.",
  "P/E, P/B and ROE come from the exchange's \"Estados Financieros Comparados\" bulletin ({from} to {to}, {count} companies), read by {command} each quarter. Earnings are the last full financial year, not trailing twelve months, and per-share figures divide by every class of share a company lists. A line quoted in dollars shows no multiples, since the filings are in soles. The statement files carry every line item the bulletin prints, about 85 accounts a company, for whatever a later question needs.":
    "El PER, el P/VL y el ROE vienen del boletín \"Estados Financieros Comparados\" de la bolsa ({from} a {to}, {count} empresas), leído cada trimestre por {command}. Las utilidades son las del último ejercicio completo, no de los últimos doce meses, y las cifras por acción dividen entre todas las clases de acción que la empresa lista. Un valor cotizado en dólares no muestra múltiplos, porque los estados están en soles. Los archivos de estados llevan cada partida que el boletín publica, unas 85 cuentas por empresa, para lo que haga falta después.",

  /* ── Screen ── */
  Any: "Todas",
  "S/1k a day": "S/1k al día",
  "S/10k a day": "S/10k al día",
  "S/100k a day": "S/100k al día",
  "Compounders only": "Solo compounders",
  "ROE at or above 12% on median, never negative, cash conversion 0.8 or better, net debt under twice equity, five filed years or more":
    "ROE de 12% o más en la mediana, nunca negativo, conversión de caja de 0.8 o mejor, deuda neta por debajo de dos veces el patrimonio, cinco ejercicios reportados o más",
  "No filings index. Run npm run refresh-bvl-eeff.":
    "No hay índice de estados financieros. Ejecute npm run refresh-bvl-eeff.",
  "Nothing clears that filter.": "Nada pasa ese filtro.",
  "{shown} of {valued} companies that can be valued":
    "{shown} de {valued} empresas que se pueden valorizar",
  "Filed figures on the group basis where the company reports one, profit and equity as attributable to its own shareholders, and market capitalisation summed across every class that trades at each class's own price. Where a company keeps a class unlisted, the {listed} column says how much of its capital is on the board and the multiples carry the rest at the same value per unit of capital. A company is left out rather than guessed at: {blocked} are listed below the table with the reason.":
    "Cifras reportadas en base consolidada cuando la empresa la presenta, utilidad y patrimonio atribuibles a sus propios accionistas, y capitalización sumada sobre cada clase que negocia al precio de esa clase. Cuando una empresa mantiene una clase sin listar, la columna {listed} dice cuánto de su capital está en el tablero y los múltiplos llevan el resto al mismo valor por unidad de capital. Antes que adivinar, la empresa queda fuera: {blocked} aparecen debajo de la tabla con el motivo.",

  /* ── Screen columns ── */
  "Traded a day": "Negociado al día",
  "Turnover in soles averaged over every session the market held in the last year, the ones this company's shares did not trade in included":
    "Monto negociado en soles promediado sobre todas las sesiones que tuvo el mercado en el último año, incluidas aquellas en que estas acciones no negociaron",
  "Days a year": "Días al año",
  "Sessions a year its shares trade in, averaged over the whole history. The figure in brackets is the last twelve months.":
    "Sesiones al año en que sus acciones negocian, promediadas sobre toda la historia. La cifra entre paréntesis son los últimos doce meses.",
  "Float a year": "Flotante al año",
  "What share of the listed value changed hands over the last year. Days a year says how often it deals; this says how much.":
    "Qué proporción del valor listado cambió de manos en el último año. Días al año dice con qué frecuencia negocia; esto dice cuánto.",
  "The classes that trade, each at its own price": "Las clases que negocian, cada una a su propio precio",
  Listed: "Listado",
  "Share of subscribed capital that trades. Below 100% the multiples carry the unlisted classes at the same value per unit of capital.":
    "Proporción del capital suscrito que negocia. Por debajo de 100% los múltiplos llevan las clases no listadas al mismo valor por unidad de capital.",
  "Median of the last six filed years; the second figure is the worst of them":
    "Mediana de los últimos seis ejercicios reportados; la segunda cifra es el peor de ellos",
  "To holders": "A accionistas",
  "Free cash flow from the cash flow statement, over company value":
    "Flujo de caja libre del estado de flujos, sobre el valor de la empresa",
  "Dividends and buybacks paid, over company value":
    "Dividendos y recompras pagados, sobre el valor de la empresa",
  "Revenue p.a.": "Ingresos anual",
  "Compound growth across the filed years": "Crecimiento compuesto a lo largo de los ejercicios reportados",

  /* ── Screen rows ── */
  "This company has not filed since then: the multiples divide today's price by an old year":
    "Esta empresa no reporta desde entonces: los múltiplos dividen el precio de hoy entre un ejercicio antiguo",
  "Files in {from} and trades in {to}: converted at {rate}, the board's own rate at the close of {year}":
    "Reporta en {from} y negocia en {to}: convertido a {rate}, el tipo de cambio del propio tablero al cierre de {year}",
  dollars: "dólares",
  soles: "soles",
  "Median {depth} on the sessions it did trade": "Mediana de {depth} en las sesiones en que sí negoció",
  "{traded} of the last {total} sessions": "{traded} de las últimas {total} sesiones",
  "{amount} changed hands over the last year": "{amount} cambiaron de manos en el último año",
  "What trades. The whole company comes to {value} at the same value per unit of capital.":
    "Lo que negocia. La empresa entera llega a {value} al mismo valor por unidad de capital.",
  "Only this much of the subscribed capital is on the board; the rest is an unlisted class, usually the voting one":
    "Solo esta parte del capital suscrito está en el tablero; el resto es una clase sin listar, por lo general la que vota",
  "The share count works out to a par value above S/10 a share in a company that trades regularly, which is what a count covering only the free float looks like. A parent or the state may hold unlisted shares of the same class, and the capital accounts cannot separate one holder of a class from another.":
    "El número de acciones implica un valor nominal mayor a S/10 por acción en una empresa que negocia con regularidad, que es como se ve un conteo que cubre solo el flotante. Una matriz o el Estado pueden tener acciones no listadas de la misma clase, y las cuentas de capital no distinguen a un tenedor de otro dentro de una clase.",
  "min {roe}": "mín {roe}",

  /* ── Blocked section ── */
  "Listed, traded, and not valued here: {count}": "Listadas, negociadas y no valorizadas aquí: {count}",
  "Not one of these is a currency mismatch any more, and not one is a share count. What is left are the companies that list so little of their capital that pricing the rest off it would be extrapolation rather than valuation, and the funds and securitisation trusts, where the accounts filed belong to the manager and not to the thing that trades. A further {noMarket} lines are left out of both counts for want of a market: {never} have never printed a trade and {quiet} have not printed one in six weeks, and a price nobody has paid is not a price.":
    "Ninguna de estas es ya un desajuste de moneda, y ninguna es un problema de conteo de acciones. Lo que queda son las empresas que listan tan poco de su capital que valorizar el resto a partir de ello sería extrapolar y no valorizar, y los fondos y patrimonios fideicometidos, donde los estados reportados son los de la administradora y no los del instrumento que negocia. Otros {noMarket} valores quedan fuera de ambos conteos por falta de mercado: {never} nunca han registrado una operación y {quiet} no registran ninguna en seis semanas, y un precio que nadie ha pagado no es un precio.",
  "Show all {count}": "Ver las {count}",
  Hide: "Ocultar",
  "{amount} a day": "{amount} al día",
  "barely trades": "casi no negocia",
  "no filings": "sin estados financieros",
  "never traded": "nunca negoció",
  "not traded recently": "sin negociar hace tiempo",
  "classes quoted in different currencies": "clases cotizadas en monedas distintas",
  "quote and filings in different currencies": "cotización y estados en monedas distintas",
  "no capital account filed": "no reporta cuenta de capital",
  "no share count for the class that trades": "sin conteo de acciones para la clase que negocia",
  "too little of the capital trades": "negocia muy poco del capital",
  "a fund, not a company": "un fondo, no una empresa",

  /* ── Screen footnotes ── */
  "Multiples here come from the filings themselves, not the quarterly bulletin the board table uses, so they are group figures where a company files them, struck in the currency the shares are quoted in. Earnings are the last full financial year, never trailing twelve months, and the year is printed beside each company because some of these have stopped filing. Return on equity is the median of the last six filed years with the worst of them beside it, since one good year on this board says very little.":
    "Los múltiplos aquí vienen de los estados financieros mismos, no del boletín trimestral que usa la tabla del tablero, así que son cifras consolidadas cuando la empresa las presenta, calculadas en la moneda en que cotizan las acciones. Las utilidades son las del último ejercicio completo, nunca de los últimos doce meses, y el año aparece junto a cada empresa porque algunas han dejado de reportar. El retorno sobre patrimonio es la mediana de los últimos seis ejercicios reportados con el peor de ellos al lado, porque un buen año en este tablero dice muy poco.",
  "{dollarFilers} of these companies keep their accounts in dollars while their shares are quoted in soles, and {solFilers} the reverse. Their filings are converted at the rate the exchange itself closed the filed year at, read off the dollar-quoted lines' own books: the API gives their price in dollars and their turnover in soles, so the quotient over volume is the rate the market cleared at. The 2025 year end comes to 3.3645, which is the figure the board's own bulletin uses. A converted row is marked {fx} beside the filing year, and the rate is the year's close rather than today's, so a multiple moves when the company does and not when the sol does.":
    "{dollarFilers} de estas empresas llevan sus cuentas en dólares mientras sus acciones cotizan en soles, y {solFilers} al revés. Sus estados se convierten al tipo de cambio al que la propia bolsa cerró el ejercicio reportado, leído de los libros de los valores cotizados en dólares: la API da su precio en dólares y su monto negociado en soles, así que el cociente sobre el volumen es el tipo al que liquidó el mercado. El cierre de 2025 sale 3.3645, que es la cifra que usa el propio boletín de la bolsa. Una fila convertida lleva {fx} junto al año reportado, y el tipo es el del cierre del año y no el de hoy, de modo que un múltiplo se mueve cuando se mueve la empresa y no cuando se mueve el sol.",
  "one does": "una",
  "{n} do": "{n}",
  "Turnover is in soles for every line, dollar-quoted ones included, and is averaged over every session the market held rather than over the handful a thin line dealt in: the median on days that traded is in the tooltip, and the gap between the two is the whole story of this board. Days a year is the average across a line's full history, with the last twelve months in brackets, and Float a year is what share of the listed value actually changed hands.":
    "El monto negociado está en soles para todos los valores, incluidos los cotizados en dólares, y se promedia sobre todas las sesiones que tuvo el mercado y no sobre el puñado en que negoció un valor ilíquido: la mediana de los días que negociaron está en el tooltip, y la distancia entre ambas es toda la historia de este tablero. Días al año es el promedio sobre la historia completa del valor, con los últimos doce meses entre paréntesis, y Flotante al año es qué proporción del valor listado efectivamente cambió de manos.",
  "Every account of every filer as CSV": "Todas las cuentas de todos los emisores en CSV",
  "every year's rate": "el tipo de cambio de cada año",

  /* ── Watchlist ── */
  "The names worth following, kept by hand in {file}. The figures are computed from the filings and the price feed, so only the words below each company are written down; every number refreshes with the data. A note is a record of why a name was picked up, not a case for owning it, and none of them has been checked against an annual report.":
    "Los valores que vale la pena seguir, mantenidos a mano en {file}. Las cifras se calculan de los estados financieros y del feed de precios, así que lo único escrito a mano son las palabras debajo de cada empresa; todos los números se actualizan con los datos. Una nota es el registro de por qué se recogió un valor, no un argumento para comprarlo, y ninguna ha sido contrastada contra una memoria anual.",
  "Why it is here": "Por qué está aquí",
  "What would break it": "Qué lo rompería",
  "Worst year": "Peor año",
  "Cash conversion": "Conversión de caja",
  "Operating cash flow over net profit": "Flujo de caja operativo sobre utilidad neta",
  "Net debt / equity": "Deuda neta / patrimonio",
  "Averaged over every session the market held. Median {depth} on the sessions it did trade.":
    "Promediado sobre todas las sesiones que tuvo el mercado. Mediana de {depth} en las sesiones en que sí negoció.",
  "Sessions a year it trades in, over its whole history. {traded} of the last {total} sessions.":
    "Sesiones al año en que negocia, sobre toda su historia. {traded} de las últimas {total} sesiones.",
  "What share of the listed value changed hands in the last year: {amount} of it.":
    "Qué proporción del valor listado cambió de manos en el último año: {amount}.",
  "The classes that trade. The whole company comes to {value}.":
    "Las clases que negocian. La empresa entera llega a {value}.",
  "Share of subscribed capital on the board. The rest is an unlisted class, and the multiples carry it at the same value per unit of capital.":
    "Proporción del capital suscrito que está en el tablero. El resto es una clase sin listar, y los múltiplos la llevan al mismo valor por unidad de capital.",
  "All of the subscribed capital is on the board": "Todo el capital suscrito está en el tablero",
  "Median of {years} filed years, worst {worst}":
    "Mediana de {years} ejercicios reportados, el peor {worst}",
  "Over {years} filed years": "Sobre {years} ejercicios reportados",

  /* ── Company page: header and chart ── */
  "Quoted in dollars": "Cotizada en dólares",
  "last trade {date}": "última negociación {date}",
  "no trades on record": "sin negociación registrada",
  "Price history": "Historial de precios",
  // Mes and month share an M, so 1M and 6M carry over; a year is año, so Y
  // becomes A. Listed even where they are identical, so that the coverage
  // check can tell a deliberate match from a string nobody has translated.
  "1M": "1M",
  "6M": "6M",
  "1Y": "1A",
  "5Y": "5A",
  Max: "Máx",
  "No price history on file.": "No hay historial de precios en archivo.",
  "Too few sessions in this window. {count} on record since {since}.":
    "Muy pocas sesiones en esta ventana. {count} en archivo desde {since}.",

  /* ── Basis switch ── */
  Group: "Consolidado",
  Parent: "Individual",
  "The company and its subsidiaries, line by line": "La empresa y sus subsidiarias, línea por línea",
  "The parent company alone, subsidiaries equity-accounted":
    "La empresa matriz sola, con las subsidiarias por participación patrimonial",
  "Not filed on this basis": "No reportado en esta base",
  "{template} template": "Plantilla {template}",
  Filer: "Emisor",
  "IFRS company": "Empresa NIIF",
  Bank: "Banco",
  Insurer: "Aseguradora",
  "Pension manager": "AFP",
  "Clearing house": "Cámara de compensación",
  " · {count} filed years to {year}": " · {count} ejercicios reportados hasta {year}",
  " (Q{quarter}, year in progress)": " (T{quarter}, ejercicio en curso)",
  " · reported in {currency}": " · reportado en {currency}",
  "US dollars": "dólares",
  "{rate} soles a dollar at the close of {year}": "{rate} soles por dólar al cierre de {year}",
  "The last session of {year} on this exchange cleared at {rate} soles a dollar, read off the dollar-quoted lines' own turnover. Yields below are struck at that rate; the filed figures themselves are left in the currency the company reports in.":
    "La última sesión de {year} en esta bolsa liquidó a {rate} soles por dólar, leído del monto negociado de los propios valores cotizados en dólares. Los rendimientos de abajo se calculan a ese tipo; las cifras reportadas mismas se dejan en la moneda en que reporta la empresa.",

  /* ── Session card ── */
  Session: "Sesión",
  "Previous close": "Cierre anterior",
  Open: "Apertura",
  Bid: "Compra",
  Ask: "Venta",
  "Day range": "Rango del día",
  "52-week range": "Rango 52 semanas",
  "{pct}% of the way up the range": "{pct}% del recorrido del rango",
  Volume: "Volumen",
  "Traded value": "Monto negociado",
  "In soles, as the exchange reports it": "En soles, como lo reporta la bolsa",
  Trades: "Operaciones",

  /* ── Valuation card ── */
  Valuation: "Valorización",
  "Profit and equity from the bulletin's parent-company accounts, in soles, over every share the company has issued rather than only the class that trades. The cards below use the filings themselves, on the basis chosen above and in the currency the company reports in, so the two sets of figures need not agree.":
    "Utilidad y patrimonio de los estados individuales del boletín, en soles, sobre todas las acciones que la empresa ha emitido y no solo la clase que negocia. Las tarjetas de abajo usan los estados financieros mismos, en la base elegida arriba y en la moneda en que reporta la empresa, así que los dos conjuntos de cifras no tienen por qué coincidir.",
  "Company value": "Valor de la empresa",
  "Not shown: dollar quote against filings in soles":
    "No se muestra: cotización en dólares contra estados en soles",
  "Each class that trades at its own price ({listed}), and the unlisted classes at the same value per unit of capital":
    "Cada clase que negocia a su propio precio ({listed}), y las clases sin listar al mismo valor por unidad de capital",
  "Each class the company has issued, at its own price":
    "Cada clase que la empresa ha emitido, a su propio precio",
  "Of that, on the board": "De eso, en el tablero",
  "{pct}% of subscribed capital": "{pct}% del capital suscrito",
  "Shares (all classes)": "Acciones (todas las clases)",
  "Every class, the unlisted one included. The bulletin counts only what trades.":
    "Todas las clases, incluida la no listada. El boletín cuenta solo lo que negocia.",
  "EPS (FY{year})": "UPA ({year})",
  "Book value a share": "Valor en libros por acción",
  "EPS growth p.a.": "Crecimiento de UPA anual",

  /* ── Returns card ── */
  Returns: "Retornos",
  "5 years p.a.": "5 años anual",
  "Turnover averaged over every session the market held in the last year, the ones this line did not trade in included":
    "Monto negociado promediado sobre todas las sesiones que tuvo el mercado en el último año, incluidas aquellas en que este valor no negoció",
  "Depth when it deals": "Profundidad cuando negocia",
  "Median turnover on the sessions this line actually traded, over two years":
    "Mediana del monto negociado en las sesiones en que este valor efectivamente negoció, sobre dos años",
  "Sessions a year this line trades in, averaged over its whole history":
    "Sesiones al año en que negocia este valor, promediadas sobre toda su historia",
  "Days traded, last year": "Días negociados, último año",
  "{traded} of {total}": "{traded} de {total}",
  "Shares traded, last year": "Acciones negociadas, último año",
  "Against {amount} of value, in soles": "Contra {amount} de monto, en soles",
  "Sessions on file": "Sesiones en archivo",
  "History since": "Historial desde",
  "Main (RV1)": "Principal (RV1)",
  "Thin (RV2)": "Ilíquido (RV2)",
  "Filed years": "Ejercicios reportados",

  /* ── Capital structure ── */
  "Capital structure · FY{year}": "Estructura de capital · {year}",
  "Every class of share the company has subscribed, from its capital accounts, whether or not it trades. Peruvian companies carry two kinds: acciones comunes, which vote, and acciones de inversion, which do not and which began as a compulsory profit share for employees. Dozens of companies on this board list only the second kind and leave the voting shares unlisted, so the share count the bulletin prints is a fraction of the company.":
    "Todas las clases de acción que la empresa ha suscrito, según sus cuentas de capital, negocien o no. Las empresas peruanas llevan dos tipos: acciones comunes, que votan, y acciones de inversión, que no votan y que nacieron como una participación obligatoria de los trabajadores en las utilidades. Decenas de empresas de este tablero listan solo el segundo tipo y dejan las comunes sin listar, de modo que el número de acciones que publica el boletín es una fracción de la empresa.",
  "Here {pct}% of the capital is on the board.": "Aquí el {pct}% del capital está en el tablero.",
  "Here every class is on the board.": "Aquí todas las clases están en el tablero.",
  Class: "Clase",
  "On the board": "En el tablero",
  Capital: "Capital",
  "Of capital": "Del capital",
  Shares: "Acciones",
  Par: "Nominal",
  Price: "Precio",
  Value: "Valor",
  "Traded, 1y": "Negociado, 1 año",
  "Shares of this class that changed hands over the last year, and what share of the class that is":
    "Acciones de esta clase que cambiaron de manos en el último año, y qué proporción de la clase representan",
  Common: "Comunes",
  Investment: "De inversión",
  votes: "votan",
  "no vote": "no votan",
  "not listed": "sin listar",
  "Read off this class's capital at the other class's par, because only a listed class is counted anywhere. The two pars need not agree.":
    "Leído del capital de esta clase al valor nominal de la otra clase, porque en ninguna parte se cuenta más que una clase listada. Los dos nominales no tienen por qué coincidir.",
  est: "est",
  "All classes": "Todas las clases",
  "The value above is only the part of the company that trades. Carried at the same value per unit of capital, the whole company comes to {whole}. That is an assumption. Backus is the one company on this board with both kinds listed, and there it holds to within about an eighth: against S/29.10 a sol of par for the non-voting class, its B series prices at S/29.00 and its A series, which is most of the voting class, at S/25.50. Voting shares being the cheaper per unit of capital, a company whose only listed line is the non-voting class tends to read dearer this way than it is.":
    "El valor de arriba es solo la parte de la empresa que negocia. Llevada al mismo valor por unidad de capital, la empresa entera llega a {whole}. Eso es un supuesto. Backus es la única empresa de este tablero con ambos tipos listados, y ahí el supuesto se cumple dentro de un octavo: contra S/29.10 por sol de nominal de la clase sin voto, su serie B cotiza a S/29.00 y su serie A, que es la mayor parte de la clase con voto, a S/25.50. Como las acciones con voto resultan más baratas por unidad de capital, una empresa cuyo único valor listado es la clase sin voto tiende a leerse más cara de lo que es.",
  "Capital over this count comes to {par} of par a share. That is ordinary in a company that is closely held and barely trades, and several here are: Prima AFP's shares are S/1,000 each. In one that trades regularly it is instead the signature of a count covering only the free float, with a parent or the state holding unlisted shares of the same class. If that is the case here, the count is too small and every per-share figure on this page too large. The capital accounts cannot separate one holder of a class from another, so it is flagged rather than corrected.":
    "El capital sobre este conteo da {par} de valor nominal por acción. Eso es normal en una empresa de capital cerrado que casi no negocia, y varias aquí lo son: las acciones de Prima AFP valen S/1,000 cada una. En una que negocia con regularidad es más bien la señal de un conteo que cubre solo el flotante, con una matriz o el Estado teniendo acciones no listadas de la misma clase. Si ese es el caso aquí, el conteo es muy chico y toda cifra por acción de esta página es muy grande. Las cuentas de capital no distinguen a un tenedor de otro dentro de una clase, así que se señala en vez de corregirse.",
  "Shares held in treasury: {amount} of capital, which the figures above do not net off.":
    "Acciones en tesorería: {amount} de capital, que las cifras de arriba no descuentan.",
  "Par is capital over shares, and it is not the same for both kinds. Peruvian capital accounts were restated for inflation, so a par of S/0.68 or S/1.25 is ordinary here and says nothing is wrong.":
    "El valor nominal es el capital sobre las acciones, y no es el mismo para ambos tipos. Las cuentas de capital peruanas fueron reexpresadas por inflación, así que un nominal de S/0.68 o S/1.25 es normal aquí y no indica que haya nada mal.",

  /* ── Cash cards ── */
  "Cash, FY{year}": "Caja, {year}",
  "Operating cash flow": "Flujo de caja operativo",
  "Capital spending": "Inversión en capital",
  "Property, plant and equipment plus intangibles":
    "Propiedad, planta y equipo más intangibles",
  "Operating cash flow over net profit. Near or above 1 means the profit arrived.":
    "Flujo de caja operativo sobre utilidad neta. Cerca de 1 o por encima significa que la utilidad llegó.",
  Investing: "Inversión",
  Financing: "Financiamiento",
  "Cash at year end": "Caja al cierre del ejercicio",
  "Free cash flow a share": "Flujo de caja libre por acción",
  "Over {shares} shares ({source})": "Sobre {shares} acciones ({source})",
  "To shareholders": "A los accionistas",
  "Dividends paid": "Dividendos pagados",
  Buybacks: "Recompras",
  "Returned in all": "Devuelto en total",
  "Payout of profit": "Reparto de la utilidad",
  "What went out to holders, against the year's net profit":
    "Lo que salió hacia los accionistas, contra la utilidad neta del ejercicio",
  "Payout yield": "Rendimiento del reparto",
  "Against market cap": "Contra la capitalización",
  "Against market cap, the filings converted at {rate}":
    "Contra la capitalización, con los estados convertidos a {rate}",
  "Not shown: filings and quote in different currencies":
    "No se muestra: estados y cotización en monedas distintas",
  "Free cash flow yield": "Rendimiento del flujo de caja libre",
  "Free cash flow over market cap": "Flujo de caja libre sobre la capitalización",
  "Free cash flow over market cap, converted at {rate}":
    "Flujo de caja libre sobre la capitalización, convertido a {rate}",
  Acquisitions: "Adquisiciones",

  /* ── Balance card ── */
  "Balance and margins": "Balance y márgenes",
  "Total assets": "Activos totales",
  Equity: "Patrimonio",
  "Attributable to this company's shareholders; the group earned {amount}":
    "Atribuible a los accionistas de esta empresa; el grupo ganó {amount}",
  "Attributable to this company's shareholders; a further {amount} belongs to minorities in subsidiaries":
    "Atribuible a los accionistas de esta empresa; otros {amount} corresponden a minoritarios en subsidiarias",
  Borrowings: "Deuda financiera",
  "Net debt": "Deuda neta",
  "Borrowings less cash": "Deuda financiera menos caja",
  "Net debt to equity": "Deuda neta sobre patrimonio",
  "Net interest income": "Margen financiero neto",
  "Operating margin": "Margen operativo",
  "Net margin": "Margen neto",
  "Return on assets": "Retorno sobre activos",
  "Return on equity": "Retorno sobre patrimonio",
  "Earnings a share": "Utilidad por acción",
  "On {basis} profit": "Sobre la utilidad {basis}",

  /* ── Cash flow by year ── */
  "Cash flow as filed · {basis}": "Flujo de caja como fue reportado · {basis}",
  "parent company": "empresa individual",
  "From the cash flow statement itself, not reconstructed. Payments are negative, so free cash flow is operating cash flow plus capital spending. Figures in {currency}.":
    "Del estado de flujos de efectivo mismo, no reconstruido. Los pagos son negativos, así que el flujo de caja libre es el flujo operativo más la inversión en capital. Cifras en {currency}.",
  Year: "Año",
  "Operating cash": "Caja operativa",
  Capex: "Capex",
  Conversion: "Conversión",
  Dividends: "Dividendos",
  "Over {years} filed years: operating cash flow {ocf} a year, revenue {revenue}, equity {equity}.":
    "Sobre {years} ejercicios reportados: flujo de caja operativo {ocf} al año, ingresos {revenue}, patrimonio {equity}.",
  "Per-share figures use {shares} shares, from the {source}{why}.":
    "Las cifras por acción usan {shares} acciones, tomadas de {source}{why}.",
  // The three values shareCount() stamps on a count, plus the capital-accounts
  // reading the company page prefers over all of them
  "capital accounts": "las cuentas de capital",
  bulletin: "el boletín",
  capital: "el capital emitido",
  "capital, par assumed": "el capital emitido, nominal supuesto",
  ", because the bulletin counts only the class that trades and that is a fraction of this company":
    ", porque el boletín cuenta solo la clase que negocia y esa es una fracción de esta empresa",
  ", because the bulletin's count for this company is unusable":
    ", porque el conteo del propio boletín para esta empresa no sirve",
  "Every account, every filer, as CSV": "Todas las cuentas, todos los emisores, en CSV",
  "(filter on {code}).": "(filtrar por {code}).",

  /* ── Filed figures ── */
  "Filed figures": "Cifras reportadas",
  "Profit, equity and revenue from the exchange's quarterly bulletin, over every share in issue. Parent-company accounts, so revenue is the parent's own and means little for a holding company; the group figures are in the tables above. The share count is the bulletin's where it counts the whole company, and the capital accounts' where it counts only the class that trades.":
    "Utilidad, patrimonio e ingresos del boletín trimestral de la bolsa, sobre todas las acciones en circulación. Estados individuales, así que los ingresos son los de la matriz sola y dicen poco de un holding; las cifras consolidadas están en las tablas de arriba. El número de acciones es el del boletín cuando cuenta la empresa entera, y el de las cuentas de capital cuando cuenta solo la clase que negocia.",
  "Nothing filed for this line.": "Nada reportado para este valor.",
  EPS: "UPA",
  "Revenue (parent)": "Ingresos (individual)",
  "Every line item this company filed, about 85 accounts a year:":
    "Todas las partidas que reportó esta empresa, unas 85 cuentas al año:",
  "(whole-market CSV, filter on {ticker}).":
    "(CSV de todo el mercado, filtrar por {ticker}).",
};

/** What a translated string's `{placeholders}` get filled with. */
export type Vars = Record<string, string | number>;

export type T = (en: string, vars?: Vars) => string;

function fill(s: string, vars?: Vars) {
  if (!vars) return s;
  return s.replace(/\{(\w+)\}/g, (whole, key: string) =>
    key in vars ? String(vars[key]) : whole,
  );
}

/**
 * Money and share counts in the reader's own convention.
 *
 * The English suffixes cannot simply be carried over: in Spanish `M` reads as
 * *mil*, not *millón*, and a `billón` is a million millions rather than a
 * thousand of them, so `S/4.56B` would not be foreign-looking, it would be
 * wrong by three orders of magnitude. Peru writes thousands of millions as
 * millions, so S/4.56B becomes S/4,560 MM. Digit grouping is left alone:
 * Peru, like the United States, groups with commas and points the decimal.
 */
function abbreviate(n: number, lang: Lang, prefix: string) {
  const abs = Math.abs(n);
  if (lang === "es") {
    if (abs >= 1e6) {
      const millions = n / 1e6;
      return `${prefix}${millions.toLocaleString("en-US", {
        maximumFractionDigits: abs >= 1e9 ? 0 : 1,
      })} MM`;
    }
    if (abs >= 1e3) return `${prefix}${(n / 1e3).toFixed(0)} mil`;
    return `${prefix}${n.toFixed(0)}`;
  }
  if (abs >= 1e9) return `${prefix}${(n / 1e9).toFixed(2)}B`;
  if (abs >= 1e6) return `${prefix}${(n / 1e6).toFixed(1)}M`;
  if (abs >= 1e3) return `${prefix}${(n / 1e3).toFixed(0)}K`;
  return `${prefix}${n.toFixed(0)}`;
}

export interface Copy {
  lang: Lang;
  /** English in, the reader's language out, with `{placeholders}` filled */
  t: T;
  /** fmtMoney, in the reader's convention for millions */
  money: (n: number | null, currency?: string) => string;
  /** fmtCount, likewise */
  count: (n: number | null) => string;
}

export function copy(lang: Lang): Copy {
  const t: T = (en, vars) => fill((lang === "es" ? ES[en] : undefined) ?? en, vars);
  return {
    lang,
    t,
    money: (n, currency = "PEN") =>
      n == null ? "—" : abbreviate(n, lang, currency === "USD" ? "$" : "S/"),
    count: (n) => {
      if (n == null) return "—";
      // Below ten thousand the exact figure is short enough to read, and a
      // session count rounded to "4K" loses the point
      if (Math.abs(n) < 1e4) return n.toLocaleString("en-US");
      return abbreviate(n, lang, "");
    },
  };
}
