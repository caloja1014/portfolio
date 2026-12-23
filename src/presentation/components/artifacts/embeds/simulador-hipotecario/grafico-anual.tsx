import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react'

import { numero, usd, type Anio } from './motor'
import styles from './simulador-hipotecario.module.css'

const SERIES = [
  { clave: 'capital', nombre: 'Capital', color: 'var(--capital)' },
  { clave: 'interes', nombre: 'Interés', color: 'var(--interes)' },
  { clave: 'seguros', nombre: 'Seguros', color: 'var(--seguros)' },
] as const

const ALTO = 250
const IZQUIERDA = 52
const ABAJO = 26
const ARRIBA = 8
const ANCHO_DETALLE = 190

/** A round gridline step that leaves at most five lines. */
function pasoDeEje(maximo: number): number {
  const potencia = Math.pow(10, Math.floor(Math.log10(maximo)))
  return (
    [0.2, 0.25, 0.5, 1, 2, 2.5].map((k) => k * potencia).find((paso) => maximo / paso <= 4.5) ??
    5 * potencia
  )
}

/** What is paid each year, stacked. Hover, tap or use the arrow keys for a year's figures. */
export function GraficoAnual({ anios }: { anios: readonly Anio[] }) {
  const svgRef = useRef<SVGSVGElement>(null)
  const [ancho, setAncho] = useState(600)
  const [activo, setActivo] = useState(-1)

  useEffect(() => {
    const svg = svgRef.current
    if (svg === null) return
    const observador = new ResizeObserver(([entrada]) => {
      if (entrada.contentRect.width > 0) setAncho(entrada.contentRect.width)
    })
    observador.observe(svg)
    return () => observador.disconnect()
  }, [])

  const maximo = Math.max(1, ...anios.map((anio) => anio.total))
  const paso = pasoDeEje(maximo)
  const tope = Math.ceil(maximo / paso) * paso
  const y = (valor: number) => ARRIBA + (ALTO - ABAJO - ARRIBA) * (1 - valor / tope)
  const lineas = Array.from({ length: Math.round(tope / paso) + 1 }, (_, i) => i * paso)

  const hueco = (ancho - IZQUIERDA) / anios.length
  const barra = Math.min(28, Math.max(3, hueco - Math.min(6, hueco * 0.28)))
  const cadaCuantos = anios.length > 12 ? 5 : anios.length > 6 ? 2 : 1

  const anio = anios.at(activo < 0 ? anios.length : activo)
  const centro = IZQUIERDA + hueco * (activo + 0.5)
  const detalleX = centro < ancho / 2 ? centro + 16 : centro - ANCHO_DETALLE - 16

  const senalar = (evento: PointerEvent<SVGSVGElement>) => {
    const caja = evento.currentTarget.getBoundingClientRect()
    const i = Math.floor((evento.clientX - caja.left - IZQUIERDA) / hueco)
    setActivo(i >= 0 && i < anios.length ? i : -1)
  }

  const recorrer = (evento: KeyboardEvent<SVGSVGElement>) => {
    if (evento.key === 'ArrowRight') setActivo((i) => Math.min(anios.length - 1, i + 1))
    else if (evento.key === 'ArrowLeft') setActivo((i) => Math.max(0, i - 1))
    else return
    evento.preventDefault()
  }

  return (
    <figure className={styles.grafico}>
      <figcaption>Lo que pagas cada año</figcaption>
      <div className={styles.leyenda}>
        {SERIES.map((serie) => (
          <span key={serie.clave} style={{ '--k': serie.color } as CSSProperties}>
            {serie.nombre}
          </span>
        ))}
      </div>
      <div className={styles.lienzo}>
        <svg
          ref={svgRef}
          viewBox={`0 0 ${ancho} ${ALTO}`}
          role="img"
          tabIndex={0}
          aria-label="Pagos por año divididos en capital, interés y seguros. Usa las flechas para recorrer los años."
          onPointerDown={senalar}
          onPointerMove={senalar}
          onPointerLeave={() => setActivo(-1)}
          onBlur={() => setActivo(-1)}
          onKeyDown={recorrer}
        >
          {lineas.map((valor) => (
            <g key={valor}>
              <line x1={IZQUIERDA} x2={ancho} y1={y(valor)} y2={y(valor)} stroke="var(--linea)" />
              <text x={IZQUIERDA - 8} y={y(valor) + 4} textAnchor="end">
                {numero(valor)}
              </text>
            </g>
          ))}
          {anios.map((dato, i) => {
            const x = IZQUIERDA + hueco * i + (hueco - barra) / 2
            const bases = [0, dato.capital, dato.capital + dato.interes]
            return (
              <g key={dato.numero} opacity={anio !== undefined && activo !== i ? 0.45 : 1}>
                {SERIES.map((serie, s) => {
                  const arriba = y(bases[s] + dato[serie.clave])
                  const alto = y(bases[s]) - arriba - (s === 0 ? 0 : 1.5)
                  return alto > 0 ? (
                    <rect key={serie.clave} x={x} y={arriba} width={barra} height={alto} fill={serie.color} />
                  ) : null
                })}
                {i === 0 || (i + 1) % cadaCuantos === 0 ? (
                  <text x={x + barra / 2} y={ALTO - 6} textAnchor="middle">
                    {i === 0 ? 'Año 1' : i + 1}
                  </text>
                ) : null}
              </g>
            )
          })}
        </svg>
        <div
          role="status"
          className={styles.detalle}
          hidden={anio === undefined}
          style={{ left: Math.min(Math.max(0, detalleX), Math.max(0, ancho - ANCHO_DETALLE)), width: ANCHO_DETALLE }}
        >
          {anio === undefined ? null : (
            <dl>
              <div>
                <dt>Año {anio.numero}</dt>
                <dd>{usd(anio.total)}</dd>
              </div>
              {SERIES.map((serie) => (
                <div key={serie.clave} style={{ '--k': serie.color } as CSSProperties}>
                  <dt className={styles.muestra}>{serie.nombre}</dt>
                  <dd>{usd(anio[serie.clave])}</dd>
                </div>
              ))}
              <div>
                <dt>Saldo</dt>
                <dd>{usd(anio.saldoFinal)}</dd>
              </div>
            </dl>
          )}
        </div>
      </div>
    </figure>
  )
}
