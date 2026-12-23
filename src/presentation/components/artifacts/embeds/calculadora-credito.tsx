import { useMemo, useState } from 'react'

const COLORS = {
  navy: '#0C1F3F',
  teal: '#0D6E5A',
  tealLight: '#E6F4F0',
  amber: '#D97706',
  amberLight: '#FEF3C7',
  bg: '#F2F5F8',
  white: '#FFFFFF',
  textPrimary: '#0C1F3F',
  textSecondary: '#5B6B7A',
  border: '#CBD5E1',
  tableStripe: '#F8FAFC',
  red: '#DC2626',
  redLight: '#FEE2E2',
}

type Metodo = 'frances' | 'aleman'

interface AmortRow {
  num: number
  cuota: number
  capital: number
  interes: number
  saldo: number
}

function fmt(n: number): string {
  if (isNaN(n) || !isFinite(n)) return '0.00'
  return n.toLocaleString('es-EC', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

function calcTabla(monto: number, tasaAnual: number, plazo: number, metodo: Metodo): AmortRow[] {
  if (!monto || !tasaAnual || !plazo || plazo < 1) return []
  const r = tasaAnual / 100 / 12
  const rows: AmortRow[] = []

  if (metodo === 'frances') {
    const cuota =
      r === 0 ? monto / plazo : (monto * r * Math.pow(1 + r, plazo)) / (Math.pow(1 + r, plazo) - 1)
    let saldo = monto
    for (let i = 1; i <= plazo; i++) {
      const interes = saldo * r
      const capital = cuota - interes
      saldo = Math.max(0, saldo - capital)
      rows.push({ num: i, cuota, capital, interes, saldo })
    }
  } else {
    const capitalMensual = monto / plazo
    let saldo = monto
    for (let i = 1; i <= plazo; i++) {
      const interes = saldo * r
      const cuota = capitalMensual + interes
      saldo = Math.max(0, saldo - capitalMensual)
      rows.push({ num: i, cuota, capital: capitalMensual, interes, saldo })
    }
  }
  return rows
}

function RangoBadge({
  label,
  value,
  color = COLORS.teal,
  bg = COLORS.tealLight,
}: {
  label: string
  value: string
  color?: string
  bg?: string
}) {
  return (
    <div
      style={{
        background: bg,
        border: `1px solid ${color}33`,
        borderRadius: 10,
        padding: '12px 16px',
        flex: 1,
        minWidth: 130,
      }}
    >
      <div
        style={{
          fontSize: 11,
          color: COLORS.textSecondary,
          fontWeight: 600,
          textTransform: 'uppercase',
          letterSpacing: '0.06em',
          marginBottom: 4,
        }}
      >
        {label}
      </div>
      <div style={{ fontSize: 20, fontWeight: 700, color, fontVariantNumeric: 'tabular-nums' }}>
        ${value}
      </div>
    </div>
  )
}

function SliderInput({
  label,
  value,
  onChange,
  min,
  max,
  step,
  prefix,
  suffix,
}: {
  label: string
  value: number
  onChange: (value: number) => void
  min: number
  max: number
  step: number
  prefix?: string
  suffix?: string
}) {
  return (
    <div style={{ marginBottom: 20 }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 8,
        }}
      >
        <label
          style={{
            fontSize: 13,
            fontWeight: 600,
            color: COLORS.textSecondary,
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
          }}
        >
          {label}
        </label>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          {prefix && <span style={{ fontSize: 14, color: COLORS.textSecondary }}>{prefix}</span>}
          <input
            type="number"
            value={value}
            min={min}
            max={max}
            step={step}
            onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
            style={{
              width: 90,
              padding: '4px 8px',
              borderRadius: 6,
              border: `1.5px solid ${COLORS.border}`,
              fontSize: 15,
              fontWeight: 700,
              color: COLORS.navy,
              textAlign: 'right',
              outline: 'none',
              background: COLORS.white,
            }}
          />
          {suffix && <span style={{ fontSize: 14, color: COLORS.textSecondary }}>{suffix}</span>}
        </div>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        style={{ width: '100%', accentColor: COLORS.teal, cursor: 'pointer', height: 4 }}
      />
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4 }}>
        <span style={{ fontSize: 11, color: COLORS.textSecondary }}>
          {prefix}
          {min}
          {suffix}
        </span>
        <span style={{ fontSize: 11, color: COLORS.textSecondary }}>
          {prefix}
          {max.toLocaleString('es-EC')}
          {suffix}
        </span>
      </div>
    </div>
  )
}

export function CalculadoraCredito() {
  const [monto, setMonto] = useState(15000)
  const [tasaAnual, setTasaAnual] = useState(15.6)
  const [plazo, setPlazo] = useState(36)
  const [metodo, setMetodo] = useState<Metodo>('frances')
  const [showTable, setShowTable] = useState(false)
  const [tablePage, setTablePage] = useState(0)
  const PER_PAGE = 24

  const tabla = useMemo(() => calcTabla(monto, tasaAnual, plazo, metodo), [monto, tasaAnual, plazo, metodo])

  const totalPagado = tabla.reduce((s, row) => s + row.cuota, 0)
  const totalIntereses = tabla.reduce((s, row) => s + row.interes, 0)
  const costoFinanciero = (totalIntereses / monto) * 100

  const cuotaDisplay = metodo === 'frances' ? tabla[0]?.cuota : undefined
  const cuotaIni = tabla[0]?.cuota || 0
  const cuotaFin = tabla[tabla.length - 1]?.cuota || 0

  const pct = monto > 0 ? Math.round((totalIntereses / totalPagado) * 100) : 0

  const totalPages = Math.ceil(tabla.length / PER_PAGE)
  const pageRows = tabla.slice(tablePage * PER_PAGE, (tablePage + 1) * PER_PAGE)

  return (
    <div
      style={{
        fontFamily: "'Inter', system-ui, sans-serif",
        background: COLORS.bg,
        minHeight: '100vh',
        padding: '0 0 40px',
      }}
    >
      <div style={{ background: COLORS.navy, padding: '28px 28px 36px', position: 'relative', overflow: 'hidden' }}>
        <div
          style={{
            position: 'absolute',
            top: -40,
            right: -40,
            width: 200,
            height: 200,
            borderRadius: '50%',
            border: '40px solid rgba(255,255,255,0.04)',
            pointerEvents: 'none',
          }}
        />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: COLORS.amber }} />
            <span
              style={{
                fontSize: 11,
                fontWeight: 700,
                color: 'rgba(255,255,255,0.5)',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
              }}
            >
              Simulador financiero
            </span>
          </div>
          <h2 style={{ fontSize: 26, fontWeight: 800, color: '#FFFFFF', margin: 0, lineHeight: 1.2 }}>
            Calculadora de Crédito
          </h2>
          <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)', margin: '6px 0 0', fontWeight: 400 }}>
            Método Francés · Método Alemán · Tabla de amortización
          </p>
        </div>
      </div>

      <div style={{ padding: '0 16px' }}>
        <div
          style={{
            background: COLORS.white,
            borderRadius: 16,
            padding: '24px 20px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
            marginTop: -16,
            position: 'relative',
            zIndex: 2,
          }}
        >
          <SliderInput label="Monto del crédito" value={monto} onChange={setMonto} min={500} max={100000} step={500} prefix="$" />
          <SliderInput label="Tasa de interés anual" value={tasaAnual} onChange={setTasaAnual} min={1} max={30} step={0.1} suffix="%" />
          <SliderInput label="Plazo" value={plazo} onChange={setPlazo} min={3} max={120} step={1} suffix=" m" />

          <div style={{ marginTop: 4 }}>
            <div
              style={{
                fontSize: 13,
                fontWeight: 600,
                color: COLORS.textSecondary,
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                marginBottom: 10,
              }}
            >
              Método de amortización
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              {(
                [
                  { id: 'frances', label: 'Francés', desc: 'Cuota fija' },
                  { id: 'aleman', label: 'Alemán', desc: 'Capital constante' },
                ] as const
              ).map((m) => (
                <button
                  key={m.id}
                  onClick={() => setMetodo(m.id)}
                  style={{
                    flex: 1,
                    padding: '10px 12px',
                    borderRadius: 10,
                    border: '1.5px solid',
                    borderColor: metodo === m.id ? COLORS.teal : COLORS.border,
                    background: metodo === m.id ? COLORS.tealLight : COLORS.white,
                    cursor: 'pointer',
                    transition: 'all 0.15s',
                    textAlign: 'left',
                  }}
                >
                  <div style={{ fontSize: 14, fontWeight: 700, color: metodo === m.id ? COLORS.teal : COLORS.textPrimary }}>
                    {m.label}
                  </div>
                  <div style={{ fontSize: 11, color: COLORS.textSecondary, marginTop: 2 }}>{m.desc}</div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {tabla.length > 0 && (
          <div style={{ background: COLORS.white, borderRadius: 16, padding: '24px 20px', boxShadow: '0 1px 3px rgba(0,0,0,0.08)', marginTop: 12 }}>
            <div style={{ textAlign: 'center', marginBottom: 20 }}>
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  color: COLORS.textSecondary,
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  marginBottom: 4,
                }}
              >
                {metodo === 'frances' ? 'Cuota mensual fija' : 'Cuota inicial → final'}
              </div>
              {metodo === 'frances' ? (
                <div style={{ fontSize: 48, fontWeight: 900, color: COLORS.teal, fontVariantNumeric: 'tabular-nums', lineHeight: 1 }}>
                  ${fmt(cuotaDisplay ?? 0)}
                </div>
              ) : (
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                  <span style={{ fontSize: 34, fontWeight: 900, color: COLORS.teal }}>${fmt(cuotaIni)}</span>
                  <span style={{ fontSize: 20, color: COLORS.textSecondary }}>→</span>
                  <span style={{ fontSize: 28, fontWeight: 700, color: COLORS.textSecondary }}>${fmt(cuotaFin)}</span>
                </div>
              )}
              <div style={{ fontSize: 13, color: COLORS.textSecondary, marginTop: 6 }}>
                por {plazo} meses · tasa {tasaAnual}% anual
              </div>
            </div>

            <div style={{ marginBottom: 18 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                <span style={{ fontSize: 11, color: COLORS.teal, fontWeight: 600 }}>● Capital {100 - pct}%</span>
                <span style={{ fontSize: 11, color: COLORS.amber, fontWeight: 600 }}>● Intereses {pct}%</span>
              </div>
              <div style={{ height: 8, borderRadius: 99, background: COLORS.amberLight, overflow: 'hidden' }}>
                <div style={{ height: '100%', width: `${100 - pct}%`, background: COLORS.teal, borderRadius: 99, transition: 'width 0.4s ease' }} />
              </div>
            </div>

            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <RangoBadge label="Total pagado" value={fmt(totalPagado)} color={COLORS.teal} bg={COLORS.tealLight} />
              <RangoBadge label="Total intereses" value={fmt(totalIntereses)} color={COLORS.amber} bg={COLORS.amberLight} />
              <RangoBadge
                label="Costo financiero"
                value={costoFinanciero.toFixed(1) + '%'}
                color={costoFinanciero > 30 ? COLORS.red : COLORS.textSecondary}
                bg={costoFinanciero > 30 ? COLORS.redLight : COLORS.bg}
              />
            </div>

            <button
              onClick={() => {
                setShowTable(!showTable)
                setTablePage(0)
              }}
              style={{
                width: '100%',
                marginTop: 20,
                padding: '12px',
                borderRadius: 10,
                border: `1.5px solid ${COLORS.border}`,
                background: COLORS.bg,
                fontSize: 13,
                fontWeight: 700,
                color: COLORS.navy,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 6,
              }}
            >
              <span>{showTable ? '▲' : '▼'}</span>
              {showTable ? 'Ocultar tabla de amortización' : 'Ver tabla de amortización'}
            </button>
          </div>
        )}

        {showTable && tabla.length > 0 && (
          <div style={{ background: COLORS.white, borderRadius: 16, boxShadow: '0 1px 3px rgba(0,0,0,0.08)', marginTop: 12, overflow: 'hidden' }}>
            <div style={{ padding: '16px 20px 12px', borderBottom: `1px solid ${COLORS.border}` }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: COLORS.navy }}>Tabla de amortización</div>
              <div style={{ fontSize: 12, color: COLORS.textSecondary, marginTop: 2 }}>
                Método {metodo === 'frances' ? 'Francés' : 'Alemán'} · {plazo} cuotas
              </div>
            </div>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
                <thead>
                  <tr style={{ background: COLORS.navy }}>
                    {['#', 'Cuota', 'Capital', 'Interés', 'Saldo'].map((h) => (
                      <th
                        key={h}
                        style={{
                          padding: '10px 12px',
                          color: 'rgba(255,255,255,0.75)',
                          fontWeight: 600,
                          textAlign: h === '#' ? 'center' : 'right',
                          fontSize: 11,
                          textTransform: 'uppercase',
                          letterSpacing: '0.04em',
                        }}
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {pageRows.map((row, i) => (
                    <tr key={row.num} style={{ background: i % 2 === 0 ? COLORS.white : COLORS.tableStripe }}>
                      <td style={{ padding: '9px 12px', textAlign: 'center', color: COLORS.textSecondary, fontWeight: 600 }}>{row.num}</td>
                      <td style={{ padding: '9px 12px', textAlign: 'right', color: COLORS.teal, fontWeight: 700, fontVariantNumeric: 'tabular-nums' }}>
                        ${fmt(row.cuota)}
                      </td>
                      <td style={{ padding: '9px 12px', textAlign: 'right', color: COLORS.textPrimary, fontVariantNumeric: 'tabular-nums' }}>
                        ${fmt(row.capital)}
                      </td>
                      <td style={{ padding: '9px 12px', textAlign: 'right', color: COLORS.amber, fontVariantNumeric: 'tabular-nums' }}>
                        ${fmt(row.interes)}
                      </td>
                      <td style={{ padding: '9px 12px', textAlign: 'right', color: COLORS.textSecondary, fontVariantNumeric: 'tabular-nums' }}>
                        ${fmt(row.saldo)}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr style={{ background: COLORS.tealLight, borderTop: `2px solid ${COLORS.teal}` }}>
                    <td style={{ padding: '10px 12px', textAlign: 'center', fontSize: 11, fontWeight: 700, color: COLORS.teal }}>Σ</td>
                    <td style={{ padding: '10px 12px', textAlign: 'right', fontWeight: 800, color: COLORS.teal, fontVariantNumeric: 'tabular-nums' }}>
                      ${fmt(totalPagado)}
                    </td>
                    <td style={{ padding: '10px 12px', textAlign: 'right', fontWeight: 700, color: COLORS.textPrimary, fontVariantNumeric: 'tabular-nums' }}>
                      ${fmt(monto)}
                    </td>
                    <td style={{ padding: '10px 12px', textAlign: 'right', fontWeight: 700, color: COLORS.amber, fontVariantNumeric: 'tabular-nums' }}>
                      ${fmt(totalIntereses)}
                    </td>
                    <td style={{ padding: '10px 12px', textAlign: 'right', color: COLORS.textSecondary }}>—</td>
                  </tr>
                </tfoot>
              </table>
            </div>

            {totalPages > 1 && (
              <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 8, padding: '14px', borderTop: `1px solid ${COLORS.border}` }}>
                <button
                  onClick={() => setTablePage(Math.max(0, tablePage - 1))}
                  disabled={tablePage === 0}
                  style={{
                    padding: '6px 14px',
                    borderRadius: 8,
                    border: `1px solid ${COLORS.border}`,
                    background: COLORS.white,
                    cursor: tablePage === 0 ? 'not-allowed' : 'pointer',
                    opacity: tablePage === 0 ? 0.4 : 1,
                    fontSize: 13,
                    fontWeight: 600,
                  }}
                >
                  ← Ant.
                </button>
                <span style={{ fontSize: 12, color: COLORS.textSecondary }}>
                  {tablePage + 1} / {totalPages}
                </span>
                <button
                  onClick={() => setTablePage(Math.min(totalPages - 1, tablePage + 1))}
                  disabled={tablePage === totalPages - 1}
                  style={{
                    padding: '6px 14px',
                    borderRadius: 8,
                    border: `1px solid ${COLORS.border}`,
                    background: COLORS.white,
                    cursor: tablePage === totalPages - 1 ? 'not-allowed' : 'pointer',
                    opacity: tablePage === totalPages - 1 ? 0.4 : 1,
                    fontSize: 13,
                    fontWeight: 600,
                  }}
                >
                  Sig. →
                </button>
              </div>
            )}
          </div>
        )}

        <div style={{ textAlign: 'center', padding: '20px 0 4px' }}>
          <p style={{ fontSize: 11, color: COLORS.textSecondary, margin: 0, lineHeight: 1.6 }}>
            Los valores son referenciales. Base de cálculo: 360 días/año, 30 días/mes.
          </p>
        </div>
      </div>
    </div>
  )
}
