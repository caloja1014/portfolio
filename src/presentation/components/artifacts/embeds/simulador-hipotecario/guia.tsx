import { CONSULTA, FUENTES } from './entidades'
import styles from './simulador-hipotecario.module.css'

const NOTAS: readonly { titulo: string; texto: string }[] = [
  {
    titulo: 'El BIESS ya no es siempre el más barato',
    texto:
      'Su 6,80 % es para préstamos de hasta 195,65 salarios básicos ($94.303), a 10 años. Por encima de ese monto y a más de 15 años cobra 8,80 %: el techo legal.',
  },
  {
    titulo: 'Pide el margen fijo del reajuste',
    texto:
      'Pichincha, Produbanco y BGR reajustan con la tasa pasiva referencial (4,91 % en diciembre) más un componente fijo. Ese componente queda en el contrato; la tasa de entrada, no. El Pacífico reajusta cada semestre y el BIESS cada 180 días.',
  },
  {
    titulo: 'El desgravamen varía más del doble',
    texto:
      'Va de 0,41 % anual en el Internacional a 1,08 % en Cooprogreso, que además lo cobra sobre el monto inicial. Con codeudor sube: en el Internacional pasa de 0,41 % a 0,65 %, y en Pichincha de 0,82 % a 1,37 %.',
  },
  {
    titulo: 'Quién financia los gastos legales',
    texto:
      'Produbanco (si tu capacidad de pago alcanza) y el BIESS los suman al préstamo. Según un comparador, también el Pacífico, hasta $12.000, y el Bolivariano. Pichincha (hasta 83 %) e Internacional (hasta 80 %) los incluyen dentro de su tope, así que con 20 % de entrada te queda poco o ningún espacio. De los demás no encontré confirmación.',
  },
  {
    titulo: 'Avalúo y abogado pueden ir aparte',
    texto:
      'Pregunta si el monto de gastos legales los cubre. Con las tarifas publicadas por el Pacífico, avalúo y minuta suman desde unos $340 para una vivienda de $120.000. Pregunta también si te devuelven lo que sobre.',
  },
  {
    titulo: 'Seguros por adelantado: cuota limpia, préstamo más grande',
    texto:
      'Algunos bancos suman al préstamo todos los años de seguro. La cuota ya no los muestra, pero pagas interés sobre ellos. Compara el total, no la cuota, y pregunta si te devuelven la parte no usada cuando cancelas antes.',
  },
  {
    titulo: 'Los meses de gracia no son gratis',
    texto:
      'Durante la gracia pagas poco o nada, pero el interés de esos meses se cobra después, repartido en las siguientes cuotas. Pide la tabla con la gracia incluida.',
  },
  {
    titulo: 'Pregunta cómo cuenta los días el banco',
    texto:
      'Con fecha fija del mes, algunos bancos cuentan días reales sobre 360 y la cuota sube: un 7,50 % rinde como un 7,61 %. Con pago cada 30 días eso no pasa.',
  },
  {
    titulo: 'Puedes llevar tu propia póliza',
    texto:
      'El BIESS lo dice en su tarifario: eliges la aseguradora, y el banco puede rechazarla si le faltan coberturas. Pregunta lo mismo en los demás.',
  },
  {
    titulo: 'Pregunta por el seguro de desempleo',
    texto:
      'El simulador web del Pacífico lo suma a la cuota, cerca de 0,16 % anual del préstamo. Su tarifario de diciembre solo lista desgravamen e incendio para vivienda, así que pregunta si puedes quitarlo.',
  },
  {
    titulo: 'Abonar antes no tiene multa',
    texto:
      'El Pacífico y Produbanco lo reconocen en sus tarifarios: no pueden cobrarte por prepagar, y el interés corre solo sobre el saldo. Prueba la barra de abono extra.',
  },
  {
    titulo: 'La contribución a SOLCA es 0,5 %',
    texto: 'Se paga una vez, al desembolso. Por un préstamo de $100.000 son $500 que debes tener ese día.',
  },
  {
    titulo: 'Tu ingreso decide el monto',
    texto:
      'En el BIESS, la cuota no puede pasar del 40 % del ingreso neto después de otras deudas. La cifra «ingreso neto necesario» usa esa regla.',
  },
  {
    titulo: 'En 2027 suben los topes',
    texto:
      'El Decreto 538 fija el salario básico en $500. Si las entidades mantienen sus múltiplos, una vivienda VIP podrá costar hasta $114.500 y el primer tramo del BIESS llegará a $97.825.',
  },
]

export function Guia() {
  return (
    <>
      <section className={styles.banda}>
        <h3 className={styles.titulo}>Qué revisar antes de firmar</h3>
        <div className={styles.notas}>
          {NOTAS.map(({ titulo, texto }) => (
            <div key={titulo}>
              <h4>{titulo}</h4>
              <p>{texto}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={`${styles.banda} ${styles.fuentes}`}>
        <h3 className={styles.titulo}>De dónde sale cada dato</h3>
        <p>De estas páginas, consultadas el {CONSULTA}.</p>
        <ul className={styles.lista}>
          {Object.values(FUENTES).map(([titulo, url]) => (
            <li key={url}>
              <a href={url} target="_blank" rel="noreferrer">
                {titulo}
              </a>
            </li>
          ))}
        </ul>
        <p>
          Descarté las cooperativas Riobamba (9,30 %) y Mushuc Runa (9,55 %): su última tasa conocida es de julio y
          supera el techo actual. No encontré tasas vigentes de Banco de Loja ni Banco Machala. Los resultados son
          estimaciones: solo la hoja de condiciones que te entregue la entidad es vinculante.
        </p>
      </section>
    </>
  )
}
