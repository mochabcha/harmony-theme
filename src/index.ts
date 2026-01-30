/**
 * Harmony Theme Package
 * 
 * A portable theme for the Steepl platform.
 * Provides Harmony's warm, pastoral styling with complete atomic design system.
 */

import { manifest } from './manifest';
import { cssVars, harmonyColors, harmonyPalette } from './tokens';
import { blocks } from './blocks';
import { Header } from './components/organisms/Header';
import { Footer } from './components/organisms/Footer';

/**
 * Harmony Theme Module
 * 
 * The complete theme export conforming to Steepl's ThemeModule contract.
 * Includes layout components (Header, Footer) for theme-swappable navigation.
 */
export const harmonyTheme = {
  manifest,
  cssVars,
  blocks,
  // Layout components - can be swapped by theme
  layout: {
    Header,
    Footer,
  },
};

// Named exports for convenience
export { manifest } from './manifest';
export { cssVars, harmonyColors, harmonyPalette } from './tokens';
export { blocks } from './blocks';

// Atomic design system exports
export * from './components/atoms';
export * from './components/molecules';
export * from './components/organisms';
export * from './components/templates';

// Default export
export default harmonyTheme;
