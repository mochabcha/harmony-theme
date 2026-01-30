/**
 * Harmony Block Registry
 * 
 * Maps Steepl block slugs to Harmony block renderers.
 * These blocks override the default Steepl blocks when the Harmony theme is active.
 */

import { HeroView } from './HeroView';
import { CTABandView } from './CTABandView';
import { FAQView } from './FAQView';
import { GalleryView } from './GalleryView';
import { TestimonialView } from './TestimonialView';
import { TeamGridView } from './TeamGridView';
import { ContactFormView } from './ContactFormView';
import { NewsletterSignupView } from './NewsletterSignupView';
import { ContentGridView } from './ContentGridView';
import { LogoCloudView } from './LogoCloudView';
import { PricingTableView } from './PricingTableView';

// Import organisms to use as blocks
import { PageHero } from '../components/organisms/PageHero';
import { CtaSection } from '../components/organisms/CtaSection';
import { FeatureGrid } from '../components/organisms/FeatureGrid';
import { ValueGrid } from '../components/organisms/ValueGrid';
import { EventsList } from '../components/organisms/EventsList';
import { SplitContent } from '../components/organisms/SplitContent';
import { TwoColumnSection } from '../components/organisms/TwoColumnSection';
import { GalleryGrid } from '../components/organisms/GalleryGrid';
import { CarouselSection } from '../components/organisms/CarouselSection';

/**
 * Block registry - maps Steepl block slugs to Harmony renderers
 * 
 * When Harmony theme is active, these components replace the default Steepl blocks.
 * Components use generalized theme tokens (--brand-*, --text-*, etc.) for styling.
 */
export const blocks = {
  // Layout blocks
  'hero': HeroView,
  'page-hero': PageHero,
  'split-content': SplitContent,
  'two-column': TwoColumnSection,
  
  // Content blocks
  'content-grid': ContentGridView,
  'feature-grid': FeatureGrid,
  'value-grid': ValueGrid,
  'events-list': EventsList,
  'team-grid': TeamGridView,
  'testimonial': TestimonialView,
  'faq': FAQView,
  'logo-cloud': LogoCloudView,
  'pricing-table': PricingTableView,
  
  // Media blocks
  'gallery': GalleryView,
  'carousel': CarouselSection,
  
  // Conversion blocks
  'cta-band': CTABandView,
  'cta-section': CtaSection,
  'contact-form': ContactFormView,
  'newsletter-signup': NewsletterSignupView,
} as const;

// Re-export individual blocks
export {
  HeroView,
  CTABandView,
  FAQView,
  GalleryView,
  TestimonialView,
  TeamGridView,
  ContactFormView,
  NewsletterSignupView,
  ContentGridView,
  LogoCloudView,
  PricingTableView,
};
