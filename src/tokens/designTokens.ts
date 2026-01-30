/**
 * Harmony Design Tokens - Unified Token Language
 * 
 * This file defines the complete design token system that maps to
 * Steepl's canonical CSS variable names. All tokens follow a semantic
 * naming convention that works across any theme.
 * 
 * TOKEN CATEGORIES:
 * - Brand Colors (primary palette with 10-shade scale)
 * - Accent Colors (secondary/tertiary with scales)
 * - Black/White Points (extremes for contrast)
 * - Surface Colors (backgrounds, panels)
 * - Text Colors (foreground hierarchy)
 * - Border Colors
 * - Typography (fonts, type scale)
 * - Spacing
 * - Radii
 * - Shadows
 */

// =============================================================================
// HARMONY RAW COLOR PALETTE
// =============================================================================

/**
 * Raw Harmony colors - the source palette
 * These are NOT injected as CSS vars, but used to build semantic tokens
 */
export const harmonyPalette = {
  // Sage Green - Primary brand color
  sage: {
    50: '#F5F8F4',
    100: '#E8EFE5',
    200: '#D1DFC9',
    300: '#B5C4AE',
    400: '#9CAF93',
    500: '#7A9170',
    600: '#5F7358',
    700: '#475642',
    800: '#2F3A2C',
    900: '#181D16',
  },
  
  // Teal - Accent color
  teal: {
    50: '#E6F7F8',
    100: '#B3E8EB',
    200: '#80D9DE',
    300: '#4DCAD1',
    400: '#26BDC5',
    500: '#1A9BA3',
    600: '#147A80',
    700: '#0F5A5E',
    800: '#093A3D',
    900: '#041A1B',
  },
  
  // Gold - Tertiary accent
  gold: {
    50: '#FBF8F0',
    100: '#F5EDD8',
    200: '#EBDBB2',
    300: '#DFC98C',
    400: '#D4B866',
    500: '#C9A962',
    600: '#A8894E',
    700: '#86693A',
    800: '#654A26',
    900: '#432B12',
  },
  
  // Neutrals - Warm grays
  neutral: {
    50: '#FAF8F5',   // cream
    100: '#F5F0E8',  // creamDark
    200: '#E8E4DD',
    300: '#D4CFC6',
    400: '#B2BEC3',  // lightGray
    500: '#8A9499',
    600: '#636E72',  // warmGray
    700: '#4A5256',
    800: '#2D3436',  // charcoal
    900: '#1A1C1D',
  },
  
  // Pure values
  white: '#FFFFFF',
  black: '#000000',
} as const;

// =============================================================================
// CSS VARIABLES - Injected into :root
// =============================================================================

/**
 * Complete CSS variable map for Harmony theme
 * These map to Steepl's canonical token names
 */
export const cssVars = {
  // ---------------------------------------------------------------------------
  // BRAND COLORS (Primary - Sage)
  // ---------------------------------------------------------------------------
  '--brand-50': harmonyPalette.sage[50],
  '--brand-100': harmonyPalette.sage[100],
  '--brand-200': harmonyPalette.sage[200],
  '--brand-300': harmonyPalette.sage[300],
  '--brand-400': harmonyPalette.sage[400],
  '--brand-500': harmonyPalette.sage[500],
  '--brand-600': harmonyPalette.sage[600],
  '--brand-700': harmonyPalette.sage[700],
  '--brand-800': harmonyPalette.sage[800],
  '--brand-900': harmonyPalette.sage[900],
  
  // ---------------------------------------------------------------------------
  // ACCENT COLORS (Secondary - Teal)
  // ---------------------------------------------------------------------------
  '--accent-50': harmonyPalette.teal[50],
  '--accent-100': harmonyPalette.teal[100],
  '--accent-200': harmonyPalette.teal[200],
  '--accent-300': harmonyPalette.teal[300],
  '--accent-400': harmonyPalette.teal[400],
  '--accent-500': harmonyPalette.teal[500],
  '--accent-600': harmonyPalette.teal[600],
  '--accent-700': harmonyPalette.teal[700],
  '--accent-800': harmonyPalette.teal[800],
  '--accent-900': harmonyPalette.teal[900],
  
  // ---------------------------------------------------------------------------
  // TERTIARY COLORS (Gold)
  // ---------------------------------------------------------------------------
  '--tertiary-50': harmonyPalette.gold[50],
  '--tertiary-100': harmonyPalette.gold[100],
  '--tertiary-200': harmonyPalette.gold[200],
  '--tertiary-300': harmonyPalette.gold[300],
  '--tertiary-400': harmonyPalette.gold[400],
  '--tertiary-500': harmonyPalette.gold[500],
  '--tertiary-600': harmonyPalette.gold[600],
  '--tertiary-700': harmonyPalette.gold[700],
  '--tertiary-800': harmonyPalette.gold[800],
  '--tertiary-900': harmonyPalette.gold[900],
  
  // ---------------------------------------------------------------------------
  // BLACK & WHITE POINTS
  // ---------------------------------------------------------------------------
  '--black-point': harmonyPalette.neutral[800],  // Charcoal (warm black)
  '--white-point': harmonyPalette.neutral[50],   // Cream (warm white)
  '--pure-black': harmonyPalette.black,
  '--pure-white': harmonyPalette.white,
  
  // ---------------------------------------------------------------------------
  // SURFACE COLORS (Backgrounds)
  // ---------------------------------------------------------------------------
  '--surface-bg': harmonyPalette.neutral[50],           // Main background (cream)
  '--surface-subtle': harmonyPalette.neutral[100],      // Subtle panels (creamDark)
  '--surface-muted': harmonyPalette.neutral[200],       // Muted areas
  '--surface-emphasis': harmonyPalette.neutral[800],    // Dark surfaces (charcoal)
  '--surface-tonal-a10': 'rgba(156, 175, 147, 0.1)',    // Brand tint overlay
  '--surface-tonal-a20': 'rgba(156, 175, 147, 0.2)',
  '--surface-inverse': harmonyPalette.neutral[800],     // Inverse background
  
  // ---------------------------------------------------------------------------
  // TEXT COLORS (Foreground)
  // ---------------------------------------------------------------------------
  '--text-color': harmonyPalette.neutral[800],          // Primary text (charcoal)
  '--text-muted': harmonyPalette.neutral[600],          // Muted text (warmGray)
  '--text-subtle': harmonyPalette.neutral[400],         // Subtle text (lightGray)
  '--text-inverse': harmonyPalette.white,               // Text on dark backgrounds
  '--text-brand': harmonyPalette.sage[600],             // Brand-colored text
  '--text-accent': harmonyPalette.teal[600],            // Accent-colored text
  '--text-link': harmonyPalette.teal[500],              // Link color
  '--text-link-hover': harmonyPalette.teal[600],        // Link hover
  '--muted-color': harmonyPalette.neutral[600],         // Legacy alias
  
  // ---------------------------------------------------------------------------
  // BORDER COLORS
  // ---------------------------------------------------------------------------
  '--border-color': harmonyPalette.neutral[400],        // Default border
  '--border-subtle': harmonyPalette.neutral[200],       // Subtle border
  '--border-emphasis': harmonyPalette.neutral[600],     // Emphasized border
  '--border-brand': harmonyPalette.sage[400],           // Brand border
  '--border-accent': harmonyPalette.teal[400],          // Accent border
  
  // ---------------------------------------------------------------------------
  // FOCUS & INTERACTION
  // ---------------------------------------------------------------------------
  '--focus-ring': 'rgba(26, 155, 163, 0.5)',            // Teal focus ring
  '--focus-ring-offset': harmonyPalette.neutral[50],    // Focus ring offset color
  '--hover-overlay': 'rgba(0, 0, 0, 0.05)',             // Hover state overlay
  '--active-overlay': 'rgba(0, 0, 0, 0.1)',             // Active state overlay
  
  // ---------------------------------------------------------------------------
  // TYPOGRAPHY - FONTS
  // ---------------------------------------------------------------------------
  '--font-heading': "'Playfair Display', Georgia, serif",
  '--font-body': "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  '--font-display': "'Playfair Display', Georgia, serif",
  '--font-mono': "'JetBrains Mono', 'Fira Code', Consolas, monospace",
  
  // ---------------------------------------------------------------------------
  // TYPOGRAPHY - TYPE SCALE
  // Based on a 1.25 (Major Third) ratio with 17px base
  // ---------------------------------------------------------------------------
  '--text-xs': '0.8125rem',     // 13px
  '--text-sm': '0.9375rem',     // 15px
  '--text-md': '1.0625rem',     // 17px (base)
  '--text-lg': '1.25rem',       // 20px
  '--text-xl': '1.5rem',        // 24px
  '--text-2xl': '1.875rem',     // 30px
  '--text-3xl': '2.25rem',      // 36px
  '--text-4xl': '3rem',         // 48px
  '--text-5xl': '3.75rem',      // 60px
  '--text-6xl': '4.5rem',       // 72px
  '--text-7xl': '5.625rem',     // 90px
  '--text-8xl': '7rem',         // 112px
  '--text-9xl': '8.75rem',      // 140px
  
  // ---------------------------------------------------------------------------
  // TYPOGRAPHY - LINE HEIGHTS
  // ---------------------------------------------------------------------------
  '--leading-none': '1',
  '--leading-tight': '1.25',
  '--leading-snug': '1.375',
  '--leading-normal': '1.5',
  '--leading-relaxed': '1.625',
  '--leading-loose': '1.75',
  '--leading-prose': '1.8',
  
  // ---------------------------------------------------------------------------
  // TYPOGRAPHY - LETTER SPACING
  // ---------------------------------------------------------------------------
  '--tracking-tighter': '-0.05em',
  '--tracking-tight': '-0.025em',
  '--tracking-normal': '0',
  '--tracking-wide': '0.025em',
  '--tracking-wider': '0.05em',
  '--tracking-widest': '0.1em',
  
  // ---------------------------------------------------------------------------
  // SPACING SCALE
  // ---------------------------------------------------------------------------
  '--space-0': '0',
  '--space-1': '0.25rem',       // 4px
  '--space-2': '0.5rem',        // 8px
  '--space-3': '0.75rem',       // 12px
  '--space-4': '1rem',          // 16px
  '--space-5': '1.25rem',       // 20px
  '--space-6': '1.5rem',        // 24px
  '--space-8': '2rem',          // 32px
  '--space-10': '2.5rem',       // 40px
  '--space-12': '3rem',         // 48px
  '--space-16': '4rem',         // 64px
  '--space-20': '5rem',         // 80px
  '--space-24': '6rem',         // 96px (section spacing)
  '--space-32': '8rem',         // 128px
  
  // ---------------------------------------------------------------------------
  // BORDER RADIUS
  // ---------------------------------------------------------------------------
  '--radius-none': '0',
  '--radius-sm': '0.25rem',     // 4px
  '--radius-md': '0.5rem',      // 8px
  '--radius-lg': '1rem',        // 16px
  '--radius-xl': '1.5rem',      // 24px (card)
  '--radius-2xl': '2rem',       // 32px (imageRounded)
  '--radius-full': '9999px',    // pill
  
  // ---------------------------------------------------------------------------
  // SHADOWS
  // ---------------------------------------------------------------------------
  '--shadow-xs': '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
  '--shadow-sm': '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
  '--shadow-md': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
  '--shadow-lg': '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
  '--shadow-xl': '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
  '--shadow-2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
  
  // ---------------------------------------------------------------------------
  // TRANSITIONS
  // ---------------------------------------------------------------------------
  '--duration-fast': '150ms',
  '--duration-normal': '200ms',
  '--duration-slow': '300ms',
  '--duration-slower': '500ms',
  '--ease-default': 'cubic-bezier(0.4, 0, 0.2, 1)',
  '--ease-in': 'cubic-bezier(0.4, 0, 1, 1)',
  '--ease-out': 'cubic-bezier(0, 0, 0.2, 1)',
  '--ease-in-out': 'cubic-bezier(0.4, 0, 0.2, 1)',
  
  // ---------------------------------------------------------------------------
  // Z-INDEX SCALE
  // ---------------------------------------------------------------------------
  '--z-base': '0',
  '--z-dropdown': '1000',
  '--z-sticky': '1100',
  '--z-overlay': '1200',
  '--z-modal': '1300',
  '--z-popover': '1400',
  '--z-toast': '1500',
  '--z-tooltip': '1600',
} as const;

// =============================================================================
// SEMANTIC COLOR HELPERS
// =============================================================================

/**
 * Harmony colors for use in components
 * Provides easy access to the palette for component styling
 */
export const harmonyColors = {
  // Primary (Sage)
  brand: harmonyPalette.sage,
  
  // Secondary (Teal)
  accent: harmonyPalette.teal,
  
  // Tertiary (Gold)
  tertiary: harmonyPalette.gold,
  
  // Neutrals
  neutral: harmonyPalette.neutral,
  
  // Named convenience colors
  sage: harmonyPalette.sage[400],
  sageLight: harmonyPalette.sage[300],
  sageDark: harmonyPalette.sage[500],
  teal: harmonyPalette.teal[500],
  tealDark: harmonyPalette.teal[600],
  gold: harmonyPalette.gold[500],
  cream: harmonyPalette.neutral[50],
  creamDark: harmonyPalette.neutral[100],
  charcoal: harmonyPalette.neutral[800],
  warmGray: harmonyPalette.neutral[600],
  lightGray: harmonyPalette.neutral[400],
  white: harmonyPalette.white,
  black: harmonyPalette.black,
} as const;

// =============================================================================
// TYPE DEFINITIONS
// =============================================================================

export type HarmonyColorScale = typeof harmonyPalette.sage;
export type HarmonyColor = keyof typeof harmonyColors;
export type CSSVarName = keyof typeof cssVars;
