import { useMemo, useState } from 'react'

import { NumberField } from './number-field'

// Tabla IR personas naturales Ecuador 2026 (Resolucion NAC-DGERCGC25-00000043); verificada dic-2026
const TABLA = [
  { desde: 0, hasta: 12208, base: 0, pct: 0 },
  { desde: 12208, hasta: 15549, base: 0, pct: 0.05 },
  { desde: 15549, hasta: 20188, base: 167, pct: 0.1 },
  { desde: 20188, hasta: 26700, base: 631, pct: 0.12 },
  { desde: 26700, hasta: 35136, base: 1412, pct: 0.15 },
  { desde: 35136, hasta: 46575, base: 2678, pct: 0.2 },
  { desde: 46575, hasta: 62005, base: 4965, pct: 0.25 },
  { desde: 62005, hasta: 82679, base: 8823, pct: 0.3 },
  { desde: 82679, hasta: 109956, base: 15025, pct: 0.35 },
  { desde: 109956, hasta: Infinity, base: 24572, pct: 0.37 },
]

// Canasta Basica Familiar enero 2026 (INEC)
const CBF = 821.8
// Salario Basico Unificado: esta calculadora es del ejercicio 2026, asi que parte
// del SBU de 2026 (USD 482, MDT-2025-195). Desde el 1 ene 2027 es USD 500 (Decreto Ejecutivo 538).
const SBU_2026 = 482
const SBU_2027 = 500
// Aporte personal IESS y fondo de reserva
const TASA_IESS = 0.0945
const TASA_FR = 0.0833

// Topes de gasto personal segun numero de cargas familiares (canastas permitidas)
const CANASTAS_POR_CARGA: Record<number, number> = { 0: 7, 1: 9, 2: 11, 3: 14, 4: 17, 5: 20 }

const MESES = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic']

type ModalidadFR = 'no' | 'mensualizado' | 'acumulado'

interface DetalleMes {
  sb: number
  aporteMes: number
  irMes: number
  frMes: number
  frAcumuladoMes: number
  neto: number
}

function impuestoCausado(baseImponible: number): number {
  if (baseImponible <= 12208) return 0
  const t = TABLA.find((row) => baseImponible > row.desde && baseImponible <= row.hasta) ?? TABLA[0]
  return t.base + (baseImponible - t.desde) * t.pct
}

function tramoMarginal(baseImponible: number): number {
  const t = TABLA.find((row) => baseImponible > row.desde && baseImponible <= row.hasta) ?? TABLA[0]
  return t.pct
}

const fmt = (n: number) =>
  n.toLocaleString('es-EC', { style: 'currency', currency: 'USD', minimumFractionDigits: 2 })

export function CalculadoraIR() {
  const [sueldoBase, setSueldoBase] = useState(2000)
  const [aporteIESS, setAporteIESS] = useState(true)
  const [gastosPersonales, setGastosPersonales] = useState(5000)
  const [cargas, setCargas] = useState(0)
  const [sbu, setSbu] = useState(SBU_2026)
  const [ingresoCarga, setIngresoCarga] = useState(0)
  const [enfermedadCatastrofica, setEnfermedadCatastrofica] = useState(false)
  const [sueldos, setSueldos] = useState<number[]>(Array(12).fill(2000))
  const [editandoMeses, setEditandoMeses] = useState(false)
  const [modalidadFR, setModalidadFR] = useState<ModalidadFR>('mensualizado')

  const aplicarBase = (v: number) => {
    setSueldoBase(v)
    setSueldos(Array(12).fill(v))
  }

  const cambiarMes = (i: number, val: number) => {
    const nuevo = [...sueldos]
    nuevo[i] = val
    setSueldos(nuevo)
  }

  const aplicarDesde = (i: number, val: number) => {
    const nuevo = [...sueldos]
    for (let j = i; j < 12; j++) nuevo[j] = val
    setSueldos(nuevo)
  }

  const r = useMemo(() => {
    const ingresoAnual = sueldos.reduce((a, b) => a + b, 0)
    const aporte = aporteIESS ? ingresoAnual * TASA_IESS : 0

    // Base imponible = ingreso gravado - aporte IESS (los gastos NO se restan aqui)
    const baseImponible = Math.max(0, ingresoAnual - aporte)
    const causado = impuestoCausado(baseImponible)

    const canastas = enfermedadCatastrofica ? 100 : CANASTAS_POR_CARGA[Math.min(cargas, 5)]
    const topeGasto = canastas * CBF
    const gastoComputable = Math.min(gastosPersonales, topeGasto)
    const rebaja = 0.18 * gastoComputable
    const impuestoFinal = Math.max(0, causado - rebaja)

    const tasaEfectiva = ingresoAnual > 0 ? (impuestoFinal / ingresoAnual) * 100 : 0
    const gastoExcedido = gastosPersonales > topeGasto

    // ---- Desglose mensual: retencion en 11 cuotas (febrero a diciembre) ----
    // En enero no se retiene IR: el empleador recibe la proyeccion de gastos en
    // febrero. Desde febrero se proyecta el ingreso anual con el sueldo gravado
    // acumulado, se calcula el IR proyectado y se reparte lo que falta por retener
    // entre los meses restantes (11 en febrero, 1 en diciembre).
    const detalleMensual: DetalleMes[] = []
    let acumGravado = 0
    let yaRetenido = 0
    for (let i = 0; i < 12; i++) {
      const sb = sueldos[i]
      const aporteMes = aporteIESS ? sb * TASA_IESS : 0
      const gravadoMes = Math.max(0, sb - aporteMes)
      acumGravado += gravadoMes

      let irMes = 0
      if (i >= 1) {
        const baseProyectada = (acumGravado / (i + 1)) * 12
        const irProyectado = Math.max(0, impuestoCausado(baseProyectada) - rebaja)
        irMes = Math.max(0, (irProyectado - yaRetenido) / (12 - i))
        yaRetenido += irMes
      }

      const frMes = modalidadFR === 'mensualizado' ? sb * TASA_FR : 0
      const frAcumuladoMes = modalidadFR === 'acumulado' ? sb * TASA_FR : 0
      const neto = sb - aporteMes - irMes + frMes
      detalleMensual.push({ sb, aporteMes, irMes, frMes, frAcumuladoMes, neto })
    }

    const frAnual = modalidadFR === 'no' ? 0 : ingresoAnual * TASA_FR
    const frAcumuladoAnual = modalidadFR === 'acumulado' ? frAnual : 0
    const netoEnMano = ingresoAnual - aporte - yaRetenido + (modalidadFR === 'mensualizado' ? frAnual : 0)

    return {
      ingresoAnual,
      aporte,
      baseImponible,
      causado,
      topeGasto,
      gastoComputable,
      rebaja,
      impuestoFinal,
      tasaEfectiva,
      tasaMarginal: tramoMarginal(baseImponible) * 100,
      retencionMensual: impuestoFinal / 11,
      totalRetenido: yaRetenido,
      gastoExcedido,
      canastas,
      detalleMensual,
      frAnual,
      frAcumuladoAnual,
      netoEnMano,
    }
  }, [sueldos, aporteIESS, gastosPersonales, cargas, enfermedadCatastrofica, modalidadFR])

  const sueldoVaria = useMemo(() => new Set(sueldos).size > 1, [sueldos])

  return (
    <div style={{ fontFamily: 'system-ui, sans-serif', maxWidth: 780, margin: '0 auto', padding: 16, color: '#1a1a1a' }}>
      <h2 style={{ fontSize: 22, marginBottom: 4 }}>Calculadora Impuesto a la Renta 2026</h2>
      <p style={{ color: '#666', fontSize: 13, marginTop: 0 }}>
        Ecuador - relacion de dependencia - tabla SRI vigente - CBF ene-2026: {fmt(CBF)}
      </p>

      <div style={{ background: '#f7f7f8', borderRadius: 12, padding: 16, marginTop: 12 }}>
        <label style={{ fontSize: 13, fontWeight: 600, display: 'block' }}>Sueldo bruto mensual (USD)</label>
        <NumberField
          value={sueldoBase}
          onChange={aplicarBase}
          style={{ width: '100%', padding: 10, fontSize: 16, borderRadius: 8, border: '1px solid #ccc', marginTop: 4, boxSizing: 'border-box' }}
        />

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginTop: 12 }}>
          <div>
            <label style={{ fontSize: 13, fontWeight: 600, display: 'block' }}>Gastos personales (anual, USD)</label>
            <NumberField
              value={gastosPersonales}
              onChange={setGastosPersonales}
              style={{ width: '100%', padding: 10, fontSize: 15, borderRadius: 8, border: '1px solid #ccc', marginTop: 4, boxSizing: 'border-box' }}
            />
          </div>
          <div>
            <label style={{ fontSize: 13, fontWeight: 600, display: 'block' }}>Cargas familiares</label>
            <select
              value={cargas}
              onChange={(e) => setCargas(parseInt(e.target.value, 10))}
              disabled={enfermedadCatastrofica}
              style={{ width: '100%', padding: 10, fontSize: 15, borderRadius: 8, border: '1px solid #ccc', marginTop: 4, boxSizing: 'border-box', background: '#fff' }}
            >
              <option value={0}>Sin cargas (7 canastas)</option>
              <option value={1}>1 carga (9 canastas)</option>
              <option value={2}>2 cargas (11 canastas)</option>
              <option value={3}>3 cargas (14 canastas)</option>
              <option value={4}>4 cargas (17 canastas)</option>
              <option value={5}>5 o mas (20 canastas)</option>
            </select>
            <div style={{ fontSize: 11, color: '#666', marginTop: 4 }}>
              Tope de gasto: <strong>{fmt(r.topeGasto)}</strong>
              {gastosPersonales <= r.topeGasto ? (
                <span> · tus gastos ({fmt(gastosPersonales)}) estan por debajo, subir cargas no cambia la rebaja</span>
              ) : (
                <span style={{ color: '#8a6d00' }}> · topado, la rebaja usa el tope</span>
              )}
            </div>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginTop: 12 }}>
          <div>
            <label style={{ fontSize: 13, fontWeight: 600, display: 'block' }}>Salario basico unificado (USD)</label>
            <NumberField
              value={sbu}
              onChange={setSbu}
              style={{ width: '100%', padding: 10, fontSize: 15, borderRadius: 8, border: '1px solid #ccc', marginTop: 4, boxSizing: 'border-box' }}
            />
            <div style={{ fontSize: 11, color: '#666', marginTop: 4 }}>
              Ejercicio 2026: <strong>{fmt(SBU_2026)}</strong>. Desde el 1 ene 2027: {fmt(SBU_2027)}. Solo define si una carga
              familiar califica.
            </div>
          </div>
          <div>
            <label style={{ fontSize: 13, fontWeight: 600, display: 'block' }}>Ingreso gravado anual de tu carga (USD)</label>
            <NumberField
              value={ingresoCarga}
              onChange={setIngresoCarga}
              style={{ width: '100%', padding: 10, fontSize: 15, borderRadius: 8, border: '1px solid #ccc', marginTop: 4, boxSizing: 'border-box' }}
            />
            <div style={{ fontSize: 11, color: '#666', marginTop: 4 }}>
              Una carga puede ganar hasta 1 SBU al ano ({fmt(sbu)}) y seguir contando. Deja 0 si no tiene ingresos.
            </div>
          </div>
        </div>
        {cargas > 0 && ingresoCarga > sbu && (
          <div style={{ background: '#fff8e1', border: '1px solid #ffe082', borderRadius: 10, padding: 10, marginTop: 10, fontSize: 12.5, color: '#8a6d00' }}>
            Esa carga gana {fmt(ingresoCarga)} al ano, mas de 1 SBU ({fmt(sbu)}): no cuenta como carga familiar. Reduce el numero de
            cargas para ver el tope correcto.
          </div>
        )}

        <label style={{ fontSize: 13, fontWeight: 600, display: 'block', marginTop: 12 }}>Fondo de reserva (8.33%)</label>
        <div style={{ display: 'flex', gap: 8, marginTop: 6, flexWrap: 'wrap' }}>
          {(
            [
              { k: 'mensualizado', t: 'Mensualizar (lo recibo en el rol)' },
              { k: 'acumulado', t: 'Acumular en el IESS' },
              { k: 'no', t: 'Aun sin derecho (<1 ano)' },
            ] as const
          ).map((o) => (
            <button
              key={o.k}
              onClick={() => setModalidadFR(o.k)}
              style={{
                flex: '1 1 180px',
                padding: '9px 10px',
                fontSize: 12.5,
                borderRadius: 8,
                cursor: 'pointer',
                fontWeight: 600,
                border: modalidadFR === o.k ? '2px solid #1a73e8' : '1px solid #ccc',
                background: modalidadFR === o.k ? '#e8f0fe' : '#fff',
                color: modalidadFR === o.k ? '#1a73e8' : '#444',
              }}
            >
              {o.t}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', gap: 16, marginTop: 12, flexWrap: 'wrap' }}>
          <label style={{ fontSize: 13, display: 'flex', alignItems: 'center', gap: 6 }}>
            <input type="checkbox" checked={aporteIESS} onChange={(e) => setAporteIESS(e.target.checked)} />
            Descontar aporte IESS (9.45%)
          </label>
          <label style={{ fontSize: 13, display: 'flex', alignItems: 'center', gap: 6 }}>
            <input type="checkbox" checked={enfermedadCatastrofica} onChange={(e) => setEnfermedadCatastrofica(e.target.checked)} />
            Enfermedad catastrofica/discapacidad (100 canastas)
          </label>
        </div>

        <button
          onClick={() => setEditandoMeses(!editandoMeses)}
          style={{ marginTop: 14, padding: '8px 14px', borderRadius: 8, border: 'none', background: '#1a73e8', color: '#fff', fontSize: 13, cursor: 'pointer', fontWeight: 600 }}
        >
          {editandoMeses ? 'Ocultar cambios mensuales' : 'Editar sueldo por mes (aumentos, bonos)'}
        </button>
      </div>

      {editandoMeses && (
        <div style={{ background: '#fff', border: '1px solid #e3e3e3', borderRadius: 12, padding: 16, marginTop: 12 }}>
          <p style={{ fontSize: 12, color: '#666', marginTop: 0 }}>
            Cambia el sueldo de un mes especifico. &quot;Aplicar desde aqui&quot; propaga el valor al resto del ano.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: 10 }}>
            {sueldos.map((s, i) => (
              <div key={MESES[i]} style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                <span style={{ fontSize: 12, fontWeight: 600 }}>{MESES[i]}</span>
                <NumberField
                  value={s}
                  onChange={(v) => cambiarMes(i, v)}
                  style={{ padding: 6, borderRadius: 6, border: '1px solid #ccc', fontSize: 13 }}
                />
                <button
                  onClick={() => aplicarDesde(i, s)}
                  style={{ fontSize: 10, padding: '3px 0', borderRadius: 5, border: '1px solid #1a73e8', background: '#fff', color: '#1a73e8', cursor: 'pointer' }}
                >
                  Aplicar desde aqui
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {r.gastoExcedido && (
        <div style={{ background: '#fff8e1', border: '1px solid #ffe082', borderRadius: 10, padding: 12, marginTop: 12, fontSize: 12.5, color: '#8a6d00' }}>
          Tus gastos ({fmt(gastosPersonales)}) superan el tope de {r.canastas} canastas ({fmt(r.topeGasto)}). El exceso no genera
          beneficio: la rebaja se calcula solo sobre {fmt(r.topeGasto)}.
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginTop: 16 }}>
        <Card label="Ingreso bruto anual" value={fmt(r.ingresoAnual)} />
        <Card label="Aporte IESS anual" value={fmt(r.aporte)} />
        <Card label="Base imponible (ingreso - IESS)" value={fmt(r.baseImponible)} />
        <Card label="Impuesto causado (tabla)" value={fmt(r.causado)} />
        <Card label="Rebaja por gastos (18%)" value={'- ' + fmt(r.rebaja)} accent="#1b5e20" sub={'sobre ' + fmt(r.gastoComputable)} />
        <Card label="Impuesto a pagar" value={fmt(r.impuestoFinal)} accent="#d93025" />
      </div>

      <div style={{ background: '#fff', border: '1px solid #e3e3e3', borderRadius: 12, padding: 16, marginTop: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: 8 }}>
          <h2 style={{ fontSize: 16, margin: 0 }}>Sueldo neto mensual</h2>
          <span style={{ fontSize: 12, color: '#666' }}>
            Fondo de reserva:{' '}
            <strong style={{ color: '#1a73e8' }}>
              {modalidadFR === 'mensualizado'
                ? 'mensualizado (suma al neto)'
                : modalidadFR === 'acumulado'
                  ? 'acumulado en IESS (no entra al rol)'
                  : 'sin derecho aun'}
            </strong>
          </span>
        </div>

        {!sueldoVaria ? (
          <NetoDesglose d={r.detalleMensual[1]} enero={r.detalleMensual[0]} modalidadFR={modalidadFR} />
        ) : (
          <div style={{ overflowX: 'auto', marginTop: 12 }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12.5 }}>
              <thead>
                <tr style={{ textAlign: 'right', color: '#666', borderBottom: '2px solid #eee' }}>
                  <th style={{ textAlign: 'left', padding: '6px 8px' }}>Mes</th>
                  <th style={{ padding: '6px 8px' }}>Bruto</th>
                  <th style={{ padding: '6px 8px' }}>IESS</th>
                  <th style={{ padding: '6px 8px' }}>IR</th>
                  {modalidadFR === 'mensualizado' && <th style={{ padding: '6px 8px' }}>F. Reserva</th>}
                  <th style={{ padding: '6px 8px' }}>Neto</th>
                </tr>
              </thead>
              <tbody>
                {r.detalleMensual.map((d, i) => (
                  <tr key={MESES[i]} style={{ textAlign: 'right', borderBottom: '1px solid #f2f2f2' }}>
                    <td style={{ textAlign: 'left', padding: '6px 8px', fontWeight: 600 }}>{MESES[i]}</td>
                    <td style={{ padding: '6px 8px' }}>{fmt(d.sb)}</td>
                    <td style={{ padding: '6px 8px', color: '#b71c1c' }}>-{fmt(d.aporteMes)}</td>
                    <td style={{ padding: '6px 8px', color: '#b71c1c' }}>-{fmt(d.irMes)}</td>
                    {modalidadFR === 'mensualizado' && <td style={{ padding: '6px 8px', color: '#1b5e20' }}>+{fmt(d.frMes)}</td>}
                    <td style={{ padding: '6px 8px', fontWeight: 700 }}>{fmt(d.neto)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {modalidadFR === 'acumulado' && (
        <div style={{ background: '#ede7f6', borderRadius: 12, padding: 16, marginTop: 12 }}>
          <div style={{ fontSize: 13, color: '#4527a0', fontWeight: 600 }}>Fondo de reserva acumulado en el IESS (anual)</div>
          <div style={{ fontSize: 24, fontWeight: 700, color: '#4527a0' }}>{fmt(r.frAcumuladoAnual)}</div>
          <div style={{ fontSize: 12, color: '#5e35b1' }}>
            No aparece en tu rol; se deposita en tu cuenta del IESS y genera rendimiento. ~ {fmt(r.frAcumuladoAnual / 12)} / mes.
          </div>
        </div>
      )}

      <div style={{ background: '#e8f5e9', borderRadius: 12, padding: 16, marginTop: 12 }}>
        <div style={{ fontSize: 13, color: '#1b5e20', fontWeight: 600 }}>
          Neto anual en mano{modalidadFR === 'mensualizado' ? ' (incluye fondo de reserva)' : ''}
        </div>
        <div style={{ fontSize: 26, fontWeight: 700, color: '#1b5e20' }}>{fmt(r.netoEnMano)}</div>
        <div style={{ fontSize: 12, color: '#388e3c' }}>~ {fmt(r.netoEnMano / 12)} / mes promedio</div>
      </div>

      <div style={{ fontSize: 11.5, color: '#777', marginTop: 14, lineHeight: 1.6, background: '#fafafa', borderRadius: 8, padding: 12 }}>
        <strong>Notas:</strong> Las cargas familiares solo cuentan si ganan hasta 1 salario basico unificado al ano (boletin SRI NAC-COM-26-006); el SBU no interviene en la tabla ni en el calculo del impuesto. Los gastos personales no reducen la base imponible; dan una rebaja del 18% sobre el MENOR valor entre
        tus gastos y el tope de canastas segun cargas, restada al impuesto causado. El fondo de reserva (8.33%) nace tras 1 ano con el
        mismo empleador, no paga IR ni aporte IESS; mensualizado se suma al rol, acumulado se deposita en el IESS. El IR se
        retiene en 11 cuotas de febrero a diciembre (enero no retiene); si tu sueldo cambia, la cuota se recalcula con lo que falta por
        retener. La diferencia con el impuesto real se ajusta al declarar en marzo. Los
        decimos 13 y 14 no estan incluidos aqui. Estimacion referencial; confirma con tu contador o el SRI.
      </div>
    </div>
  )
}

function NetoDesgloseRow({ label, value, color, sign }: { label: string; value: number; color?: string; sign?: string }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '7px 0', borderBottom: '1px solid #f2f2f2', fontSize: 14 }}>
      <span style={{ color: '#444' }}>{label}</span>
      <span style={{ color: color || '#1a1a1a', fontWeight: 600 }}>
        {sign}
        {fmt(value)}
      </span>
    </div>
  )
}

function NetoDesglose({ d, enero, modalidadFR }: { d: DetalleMes; enero: DetalleMes; modalidadFR: ModalidadFR }) {
  return (
    <div style={{ marginTop: 12 }}>
      <div style={{ fontSize: 12, color: '#666', marginBottom: 4 }}>Cada mes de febrero a diciembre (11 cuotas)</div>
      <NetoDesgloseRow label="Sueldo bruto" value={d.sb} />
      <NetoDesgloseRow label="Aporte IESS (9.45%)" value={d.aporteMes} color="#b71c1c" sign="- " />
      <NetoDesgloseRow label="Retencion IR (cuota feb-dic)" value={d.irMes} color="#b71c1c" sign="- " />
      {modalidadFR === 'mensualizado' && (
        <NetoDesgloseRow label="Fondo de reserva (8.33%)" value={d.frMes} color="#1b5e20" sign="+ " />
      )}
      <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0 2px', fontSize: 18, fontWeight: 700 }}>
        <span>Neto a recibir</span>
        <span style={{ color: '#1b5e20' }}>{fmt(d.neto)}</span>
      </div>
      <div style={{ fontSize: 11.5, color: '#666', marginTop: 6 }}>
        Enero no retiene IR: ese mes recibes {fmt(enero.neto)} (sin descuento de renta).
      </div>
      {modalidadFR === 'acumulado' && (
        <div style={{ fontSize: 11.5, color: '#5e35b1', marginTop: 4 }}>
          + {fmt(d.frAcumuladoMes)} / mes se acumulan en tu cuenta del IESS (no entran al rol).
        </div>
      )}
    </div>
  )
}

function Card({ label, value, sub, accent }: { label: string; value: string; sub?: string; accent?: string }) {
  return (
    <div style={{ background: '#fff', border: '1px solid #e3e3e3', borderRadius: 12, padding: 14 }}>
      <div style={{ fontSize: 12, color: '#666' }}>{label}</div>
      <div style={{ fontSize: 20, fontWeight: 700, color: accent || '#1a1a1a' }}>{value}</div>
      {sub && <div style={{ fontSize: 11, color: '#999' }}>{sub}</div>}
    </div>
  )
}
