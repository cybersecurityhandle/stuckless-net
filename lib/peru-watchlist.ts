/**
 * The Lima names worth following, and why each one is here.
 *
 * Hand-kept, like lib/topicus.ts and lib/csu.ts. Edit this file to change the
 * list: everything else on the Watchlist view is computed from the filings and
 * the price feed, so a note never has to carry a figure that will go stale.
 *
 * The note says what the filings show and what would make it not work. It is
 * a record of why a name was picked up, not a recommendation to buy it, and
 * nothing here has been checked against an annual report.
 *
 * Each note is written twice, once in each language the page offers. The
 * Spanish lives here beside the English rather than in lib/peru-es.ts, because
 * these are the only strings on the page an editor writes from scratch: a
 * three-hundred-character paragraph makes a miserable dictionary key, and a
 * new name should be added in both languages in one place or not at all. A
 * note left without `noteEs` falls back to its English, the same as any other
 * untranslated string.
 */

export interface PeruWatch {
  /** The class to key the row by: the most traded one, usually */
  nemonico: string;
  /** Why it is on the list */
  note: string;
  /** What would break the case, or what the screen cannot see */
  risk: string;
  /** `note` in Spanish */
  noteEs?: string;
  /** `risk` in Spanish */
  riskEs?: string;
}

export const PERU_WATCHLIST: PeruWatch[] = [
  {
    nemonico: "BACKUSI1",
    note: "The best return on equity on the board that is not a single-asset miner, and it has not had a weak year in fifteen filed ones. Net cash, and nearly all the free cash flow goes back out as dividends.",
    risk: "A controlled subsidiary with a minimal float. These are the non-voting shares, and they cost a ninth of the voting ones a share, which sounds like a discount and is not: the voting shares carry ten soles of par against one, so per unit of par the two classes price within an eighth of each other, and the B series within a percent. The float is the risk, not the class.",
    noteEs:
      "El mejor retorno sobre patrimonio del tablero que no sea una minera de un solo activo, y no ha tenido un año flojo en quince ejercicios reportados. Caja neta, y casi todo el flujo de caja libre sale de vuelta como dividendos.",
    riskEs:
      "Una subsidiaria controlada con un flotante mínimo. Estas son las acciones de inversión, y cuestan un noveno de las comunes por acción, lo que suena a descuento y no lo es: las comunes llevan diez soles de valor nominal contra uno, así que por unidad de nominal las dos clases cotizan dentro de un octavo una de otra, y la serie B dentro de un uno por ciento. El riesgo es el flotante, no la clase.",
  },
  {
    nemonico: "FERREYC1",
    note: "The Caterpillar dealer for Peru, so it sells the equipment the mines run on and then sells them parts and service for twenty years. Fifteen filed years without a loss, and the deepest line on this exchange that is not itself a mine.",
    risk: "A distributor's balance sheet is inventory and receivables, so gearing is real and the cycle it serves is mining capital spending. Steady returns, cyclical demand.",
    noteEs:
      "El distribuidor de Caterpillar en el Perú, de modo que vende los equipos con los que operan las minas y luego les vende repuestos y servicio durante veinte años. Quince ejercicios reportados sin pérdida, y el valor más líquido de esta bolsa que no es una mina.",
    riskEs:
      "El balance de un distribuidor es inventario y cuentas por cobrar, así que el apalancamiento es real y el ciclo al que sirve es la inversión de capital minera. Retornos estables, demanda cíclica.",
  },
  {
    nemonico: "ORYGENC1",
    note: "Power generation, formerly Enel Generación Perú. High and stable returns on equity, net cash, and free cash flow that actually converts.",
    risk: "Generation is a regulated, capital-hungry business whose returns follow tariff resets and hydrology, and the asset base is not growing quickly.",
    noteEs:
      "Generación eléctrica, antes Enel Generación Perú. Retornos sobre patrimonio altos y estables, caja neta, y flujo de caja libre que de verdad se convierte.",
    riskEs:
      "La generación es un negocio regulado e intensivo en capital cuyos retornos siguen las revisiones tarifarias y la hidrología, y la base de activos no crece rápido.",
  },
  {
    nemonico: "CREDITC1",
    note: "Peru's largest bank and the largest company on this board. Fifteen years of filings available here, and return on equity near twenty per cent through the cycle.",
    risk: "This is the bank, not the holding company: Credicorp trades in New York as BAP with far more liquidity, so buying the Lima line means accepting a thinner market for the same economics.",
    noteEs:
      "El banco más grande del Perú y la empresa más grande de este tablero. Hay quince años de estados financieros disponibles aquí, y un retorno sobre patrimonio cercano al veinte por ciento a lo largo del ciclo.",
    riskEs:
      "Este es el banco, no el holding: Credicorp cotiza en Nueva York como BAP con mucha más liquidez, así que comprar el valor de Lima significa aceptar un mercado más delgado por la misma economía.",
  },
  {
    nemonico: "LUSURC1",
    note: "The regulated electricity distributor for southern Lima, and on the filings the steadiest business on the exchange: its worst return on equity in fifteen years is close to its median.",
    risk: "It was taken over in 2020 and what trades now is a remnant. Barely twenty thousand soles a day change hands, which makes the quoted price close to notional.",
    noteEs:
      "La distribuidora eléctrica regulada del sur de Lima, y según los estados financieros el negocio más estable de la bolsa: su peor retorno sobre patrimonio en quince años está cerca de su mediana.",
    riskEs:
      "Fue adquirida en 2020 y lo que negocia ahora es un remanente. Apenas veinte mil soles al día cambian de manos, lo que vuelve el precio cotizado casi nominal.",
  },
  {
    nemonico: "PLUZENC1",
    note: "The other half of Lima's distribution network, with the same regulated steadiness as Luz del Sur and filed on the parent basis.",
    risk: "Thin, and the filings on the group basis are not available, so what is shown is the parent company alone.",
    noteEs:
      "La otra mitad de la red de distribución de Lima, con la misma estabilidad regulada que Luz del Sur y reportada en base individual.",
    riskEs:
      "Ilíquida, y los estados en base consolidada no están disponibles, así que lo que se muestra es la empresa individual sola.",
  },
  {
    nemonico: "GBVLAC1",
    note: "The holding company that runs this market, listed on it. Group revenue grows with turnover on the board, and it pays out more than it earns.",
    risk: "It trades a handful of times a year, the payout is being funded partly from reserves rather than profit, and its share count had to be read off capital issued because the bulletin's own figure is unusable.",
    noteEs:
      "El holding que opera este mercado, listado en él. Los ingresos del grupo crecen con el monto negociado en el tablero, y reparte más de lo que gana.",
    riskEs:
      "Negocia un puñado de veces al año, el reparto se financia en parte con reservas y no con utilidad, y su número de acciones tuvo que leerse del capital emitido porque la cifra del propio boletín no sirve.",
  },
];
