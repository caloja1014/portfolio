import { useMemo } from 'react'

import { comparar, type Entrada, type Oferta, type Perfil } from './entidades'
import { numero, usd } from './motor'
import styles from './simulador-hipotecario.module.css'

export interface ComparacionProps {
  entrada: Entrada
  onPerfil: (cambio: Partial<Perfil>) => void
  onUsar: (oferta: Oferta) => void
}

const CASILLAS = [
  { clave: 'afiliado', etiqueta: 'Tengo 36 aportes al IESS' },
  { clave: 'nueva', etiqueta: 'La vivienda es nueva' },
  { clave: 'primera', etiqueta: 'Es mi primera vivienda' },
  { clave: 'cooperativas', etiqueta: 'Incluir cooperativas' },
] as const

/** Whether a lender covers all the legal costs the borrower wants in the loan. */
const cubreLegales = (oferta: Oferta, entrada: Entrada) =>
  oferta.legalesFinanciados >= entrada.legales - 0.001

function veredicto(ofertas: readonly Oferta[], entrada: Entrada): string {
  const mejor = ofertas.at(0)
  if (mejor === undefined) return ''
  const { orden } = entrada
  const monto = usd((entrada.vivienda * entrada.porcentaje) / 100)
  const tasa = numero(mejor.tasa, 2)
  let texto =
    orden === 'total'
      ? `El menor total para llevarte ${monto} es de ${mejor.nombre}: ${usd(mejor.total)} al ${tasa} %.`
      : `La cuota más baja para llevarte ${monto} la da ${mejor.nombre}: ${usd(mejor.cuota)} al mes al ${tasa} %.`

  // The cheapest installment can simply be the smallest loan: say what it asks for up front.
  const conLegales = ofertas.find((oferta) => cubreLegales(oferta, entrada))
  const pideLegales = entrada.pagoLegales === 'financiado' && entrada.legales > 0
  if (pideLegales && conLegales !== undefined && !cubreLegales(mejor, entrada)) {
    texto += ` Pero tendrías que poner ${usd(mejor.alInicio)} al inicio. Entre las que financian todos los gastos legales, la menor es ${conLegales.nombre}: ${usd(conLegales[orden])}, con ${usd(conLegales.alInicio)} al inicio.`
  }
  const biess = ofertas.find((oferta) => oferta.nombre.startsWith('BIESS'))
  if (biess !== undefined && biess !== mejor && biess !== conLegales) {
    texto += ` El BIESS cobraría ${usd(biess[orden])}.`
  }
  return texto
}

function legalesDe(oferta: Oferta, entrada: Entrada): string {
  if (entrada.legales <= 0) return ''
  if (oferta.legalesFinanciados <= 0) return 'Gastos legales por tu cuenta. '
  return cubreLegales(oferta, entrada)
    ? 'Financia los gastos legales. '
    : `Financia ${usd((entrada.vivienda * oferta.legalesFinanciados) / 100)} de gastos legales. `
}

export function Comparacion({ entrada, onPerfil, onUsar }: ComparacionProps) {
  const { ofertas, descartadas } = useMemo(() => comparar(entrada), [entrada])
  const { orden } = entrada
  const alto = orden === 'total' ? 'totalMaximo' : 'cuotaMaxima'
  const maximo = Math.max(1, ...ofertas.map((oferta) => oferta[alto]))

  return (
    <section className={`${styles.banda} ${styles.tinte}`}>
      <h3 className={styles.titulo}>Cuánto te cobraría cada entidad por este mismo crédito</h3>
      <p className={styles.veredicto}>{veredicto(ofertas, entrada)}</p>

      <div className={styles.casillas}>
        {CASILLAS.map(({ clave, etiqueta }) => (
          <label key={clave} className={styles.casilla}>
            <input
              type="checkbox"
              checked={entrada[clave]}
              onChange={(e) => onPerfil({ [clave]: e.target.checked })}
            />
            {etiqueta}
          </label>
        ))}
      </div>
      <div className={styles.fila}>
        <select
          aria-label="Seguros usados en la comparación"
          value={entrada.segurosComparados}
          onChange={(e) => onPerfil({ segurosComparados: e.target.value as Perfil['segurosComparados'] })}
        >
          <option value="publicados">Seguros: los que publica cada entidad</option>
          <option value="mios">Seguros: los de mis barras, iguales para todas</option>
        </select>
        <select
          aria-label="Orden"
          value={orden}
          onChange={(e) => onPerfil({ orden: e.target.value as Perfil['orden'] })}
        >
          <option value="cuota">Ordenar por cuota</option>
          <option value="total">Ordenar por total pagado</option>
        </select>
        <select
          aria-label="Salario básico para los topes"
          value={entrada.sbu}
          onChange={(e) => onPerfil({ sbu: e.target.value as Perfil['sbu'] })}
        >
          <option value="482">Topes con salario básico 2026 ($482)</option>
          <option value="500">Topes con salario básico 2027 ($500)</option>
        </select>
      </div>

      {ofertas.length === 0 ? (
        <p className={styles.veredicto}>
          Ninguna entidad presta con estas condiciones. Baja el porcentaje que financias.
        </p>
      ) : (
        <ol className={styles.ofertas}>
          {ofertas.map((oferta, i) => (
            <li key={oferta.nombre} className={styles.oferta} data-mejor={i === 0 || undefined}>
              <div>
                <h4>{oferta.nombre}</h4>
                <small>
                  {numero(oferta.tasa, 2)}
                  {oferta.tasaMaxima > oferta.tasa ? ` a ${numero(oferta.tasaMaxima, 2)}` : ''} % a{' '}
                  {numero(oferta.plazo)} años
                  {oferta.plazoLimitado === 'maximo' ? ', su máximo' : ''}
                  {oferta.plazoLimitado === 'minimo' ? ', su mínimo' : ''}.{' '}
                  <a href={oferta.url} target="_blank" rel="noreferrer">
                    {oferta.fuente}
                  </a>
                  {oferta.seguroEstimado ? '. Seguros estimados' : ''}
                  {oferta.nota === undefined ? '' : `. ${oferta.nota}`}
                </small>
                <small>
                  {legalesDe(oferta, entrada)}Pones {usd(oferta.alInicio)} al inicio
                </small>
              </div>
              <div className={styles.pista} aria-hidden="true">
                <i style={{ width: `${(oferta[orden] / maximo) * 100}%` }} />
                {oferta[alto] > oferta[orden] ? (
                  <i style={{ width: `${((oferta[alto] - oferta[orden]) / maximo) * 100}%` }} />
                ) : null}
              </div>
              <div className={styles.monto}>
                {usd(oferta[orden])}
                {oferta[alto] - oferta[orden] >= 1 ? <small>hasta {usd(oferta[alto])}</small> : null}
              </div>
              <button type="button" aria-label={`Usar las condiciones de ${oferta.nombre}`} onClick={() => onUsar(oferta)}>
                Usar
              </button>
            </li>
          ))}
        </ol>
      )}

      <p className={styles.aclaracion}>
        Primera cuota con desgravamen e incendio, sin seguro de desempleo. El total incluye los gastos legales que
        pagarías aparte. Si financias los gastos legales, se suman solo en las entidades que lo confirman. El tramo
        sólido usa la tasa más baja publicada; el claro llega hasta la del tarifario. La tasa final depende de tu
        perfil. Donde dice «seguros estimados», usé los del Pacífico porque la entidad no publica los suyos o no pude
        leerlos. Pacífico, BIESS, JEP e Imbabura publican una sola tasa de desgravamen y no aclaran si cubre a dos
        deudores.
      </p>

      {descartadas.length > 0 ? (
        <details>
          <summary>
            {descartadas.length === 1
              ? '1 opción no aplica a este caso'
              : `${descartadas.length} opciones no aplican a este caso`}
          </summary>
          <ul className={styles.lista}>
            {descartadas.map(({ nombre, motivo }) => (
              <li key={nombre}>
                <strong>{nombre}</strong>: {motivo}.
              </li>
            ))}
          </ul>
        </details>
      ) : null}
    </section>
  )
}
