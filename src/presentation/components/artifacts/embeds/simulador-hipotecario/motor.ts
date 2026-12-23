/*
 * The mortgage maths, free of React and of any lender's data: build the loan
 * (home + legal costs + prepaid insurance), schedule it, and price it.
 *
 * Rates are annual percentages (`7.5` means 7,50 %) and money is USD.
 */

export type Sistema = 'frances' | 'aleman'
/** `30`: every month counts 30 of 360 days. `real`: actual days over 360. */
export type BaseDias = '30' | 'real'
/** `unica`: the whole term's premium is paid up front, financed in the loan. */
export type PagoSeguros = 'mes' | 'unica'
export type PagoLegales = 'financiado' | 'efectivo'
export type BaseDesgravamen = 'saldo' | 'monto'

export interface Condiciones {
  vivienda: number
  /** Share of the home's value that is financed. */
  porcentaje: number
  /** Years. */
  plazo: number
  tasa: number
  /** Years the first rate holds; 0 means the whole term. */
  aniosFijos: number
  /** The rate once `aniosFijos` is over. */
  tasaLuego: number
  /** Extra payment to principal, every month. */
  abono: number
  /** On the balance or the initial loan, per `baseDesgravamen`. */
  desgravamen: number
  /** On the home's value. */
  incendio: number
  /** On the initial loan. */
  desempleo: number
  baseDesgravamen: BaseDesgravamen
  pagoSeguros: PagoSeguros
  /** Notary, registry and taxes, as a share of the home's value. */
  legales: number
  pagoLegales: PagoLegales
  /** Appraisal, lawyer and the like, in USD and always in cash. */
  otros: number
  sistema: Sistema
  baseDias: BaseDias
}

export type CampoNumerico = {
  [K in keyof Condiciones]: Condiciones[K] extends number ? K : never
}[keyof Condiciones]

/** What the maths accepts, wider than what the sliders offer. */
export const LIMITES: Readonly<Record<CampoNumerico, readonly [number, number]>> = {
  vivienda: [1000, 5_000_000],
  porcentaje: [1, 100],
  plazo: [1, 30],
  tasa: [0, 30],
  aniosFijos: [0, 29],
  tasaLuego: [0, 30],
  abono: [0, 100_000],
  desgravamen: [0, 5],
  incendio: [0, 5],
  desempleo: [0, 5],
  legales: [0, 20],
  otros: [0, 100_000],
}

export const limitar = (campo: CampoNumerico, valor: number): number => {
  const [min, max] = LIMITES[campo]
  const dentro = Math.min(max, Math.max(min, valor))
  return campo === 'aniosFijos' ? Math.round(dentro) : dentro
}

/** A half-typed field ("1" on the way to "120000") must never break the maths. */
export function sanear<T extends Condiciones>(entrada: T): T {
  const limpio = { ...entrada }
  for (const campo of Object.keys(LIMITES) as CampoNumerico[]) {
    ;(limpio as Condiciones)[campo] = limitar(campo, entrada[campo])
  }
  return limpio
}

export interface Prestamo {
  /** The part that pays for the home. */
  paraVivienda: number
  legales: number
  legalesFinanciados: number
  prima: number
  /** Everything owed on day one. */
  monto: number
  vivienda: number
  meses: number
  tasa: number
  tasaLuego: number
  mesesFijos: number
  abono: number
  desgravamen: number
  incendio: number
  desempleo: number
  baseDesgravamen: BaseDesgravamen
  sistema: Sistema
  baseDias: BaseDias
}

export function armarPrestamo(c: Condiciones): Prestamo {
  const paraVivienda = (c.vivienda * c.porcentaje) / 100
  const legales = (c.vivienda * c.legales) / 100
  const legalesFinanciados = c.pagoLegales === 'financiado' ? legales : 0
  const unica = c.pagoSeguros === 'unica'
  const prima = unica
    ? (c.plazo / 100) *
      (paraVivienda * c.desgravamen + c.vivienda * c.incendio + paraVivienda * c.desempleo)
    : 0

  return {
    paraVivienda,
    legales,
    legalesFinanciados,
    prima,
    monto: paraVivienda + legalesFinanciados + prima,
    vivienda: c.vivienda,
    meses: Math.round(c.plazo * 12),
    tasa: c.tasa,
    tasaLuego: c.tasaLuego,
    mesesFijos: c.aniosFijos > 0 && c.aniosFijos < c.plazo ? Math.round(c.aniosFijos * 12) : 0,
    abono: c.abono,
    desgravamen: unica ? 0 : c.desgravamen,
    incendio: unica ? 0 : c.incendio,
    desempleo: unica ? 0 : c.desempleo,
    baseDesgravamen: c.baseDesgravamen,
    sistema: c.sistema,
    baseDias: c.baseDias,
  }
}

export interface Cuota {
  numero: number
  saldoInicial: number
  capital: number
  abono: number
  interes: number
  desgravamen: number
  incendio: number
  desempleo: number
  /** The installment with insurance, without the extra payment. */
  total: number
}

export interface Plan {
  cuotas: Cuota[]
  primera: Cuota
  interes: number
  seguros: number
  /** Every installment plus every extra payment. */
  pagado: number
}

const cuotaFija = (monto: number, r: number, meses: number): number =>
  r === 0 ? monto / meses : (monto * r) / (1 - Math.pow(1 + r, -meses))

export function calcularPlan(p: Prestamo): Plan {
  const aMensual = p.baseDias === 'real' ? 365.25 / 1200 / 360 : 1 / 1200
  const cuotas: Cuota[] = []
  let saldo = p.monto
  let r = p.tasa * aMensual
  let fija = cuotaFija(saldo, r, p.meses)

  for (let numero = 1; numero <= p.meses && saldo > 0.005; numero++) {
    if (p.mesesFijos > 0 && numero === p.mesesFijos + 1) {
      r = p.tasaLuego * aMensual
      fija = cuotaFija(saldo, r, p.meses - numero + 1)
    }
    const interes = saldo * r
    const capital = Math.min(p.sistema === 'aleman' ? p.monto / p.meses : fija - interes, saldo)
    const abono = Math.min(p.abono, saldo - capital)
    const desgravamen =
      ((p.baseDesgravamen === 'monto' ? p.monto : saldo) * p.desgravamen) / 1200
    const incendio = (p.vivienda * p.incendio) / 1200
    const desempleo = (p.monto * p.desempleo) / 1200
    cuotas.push({
      numero,
      saldoInicial: saldo,
      capital,
      abono,
      interes,
      desgravamen,
      incendio,
      desempleo,
      total: capital + interes + desgravamen + incendio + desempleo,
    })
    saldo -= capital + abono
  }

  const sumar = (de: (c: Cuota) => number) => cuotas.reduce((suma, c) => suma + de(c), 0)
  return {
    cuotas,
    primera: cuotas[0],
    interes: sumar((c) => c.interes),
    seguros: sumar((c) => c.desgravamen + c.incendio + c.desempleo),
    pagado: sumar((c) => c.total + c.abono),
  }
}

/** The SOLCA contribution every loan pays on disbursement: 0,5 % of the loan. */
export const SOLCA = 0.005

/**
 * Effective annual cost, insurance and SOLCA included: the rate that makes the
 * payments worth what the borrower actually got to use (the loan minus the
 * prepaid insurance and SOLCA).
 */
export function costoEfectivo(prestamo: Prestamo, plan: Plan): number {
  const recibido = prestamo.monto - prestamo.prima - prestamo.monto * SOLCA
  let bajo = 0
  let alto = 0.05
  for (let paso = 0; paso < 50; paso++) {
    const mensual = (bajo + alto) / 2
    let valor = 0
    let descuento = 1
    for (const cuota of plan.cuotas) {
      descuento /= 1 + mensual
      valor += (cuota.total + cuota.abono) * descuento
    }
    if (valor > recibido) bajo = mensual
    else alto = mensual
  }
  return (Math.pow(1 + bajo, 12) - 1) * 100
}

export const tasaEfectiva = (nominal: number): number =>
  (Math.pow(1 + nominal / 1200, 12) - 1) * 100

export interface Anio {
  numero: number
  saldoInicial: number
  saldoFinal: number
  capital: number
  interes: number
  seguros: number
  total: number
}

export function agruparPorAnio(cuotas: readonly Cuota[]): Anio[] {
  const anios: Anio[] = []
  for (const c of cuotas) {
    const i = Math.floor((c.numero - 1) / 12)
    const anio = (anios[i] ??= {
      numero: i + 1,
      saldoInicial: c.saldoInicial,
      saldoFinal: 0,
      capital: 0,
      interes: 0,
      seguros: 0,
      total: 0,
    })
    anio.capital += c.capital + c.abono
    anio.interes += c.interes
    anio.seguros += c.desgravamen + c.incendio + c.desempleo
    anio.total += c.total + c.abono
    anio.saldoFinal = Math.max(0, c.saldoInicial - c.capital - c.abono)
  }
  return anios
}

/*
 * Formatting by hand rather than `toLocaleString`: the server's and the
 * browser's locale data can disagree, and that is a hydration mismatch.
 */
export function numero(valor: number, decimales = 0): string {
  const [entero, fraccion] = Math.abs(valor).toFixed(decimales).split('.')
  const signo = valor < 0 && Number(valor.toFixed(decimales)) !== 0 ? '−' : ''
  return signo + entero.replace(/\B(?=(\d{3})+$)/g, '.') + (fraccion ? `,${fraccion}` : '')
}

export const usd = (valor: number, decimales = 0): string => `$${numero(valor, decimales)}`
