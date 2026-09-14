/**
 * The Eventis palette.
 *
 * Derived from the mobile app that already exists, so the two products look like one
 * company: dark midnight ground, electric violet accent.
 *
 * Rule: nobody writes a hex value in a screen. If a colour you need is not here, that
 * is a design decision — raise it, do not inline `text-[#2d7a4f]`. Eleven slightly
 * different greens is how a codebase stops looking designed.
 */

export const palette = {
  midnight: {
    950: '#07070f',
    900: '#0c0c1a',
    850: '#12122240',
    800: '#151528',
    700: '#1e1e38',
    600: '#2a2a4a',
    500: '#3a3a5e',
  },
  violet: {
    50: '#f3eeff',
    100: '#e5daff',
    200: '#cdb5ff',
    300: '#b08cff',
    400: '#9563fb',
    500: '#7c3aed',
    600: '#6a28d9',
    700: '#571fb4',
    800: '#451a91',
    900: '#331372',
  },
  slate: {
    50: '#f8fafc',
    100: '#f1f5f9',
    200: '#e2e8f0',
    300: '#cbd5e1',
    400: '#94a3b8',
    500: '#64748b',
    600: '#475569',
    700: '#334155',
    800: '#1e293b',
    900: '#0f172a',
  },
  /** One accent for destructive, one for needs-action. Not decoration — they encode meaning. */
  danger: { 50: '#fef2f2', 300: '#fca5a5', 500: '#dc2626', 600: '#b91c1c', 900: '#450a0a' },
  warning: { 50: '#fffbeb', 300: '#fcd34d', 500: '#d97706', 600: '#b45309', 900: '#451a03' },
  success: { 50: '#f0fdf4', 300: '#86efac', 500: '#16a34a', 600: '#15803d', 900: '#052e16' },
} as const;

/**
 * Semantic tokens. Components reference these, never the palette directly, so that
 * retheming is one file rather than a codebase-wide find and replace.
 */
export const semanticLight = {
  'bg-canvas': palette.slate[50],
  'bg-surface': '#ffffff',
  'bg-raised': palette.slate[100],
  'bg-inset': palette.slate[100],
  'border-subtle': palette.slate[200],
  'border-strong': palette.slate[300],
  'text-primary': palette.slate[900],
  'text-secondary': palette.slate[600],
  'text-muted': palette.slate[500],
  'text-inverse': '#ffffff',
  'accent-solid': palette.violet[600],
  'accent-hover': palette.violet[700],
  'accent-subtle': palette.violet[50],
  'accent-text': palette.violet[700],
  'danger-solid': palette.danger[500],
  'danger-subtle': palette.danger[50],
  'danger-text': palette.danger[600],
  'warning-solid': palette.warning[500],
  'warning-subtle': palette.warning[50],
  'warning-text': palette.warning[600],
  'success-solid': palette.success[500],
  'success-subtle': palette.success[50],
  'success-text': palette.success[600],
} as const;

export const semanticDark = {
  'bg-canvas': palette.midnight[900],
  'bg-surface': palette.midnight[800],
  'bg-raised': palette.midnight[700],
  'bg-inset': palette.midnight[950],
  'border-subtle': palette.midnight[600],
  'border-strong': palette.midnight[500],
  'text-primary': palette.slate[50],
  'text-secondary': palette.slate[300],
  'text-muted': palette.slate[400],
  'text-inverse': palette.midnight[900],
  'accent-solid': palette.violet[500],
  'accent-hover': palette.violet[400],
  'accent-subtle': palette.violet[900],
  'accent-text': palette.violet[300],
  'danger-solid': palette.danger[500],
  'danger-subtle': palette.danger[900],
  'danger-text': palette.danger[300],
  'warning-solid': palette.warning[500],
  'warning-subtle': palette.warning[900],
  'warning-text': palette.warning[300],
  'success-solid': palette.success[500],
  'success-subtle': palette.success[900],
  'success-text': palette.success[300],
} as const;

export type SemanticToken = keyof typeof semanticLight;
