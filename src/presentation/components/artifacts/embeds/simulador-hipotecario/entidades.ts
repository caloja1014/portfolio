import {
  SOLCA,
  armarPrestamo,
  calcularPlan,
  usd,
  type BaseDesgravamen,
  type BaseDias,
  type Condiciones,
  type Prestamo,
} from './motor'

/*
 * What each lender publishes, read on 2026-12-23. Everything that goes stale
 * lives in this file: when a new month's rate sheets come out, update the
 * figures, the `fuente` labels, `FUENTES` and `CONSULTA` together.
 */
export const CONSULTA = '23 de diciembre de 2026'

/** Legal ceiling for home loans, December 2026: 9,16 % effective, ~8,80 % nominal. */
export const TECHO_NOMINAL = 8.8
export const TECHO_EFECTIVO = 9.16
export const PROMEDIO_EFECTIVO = 8.37

export const FUENTES = {
  bce: ['Banco Central del Ecuador, tasas máximas y referenciales, diciembre 2026', 'https://contenido.bce.fin.ec/documentos/Estadisticas/SectorMonFin/TasasInteres/Indice.htm'],
  biess: ['BIESS, tarifario de diciembre 2026', 'https://www.biess.fin.ec/files/ley-transaparencia/tarifario/2026/tarifario/TARIFARIO_diciembre-2026.pdf'],
  pacifico: ['Banco del Pacífico, operaciones de crédito, diciembre 2026', 'https://www.bancodelpacifico.com/BancoPacifico/media/pdf/TranspInformacion/2026/Operaciones_Credito.pdf'],
  pacificoComparador: ['Banco del Pacífico según Crédito Hipotecario Ecuador, noviembre 2026', 'https://creditohipotecarioecuador.com/programas/banco-pacifico-hipotecario/'],
  pichincha: ['Banco Pichincha, tarifario de diciembre 2026', 'https://www.pichincha.com/sites/default/files/documents/2026-12/tarifario-web-diciembre-2026-2.pdf'],
  pichinchaWeb: ['Banco Pichincha, préstamo hipotecario', 'https://www.pichincha.com/detalle-producto/personas-credito-hipotecario-de-vivienda'],
  produbanco: ['Produbanco, tasas del 11 al 31 de diciembre 2026', 'https://cdn.grupopromerica.com/uploads/2feb7d3d-3c15-4e2d-a31b-6cea630fd08a/original/690_FORMATOS_PRD_TASAS_DEL_11_AL_31_DICIEMBRE2026.pdf'],
  produbancoWeb: ['Produbanco, crédito hipotecario', 'https://www.produbanco.com.ec/banca-personas/creditos/hipotecario/'],
  bgr: ['Banco General Rumiñahui, BGR Tu Casa', 'https://www.bgr.com.ec/bgr-tu-casa'],
  bgrCargos: ['Banco General Rumiñahui, cargos y seguros, 2026', 'https://www.bgr.com.ec/resources/pdf/transparencia-de-la-informacion/2026/tarifarios/determinacion-cargos-asociados-y-otros-creditos.pdf?v=1.02'],
  bolivariano: ['Banco Bolivariano, tasas de diciembre 2026', 'https://portalbb-multimedia.bolivariano.com/docs/default-source/general-pdf/gobierno-corporativo/transparencia-de-la-informaci%C3%B3n/tasasoficinas_01122026.pdf'],
  procredit: ['Banco ProCredit, tarifario de diciembre 2026', 'https://www.bancoprocredit.com.ec/wp-content/uploads/2026/12/Tarifario_diciembre_2026.pdf'],
  internacional: ['Banco Internacional, tarifario de noviembre 2026', 'https://www.bancointernacional.com.ec/wp-content/uploads/2026/11/TarifarioNuevoFormatoPizarraMarcadeAguanov26.pdf'],
  internacionalWeb: ['Banco Internacional, crédito hipotecario', 'https://www.bancointernacional.com.ec/producto/credito-hipotecario/'],
  austro: ['Banco del Austro, tasas activas de diciembre 2026', 'https://www.bancodelaustro.com/Portals/0/Tarifarios/TasasActivas.pdf'],
  guayaquil: ['Banco Guayaquil, montos y plazos de Casafácil', 'https://ayuda.bancoguayaquil.com/hc/es/articles/360044729071'],
  mutualistaAzuay: ['Mutualista Azuay, crédito para casa nueva', 'https://www.mutualistaazuay.com/credito-casa-nueva'],
  mutualistaPichincha: ['Mutualista Pichincha, crédito inmobiliario', 'https://www.mutualistapichincha.com/en/credito-inmobiliario'],
  mutualistaImbabura: ['Mutualista Imbabura, tarifario de noviembre 2026', 'https://www.mutualistaimbabura.com/wp-content/uploads/2026/10/TARIFARIO_2026-11_procesado-GENERAL.pdf'],
  jep: ['Cooperativa JEP, costos financieros de noviembre 2026', 'https://www.jep.coop/documents/20182/0/CostosFinancierosNoviembre2026.pdf'],
  cpn: ['Cooperativa Policía Nacional, tarifario de diciembre 2026', 'https://www.cpn.fin.ec/Portals/0/Footer/tarifario-2026-12.pdf'],
  cooprogreso: ['Cooprogreso, tasas de crédito de diciembre 2026', 'https://www.cooprogreso.fin.ec/Portals/0/Documentos/transparencia-de-la-informacion/costos-financieros/2026/tasas-credito-diciembre-2026.pdf'],
  jardinAzuayo: ['Cooperativa Jardín Azuayo, crédito de vivienda', 'https://www.jardinazuayo.fin.ec/credito-de-vivienda/'],
  andalucia: ['Cooperativa Andalucía, crédito inmobiliario', 'https://www.andalucia.fin.ec/credito-inmobiliario.php'],
  comparador: ['Crédito Hipotecario Ecuador, comparador independiente (topes, montos y otras cooperativas)', 'https://creditohipotecarioecuador.com/programas/'],
  salarioBasico: ['Salario básico 2027, Decreto 538', 'https://nmslaw.com.ec/blog/2026/11/30/ecuador-salario-basico-2027-usd-500/'],
} as const satisfies Record<string, readonly [titulo: string, url: string]>

export type FuenteId = keyof typeof FUENTES

export interface TasasSeguro {
  readonly id: string
  readonly nombre: string
  /** Annual %, for one borrower. */
  readonly desgravamen: number
  /** Annual % for two borrowers, when the lender publishes it. */
  readonly desgravamenDos?: number
  readonly base?: BaseDesgravamen
  /** Annual % on the home's value; absent when the lender doesn't publish it. */
  readonly incendio?: number
}

/** The published insurance rates; the first is the stand-in for lenders that publish none. */
export const SEGUROS: readonly [TasasSeguro, ...TasasSeguro[]] = [
  { id: 'pacifico', nombre: 'Banco del Pacífico', desgravamen: 0.4656, incendio: 0.348 },
  { id: 'biess', nombre: 'BIESS', desgravamen: 0.72, base: 'monto', incendio: 0.12 },
  { id: 'pichincha', nombre: 'Banco Pichincha', desgravamen: 0.816, desgravamenDos: 1.368, incendio: 0.36 },
  { id: 'bgr', nombre: 'Banco General Rumiñahui', desgravamen: 0.4368, desgravamenDos: 0.7488, incendio: 0.2835 },
  { id: 'internacional', nombre: 'Banco Internacional', desgravamen: 0.41, desgravamenDos: 0.65, incendio: 0.31 },
  { id: 'jep', nombre: 'Cooperativa JEP', desgravamen: 0.7819, incendio: 0.1375 },
  { id: 'imbabura', nombre: 'Mutualista Imbabura', desgravamen: 0.9876, incendio: 0.3 },
  { id: 'cooprogreso', nombre: 'Cooprogreso', desgravamen: 1.08, base: 'monto' },
]

export const buscarSeguro = (id: string | undefined): TasasSeguro | undefined =>
  SEGUROS.find((seguro) => seguro.id === id)

export type CamposSeguro = Pick<Condiciones, 'desgravamen' | 'incendio' | 'baseDesgravamen' | 'pagoSeguros'>

export const aplicarSeguro = (seguro: TasasSeguro, dosDeudores: boolean): CamposSeguro => ({
  desgravamen: (dosDeudores ? seguro.desgravamenDos : undefined) ?? seguro.desgravamen,
  incendio: seguro.incendio ?? SEGUROS[0].incendio ?? 0,
  baseDesgravamen: seguro.base ?? 'saldo',
  pagoSeguros: 'mes',
})

/** The borrower's side of the comparison. */
export interface Perfil {
  dosDeudores: boolean
  afiliado: boolean
  nueva: boolean
  primera: boolean
  cooperativas: boolean
  /** The unified basic salary the caps are multiples of. */
  sbu: '482' | '500'
  /** `publicados`: each lender's own insurance. `mios`: the sliders', for all. */
  segurosComparados: 'publicados' | 'mios'
  orden: 'cuota' | 'total'
}

export type Entrada = Condiciones & Perfil

interface Entidad {
  readonly nombre: string
  readonly cooperativa?: boolean
  /** Lowest published nominal rate, and the rate sheet's when it is higher. */
  readonly tasa: number | ((credito: Credito) => readonly [number, number])
  readonly tasaMaxima?: number
  /** Years the lowest rate holds before `tasaMaxima` applies. */
  readonly aniosFijos?: number
  /** Most it finances, % of the home's value. */
  readonly financia: number | ((credito: Credito) => number)
  readonly plazo: number | ((entrada: Entrada) => number)
  readonly plazoMinimo?: number
  readonly montoMaximo?: number | ((sbu: number) => number)
  /**
   * Legal costs it adds to the loan: up to `maximo` USD, up to `porcentaje` of
   * the home, or `dentro` of what it finances (so a full loan leaves no room).
   */
  readonly legales?: { maximo: number } | { porcentaje: number } | 'dentro'
  readonly baseDias?: BaseDias
  readonly seguro?: string
  readonly fuente: string
  readonly enlace: FuenteId
  readonly nota?: string
  /** Why this borrower can't have it; `null` when they can. */
  readonly rechaza?: (credito: Credito) => string | null
}

interface Credito {
  readonly entrada: Entrada
  /** What the borrower needs for the home itself. */
  readonly monto: number
  readonly meses: number
  readonly sbu: number
}

/** BIESS prices by loan size (in basic salaries) and term (≤10, ≤15, more years). */
function tasaBiess({ monto, sbu, meses }: Credito): number {
  const salarios = monto / sbu
  const porPlazo =
    salarios <= 195.65 ? [6.8, 6.94, 6.99]
    : salarios <= 282.6 ? [6.99, 7.99, 8.8]
    : salarios <= 434.78 ? [7.99, 8.45, 8.8]
    : [8.19, 8.65, 8.8]
  return porPlazo[meses <= 120 ? 0 : meses <= 180 ? 1 : 2]
}

const primeraNueva =
  (salarios: number) =>
  ({ entrada, sbu }: Credito): string | null => {
    if (!entrada.nueva || !entrada.primera) return 'solo primera vivienda nueva'
    return entrada.vivienda > salarios * sbu
      ? `la vivienda no puede superar ${usd(salarios * sbu)}`
      : null
  }

const exigeIess = ({ entrada }: Credito) => (entrada.afiliado ? null : 'exige aportes al IESS')

const ENTIDADES: readonly Entidad[] = [
  { nombre: 'Credicasa (BIESS)', tasa: 2.99, financia: 100, plazo: 30, montoMaximo: 65000, seguro: 'biess', fuente: 'Tarifario dic 2026', enlace: 'biess', rechaza: (c) => exigeIess(c) ?? primeraNueva(148.35)(c), nota: 'Ingreso familiar de hasta 3,17 salarios básicos.' },
  { nombre: 'Miti-Miti (VIS y VIP)', tasa: 4.87, tasaMaxima: 4.88, financia: 95, plazo: 30, plazoMinimo: 20, legales: { porcentaje: 5 }, fuente: 'Tarifarios dic 2026', enlace: 'pichincha', rechaza: primeraNueva(229), nota: 'Pichincha, Pacífico, BGR y otras. Ingreso familiar de hasta 6,34 salarios básicos.' },
  {
    nombre: 'BIESS, vivienda terminada',
    tasa: (c) => [c.monto / c.sbu <= 195.65 ? 5.99 : tasaBiess(c), tasaBiess(c)],
    financia: ({ entrada, sbu }) => {
      const salarios = entrada.vivienda / sbu
      return salarios <= 195.65 ? 95 : salarios <= 282.6 ? 90 : salarios <= 434.78 ? 85 : 80
    },
    plazo: 25,
    montoMaximo: (sbu) => 1022 * sbu,
    legales: { porcentaje: 9 },
    seguro: 'biess',
    fuente: 'Tarifario dic 2026',
    enlace: 'biess',
    rechaza: exigeIess,
  },
  { nombre: 'Banco del Pacífico', tasa: 6.5, tasaMaxima: 7.5, aniosFijos: 2, financia: 80, plazo: 30, legales: { maximo: 12000 }, seguro: 'pacifico', fuente: 'Comparador y tarifario dic 2026', enlace: 'pacificoComparador', nota: 'El 6,50 % pide excelente calificación y es fijo 2 años; el total supone 7,50 % después.' },
  { nombre: 'Produbanco', tasa: 7.5, tasaMaxima: 8.79, financia: 80, plazo: 20, baseDias: 'real', legales: { porcentaje: 9 }, fuente: 'Web y tarifario dic 2026', enlace: 'produbancoWeb' },
  { nombre: 'Banco Pichincha', tasa: 7.5, tasaMaxima: 8.8, financia: 83, plazo: 20, legales: 'dentro', seguro: 'pichincha', fuente: 'Web y tarifario dic 2026', enlace: 'pichinchaWeb' },
  { nombre: 'Mutualista Azuay', tasa: 7.49, tasaMaxima: 8.8, financia: 80, plazo: 20, montoMaximo: 180000, fuente: 'Web, «desde 7,49 %»', enlace: 'mutualistaAzuay' },
  { nombre: 'Banco General Rumiñahui', tasa: 7.6, tasaMaxima: 8.8, financia: 80, plazo: 20, montoMaximo: 250000, seguro: 'bgr', fuente: 'Web y tarifario dic 2026', enlace: 'bgr' },
  { nombre: 'Banco Bolivariano', tasa: 8.28, financia: 80, plazo: (e) => (e.nueva ? 20 : 15), montoMaximo: 400000, legales: { porcentaje: 9 }, fuente: 'Tarifario dic 2026', enlace: 'bolivariano' },
  { nombre: 'Banco ProCredit', tasa: 8.68, financia: 80, plazo: 20, fuente: 'Tarifario dic 2026', enlace: 'procredit', nota: 'Plazo y porcentaje sin confirmar.' },
  { nombre: 'Banco Internacional', tasa: 8.74, financia: 80, plazo: 20, legales: 'dentro', seguro: 'internacional', fuente: 'Tarifario nov 2026', enlace: 'internacional' },
  { nombre: 'Banco Guayaquil', tasa: 8.8, financia: 80, plazo: 25, fuente: 'Sin tasa publicada: uso el techo', enlace: 'guayaquil' },
  { nombre: 'Banco del Austro', tasa: 8.8, financia: 70, plazo: 15, fuente: 'Tarifario dic 2026', enlace: 'austro', nota: 'Sus páginas se contradicen en plazo y monto.' },
  { nombre: 'Mutualista Pichincha', tasa: 8.8, financia: 80, plazo: 20, fuente: 'Tasa sin fecha: uso el techo', enlace: 'mutualistaPichincha' },
  { nombre: 'Mutualista Imbabura', tasa: 8.74, financia: 80, plazo: 15, montoMaximo: 65000, seguro: 'imbabura', fuente: 'Tarifario nov 2026', enlace: 'mutualistaImbabura' },
  { nombre: 'Cooperativa 29 de Octubre', cooperativa: true, tasa: 8.73, financia: 80, plazo: 25, montoMaximo: 150000, fuente: 'Comparador, nov 2026', enlace: 'comparador' },
  { nombre: 'Cooperativa Policía Nacional', cooperativa: true, tasa: 8.74, financia: 80, plazo: 20, fuente: 'Tarifario dic 2026', enlace: 'cpn' },
  { nombre: 'Cooperativa JEP', cooperativa: true, tasa: 8.74, financia: 70, plazo: 20, montoMaximo: 150000, seguro: 'jep', fuente: 'Tarifario nov 2026', enlace: 'jep' },
  { nombre: 'Cooperativa Jardín Azuayo', cooperativa: true, tasa: 8.65, financia: 80, plazo: 15, montoMaximo: 150000, fuente: 'Web de la entidad', enlace: 'jardinAzuayo' },
  { nombre: 'Cooprogreso', cooperativa: true, tasa: 8.8, financia: 80, plazo: 15, montoMaximo: 150000, seguro: 'cooprogreso', fuente: 'Tarifario dic 2026', enlace: 'cooprogreso', nota: 'Pide además 7 % en certificados y 3 % de fondo irrepartible.' },
  { nombre: 'Cooperativa Andalucía', cooperativa: true, tasa: 8.55, financia: 80, plazo: 16, montoMaximo: 180000, fuente: 'Web de la entidad', enlace: 'andalucia' },
  { nombre: 'Cooperativa Mego', cooperativa: true, tasa: 8.65, financia: 80, plazo: 20, fuente: 'Comparador, nov 2026', enlace: 'comparador' },
  { nombre: 'Cooperativa Atuntaqui', cooperativa: true, tasa: 8.7, financia: 80, plazo: 20, montoMaximo: 150000, fuente: 'Comparador, oct 2026', enlace: 'comparador' },
  { nombre: 'Cooperativa Pablo Muñoz Vega', cooperativa: true, tasa: 8.72, financia: 80, plazo: 15, montoMaximo: 150000, fuente: 'Comparador, nov 2026', enlace: 'comparador' },
  { nombre: 'Cooperativa El Sagrario', cooperativa: true, tasa: 8.67, financia: 80, plazo: 15, fuente: 'Promedio observado, oct 2026', enlace: 'comparador' },
  { nombre: 'Cooperativa Tulcán', cooperativa: true, tasa: 8.5, financia: 80, plazo: 12, montoMaximo: 100000, fuente: 'Comparador, nov 2026', enlace: 'comparador' },
]

export interface Oferta {
  readonly nombre: string
  readonly fuente: string
  readonly url: string
  readonly nota?: string
  readonly plazo: number
  readonly plazoLimitado: 'maximo' | 'minimo' | null
  readonly tasa: number
  readonly tasaMaxima: number
  readonly aniosFijos: number
  /** Share of the home's value in legal costs this lender would finance. */
  readonly legalesFinanciados: number
  readonly seguroEstimado: boolean
  readonly seguro: CamposSeguro
  readonly baseDias: BaseDias
  readonly prestamo: Prestamo
  readonly cuota: number
  readonly cuotaMaxima: number
  /** Everything paid, legal costs out of pocket included. */
  readonly total: number
  readonly totalMaximo: number
  readonly alInicio: number
}

export interface Comparacion {
  readonly ofertas: Oferta[]
  readonly descartadas: { nombre: string; motivo: string }[]
}

const resolver = <A, T>(valor: T | ((arg: A) => T), arg: A): T =>
  typeof valor === 'function' ? (valor as (arg: A) => T)(arg) : valor

function legalesQueCaben(entidad: Entidad, entrada: Entrada, financia: number): number {
  if (entidad.legales === undefined) return 0
  if (entidad.legales === 'dentro') return financia - entrada.porcentaje
  if ('maximo' in entidad.legales) return (entidad.legales.maximo / entrada.vivienda) * 100
  return entidad.legales.porcentaje
}

function motivoDeRechazo(entidad: Entidad, credito: Credito, financia: number): string | null {
  const { entrada, monto, sbu } = credito
  const propio = entidad.rechaza?.(credito)
  if (propio) return propio
  const tope = entidad.montoMaximo === undefined ? Infinity : resolver(entidad.montoMaximo, sbu)
  if (monto > tope + 0.5) return `presta hasta ${usd(tope)}`
  if (entrada.porcentaje > financia + 0.05) {
    const falta = monto - (entrada.vivienda * financia) / 100
    return `financia hasta el ${financia} %: te faltarían ${usd(falta)} más de entrada`
  }
  return null
}

/** The same loan at every lender that would give it, cheapest first. */
export function comparar(entrada: Entrada): Comparacion {
  const monto = (entrada.vivienda * entrada.porcentaje) / 100
  const sbu = Number(entrada.sbu)
  const ofertas: Oferta[] = []
  const descartadas: Comparacion['descartadas'] = []

  for (const entidad of ENTIDADES) {
    if (entidad.cooperativa && !entrada.cooperativas) continue

    const maximo = resolver(entidad.plazo, entrada)
    const plazo = Math.max(entidad.plazoMinimo ?? 0, Math.min(maximo, entrada.plazo))
    const credito: Credito = { entrada, monto, sbu, meses: Math.round(plazo * 12) }
    const financia = resolver(entidad.financia, credito)
    const motivo = motivoDeRechazo(entidad, credito, financia)
    if (motivo !== null) {
      descartadas.push({ nombre: entidad.nombre, motivo })
      continue
    }

    const [tasa, tasaMaxima] =
      typeof entidad.tasa === 'function'
        ? entidad.tasa(credito)
        : [entidad.tasa, entidad.tasaMaxima ?? entidad.tasa]
    const aniosFijos = entidad.aniosFijos ?? 0
    const publicado = buscarSeguro(entidad.seguro)
    const seguro: CamposSeguro =
      entrada.segurosComparados === 'publicados'
        ? aplicarSeguro(publicado ?? SEGUROS[0], entrada.dosDeudores)
        : {
            desgravamen: entrada.desgravamen,
            incendio: entrada.incendio,
            baseDesgravamen: entrada.baseDesgravamen,
            pagoSeguros: entrada.pagoSeguros,
          }
    const pedidos = entrada.pagoLegales === 'financiado' ? entrada.legales : 0
    const legalesFinanciados = Math.max(0, Math.min(pedidos, legalesQueCaben(entidad, entrada, financia)))
    const baseDias = entidad.baseDias ?? '30'

    const condiciones: Condiciones = {
      ...entrada,
      ...seguro,
      plazo,
      baseDias,
      legales: legalesFinanciados,
      pagoLegales: 'financiado',
      desempleo: 0,
      abono: 0,
      aniosFijos,
      tasa,
      tasaLuego: tasaMaxima,
    }
    const prestamo = armarPrestamo(condiciones)
    const minimo = calcularPlan(prestamo)
    const peor =
      tasaMaxima > tasa ? calcularPlan({ ...prestamo, tasa: tasaMaxima, mesesFijos: 0 }) : minimo
    const legalesPropios = (entrada.vivienda * (entrada.legales - legalesFinanciados)) / 100

    ofertas.push({
      nombre: entidad.nombre,
      fuente: entidad.fuente,
      url: FUENTES[entidad.enlace][1],
      nota: entidad.nota,
      plazo,
      plazoLimitado: plazo < entrada.plazo ? 'maximo' : plazo > entrada.plazo ? 'minimo' : null,
      tasa,
      tasaMaxima,
      aniosFijos,
      legalesFinanciados,
      seguroEstimado: entrada.segurosComparados === 'publicados' && publicado?.incendio === undefined,
      seguro,
      baseDias,
      prestamo,
      cuota: minimo.primera.total,
      cuotaMaxima: peor.primera.total,
      total: minimo.pagado + legalesPropios,
      totalMaximo: peor.pagado + legalesPropios,
      alInicio:
        entrada.vivienda - monto + legalesPropios + prestamo.monto * SOLCA + entrada.otros,
    })
  }

  ofertas.sort((a, b) => a[entrada.orden] - b[entrada.orden])
  return { ofertas, descartadas }
}
