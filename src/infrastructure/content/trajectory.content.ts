import type { Milestone } from '../../domain/entities/trajectory'
import { milestoneId } from '../../domain/shared/identifier'

/*
 * Order does not matter here — the mapper puts roles first by recency, then
 * education. Write them wherever they belong chronologically to you.
 */
export const milestones: readonly Milestone[] = [
  {
    id: milestoneId('north-highland'),
    kind: 'role',
    title: {
      'en-US': 'Software Engineering Consultant',
      'es-ES': 'Consultor de ingeniería de software',
    },
    organization: { 'en-US': 'North Highland', 'es-ES': 'North Highland' },
    location: { 'en-US': 'hybrid', 'es-ES': 'híbrido' },
    period: { start: '2025-04', end: null, precision: 'month' },
    summary: {
      'en-US':
        'Salesforce migration and Fabric pipelines; the offline order platform that keeps a retailer trading through outages.',
      'es-ES':
        'Migración a Salesforce y pipelines en Fabric; la plataforma de pedidos sin conexión que mantiene a un retailer vendiendo durante las caídas.',
    },
  },
  {
    id: milestoneId('the-bridge'),
    kind: 'role',
    title: {
      'en-US': 'Consultant, then Full Stack Developer',
      'es-ES': 'Consultor y luego desarrollador full-stack',
    },
    organization: { 'en-US': 'The Bridge', 'es-ES': 'The Bridge' },
    location: { 'en-US': 'quito', 'es-ES': 'quito' },
    period: { start: '2023-05', end: '2025-03', precision: 'month' },
    summary: {
      'en-US':
        'Legacy platform migration into Spark SQL; the Web3 validator platform end to end; an RFID SDK integration that made an Android inventory app work across multiple hardware readers.',
      'es-ES':
        'Migración de una plataforma heredada a Spark SQL; la plataforma de validadores Web3 de punta a punta; una integración de SDK RFID que hizo funcionar una app de inventario en Android con varios lectores de hardware.',
    },
  },
  {
    id: milestoneId('espol-mobile'),
    kind: 'role',
    title: { 'en-US': 'Mobile Developer', 'es-ES': 'Desarrollador móvil' },
    organization: { 'en-US': 'ESPOL', 'es-ES': 'ESPOL' },
    location: { 'en-US': 'remote', 'es-ES': 'remoto' },
    period: { start: '2023-05', end: '2024-06', precision: 'month' },
    summary: {
      'en-US':
        'The campus security app, built with university stakeholders and refined until it was reliable enough to trust in an emergency.',
      'es-ES':
        'La app de seguridad del campus, construida con los stakeholders de la universidad y refinada hasta ser lo bastante confiable para una emergencia.',
    },
  },
  {
    id: milestoneId('shippify'),
    kind: 'role',
    title: { 'en-US': 'Jr. Software Engineer', 'es-ES': 'Ingeniero de software junior' },
    organization: { 'en-US': 'Shippify', 'es-ES': 'Shippify' },
    location: { 'en-US': 'guayaquil', 'es-ES': 'guayaquil' },
    period: { start: '2022-05', end: '2023-05', precision: 'month' },
    summary: {
      'en-US':
        'Last-mile logistics: led a redesigned UI for a core module, built enterprise client integrations, and backend services on Express and AWS.',
      'es-ES':
        'Logística de última milla: lideré el rediseño de la UI de un módulo central, construí integraciones con clientes enterprise y servicios backend en Express y AWS.',
    },
  },
  {
    id: milestoneId('sudamericana'),
    kind: 'role',
    title: { 'en-US': 'Project Engineer', 'es-ES': 'Ingeniero de proyectos' },
    organization: {
      'en-US': 'Sudamericana de Software',
      'es-ES': 'Sudamericana de Software',
    },
    location: { 'en-US': 'guayaquil', 'es-ES': 'guayaquil' },
    period: { start: '2021-09', end: '2021-12', precision: 'month' },
    summary: {
      'en-US':
        "Refactored and extended a national pharmacy chain's mobile app with Ionic, Angular and TypeScript.",
      'es-ES':
        'Refactoricé y amplié la app móvil de una cadena nacional de farmacias con Ionic, Angular y TypeScript.',
    },
  },
  {
    id: milestoneId('espol-bsc'),
    kind: 'education',
    title: {
      'en-US': 'BSc Computer Science',
      'es-ES': 'Ingeniería en Ciencias de la Computación',
    },
    organization: { 'en-US': 'ESPOL', 'es-ES': 'ESPOL' },
    location: { 'en-US': 'guayaquil', 'es-ES': 'guayaquil' },
    period: { start: '2018-01', end: '2023-12', precision: 'year' },
    summary: null,
  },
]
