/**
 * Harmony Theme CSS Variables
 * 
 * Maps Harmony's design tokens to Steepl's canonical CSS variable names.
 * These variables are injected into :root when the theme is active.
 */

export const cssVars = {
  // Brand scale - Harmony Sage greens
  '--brand-50': '#F5F8F4',
  '--brand-100': '#E8EFE5',
  '--brand-200': '#D1DFC9',
  '--brand-300': '#B5C4AE',
  '--brand-400': '#9CAF93',   // harmony.sage
  '--brand-500': '#7A9170',   // harmony.sageDark (primary)
  '--brand-600': '#5F7358',
  '--brand-700': '#475642',
  '--brand-800': '#2F3A2C',
  '--brand-900': '#181D16',
  
  // Semantic colors - Harmony warm palette
  '--surface-bg': '#FAF8F5',        // harmony.cream
  '--surface-subtle': '#F5F0E8',    // harmony.creamDark
  '--surface-tonal-a10': 'rgba(156, 175, 147, 0.1)', // sage with alpha
  '--text-color': '#2D3436',        // harmony.charcoal
  '--muted-color': '#636E72',       // harmony.warmGray
  '--border-color': '#B2BEC3',      // harmony.lightGray
  '--focus-ring': 'rgba(26, 155, 163, 0.5)', // teal with alpha
  
  // Typography - Harmony fonts
  '--font-heading': "'Playfair Display', Georgia, serif",
  '--font-body': "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  
  // Type scale - Harmony's scale (optional overrides)
  '--text-xs': '0.8125rem',    // 13px
  '--text-sm': '0.9375rem',    // 15px
  '--text-md': '1.0625rem',    // 17px (slightly larger base)
  '--text-lg': '1.25rem',      // 20px
  '--text-xl': '1.5rem',       // 24px
  '--text-2xl': '2rem',        // 32px
  '--text-3xl': '2.5rem',      // 40px
  '--text-4xl': '3rem',        // 48px
  '--text-5xl': '3.75rem',     // 60px
  '--text-6xl': '4.5rem',      // 72px
};

/**
 * Harmony accent colors (for reference, not injected)
 * These are used in component overrides
 */
export const harmonyColors = {
  sage: '#9CAF93',
  sageLight: '#B5C4AE',
  sageDark: '#7A9170',
  cream: '#FAF8F5',
  creamDark: '#F5F0E8',
  teal: '#1A9BA3',
  tealDark: '#147A80',
  charcoal: '#2D3436',
  warmGray: '#636E72',
  lightGray: '#B2BEC3',
  white: '#FFFFFF',
  gold: '#C9A962',
};
