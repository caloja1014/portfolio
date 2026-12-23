import { useEffect, useId, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react'

import { useLocalState } from '../../../../../board-games/shared/use-local-state'
import { NumberField } from '../number-field'
import { Comparacion } from './comparacion'
import {
  PROMEDIO_EFECTIVO,
  SEGUROS,
  TECHO_EFECTIVO,
  TECHO_NOMINAL,
  aplicarSeguro,
  buscarSeguro,
  type Entrada,
  type Oferta,
} from './entidades'
import { GraficoAnual } from './grafico-anual'
import { Guia } from './guia'
import {
  SOLCA,
  agruparPorAnio,
  armarPrestamo,
  calcularPlan,
  costoEfectivo,
  limitar,
  numero,
  sanear,
  tasaEfectiva,
  usd,
  type Anio,
  type BaseDesgravamen,
  type BaseDias,
  type CampoNumerico,
  type Condiciones,
  type Cuota,
  type PagoLegales,
  type PagoSeguros,
  type Plan,
  type Prestamo,
  type Sistema,
} from './motor'
import styles from './simulador-hipotecario.module.css'

type EjemploId = 'banco' | 'biess' | 'vip'

interface Estado extends Entrada {
  /** The example the figures come from; empty once the user changes one. */
  ejemplo: EjemploId | ''
  /** The lender whose insurance rates are loaded; empty when they are the user's own. */
  seguroDe: string
}

const PERFIL = {
  dosDeudores: false,
  afiliado: true,
  nueva: true,
  primera: true,
  cooperativas: true,
  sbu: '482',
  segurosComparados: 'publicados',
  orden: 'cuota',
} as const

const COMUN = {
  plazo: 20,
  aniosFijos: 0,
  abono: 0,
  desempleo: 0,
  legales: 3,
  pagoLegales: 'financiado',
  otros: 350,
  sistema: 'frances',
  baseDias: '30',
} as const

const EJEMPLOS: Readonly<Record<EjemploId, { nombre: string; nota: string; valores: Condiciones & { seguroDe: string } }>> = {
  banco: {
    nombre: 'Banco privado',
    nota: 'Vivienda de $120.000 con 20 % de entrada, a la tasa del tarifario del Pacífico. Mueve las barras con tus datos.',
    valores: { ...COMUN, ...aplicarSeguro(SEGUROS[0], false), vivienda: 120000, porcentaje: 80, tasa: 7.5, tasaLuego: 7.5, seguroDe: 'pacifico' },
  },
  biess: {
    nombre: 'BIESS',
    nota: 'Vivienda de $110.000 con 20 % de entrada. El préstamo entra en el tramo más bajo del BIESS: 6,99 % a 20 años.',
    valores: { ...COMUN, ...aplicarSeguro(SEGUROS[1], false), vivienda: 110000, porcentaje: 80, tasa: 6.99, tasaLuego: 6.99, seguroDe: 'biess' },
  },
  vip: {
    nombre: 'Vivienda VIP',
    nota: 'Primera vivienda nueva de $100.000 con 5 % de entrada, a 25 años, con la tasa subsidiada y los seguros de Pichincha.',
    valores: { ...COMUN, ...aplicarSeguro(SEGUROS[2], false), vivienda: 100000, porcentaje: 95, plazo: 25, tasa: 4.87, tasaLuego: 4.87, seguroDe: 'pichincha' },
  },
}

const INICIAL: Estado = { ...PERFIL, ...EJEMPLOS.banco.valores, ejemplo: 'banco' }

/** Saved figures are only trusted when every field is there with the right type. */
const esEstado = (valor: unknown): valor is Estado =>
  typeof valor === 'object' &&
  valor !== null &&
  Object.entries(INICIAL).every(([clave, inicial]) => {
    const guardado = (valor as Record<string, unknown>)[clave]
    return typeof guardado === typeof inicial && (typeof guardado !== 'number' || Number.isFinite(guardado))
  })

const DE_SEGUROS: ReadonlySet<string> = new Set(['desgravamen', 'incendio', 'desempleo', 'baseDesgravamen', 'pagoSeguros'])

/** The first installment's segments, in the order the bar draws them. */
const PARTES = [
  { clave: 'capital', nombre: 'Capital', color: 'var(--capital)' },
  { clave: 'interes', nombre: 'Interés', color: 'var(--interes)' },
  { clave: 'desgravamen', nombre: 'Desgravamen', color: 'var(--seguros)' },
  { clave: 'incendio', nombre: 'Incendio', color: 'var(--seguros)' },
  { clave: 'desempleo', nombre: 'Desempleo', color: 'var(--seguros)' },
] as const

const redondear = (valor: number, decimales: number) => Number(valor.toFixed(decimales))
const plural = (n: number, uno: string, varios: string) => `${n} ${n === 1 ? uno : varios}`

function Control({
  etiqueta,
  valor,
  min,
  max,
  paso,
  decimales = 0,
  prefijo,
  sufijo,
  alerta = false,
  ayuda,
  onCambio,
  onSalir,
}: {
  etiqueta: string
  valor: number
  min: number
  max: number
  paso: number
  decimales?: number
  prefijo?: string
  sufijo?: string
  alerta?: boolean
  ayuda?: ReactNode
  onCambio: (valor: number) => void
  onSalir: () => void
}) {
  const id = useId()
  const avance = Math.min(100, Math.max(0, ((valor - min) / (max - min)) * 100))
  return (
    <div className={styles.control}>
      <div className={styles.cabecera}>
        <label htmlFor={id}>{etiqueta}</label>
        <span className={styles.campo}>
          {prefijo}
          <NumberField
            id={id}
            inputMode="decimal"
            step="any"
            min={0}
            value={redondear(valor, decimales)}
            onChange={onCambio}
            onBlur={onSalir}
          />
          {sufijo}
        </span>
      </div>
      <input
        type="range"
        aria-label={etiqueta}
        min={min}
        max={max}
        step={paso}
        value={valor}
        onChange={(e) => onCambio(e.target.valueAsNumber)}
        style={{ '--avance': `${avance}%` } as CSSProperties}
      />
      <div className={styles.ayuda} data-alerta={alerta || undefined}>
        {ayuda}
      </div>
    </div>
  )
}

function Selector<T extends string>({
  etiqueta,
  valor,
  opciones,
  onCambio,
}: {
  etiqueta: string
  valor: T
  opciones: readonly (readonly [valor: T, texto: string])[]
  onCambio: (valor: T) => void
}) {
  const id = useId()
  return (
    <div className={styles.selector}>
      <label htmlFor={id}>{etiqueta}</label>
      <select id={id} value={valor} onChange={(e) => onCambio(e.target.value as T)}>
        {opciones.map(([clave, texto]) => (
          <option key={clave} value={clave}>
            {texto}
          </option>
        ))}
      </select>
    </div>
  )
}

function Dato({ nombre, valor, color }: { nombre: string; valor: string; color?: string }) {
  return (
    <div style={color === undefined ? undefined : ({ '--k': color } as CSSProperties)}>
      <dt className={color === undefined ? undefined : styles.muestra}>{nombre}</dt>
      <dd>{valor}</dd>
    </div>
  )
}

function BarraMonto({ nombre, nota, parte, valor, detalle, color }: {
  nombre: string
  nota?: string
  parte: number
  valor: string
  detalle?: string
  color?: string
}) {
  return (
    <div className={styles.barraMonto} style={color === undefined ? undefined : ({ '--k': color } as CSSProperties)}>
      <span>
        {nombre}
        {nota === undefined ? null : <small>{nota}</small>}
      </span>
      <i style={{ width: `${parte * 100}%` }} aria-hidden="true" />
      <span className={styles.monto}>
        {valor}
        {detalle === undefined ? null : <small>{detalle}</small>}
      </span>
    </div>
  )
}

function Reparto({ titulo, partes }: { titulo: string; partes: readonly (readonly [string, number])[] }) {
  const visibles = partes.filter(([, valor]) => valor > 0)
  const total = visibles.reduce((suma, [, valor]) => suma + valor, 0)
  return (
    <>
      <h4 className={styles.subtitulo}>{titulo}</h4>
      {visibles.map(([nombre, valor]) => (
        <BarraMonto key={nombre} nombre={nombre} parte={valor / total} valor={usd(valor)} />
      ))}
      <BarraMonto nombre="Total" parte={total > 0 ? 1 : 0} valor={usd(total)} color="var(--tinta)" />
    </>
  )
}

const COLUMNAS = {
  anio: ['Año', 'Saldo inicial', 'Capital', 'Interés', 'Seguros', 'Total pagado'],
  mes: ['Cuota', 'Saldo inicial', 'Capital', 'Interés', 'Desgravamen', 'Incendio', 'Desempleo', 'Total'],
} as const

const filaAnual = (a: Anio) => [a.numero, a.saldoInicial, a.capital, a.interes, a.seguros, a.total]
const filaMensual = (c: Cuota) => [
  c.numero,
  c.saldoInicial,
  c.capital + c.abono,
  c.interes,
  c.desgravamen,
  c.incendio,
  c.desempleo,
  c.total + c.abono,
]

function Amortizacion({ plan, anios }: { plan: Plan; anios: readonly Anio[] }) {
  const [abierta, setAbierta] = useState(false)
  const [detalle, setDetalle] = useState<'anio' | 'mes'>('anio')
  const [aviso, setAviso] = useState('')
  const filas = detalle === 'mes' ? plan.cuotas.map(filaMensual) : anios.map(filaAnual)

  const copiar = async () => {
    const texto = [
      COLUMNAS[detalle].join('\t'),
      ...filas.map((fila) => fila.map((v, i) => (i === 0 ? String(v) : v.toFixed(2).replace('.', ','))).join('\t')),
    ].join('\n')
    try {
      await navigator.clipboard.writeText(texto)
      setAviso('Copiada. Pégala en una hoja de cálculo.')
    } catch {
      setAviso('No se pudo copiar. Selecciona la tabla a mano.')
    }
  }

  return (
    <details onToggle={(e) => setAbierta(e.currentTarget.open)}>
      <summary>Tabla de amortización</summary>
      {abierta ? (
        <>
          <div className={styles.fila}>
            <select
              aria-label="Detalle de la tabla"
              value={detalle}
              onChange={(e) => setDetalle(e.target.value as 'anio' | 'mes')}
            >
              <option value="anio">Por año</option>
              <option value="mes">Por mes</option>
            </select>
            <button type="button" onClick={copiar}>
              Copiar para Excel
            </button>
            <small role="status">{aviso}</small>
          </div>
          <div className={styles.desplazable} tabIndex={0} role="region" aria-label="Tabla de amortización">
            <table>
              <thead>
                <tr>
                  {COLUMNAS[detalle].map((columna) => (
                    <th key={columna} scope="col">
                      {columna}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filas.map((fila) => (
                  <tr key={fila[0]}>
                    {fila.map((valor, i) => (
                      <td key={COLUMNAS[detalle][i]}>{i === 0 ? valor : numero(valor, 2)}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      ) : null}
    </details>
  )
}

/** What the installment becomes if the rate moves, up to today's legal ceiling. */
function Reajuste({ datos, prestamo }: { datos: Entrada; prestamo: Prestamo }) {
  const reajusta = prestamo.mesesFijos > 0
  const base = reajusta ? datos.tasaLuego : datos.tasa
  const cuotaCon = (tasa: number): number => {
    const caso = { ...prestamo, abono: 0, ...(reajusta ? { tasaLuego: tasa } : { tasa }) }
    const plan = calcularPlan(caso)
    return (plan.cuotas.at(reajusta ? prestamo.mesesFijos : 0) ?? plan.primera).total
  }

  const casos = [
    { nombre: 'Baja 0,5 puntos', tasa: base - 0.5 },
    { nombre: reajusta ? 'Tu supuesto' : 'Tasa actual', tasa: base },
    { nombre: 'Sube 0,5 puntos', tasa: base + 0.5 },
    { nombre: 'Sube 1 punto', tasa: base + 1 },
  ].filter(({ tasa }) => tasa === base || (tasa > 0 && tasa <= TECHO_NOMINAL + 0.004))
  if (reajusta && datos.tasa < base - 0.05) casos.push({ nombre: 'Sin cambio', tasa: datos.tasa })
  if (base < TECHO_NOMINAL - 0.05 && !casos.some(({ tasa }) => Math.abs(tasa - TECHO_NOMINAL) < 0.03)) {
    casos.push({ nombre: 'Techo legal hoy', tasa: TECHO_NOMINAL })
  }

  const actual = cuotaCon(base)
  const barras = casos.sort((a, b) => a.tasa - b.tasa).map((caso) => ({ ...caso, cuota: cuotaCon(caso.tasa) }))
  const maximo = Math.max(...barras.map(({ cuota }) => cuota))
  const diferencia = (cuota: number) => {
    const cambio = cuota - actual
    if (cambio >= 0.5) return `+${usd(cambio)}`
    if (cambio <= -0.5) return `−${usd(-cambio)}`
    return reajusta ? 'supuesto' : 'hoy'
  }

  return (
    <section>
      <h3 className={styles.titulo}>Si la tasa se reajusta</h3>
      <p>
        {reajusta
          ? `Tu tasa inicial dura ${datos.aniosFijos === 1 ? 'un año' : `${datos.aniosFijos} años`}. Así quedaría la cuota del año ${datos.aniosFijos + 1}, con seguros, según la tasa que te fije el banco.`
          : 'Casi todos estos créditos son reajustables. Así cambiaría tu primera cuota, con seguros.'}
      </p>
      {barras.map(({ nombre, tasa, cuota }) => (
        <BarraMonto
          key={nombre}
          nombre={nombre}
          nota={`${numero(tasa, 2)} %`}
          parte={cuota / maximo}
          valor={usd(cuota)}
          detalle={diferencia(cuota)}
          color={tasa === base ? undefined : 'var(--interes)'}
        />
      ))}
    </section>
  )
}

function mensajeDeAbono(prestamo: Prestamo, plan: Plan): string {
  const sinAbono = calcularPlan({ ...prestamo, abono: 0 })
  const meses = sinAbono.cuotas.length - plan.cuotas.length
  const partes = [
    meses >= 12 ? plural(Math.floor(meses / 12), 'año', 'años') : '',
    meses % 12 > 0 ? plural(meses % 12, 'mes', 'meses') : '',
  ].filter(Boolean)
  const cuando = partes.length > 0 ? `${partes.join(' y ')} antes` : 'en el mismo plazo'
  const ahorro = sinAbono.interes + sinAbono.seguros - plan.interes - plan.seguros
  return `Con ${usd(prestamo.abono)} extra al mes terminas ${cuando} y ahorras ${usd(ahorro)} en interés y seguros.`
}

export function SimuladorHipotecario() {
  const [estado, setEstado] = useLocalState<Estado>('caloja:simulador-hipotecario:v1', INICIAL, esEstado)
  const [cuotaVisible, setCuotaVisible] = useState(true)
  const cuotaRef = useRef<HTMLOutputElement>(null)

  const datos = useMemo(() => sanear(estado), [estado])
  const prestamo = useMemo(() => armarPrestamo(datos), [datos])
  const plan = useMemo(() => calcularPlan(prestamo), [prestamo])
  const anios = useMemo(() => agruparPorAnio(plan.cuotas), [plan])

  useEffect(() => {
    const cuota = cuotaRef.current
    if (cuota === null) return
    const observador = new IntersectionObserver(([e]) => setCuotaVisible(e.isIntersecting))
    observador.observe(cuota)
    return () => observador.disconnect()
  }, [])

  const cambiar = (cambio: Partial<Condiciones>) =>
    setEstado((previo) => ({
      ...previo,
      ...cambio,
      ejemplo: '',
      seguroDe: Object.keys(cambio).some((clave) => DE_SEGUROS.has(clave)) ? '' : previo.seguroDe,
    }))

  const cargarSeguro = (id: string, dosDeudores: boolean) =>
    setEstado((previo) => {
      const seguro = buscarSeguro(id)
      return {
        ...previo,
        dosDeudores,
        seguroDe: id,
        ejemplo: '',
        ...(seguro === undefined ? {} : { ...aplicarSeguro(seguro, dosDeudores), desempleo: 0 }),
      }
    })

  const usarOferta = (oferta: Oferta) => {
    cambiar({
      ...oferta.seguro,
      tasa: oferta.tasa,
      tasaLuego: oferta.tasaMaxima,
      aniosFijos: oferta.aniosFijos,
      plazo: oferta.plazo,
      baseDias: oferta.baseDias,
      pagoLegales: oferta.legalesFinanciados > 0 ? 'financiado' : 'efectivo',
      desempleo: 0,
    })
    const quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    cuotaRef.current?.scrollIntoView({ block: 'center', behavior: quieto ? 'auto' : 'smooth' })
  }

  /** The wiring every numeric control shares; leaving the field settles it inside its limits. */
  const enlazar = (campo: CampoNumerico) => ({
    valor: estado[campo],
    onCambio: (valor: number) => cambiar({ [campo]: valor }),
    onSalir: () => {
      if (limitar(campo, estado[campo]) !== estado[campo]) cambiar({ [campo]: limitar(campo, estado[campo]) })
    },
  })

  const { primera } = plan
  const unica = datos.pagoSeguros === 'unica'
  const entradaPropia = datos.vivienda - prestamo.paraVivienda
  const sobreTecho = datos.tasa > TECHO_NOMINAL + 0.004
  const luegoSobreTecho = prestamo.mesesFijos > 0 && datos.tasaLuego > TECHO_NOMINAL + 0.004
  const trasReajuste = prestamo.mesesFijos > 0 ? plan.cuotas.at(prestamo.mesesFijos) : undefined

  const ayudaSeguro = (tasa: number, enCuota: number, base: number, publicado: string) =>
    (unica
      ? `${usd(((base * tasa) / 100) * datos.plazo)} por ${plural(datos.plazo, 'año', 'años')}, dentro del préstamo. `
      : `${numero(tasa / 12, 4)} % al mes, ${usd(enCuota, 2)} en la primera cuota. `) + publicado

  return (
    <div className={styles.raiz}>
      <header className={styles.portada}>
        <h2>Simulador de crédito hipotecario</h2>
        <p>
          Ecuador, con tasas publicadas para diciembre de 2026. Ninguna entidad puede cobrar más de{' '}
          {numero(TECHO_EFECTIVO, 2)} % efectivo anual en vivienda, unos {numero(TECHO_NOMINAL, 2)} % nominal.
        </p>
        <div className={styles.fila} role="group" aria-label="Ejemplos para empezar">
          {(Object.keys(EJEMPLOS) as EjemploId[]).map((id) => (
            <button
              key={id}
              type="button"
              aria-pressed={estado.ejemplo === id}
              onClick={() =>
                setEstado((previo) => ({ ...previo, ...EJEMPLOS[id].valores, dosDeudores: false, ejemplo: id }))
              }
            >
              {EJEMPLOS[id].nombre}
            </button>
          ))}
        </div>
        <p role="status">{estado.ejemplo === '' ? '' : EJEMPLOS[estado.ejemplo]?.nota}</p>
      </header>

      <div className={`${styles.banda} ${styles.herramienta}`}>
        <form autoComplete="off" onSubmit={(e) => e.preventDefault()}>
          <fieldset>
            <legend>El crédito</legend>
            <Control etiqueta="Valor de la vivienda" min={20000} max={500000} paso={1000} prefijo="$" {...enlazar('vivienda')} />
            <Control
              etiqueta="Porcentaje que financias"
              min={10}
              max={100}
              paso={1}
              decimales={2}
              sufijo="%"
              {...enlazar('porcentaje')}
              ayuda={
                <span className={styles.prestamo}>
                  Para la vivienda
                  <span className={styles.campo}>
                    $
                    <NumberField
                      aria-label="Monto del préstamo en dólares"
                      inputMode="decimal"
                      step="any"
                      min={0}
                      value={redondear((datos.vivienda * estado.porcentaje) / 100, 2)}
                      onChange={(monto) => cambiar({ porcentaje: (monto / datos.vivienda) * 100 })}
                      onBlur={enlazar('porcentaje').onSalir}
                    />
                  </span>
                  Entrada {usd(entradaPropia)}
                </span>
              }
            />
            <Control
              etiqueta="Plazo"
              min={3}
              max={30}
              paso={1}
              decimales={1}
              sufijo="años"
              {...enlazar('plazo')}
              ayuda={plural(prestamo.meses, 'cuota', 'cuotas')}
            />
            <Control
              etiqueta="Tasa nominal anual"
              min={2.5}
              max={10}
              paso={0.01}
              decimales={2}
              sufijo="%"
              {...enlazar('tasa')}
              alerta={sobreTecho}
              ayuda={
                `Efectiva ${numero(tasaEfectiva(datos.tasa), 2)} %` +
                (sobreTecho
                  ? `: supera el techo legal de ${numero(TECHO_EFECTIVO, 2)} %`
                  : `. Promedio del mercado: ${numero(PROMEDIO_EFECTIVO, 2)} %`)
              }
            />
          </fieldset>

          <fieldset className={styles.deSeguros}>
            <legend>Los seguros</legend>
            <Selector
              etiqueta="Cargar las tasas de"
              valor={estado.seguroDe}
              opciones={[['', 'Mis propios valores'], ...SEGUROS.map(({ id, nombre }) => [id, nombre] as const)]}
              onCambio={(id) => cargarSeguro(id, estado.dosDeudores)}
            />
            <label className={styles.casilla}>
              <input
                type="checkbox"
                checked={estado.dosDeudores}
                onChange={(e) => cargarSeguro(estado.seguroDe, e.target.checked)}
              />
              Se asegura a dos deudores (titular y cónyuge)
            </label>
            <Control
              etiqueta="Desgravamen, anual"
              min={0}
              max={1.5}
              paso={0.001}
              decimales={4}
              sufijo="%"
              {...enlazar('desgravamen')}
              ayuda={ayudaSeguro(datos.desgravamen, primera.desgravamen, prestamo.paraVivienda, 'Publicado por persona: 0,41 % a 1,08 %')}
            />
            <Control
              etiqueta="Incendio y terremoto, anual sobre la vivienda"
              min={0}
              max={0.6}
              paso={0.001}
              decimales={4}
              sufijo="%"
              {...enlazar('incendio')}
              ayuda={ayudaSeguro(datos.incendio, primera.incendio, datos.vivienda, 'Publicado: 0,12 % a 0,36 %')}
            />
            <Control
              etiqueta="Desempleo, anual sobre el préstamo"
              min={0}
              max={0.5}
              paso={0.001}
              decimales={4}
              sufijo="%"
              {...enlazar('desempleo')}
              ayuda={ayudaSeguro(datos.desempleo, primera.desempleo, prestamo.paraVivienda, 'Solo aparece en el simulador web del Pacífico: cerca de 0,16 %')}
            />
            <Selector<PagoSeguros>
              etiqueta="Cómo se pagan los seguros"
              valor={estado.pagoSeguros}
              opciones={[
                ['mes', 'Cada mes, dentro de la cuota'],
                ['unica', 'Todo el plazo por adelantado, sumado al préstamo'],
              ]}
              onCambio={(pagoSeguros) => cambiar({ pagoSeguros })}
            />
            <Selector<BaseDesgravamen>
              etiqueta="El desgravamen se calcula sobre"
              valor={estado.baseDesgravamen}
              opciones={[
                ['saldo', 'El saldo pendiente (baja cada mes)'],
                ['monto', 'El monto inicial (no baja)'],
              ]}
              onCambio={(baseDesgravamen) => cambiar({ baseDesgravamen })}
            />
          </fieldset>

          <fieldset>
            <legend>Los gastos legales</legend>
            <Control
              etiqueta="Notaría, registro e impuestos, sobre la vivienda"
              min={0}
              max={7}
              paso={0.05}
              decimales={2}
              sufijo="%"
              {...enlazar('legales')}
              ayuda={`${usd(prestamo.legales)}. El Pacífico publica entre 2,5 % y 4 %`}
            />
            <Control
              etiqueta="Avalúo, abogado y otros, en efectivo"
              min={0}
              max={3000}
              paso={10}
              prefijo="$"
              {...enlazar('otros')}
              ayuda="Estimado con las tarifas del Pacífico; cada abogado fija su honorario"
            />
            <Selector<PagoLegales>
              etiqueta="Cómo los pagas"
              valor={estado.pagoLegales}
              opciones={[
                ['financiado', 'El banco los suma al préstamo'],
                ['efectivo', 'Con mi dinero'],
              ]}
              onCambio={(pagoLegales) => cambiar({ pagoLegales })}
            />
          </fieldset>

          <fieldset>
            <legend>Ajustes</legend>
            <Control
              etiqueta="Años con la tasa inicial"
              min={0}
              max={10}
              paso={1}
              sufijo="años"
              {...enlazar('aniosFijos')}
              ayuda={prestamo.mesesFijos > 0 ? 'Luego rige la tasa de abajo' : 'En 0, la tasa inicial rige todo el plazo'}
            />
            <Control
              etiqueta="Tasa después de esos años"
              min={2.5}
              max={10}
              paso={0.01}
              decimales={2}
              sufijo="%"
              {...enlazar('tasaLuego')}
              alerta={luegoSobreTecho}
              ayuda={
                prestamo.mesesFijos === 0
                  ? 'Sin efecto mientras los años estén en 0'
                  : luegoSobreTecho
                    ? `Supera el techo legal de ${numero(TECHO_EFECTIVO, 2)} % efectivo`
                    : `Efectiva ${numero(tasaEfectiva(datos.tasaLuego), 2)} %. La fija el banco en cada reajuste`
              }
            />
            <Control
              etiqueta="Abono extra cada mes"
              min={0}
              max={2000}
              paso={10}
              prefijo="$"
              {...enlazar('abono')}
              ayuda={datos.abono > 0 ? 'Va directo a bajar el capital' : 'Muévela para ver cuánto ahorras'}
            />
            <Selector<Sistema>
              etiqueta="Sistema de amortización"
              valor={estado.sistema}
              opciones={[
                ['frances', 'Francés: cuota fija'],
                ['aleman', 'Alemán: capital fijo, cuota que baja'],
              ]}
              onCambio={(sistema) => cambiar({ sistema })}
            />
            <Selector<BaseDias>
              etiqueta="Cómo cuenta los días el banco"
              valor={estado.baseDias}
              opciones={[
                ['30', 'Pago cada 30 días'],
                ['real', 'Fecha fija del mes, días reales sobre 360'],
              ]}
              onCambio={(baseDias) => cambiar({ baseDias })}
            />
          </fieldset>
        </form>

        <section aria-label="Resultado">
          <h3 className={styles.subtitulo}>
            {datos.sistema === 'aleman'
              ? 'Primera cuota mensual, la más alta, con seguros'
              : 'Primera cuota mensual, seguros incluidos'}
          </h3>
          <output ref={cuotaRef} className={styles.cuota}>
            {usd(primera.total, 2)}
          </output>
          <div className={styles.segmentos} aria-hidden="true">
            {PARTES.filter(({ clave }) => primera[clave] > 0).map(({ clave, color }) => (
              <i key={clave} style={{ flex: `${primera[clave]} 0 0`, background: color }} />
            ))}
          </div>
          <div className={styles.cifras}>
            <dl>
              {PARTES.slice(0, unica ? 2 : undefined).map(({ clave, nombre, color }) => (
                <Dato key={clave} nombre={nombre} valor={usd(primera[clave], 2)} color={color} />
              ))}
              {unica ? <Dato nombre="Seguros, ya en el préstamo" valor={usd(prestamo.prima)} /> : null}
            </dl>
            <dl>
              <Dato nombre="Préstamo total" valor={usd(prestamo.monto)} />
              <Dato nombre="Interés total" valor={usd(plan.interes)} />
              <Dato nombre="Seguros en total" valor={usd(plan.seguros + prestamo.prima)} />
              <Dato nombre="Suma de todas las cuotas" valor={usd(plan.pagado)} />
              <Dato nombre="Costo efectivo con seguros" valor={`${numero(costoEfectivo(prestamo, plan), 2)} %`} />
              <Dato nombre="Ingreso neto necesario" valor={usd(primera.total / 0.4)} />
            </dl>
          </div>
          {trasReajuste === undefined ? null : (
            <p className={styles.veredicto}>
              Desde el año {datos.aniosFijos + 1}, al {numero(datos.tasaLuego, 2)} %, la cuota sería de{' '}
              {usd(trasReajuste.total)}.
            </p>
          )}
          {datos.abono > 0 ? <p className={styles.veredicto}>{mensajeDeAbono(prestamo, plan)}</p> : null}
          <GraficoAnual anios={anios} />
          <Amortizacion plan={plan} anios={anios} />
        </section>
      </div>

      <Comparacion
        entrada={datos}
        onPerfil={(cambio) => setEstado((previo) => ({ ...previo, ...cambio }))}
        onUsar={usarOferta}
      />

      <div className={`${styles.banda} ${styles.columnas}`}>
        <section>
          <h3 className={styles.titulo}>Qué lleva tu préstamo y qué pones tú</h3>
          <Reparto
            titulo="Dentro del préstamo"
            partes={[
              ['Vivienda', prestamo.paraVivienda],
              ['Gastos legales', prestamo.legalesFinanciados],
              ['Seguros', prestamo.prima],
            ]}
          />
          <Reparto
            titulo="De tu bolsillo al inicio"
            partes={[
              ['Entrada', entradaPropia],
              ['Gastos legales', prestamo.legales - prestamo.legalesFinanciados],
              ['SOLCA, 0,5 %', prestamo.monto * SOLCA],
              ['Avalúo y otros', datos.otros],
            ]}
          />
        </section>
        <Reajuste datos={datos} prestamo={prestamo} />
      </div>

      <Guia />

      <div className={styles.flotante} hidden={cuotaVisible} aria-hidden="true">
        <div>
          Cuota con seguros <strong>{usd(primera.total, 2)}</strong>
        </div>
      </div>
    </div>
  )
}
