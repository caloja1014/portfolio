import type { ArtifactsBoard } from '../../domain/entities/artifact'
import { artifactId } from '../../domain/shared/identifier'

/*
 * Interactive tools built with Claude, shipped as components in this build
 * rather than embedded from claude.ai — see `/artifacts` and
 * `/artifacts/[slug]`. The React component each entry renders lives in
 * `src/presentation/components/artifacts/embeds`, keyed by `component` into
 * the registry at `src/presentation/components/artifacts/registry.ts`.
 *
 * Both calculators are Ecuador-specific financial tools and stay in Spanish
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
  ],
}
