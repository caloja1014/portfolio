import type { SiteMeta, UiCopy } from '../../domain/entities/site'

export const SITE_ORIGIN = 'https://www.caloja.dev'

export const siteMeta: SiteMeta = {
  title: {
    'en-US': 'Carlos Loja Guevara — Senior software consultant',
    'es-ES': 'Carlos Loja Guevara — Consultor senior de software',
  },
  description: {
    'en-US':
      'Senior software consultant and full-stack developer. I move heavy systems into the cloud — on-premise databases into Salesforce, Progress 4GL into Spark SQL — and build the products that run on top.',
    'es-ES':
      'Consultor senior de software y desarrollador full-stack. Muevo sistemas pesados a la nube —bases de datos on-premise hacia Salesforce, Progress 4GL hacia Spark SQL— y construyo los productos que corren encima.',
  },
  url: SITE_ORIGIN,
}

export const uiCopy: UiCopy = {
  bookCall: { 'en-US': 'Book a call', 'es-ES': 'Agendar una llamada' },
  downloadResume: { 'en-US': 'Download resume', 'es-ES': 'Descargar CV' },
  statusPrefix: { 'en-US': 'status:', 'es-ES': 'estado:' },
  present: { 'en-US': 'present', 'es-ES': 'actualidad' },
  openMenu: { 'en-US': 'Open menu', 'es-ES': 'Abrir menú' },
  closeMenu: { 'en-US': 'Close menu', 'es-ES': 'Cerrar menú' },
  menuTitle: { 'en-US': 'Sections', 'es-ES': 'Secciones' },
  localeGroupLabel: { 'en-US': 'Language', 'es-ES': 'Idioma' },
  skipToContent: { 'en-US': 'Skip to content', 'es-ES': 'Ir al contenido' },
  phaseLabel: { 'en-US': 'phase', 'es-ES': 'fase' },
  backToPortfolio: {
    'en-US': 'back to the portfolio',
    'es-ES': 'volver al portafolio',
  },
  backToArtifacts: {
    'en-US': 'back to artifacts',
    'es-ES': 'volver a artefactos',
  },
  howItWorks: { 'en-US': 'How it works', 'es-ES': 'Cómo funciona' },
  aboutThisTool: { 'en-US': 'About this tool', 'es-ES': 'Sobre esta herramienta' },
  projectStatus: {
    live: { 'en-US': 'live', 'es-ES': 'en producción' },
    delivered: { 'en-US': 'delivered', 'es-ES': 'entregado' },
    shipped: { 'en-US': 'shipped', 'es-ES': 'lanzado' },
    ongoing: { 'en-US': 'ongoing', 'es-ES': 'en curso' },
    archived: { 'en-US': 'archived', 'es-ES': 'archivado' },
  },
  artifactKind: {
    calculator: { 'en-US': 'calculator', 'es-ES': 'calculadora' },
    tool: { 'en-US': 'tool', 'es-ES': 'herramienta' },
    visualization: { 'en-US': 'visualization', 'es-ES': 'visualización' },
    app: { 'en-US': 'app', 'es-ES': 'app' },
    writing: { 'en-US': 'writing', 'es-ES': 'escritura' },
    game: { 'en-US': 'game', 'es-ES': 'juego' },
  },
  localeCode: { 'en-US': 'en', 'es-ES': 'es' },
  localeName: { 'en-US': 'English', 'es-ES': 'Español' },
}
