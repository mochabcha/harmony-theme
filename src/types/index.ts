/**
 * Harmony Theme Types
 * 
 * Type definitions for the Harmony design system components.
 */

// Navigation Types
export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

// Content Types
export interface HeroContent {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  description?: string;
  primaryCta?: CtaButton;
  secondaryCta?: CtaButton;
  image?: ImageContent;
  images?: ImageContent[];
}

export interface CtaButton {
  label: string;
  href: string;
  variant?: "solid" | "outline" | "ghost";
}

export interface ImageContent {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  priority?: boolean;
}

// Section Types
export interface SectionContent {
  eyebrow?: string;
  title: string;
  description?: string;
  content?: string;
}

export interface FeatureItem {
  icon?: string;
  title: string;
  description: string;
  href?: string;
}

export interface TestimonialItem {
  quote: string;
  author: string;
  role?: string;
  location?: string;
  image?: ImageContent;
}

export interface AccordionItem {
  title: string;
  content: string;
}

// Centre Types
export interface Centre {
  slug: string;
  name: string;
  address: string;
  phone: string;
  openingHours: string;
  capacity?: number;
  ageRange?: string;
  description: string;
  features: string[];
  images: ImageContent[];
  coordinates?: {
    lat: number;
    lng: number;
  };
  fees?: {
    nursery?: string;
    toddler?: string;
    preschool?: string;
  };
}

// Blog/Resource Types
export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  featuredImage: ImageContent;
  category: BlogCategory;
  publishedAt: string;
  readTime?: string;
  author?: BlogAuthor;
}

export type BlogCategory = "news" | "curriculum" | "wellbeing" | "community";

export interface BlogAuthor {
  name: string;
  role?: string;
  image?: ImageContent;
}

export interface BlogArticleBlock {
  type: "paragraph" | "heading" | "image" | "pullquote" | "video" | "gallery" | "list" | "two-column" | "image-grid";
}

export interface ParagraphBlock extends BlogArticleBlock {
  type: "paragraph";
  text: string;
  dropcap?: boolean;
  lead?: boolean;
}

export interface ListBlock extends BlogArticleBlock {
  type: "list";
  items: string[];
  ordered?: boolean;
}

export interface TwoColumnBlock extends BlogArticleBlock {
  type: "two-column";
  leftContent: string;
  rightContent: string;
}

export interface ImageGridBlock extends BlogArticleBlock {
  type: "image-grid";
  images: ImageContent[];
  layout: "golden-2" | "golden-3" | "wide-feature";
}

export interface HeadingBlock extends BlogArticleBlock {
  type: "heading";
  level: 2 | 3 | 4;
  text: string;
}

export interface ImageBlock extends BlogArticleBlock {
  type: "image";
  image: ImageContent;
  caption?: string;
  width?: "narrow" | "medium" | "wide" | "full";
}

export interface PullquoteBlock extends BlogArticleBlock {
  type: "pullquote";
  quote: string;
  attribution?: string;
}

export interface VideoBlock extends BlogArticleBlock {
  type: "video";
  url: string;
  caption?: string;
  width?: "narrow" | "medium" | "wide" | "full";
}

export interface GalleryBlock extends BlogArticleBlock {
  type: "gallery";
  images: ImageContent[];
  layout?: "grid" | "masonry" | "carousel";
}

export type ArticleBlock = 
  | ParagraphBlock 
  | HeadingBlock 
  | ImageBlock 
  | PullquoteBlock 
  | VideoBlock 
  | GalleryBlock
  | ListBlock
  | TwoColumnBlock
  | ImageGridBlock;

export interface BlogArticle extends BlogPost {
  blocks: ArticleBlock[];
}

// Update Types (short-form content feed)
export interface Update {
  id: string;
  content: string;
  publishedAt: string;
  centre?: string;
  image?: ImageContent;
  link?: {
    label: string;
    href: string;
  };
}

// Event Types
export interface Event {
  slug: string;
  title: string;
  description: string;
  date: string;
  time: string;
  endDate?: string;
  endTime?: string;
  location: string;
  centre?: string;
  poster?: ImageContent;
  registrationUrl?: string;
  registrationDeadline?: string;
  capacity?: number;
  spotsRemaining?: number;
  category: EventCategory;
  isFeatured?: boolean;
}

export type EventCategory = "workshop" | "open-day" | "celebration" | "community" | "parent-session";

// Page Types
export interface PageMeta {
  title: string;
  description: string;
  ogImage?: string;
}

export interface PageContent {
  hero?: HeroContent;
  sections?: Record<string, unknown>;
  meta?: PageMeta;
}

// Component Props Types
export interface MarqueeProps {
  text: string;
  speed?: number;
  direction?: "left" | "right";
}

export interface ImageCardProps {
  image: ImageContent;
  variant?: "rounded" | "oval" | "square";
  aspectRatio?: "square" | "portrait" | "landscape" | "auto";
  overlay?: boolean;
  children?: React.ReactNode;
}

export interface SectionProps {
  bg?: "cream" | "sage" | "white" | "charcoal";
  py?: string | number;
  children: React.ReactNode;
}
