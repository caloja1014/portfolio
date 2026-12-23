import { useMemo, useState } from 'react'

import { NumberField } from './number-field'

// Salario Basico Unificado de referencia: USD 500 desde el 1 ene 2027 (Decreto Ejecutivo 538, 23-nov-2026).
// En 2026 fue USD 482 (Acuerdo Ministerial MDT-2025-195). El usuario puede cambiarlo.
const SBU_REFERENCIA = 500
const SBU_2026 = 482
const TASA_FR = 0.0833

type Causa =
  | 'intempestivo'
  | 'ineficaz'
  | 'vb-trabajador'
  | 'liquidacion-negocio'
  | 'mutuo'
  | 'desahucio'
  | 'renuncia'
  | 'vb-empleador'
  | 'fin-contrato'

interface CausaInfo {
  label: string
  detalle: string
  indemnizacion188: boolean
  bonificacion185: boolean
  unAnio: boolean
}

const CAUSAS: Record<Causa, CausaInfo> = {
  intempestivo: {
    label: 'Despido intempestivo (sin causa)',
    detalle: 'Art. 188 (indemnizacion) + Art. 185 (25% por ano) + liquidacion.',
    indemnizacion188: true,
    bonificacion185: true,
    unAnio: false,
  },
  ineficaz: {
    label: 'Despido ineficaz (embarazo, maternidad, dirigente sindical)',
    detalle:
      'Debes demandar en 30 dias (Art. 195.2). Si te reintegran: remuneraciones pendientes con 10% de recargo. Si decides no continuar: 1 ano de remuneracion (Art. 195.3) + Art. 188 + Art. 185 + liquidacion.',
    indemnizacion188: true,
    bonificacion185: true,
    unAnio: true,
  },
  'vb-trabajador': {
    label: 'Visto bueno pedido por el trabajador (Art. 173)',
    detalle:
      'Causas del Art. 173 (injurias, impago, cambio de labor, acoso). El Art. 173 remite a la indemnizacion del Art. 195.3: 1 ano de remuneracion + Art. 188; el Art. 191 suma las bonificaciones del Art. 185.',
    indemnizacion188: true,
    bonificacion185: true,
    unAnio: true,
  },
  'liquidacion-negocio': {
    label: 'Cierre definitivo del negocio (Art. 193)',
    detalle: 'El empleador avisa con un mes de anticipacion y debe pagar la bonificacion del Art. 185 y la indemnizacion del Art. 188 + liquidacion.',
    indemnizacion188: true,
    bonificacion185: true,
    unAnio: false,
  },
  mutuo: {
    label: 'Mutuo acuerdo (acta de finiquito)',
    detalle: 'Sin indemnizacion del Art. 188. Corresponde la bonificacion del Art. 185 + liquidacion.',
    indemnizacion188: false,
    bonificacion185: true,
    unAnio: false,
  },
  desahucio: {
    label: 'Renuncia con desahucio (aviso de 15 dias)',
    detalle: 'Sin indemnizacion. Bonificacion del Art. 185 si la salida se formaliza como desahucio + liquidacion.',
    indemnizacion188: false,
    bonificacion185: true,
    unAnio: false,
  },
  renuncia: {
    label: 'Renuncia voluntaria simple (sin desahucio)',
    detalle: 'Solo liquidacion. Sin indemnizacion ni bonificacion del 25%.',
    indemnizacion188: false,
    bonificacion185: false,
    unAnio: false,
  },
  'vb-empleador': {
    label: 'Visto bueno concedido al empleador (Art. 172)',
    detalle: 'Solo liquidacion; no hay indemnizacion ni bonificacion.',
    indemnizacion188: false,
    bonificacion185: false,
    unAnio: false,
  },
  'fin-contrato': {
    label: 'Fin de contrato (plazo u obra cumplidos)',
    detalle: 'Solo liquidacion. Si lo terminan antes de tiempo sin causa, usa despido intempestivo.',
    indemnizacion188: false,
    bonificacion185: false,
    unAnio: false,
  },
}

type RegionDecimo = 'sierra' | 'costa'
type FondoReserva = 'pagado' | 'no-pagado' | 'sin-derecho'

const fmt = (n: number) => n.toLocaleString('es-EC', { style: 'currency', currency: 'USD', minimumFractionDigits: 2 })

const parseFecha = (s: string): { y: number; m: number; d: number } | null => {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s)
  if (!match) return null
  return { y: +match[1], m: +match[2], d: +match[3] }
}

type Fecha = { y: number; m: number; d: number }

const ultimoDia = (y: number, m: number) => new Date(y, m, 0).getDate()
const comparar = (a: Fecha, b: Fecha) => a.y - b.y || a.m - b.m || a.d - b.d

// Dias entre dos fechas (ambas incluidas) con la convencion comercial de 30 dias por mes.
function dias360(a: Fecha, b: Fecha): number {
  if (comparar(b, a) < 0) return 0
  const dia = (f: Fecha) => (f.d === ultimoDia(f.y, f.m) ? 30 : Math.min(f.d, 30))
  return (b.y - a.y) * 360 + (b.m - a.m) * 30 + (dia(b) - dia(a)) + 1
}

const maxFecha = (a: Fecha, b: Fecha) => (comparar(a, b) >= 0 ? a : b)

// Dias de vacaciones que genera el ano de servicio numero `ano` (15, +1 por ano desde el 6to, tope 30).
const diasVacacionesAno = (ano: number) => (ano <= 5 ? 15 : Math.min(30, 15 + (ano - 5)))

function Campo({ label, children, hint }: { label: string; children: React.ReactNode; hint?: string }) {
  return (
    <div>
      <label style={{ fontSize: 13, fontWeight: 600, display: 'block' }}>{label}</label>
      <div style={{ marginTop: 4 }}>{children}</div>
      {hint && <div style={{ fontSize: 11, color: '#666', marginTop: 4 }}>{hint}</div>}
    </div>
  )
}

const inputStyle = {
  width: '100%',
  padding: 10,
  fontSize: 15,
  borderRadius: 8,
  border: '1px solid #ccc',
  boxSizing: 'border-box' as const,
  background: '#fff',
}

export function CalculadoraIndemnizacion() {
  const [causa, setCausa] = useState<Causa>('intempestivo')
  const [salario, setSalario] = useState(1200)
  const [ingreso, setIngreso] = useState('2022-02-01')
  const [salida, setSalida] = useState('2026-12-23')
  const [sbu, setSbu] = useState(SBU_REFERENCIA)
  const [region, setRegion] = useState<RegionDecimo>('sierra')
  const [decimo13Mensual, setDecimo13Mensual] = useState(false)
  const [decimo14Mensual, setDecimo14Mensual] = useState(false)
  const [fondoReserva, setFondoReserva] = useState<FondoReserva>('pagado')
  const [vacacionesTomadas, setVacacionesTomadas] = useState(0)
  const [diasPendientes, setDiasPendientes] = useState(0)
  const [fraccion185, setFraccion185] = useState(false)

  const r = useMemo(() => {
    const fi = parseFecha(ingreso)
    const fs = parseFecha(salida)
    if (!fi || !fs || comparar(fs, fi) < 0) return null

    const info = CAUSAS[causa]
    const diasServicio = dias360(fi, fs)
    const anosExactos = diasServicio / 360
    const anosCompletos = Math.floor(anosExactos + 1e-9)
    const hayFraccion = anosExactos - anosCompletos > 1e-9

    // Art. 188: hasta 3 anos = 3 remuneraciones; mas de 3 = 1 por ano (fraccion cuenta como ano), tope 25.
    const remuneraciones188 = anosExactos <= 3 + 1e-9 ? 3 : Math.min(25, Math.ceil(anosExactos - 1e-9))
    const indemnizacion188 = info.indemnizacion188 ? remuneraciones188 * salario : 0

    // Art. 185: 25% de la ultima remuneracion por cada ano de servicio (sin tope).
    const anos185 = fraccion185 && hayFraccion ? anosCompletos + 1 : anosCompletos
    const bonificacion185 = info.bonificacion185 ? 0.25 * salario * anos185 : 0

    // Art. 195.3: un ano de remuneracion si el trabajador no desea reintegrarse.
    const unAnio = info.unAnio ? 12 * salario : 0

    // ---- Liquidacion (se paga siempre) ----
    const sueldoPendiente = (salario / 30) * Math.min(diasPendientes, 30)

    const inicioD13 = fs.m === 12 ? { y: fs.y, m: 12, d: 1 } : { y: fs.y - 1, m: 12, d: 1 }
    const diasD13 = dias360(maxFecha(inicioD13, fi), fs)
    const decimo13 = decimo13Mensual ? 0 : (salario * diasD13) / 360

    const mesInicio14 = region === 'sierra' ? 8 : 3
    const inicioD14 = fs.m >= mesInicio14 ? { y: fs.y, m: mesInicio14, d: 1 } : { y: fs.y - 1, m: mesInicio14, d: 1 }
    const diasD14 = dias360(maxFecha(inicioD14, fi), fs)
    const decimo14 = decimo14Mensual ? 0 : (sbu * diasD14) / 360

    const vacacionesGeneradas =
      Array.from({ length: anosCompletos }, (_, i) => diasVacacionesAno(i + 1)).reduce((a, b) => a + b, 0) +
      (anosExactos - anosCompletos) * diasVacacionesAno(anosCompletos + 1)
    const vacacionesPendientes = Math.max(0, vacacionesGeneradas - vacacionesTomadas)
    const vacaciones = (salario / 30) * vacacionesPendientes

    // Fondo de reserva: nace al cumplir el primer ano (mes 13).
    const mesesFR = Math.max(0, (diasServicio - 360) / 30)
    const fondo = fondoReserva === 'no-pagado' ? salario * TASA_FR * mesesFR : 0

    const liquidacion = sueldoPendiente + decimo13 + decimo14 + vacaciones + fondo
    const indemnizaciones = indemnizacion188 + bonificacion185 + unAnio
    const total = liquidacion + indemnizaciones

    return {
      info,
      anosExactos,
      anosCompletos,
      hayFraccion,
      remuneraciones188,
      indemnizacion188,
      anos185,
      bonificacion185,
      unAnio,
      sueldoPendiente,
      decimo13,
      diasD13,
      decimo14,
      diasD14,
      vacaciones,
      vacacionesPendientes,
      vacacionesGeneradas,
      fondo,
      mesesFR,
      liquidacion,
      indemnizaciones,
      total,
    }
  }, [causa, salario, ingreso, salida, region, decimo13Mensual, decimo14Mensual, fondoReserva, vacacionesTomadas, diasPendientes, fraccion185, sbu])

  const anosTexto = r
    ? `${r.anosCompletos} ${r.anosCompletos === 1 ? 'ano' : 'anos'}${
        r.hayFraccion ? ` y ${Math.round((r.anosExactos - r.anosCompletos) * 12 * 10) / 10} meses` : ''
      }`
    : ''

  return (
    <div style={{ fontFamily: 'system-ui, sans-serif', maxWidth: 780, margin: '0 auto', padding: 16, color: '#1a1a1a' }}>
      <h2 style={{ fontSize: 22, marginBottom: 4 }}>Calculadora de indemnizacion y liquidacion</h2>
      <p style={{ color: '#666', fontSize: 13, marginTop: 0 }}>
        Ecuador - Codigo del Trabajo - SBU de referencia: {fmt(SBU_REFERENCIA)} - estimacion referencial
      </p>

      <div style={{ background: '#f7f7f8', borderRadius: 12, padding: 16, marginTop: 12 }}>
        <Campo label="Como termina la relacion laboral" hint={CAUSAS[causa].detalle}>
          <select value={causa} onChange={(e) => setCausa(e.target.value as Causa)} style={inputStyle}>
            {(Object.keys(CAUSAS) as Causa[]).map((k) => (
              <option key={k} value={k}>
                {CAUSAS[k].label}
              </option>
            ))}
          </select>
        </Campo>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12, marginTop: 12 }}>
          <Campo
            label="Ultima remuneracion mensual (USD)"
            hint="Incluye sueldo, horas extras y comisiones habituales. No incluye decimos, utilidades ni fondo de reserva."
          >
            <NumberField value={salario} onChange={setSalario} style={inputStyle} />
          </Campo>
          <Campo label="Fecha de ingreso">
            <input type="date" value={ingreso} onChange={(e) => setIngreso(e.target.value)} style={inputStyle} />
          </Campo>
          <Campo label="Fecha de salida">
            <input type="date" value={salida} onChange={(e) => setSalida(e.target.value)} style={inputStyle} />
          </Campo>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12, marginTop: 12 }}>
          <Campo label="Region (para el decimo cuarto)" hint={region === 'sierra' ? 'Periodo: 1 ago - 31 jul' : 'Periodo: 1 mar - 28/29 feb'}>
            <select value={region} onChange={(e) => setRegion(e.target.value as RegionDecimo)} style={inputStyle}>
              <option value="sierra">Sierra y Amazonia</option>
              <option value="costa">Costa y Galapagos</option>
            </select>
          </Campo>
          <Campo label="Dias de vacaciones ya tomados (total)" hint="Suma todos los que has gozado desde que ingresaste.">
            <NumberField value={vacacionesTomadas} onChange={setVacacionesTomadas} style={inputStyle} />
          </Campo>
          <Campo
            label="Salario basico unificado (USD)"
            hint={`Referencia actual: ${fmt(SBU_REFERENCIA)} (desde el 1 ene 2027). En 2026 fue ${fmt(SBU_2026)}. Se usa para el decimo cuarto.`}
          >
            <NumberField value={sbu} onChange={setSbu} style={inputStyle} />
          </Campo>
          <Campo label="Dias del ultimo mes sin pagar" hint="Dias trabajados que aun no te han pagado (0 a 30).">
            <NumberField value={diasPendientes} onChange={setDiasPendientes} style={inputStyle} />
          </Campo>
        </div>

        <label style={{ fontSize: 13, fontWeight: 600, display: 'block', marginTop: 12 }}>Fondo de reserva</label>
        <div style={{ display: 'flex', gap: 8, marginTop: 6, flexWrap: 'wrap' }}>
          {(
            [
              { k: 'pagado', t: 'Lo recibi o se deposito en el IESS' },
              { k: 'no-pagado', t: 'No me lo han pagado ni depositado' },
              { k: 'sin-derecho', t: 'Menos de 1 ano (sin derecho)' },
            ] as const
          ).map((o) => (
            <button
              key={o.k}
              onClick={() => setFondoReserva(o.k)}
              style={{
                flex: '1 1 180px',
                padding: '9px 10px',
                fontSize: 12.5,
                borderRadius: 8,
                cursor: 'pointer',
                fontWeight: 600,
                border: fondoReserva === o.k ? '2px solid #1a73e8' : '1px solid #ccc',
                background: fondoReserva === o.k ? '#e8f0fe' : '#fff',
                color: fondoReserva === o.k ? '#1a73e8' : '#444',
              }}
            >
              {o.t}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', gap: 16, marginTop: 12, flexWrap: 'wrap' }}>
          <label style={{ fontSize: 13, display: 'flex', alignItems: 'center', gap: 6 }}>
            <input type="checkbox" checked={decimo13Mensual} onChange={(e) => setDecimo13Mensual(e.target.checked)} />
            Recibo el decimo tercero mensualizado
          </label>
          <label style={{ fontSize: 13, display: 'flex', alignItems: 'center', gap: 6 }}>
            <input type="checkbox" checked={decimo14Mensual} onChange={(e) => setDecimo14Mensual(e.target.checked)} />
            Recibo el decimo cuarto mensualizado
          </label>
          <label style={{ fontSize: 13, display: 'flex', alignItems: 'center', gap: 6 }}>
            <input type="checkbox" checked={fraccion185} onChange={(e) => setFraccion185(e.target.checked)} />
            Contar la fraccion de ano en el 25% (Art. 185)
          </label>
        </div>
      </div>

      {!r ? (
        <div style={{ background: '#fff8e1', border: '1px solid #ffe082', borderRadius: 10, padding: 12, marginTop: 12, fontSize: 13, color: '#8a6d00' }}>
          Revisa las fechas: la salida debe ser igual o posterior al ingreso.
        </div>
      ) : (
        <>
          <div style={{ background: '#e8f5e9', borderRadius: 12, padding: 16, marginTop: 16 }}>
            <div style={{ fontSize: 13, color: '#1b5e20', fontWeight: 600 }}>Total aproximado a recibir</div>
            <div style={{ fontSize: 30, fontWeight: 700, color: '#1b5e20' }}>{fmt(r.total)}</div>
            <div style={{ fontSize: 12, color: '#388e3c' }}>
              {anosTexto} de servicio · indemnizaciones {fmt(r.indemnizaciones)} · liquidacion {fmt(r.liquidacion)}
            </div>
          </div>

          <div style={{ background: '#fff', border: '1px solid #e3e3e3', borderRadius: 12, padding: 16, marginTop: 12 }}>
            <h3 style={{ fontSize: 15, margin: 0 }}>Indemnizaciones por la forma de salida</h3>
            {r.indemnizaciones === 0 && (
              <p style={{ fontSize: 12.5, color: '#666', margin: '8px 0 0' }}>
                Con esta forma de salida no corresponde indemnizacion ni bonificacion; solo la liquidacion de abajo.
              </p>
            )}
            {r.info.indemnizacion188 && (
              <Fila
                label={`Indemnizacion Art. 188 (${r.remuneraciones188} remuneraciones)`}
                nota={
                  r.anosExactos <= 3
                    ? 'Hasta 3 anos de servicio: 3 remuneraciones.'
                    : 'Mas de 3 anos: 1 remuneracion por ano, la fraccion cuenta como ano, tope de 25.'
                }
                value={r.indemnizacion188}
              />
            )}
            {r.info.bonificacion185 && (
              <Fila
                label={`Bonificacion Art. 185 (25% x ${r.anos185} ${r.anos185 === 1 ? 'ano' : 'anos'})`}
                nota="25% de la ultima remuneracion por cada ano de servicio, sin tope."
                value={r.bonificacion185}
              />
            )}
            {r.info.unAnio && (
              <Fila
                label="Art. 195.3: 1 ano de remuneracion"
                nota={causa === 'ineficaz' ? 'Solo si decides no reintegrarte a tu puesto.' : 'Indemnizacion adicional que fija el Art. 173 para el visto bueno del trabajador.'}
                value={r.unAnio}
              />
            )}
          </div>

          <div style={{ background: '#fff', border: '1px solid #e3e3e3', borderRadius: 12, padding: 16, marginTop: 12 }}>
            <h3 style={{ fontSize: 15, margin: 0 }}>Liquidacion (se paga en todos los casos)</h3>
            <Fila label="Sueldo pendiente" value={r.sueldoPendiente} />
            <Fila
              label="Decimo tercero proporcional"
              nota={decimo13Mensual ? 'Mensualizado: ya lo cobraste.' : `${r.diasD13} dias desde el 1 dic. 1/12 de lo ganado.`}
              value={r.decimo13}
            />
            <Fila
              label="Decimo cuarto proporcional"
              nota={decimo14Mensual ? 'Mensualizado: ya lo cobraste.' : `${r.diasD14} dias del periodo. Base: SBU ${fmt(sbu)}.`}
              value={r.decimo14}
            />
            <Fila
              label={`Vacaciones no gozadas (${Math.round(r.vacacionesPendientes * 10) / 10} dias)`}
              nota={`Generaste ${Math.round(r.vacacionesGeneradas * 10) / 10} dias: 15 al ano, +1 por ano desde el 6to, tope 30.`}
              value={r.vacaciones}
            />
            {fondoReserva === 'no-pagado' && (
              <Fila
                label="Fondo de reserva adeudado"
                nota={`8.33% por ${Math.round(r.mesesFR * 10) / 10} meses despues del primer ano.`}
                value={r.fondo}
              />
            )}
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0 0', fontWeight: 700 }}>
              <span>Subtotal liquidacion</span>
              <span>{fmt(r.liquidacion)}</span>
            </div>
          </div>
        </>
      )}

      <div style={{ fontSize: 11.5, color: '#777', marginTop: 14, lineHeight: 1.6, background: '#fafafa', borderRadius: 8, padding: 12 }}>
        <strong>Notas:</strong> Estimacion referencial, no es asesoria legal. Las reglas se contrastaron con el texto del Codigo
        del Trabajo (codificacion 2005-017, ultima reforma incluida: 22-jun-2020): Art. 69-76 vacaciones, 95 remuneracion, 111 y 113
        decimos, 184-185 desahucio, 187-188 despido, 173 y 191 visto bueno del trabajador, 193 cierre del negocio y 195.1-195.3 despido
        ineficaz. Reformas posteriores a 2020 y resoluciones de la Corte Nacional no estan revisadas. La remuneracion base (Art. 95)
        incluye horas extras, comisiones y el aporte IESS si lo asume el empleador; excluye decimos, utilidades, fondo de reserva y
        viaticos ocasionales. El Art. 185 no dice como tratar la fraccion de ano: aqui solo cuentan anos completos (puedes activar la
        fraccion arriba). El Art. 188 si cuenta la fraccion como ano completo. Quedan fuera la jubilacion patronal proporcional (20 a
        menos de 25 anos, Art. 188), el aporte al IESS, las utilidades y los recargos por pagos atrasados. Los decimos usan 30
        dias por mes. Revisa el acta de finiquito con un abogado laboralista o el Ministerio del Trabajo antes de firmar.
      </div>
    </div>
  )
}

function Fila({ label, value, nota }: { label: string; value: number; nota?: string }) {
  return (
    <div style={{ padding: '8px 0', borderBottom: '1px solid #f2f2f2' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, fontSize: 14 }}>
        <span style={{ color: '#444' }}>{label}</span>
        <span style={{ fontWeight: 600 }}>{fmt(value)}</span>
      </div>
      {nota && <div style={{ fontSize: 11.5, color: '#888', marginTop: 2 }}>{nota}</div>}
    </div>
  )
}
