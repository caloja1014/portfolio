import type { ArtifactsBoard } from '../../domain/entities/artifact'
import { artifactId } from '../../domain/shared/identifier'

/*
 * Interactive tools built with Claude, shipped as components in this build
 * rather than embedded from claude.ai — see `/artifacts` and
 * `/artifacts/[slug]`. The React component each entry renders lives in
 * `src/presentation/components/artifacts/embeds`, keyed by `component` into
 * the registry at `src/presentation/components/artifacts/registry.ts`.
 *
 * The calculators are Ecuador-specific financial tools and stay in Spanish
 * regardless of site locale — the labels are Ecuadorian tax and banking
 * vocabulary (SRI, IESS, "cuota") that a translation would only make less
 * precise. The page chrome around them (title, summary, description) is
 * localized like the rest of the site.
 */
export const artifactsBoard: ArtifactsBoard = {
  title: { 'en-US': 'Artifacts', 'es-ES': 'Artefactos' },
  intro: {
    'en-US': 'Small, self-contained tools I built with Claude — interactive, and live right here.',
    'es-ES':
      'Herramientas pequeñas y autocontenidas que construí con Claude: interactivas, y publicadas aquí mismo.',
  },
  items: [
    {
      id: artifactId('calculadora-credito'),
      slug: 'calculadora-credito',
      component: 'calculadora-credito',
      title: {
        'en-US': 'Credit Calculator (Ecuador)',
        'es-ES': 'Calculadora de Crédito',
      },
      summary: {
        'en-US':
          'A loan calculator for Ecuador: compare the French (fixed installment) and German (declining installment) amortization methods and see the full payment schedule.',
        'es-ES':
          'Simulador de crédito para Ecuador: compara los métodos de amortización Francés (cuota fija) y Alemán (capital constante) y revisa la tabla de pagos completa.',
      },
      description: {
        'en-US': [
          'Enter the loan amount, the annual interest rate and the term in months, and the calculator returns the monthly installment, the total interest paid and the financial cost as a percentage of the principal.',
          'Switch between the French method (a fixed installment for the whole term) and the German method (a fixed capital payment with a declining installment), and expand the full amortization table to see the capital, interest and remaining balance for every month.',
          'The tool runs entirely in the browser, in Spanish, with figures formatted for Ecuador — currency in USD, decimal formatting in es-EC.',
        ],
        'es-ES': [
          'Ingresa el monto del crédito, la tasa de interés anual y el plazo en meses, y la calculadora devuelve la cuota mensual, el total de intereses pagados y el costo financiero como porcentaje del capital.',
          'Alterna entre el método Francés (cuota fija durante todo el plazo) y el método Alemán (capital constante con cuota decreciente), y expande la tabla de amortización completa para ver el capital, el interés y el saldo de cada mes.',
          'La herramienta corre completamente en el navegador, en español, con cifras en dólares y formato numérico es-EC.',
        ],
      },
      howItWorks: {
        'en-US': [
          'Set the loan amount, the annual interest rate and the term in months — move each slider or type the value.',
          'Choose the amortization method. French keeps the installment the same every month; German keeps the capital payment the same, so the installment shrinks as the balance falls.',
          'Read the result: the monthly installment (or first-to-last installment for German), the total paid, the total interest and the financial cost as a percentage of the loan.',
          'Open the amortization table to see the capital, interest and remaining balance of every installment, page by page.',
        ],
        'es-ES': [
          'Define el monto del crédito, la tasa de interés anual y el plazo en meses: mueve cada control deslizante o escribe el valor.',
          'Elige el método de amortización. El Francés mantiene la cuota igual todos los meses; el Alemán mantiene el capital constante, así que la cuota baja a medida que cae el saldo.',
          'Lee el resultado: la cuota mensual (o de la primera a la última cuota en el Alemán), el total pagado, el total de intereses y el costo financiero como porcentaje del crédito.',
          'Abre la tabla de amortización para ver el capital, el interés y el saldo de cada cuota, página por página.',
        ],
      },
      kind: 'calculator',
      tags: ['finance', 'ecuador', 'react'],
      publishedAt: '2026-09-25',
      featured: true,
      published: true,
    },
    {
      id: artifactId('calculadora-impuesto-renta'),
      slug: 'calculadora-impuesto-renta',
      component: 'calculadora-ir',
      title: {
        'en-US': 'Income Tax Calculator (Ecuador, 2026)',
        'es-ES': 'Calculadora de Impuesto a la Renta (Ecuador, 2026)',
      },
      summary: {
        'en-US':
          "Projects Ecuador's 2026 payroll income tax for employees: IESS contributions, personal expense deductions, dependents, and the progressive monthly withholding, month by month.",
        'es-ES':
          'Proyecta el Impuesto a la Renta 2026 en relación de dependencia en Ecuador: aporte al IESS, deducción por gastos personales, cargas familiares y la retención mensual progresiva, mes a mes.',
      },
      description: {
        'en-US': [
          'Enter a gross monthly salary and the calculator applies the 2026 SRI income tax table, the 9.45% IESS employee contribution, and the 18% personal-expense deduction — capped by the basic-basket allowance for your number of dependents — to project the annual tax owed and the effective and marginal rates.',
          "It also reproduces the progressive monthly withholding employers use in Ecuador: the tax is withheld in 11 installments from February to December (nothing in January), each based on the income earned to date projected across the year, so a raise or a bonus mid-year shows up the same way it would on a real payslip. The reserve fund (fondo de reserva) can be modelled as monthly, accumulated at the IESS, or not yet vested.",
          'Built for Ecuador\'s 2026 tax table (Resolución NAC-DGERCGC25-00000043) and the January 2026 canasta básica familiar; the tool is in Spanish, and the figures are estimates to confirm with an accountant or the SRI.',
        ],
        'es-ES': [
          'Ingresa un sueldo bruto mensual y la calculadora aplica la tabla de Impuesto a la Renta 2026 del SRI, el aporte personal al IESS (9.45%) y la rebaja del 18% por gastos personales —topada según el número de cargas familiares— para proyectar el impuesto anual, la tasa efectiva y la tasa marginal.',
          'También reproduce la retención mensual progresiva que usan los empleadores en Ecuador: el impuesto se retiene en 11 cuotas de febrero a diciembre (enero no retiene), calculadas proyectando el ingreso acumulado a esa fecha sobre el año completo, de modo que un aumento o un bono a mitad de año se refleja igual que en un rol de pagos real. El fondo de reserva se puede modelar como mensualizado, acumulado en el IESS, o aún sin derecho.',
          'Construida sobre la tabla 2026 del SRI (Resolución NAC-DGERCGC25-00000043) y la canasta básica familiar de enero 2026; los valores son referenciales, confírmalos con tu contador o el SRI.',
        ],
      },
      howItWorks: {
        'en-US': [
          'Enter your gross monthly salary in USD.',
          'Add your yearly personal expenses and pick your number of dependents. The 18% deduction applies to the lower of your expenses and the cap for your dependents.',
          'Say how you receive the reserve fund (fondo de reserva): monthly in your payslip, accumulated at the IESS, or not yet vested if you have worked less than a year.',
          'Optional: open the monthly editor to enter raises or bonuses for specific months. The withholding is recalculated progressively, as an employer would.',
          'Read the annual summary — gross income, IESS contribution, taxable base, tax by table, deduction and tax payable — and the month-by-month net salary below it. Figures are estimates.',
        ],
        'es-ES': [
          'Ingresa tu sueldo bruto mensual en USD.',
          'Agrega tus gastos personales del año y elige tu número de cargas familiares. La rebaja del 18% se aplica sobre el menor valor entre tus gastos y el tope para tus cargas.',
          'Indica cómo recibes el fondo de reserva: mensualizado en el rol, acumulado en el IESS, o aún sin derecho si llevas menos de un año.',
          'Opcional: abre el editor mensual para ingresar aumentos o bonos en meses específicos. La retención se recalcula de forma progresiva, como lo haría un empleador.',
          'Lee el resumen anual —ingreso bruto, aporte al IESS, base imponible, impuesto por tabla, rebaja e impuesto a pagar— y debajo el sueldo neto mes a mes. Los valores son referenciales.',
        ],
      },
      kind: 'calculator',
      tags: ['finance', 'tax', 'ecuador', 'react'],
      publishedAt: '2026-09-25',
      featured: true,
      published: true,
    },
    {
      id: artifactId('calculadora-indemnizacion-liquidacion'),
      slug: 'calculadora-indemnizacion-liquidacion',
      component: 'calculadora-indemnizacion',
      title: {
        'en-US': 'Severance & Final Pay Calculator (Ecuador)',
        'es-ES': 'Calculadora de Indemnización y Liquidación (Ecuador)',
      },
      summary: {
        'en-US':
          "Estimates what an employee is owed in Ecuador when a job ends: dismissal indemnity, the 25% desahucio bonus, and the final pay (pending salary, 13th and 14th salaries, vacation, reserve fund).",
        'es-ES':
          'Estima cuánto te corresponde en Ecuador al terminar un trabajo: indemnización por despido, bonificación por desahucio del 25% y la liquidación (sueldo pendiente, décimos, vacaciones y fondo de reserva).',
      },
      description: {
        'en-US': [
          'Pick how the job ends — dismissal without cause, ineffective dismissal, business closure, mutual agreement, resignation with notice, simple resignation, visto bueno or end of contract — and enter your last monthly pay and your start and end dates. The calculator shows which rights apply to that exit and what each is worth.',
          'It applies the Labour Code rules: Art. 188 indemnity (3 months up to 3 years of service, then one month per year, capped at 25, with a part-year counted as a full year), the Art. 185 bonus of 25% of the last monthly pay per year of service, and the final pay with an editable minimum wage (reference: USD 500 from 2027) for the 14th salary.',
          'The tool is in Spanish. The rules were checked against the Labour Code text (codification 2005-017, last reform included June 2020); later reforms are not reviewed. The figures are estimates, not legal advice.',
        ],
        'es-ES': [
          'Elige cómo termina la relación —despido intempestivo, despido ineficaz, cierre del negocio, mutuo acuerdo, renuncia con desahucio, renuncia simple, visto bueno o fin de contrato— e ingresa tu última remuneración y las fechas de ingreso y salida. La calculadora muestra qué derechos aplican a esa salida y cuánto vale cada uno.',
          'Aplica las reglas del Código del Trabajo según el texto del Código del Trabajo: indemnización del Art. 188 (3 remuneraciones hasta 3 años y luego una por año, con tope de 25 y la fracción contada como año), bonificación del Art. 185 del 25% de la última remuneración por año de servicio, y la liquidación con un SBU editable (referencia: USD 500 desde 2027) para el décimo cuarto.',
          'Contrastada con el texto del Código del Trabajo (codificación 2005-017, última reforma incluida: junio 2020); las reformas posteriores no están revisadas. Los valores son referenciales y no constituyen asesoría legal.',
        ],
      },
      howItWorks: {
        'en-US': [
          'Choose how the employment ends; the note under the selector says which payments apply.',
          'Enter your last monthly remuneration (salary plus habitual overtime and commissions) and the start and end dates.',
          'Say whether you already receive the 13th and 14th salaries monthly, how you receive the reserve fund, and how many vacation days you have already taken.',
          'Read the total, the indemnities for the type of exit, and the final pay line by line.',
        ],
        'es-ES': [
          'Elige cómo termina la relación laboral; la nota bajo el selector indica qué pagos aplican.',
          'Ingresa tu última remuneración mensual (sueldo más horas extras y comisiones habituales) y las fechas de ingreso y salida.',
          'Indica si ya recibes el décimo tercero y cuarto mensualizados, cómo recibes el fondo de reserva y cuántos días de vacaciones ya tomaste.',
          'Lee el total, las indemnizaciones según la forma de salida y la liquidación línea por línea.',
        ],
      },
      kind: 'calculator',
      tags: ['labour', 'ecuador', 'react'],
      publishedAt: '2026-12-23',
      featured: false,
      published: true,
    },
    {
      id: artifactId('simulador-hipotecario'),
      slug: 'simulador-hipotecario',
      component: 'simulador-hipotecario',
      title: {
        'en-US': 'Mortgage Simulator (Ecuador)',
        'es-ES': 'Simulador de Crédito Hipotecario (Ecuador)',
      },
      summary: {
        'en-US':
          'Estimates a home loan in Ecuador with everything that goes into it — insurance, legal costs, a rate that readjusts — and compares the same loan across banks, BIESS, mutualistas and cooperatives.',
        'es-ES':
          'Estima un crédito hipotecario en Ecuador con todo lo que lleva dentro —seguros, gastos legales, una tasa que se reajusta— y compara el mismo préstamo en bancos, BIESS, mutualistas y cooperativas.',
      },
      description: {
        'en-US': [
          'Move the sliders for the home value, the share you finance, the term and the rate, and also for each insurance (credit life, fire and earthquake, unemployment) and the legal costs. The simulator returns the monthly installment with insurance, the total interest, the effective cost and the net income you would need.',
          'Insurance can be paid monthly or prepaid for the whole term inside the loan, and legal costs can be financed or paid in cash: two choices that make bank offers hard to compare by their installment alone. It also shows what happens if the rate readjusts after the first years, or if you pay extra every month.',
          'The comparison covers 26 options with rates published for November and December 2026, each linked to its source. Where a lender does not publish a figure, the tool says so and uses an estimate. The tool is in Spanish; the figures are estimates, not a credit offer.',
        ],
        'es-ES': [
          'Mueve las barras del valor de la vivienda, el porcentaje que financias, el plazo y la tasa, y también las de cada seguro (desgravamen, incendio y terremoto, desempleo) y los gastos legales. El simulador devuelve la cuota mensual con seguros, el interés total, el costo efectivo y el ingreso neto que necesitarías.',
          'Los seguros se pueden pagar cada mes o por adelantado dentro del préstamo, y los gastos legales se pueden financiar o pagar en efectivo: dos decisiones que hacen difícil comparar ofertas solo por la cuota. También muestra qué pasa si la tasa se reajusta después de los primeros años o si abonas un extra cada mes.',
          'La comparación cubre 26 opciones con tasas publicadas para noviembre y diciembre de 2026, cada una con enlace a su fuente. Cuando una entidad no publica un dato, la herramienta lo dice y usa una estimación. Los valores son referenciales y no constituyen una oferta de crédito.',
        ],
      },
      howItWorks: {
        'en-US': [
          'Start from an example — private bank, BIESS or VIP housing — or go straight to the sliders. Every slider also takes a typed value.',
          "Set the insurance: load a lender's published rates or move each percentage yourself, and say whether it covers one or two borrowers.",
          'Set the legal costs and whether the bank adds them to the loan or you pay them in cash.',
          'If your rate is fixed only for the first years, enter how many and the rate you expect afterwards.',
          'Read the installment, the yearly chart and the amortization table, then compare lenders and press "Usar" to load the conditions of one of them.',
        ],
        'es-ES': [
          'Empieza con un ejemplo —banco privado, BIESS o vivienda VIP— o ve directo a las barras. Cada barra también acepta un valor escrito.',
          'Define los seguros: carga las tasas que publica una entidad o mueve cada porcentaje, e indica si cubren a uno o dos deudores.',
          'Define los gastos legales y si el banco los suma al préstamo o los pagas en efectivo.',
          'Si tu tasa es fija solo los primeros años, ingresa cuántos y la tasa que esperas después.',
          'Lee la cuota, el gráfico anual y la tabla de amortización; luego compara entidades y presiona «Usar» para cargar las condiciones de una de ellas.',
        ],
      },
      kind: 'calculator',
      tags: ['finance', 'mortgage', 'ecuador', 'react'],
      publishedAt: '2026-12-23',
      featured: true,
      published: true,
    },
  ],
}
