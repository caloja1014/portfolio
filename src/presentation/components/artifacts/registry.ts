import type { ComponentType } from 'react'

import { CalculadoraCredito } from './embeds/calculadora-credito'
import { CalculadoraIndemnizacion } from './embeds/calculadora-indemnizacion'
import { CalculadoraIR } from './embeds/calculadora-ir'
import { SimuladorHipotecario } from './embeds/simulador-hipotecario/simulador-hipotecario'

/**
 * The seam between an `Artifact`'s `component` key (content, resolved
 * server-side) and the React component that actually renders it. Kept out of
 * `application`/`domain` on purpose — those layers name a component, they
 * never import one.
 */
export const ARTIFACT_COMPONENTS: Readonly<Record<string, ComponentType>> = {
  'calculadora-credito': CalculadoraCredito,
  'calculadora-ir': CalculadoraIR,
  'calculadora-indemnizacion': CalculadoraIndemnizacion,
  'simulador-hipotecario': SimuladorHipotecario,
}
