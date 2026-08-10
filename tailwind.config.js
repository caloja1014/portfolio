/** @type {import('tailwindcss').Config} */

/*
 * Every value below resolves to a token declared in `styles/tokens.css`, so
 * the design system stays the single source of truth and components can be
 * written with utilities. Nothing here introduces a new color or type value.
 */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx}',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: 'var(--color-bg)',
        veil: 'var(--color-veil)',
        surface: 'var(--color-surface)',
        'on-accent': 'var(--color-on-accent)',
        divider: 'var(--color-divider)',
        rule: {
          DEFAULT: 'var(--color-rule)',
          accent: 'var(--color-rule-accent)',
        },
        frame: {
          DEFAULT: 'var(--color-frame)',
          strong: 'var(--color-frame-strong)',
          accent: 'var(--color-frame-accent)',
        },
        ink: {
          DEFAULT: 'var(--color-text)',
          secondary: 'var(--color-text-secondary)',
          muted: 'var(--color-text-muted)',
          faint: 'var(--color-text-faint)',
        },
        link: {
          DEFAULT: 'var(--color-link)',
          hover: 'var(--color-link-hover)',
        },
        accent: {
          DEFAULT: 'var(--color-accent)',
          hover: 'var(--color-accent-hover)',
          active: 'var(--color-accent-active)',
          100: 'var(--color-accent-100)',
          200: 'var(--color-accent-200)',
          300: 'var(--color-accent-300)',
          400: 'var(--color-accent-400)',
          500: 'var(--color-accent-500)',
          600: 'var(--color-accent-600)',
          700: 'var(--color-accent-700)',
          800: 'var(--color-accent-800)',
          900: 'var(--color-accent-900)',
        },
        neutral: {
          100: 'var(--color-neutral-100)',
          200: 'var(--color-neutral-200)',
          300: 'var(--color-neutral-300)',
          400: 'var(--color-neutral-400)',
          500: 'var(--color-neutral-500)',
          600: 'var(--color-neutral-600)',
          700: 'var(--color-neutral-700)',
          800: 'var(--color-neutral-800)',
          900: 'var(--color-neutral-900)',
        },
      },
      fontFamily: {
        heading: ['var(--font-heading)'],
        body: ['var(--font-body)'],
        mono: ['var(--font-mono)'],
      },
      fontSize: {
        // The page's type scale. Headline steps are fluid so the blueprint
        // holds together from a phone to a wide desktop.
        display: ['clamp(2.5rem, 6.2vw, 4.625rem)', { lineHeight: '0.98', letterSpacing: '-0.025em' }],
        title: ['clamp(2rem, 4.6vw, 3.25rem)', { lineHeight: '1.02', letterSpacing: '-0.02em' }],
        heading: ['clamp(1.875rem, 3.6vw, 2.5rem)', { lineHeight: '1.05', letterSpacing: '-0.02em' }],
        card: ['clamp(1.5rem, 2.6vw, 1.875rem)', { lineHeight: '1.1' }],
        sub: ['clamp(1.375rem, 2.2vw, 1.625rem)', { lineHeight: '1.15' }],
        item: ['1.5rem', { lineHeight: '1.15' }],
        stat: ['2rem', { lineHeight: '1' }],
        lead: ['1.1875rem', { lineHeight: '1.55' }],
        body: ['0.96875rem', { lineHeight: '1.6' }],
        meta: ['0.75rem', { lineHeight: '1.5' }],
        'meta-sm': ['0.71875rem', { lineHeight: '1.5' }],
        micro: ['0.6875rem', { lineHeight: '1.5' }],
      },
      letterSpacing: {
        kicker: '0.14em',
      },
      spacing: {
        rail: 'var(--rail)',
        gutter: 'var(--gutter)',
        'section-y': 'var(--section-y)',
        header: 'var(--header-h)',
      },
      maxWidth: {
        page: 'var(--page-max)',
        headline: '17ch',
        prose: '60ch',
        wide: '76ch',
        narrow: '56ch',
      },
      borderRadius: {
        // The system is square-cornered; radii exist for the few inputs
        // that are not framed as blueprint objects.
        sm: 'var(--radius-sm)',
        DEFAULT: 'var(--radius-md)',
        md: 'var(--radius-md)',
        lg: 'var(--radius-lg)',
      },
      boxShadow: {
        sm: 'var(--shadow-sm)',
        DEFAULT: 'var(--shadow-md)',
        md: 'var(--shadow-md)',
        lg: 'var(--shadow-lg)',
      },
      gridTemplateColumns: {
        page: 'var(--rail) minmax(0, 1fr)',
      },
      keyframes: {
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        'slide-in-right': {
          from: { transform: 'translateX(100%)' },
          to: { transform: 'translateX(0)' },
        },
        'slide-out-right': {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(100%)' },
        },
        'fade-out': {
          from: { opacity: '1' },
          to: { opacity: '0' },
        },
      },
      animation: {
        'fade-in': 'fade-in 160ms ease-out',
        'fade-out': 'fade-out 140ms ease-in',
        'slide-in-right': 'slide-in-right 220ms cubic-bezier(0.16, 1, 0.3, 1)',
        'slide-out-right': 'slide-out-right 180ms ease-in',
      },
    },
  },
  plugins: [],
}
