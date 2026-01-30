# Harmony Theme

A complete atomic design system theme for Steepl CMS, featuring elegant typography, warm color palette, and comprehensive component library.

![Version](https://img.shields.io/npm/v/@harmony/theme)
![License](https://img.shields.io/npm/l/@harmony/theme)

## Features

- 🎨 **Complete Design System**: Atoms, molecules, and organisms following atomic design principles
- 🎭 **Warm Color Palette**: Sage green primary, teal accent, gold tertiary with warm neutrals
- ✍️ **Beautiful Typography**: Playfair Display for headings, Inter for body text
- 📐 **Flexible Layout**: Responsive grid system with customizable spacing
- 🎯 **Semantic Tokens**: CSS variables for easy theming and customization
- ⚡ **Performance**: Tree-shakeable, optimized bundle size
- 🔧 **TypeScript**: Full type safety and IntelliSense support

## Component Inventory

### Atoms (18)
- Button, Input, Textarea, Select, Checkbox, Radio
- Label, Badge, Avatar, Icon, Divider, Spinner
- Link, Image, Heading, Text, Code, Kbd

### Molecules (20)
- Card, FormField, SearchBar, Pagination, Breadcrumb
- Tabs, Accordion, Modal, Dropdown, Toast
- Alert, Progress, Stat, Tag, Tooltip
- Menu, NavItem, SocialLinks, Newsletter, ContactInfo

### Organisms (11)
- Header, Footer, Hero, Sidebar, Navigation
- ArticleCard, EventCard, SermonCard, TestimonialCard
- ContactForm, CommentSection, BlogPost

### Layout
- Container, Grid, Stack, Flex
- Section, PageLayout

## Installation

```bash
# npm
npm install @harmony/theme

# pnpm
pnpm add @harmony/theme

# yarn
yarn add @harmony/theme
```

### Peer Dependencies

```bash
pnpm add react next @chakra-ui/react framer-motion lucide-react
```

## Usage

### Basic Setup

```typescript
// app/layout.tsx
import { harmonyTheme } from '@harmony/theme'

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <style dangerouslySetInnerHTML={{ __html: harmonyTheme.cssVariables }} />
      </head>
      <body>{children}</body>
    </html>
  )
}
```

### Using Components

```typescript
import { Button, Card, Hero } from '@harmony/theme'

export default function HomePage() {
  return (
    <>
      <Hero
        title="Welcome to Harmony"
        subtitle="A beautiful design system for modern websites"
        ctaText="Get Started"
        ctaLink="/start"
      />
      
      <Card>
        <h2>Featured Content</h2>
        <p>Beautiful, accessible components out of the box.</p>
        <Button variant="primary">Learn More</Button>
      </Card>
    </>
  )
}
```

### Using Design Tokens

```typescript
// Access color tokens
import { harmonyColors } from '@harmony/theme'

const MyComponent = () => (
  <div style={{ color: harmonyColors.brand[500] }}>
    Styled with Harmony colors
  </div>
)
```

```css
/* Use CSS variables in your styles */
.my-element {
  background: var(--surface-bg);
  color: var(--text-color);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  padding: var(--space-4);
}
```

## Design Tokens

### Colors

#### Brand (Sage Green)
- `--brand-50` to `--brand-900`: Primary brand colors
- Main: `--brand-500` (#7A9170)

#### Accent (Teal)
- `--accent-50` to `--accent-900`: Secondary colors
- Main: `--accent-500` (#1A9BA3)

#### Tertiary (Gold)
- `--tertiary-50` to `--tertiary-900`: Accent colors
- Main: `--tertiary-500` (#C9A962)

#### Neutrals
- `--neutral-50` to `--neutral-900`: Warm grays
- Background: `--surface-bg` (#FAF8F5 - cream)
- Text: `--text-color` (#2D3436 - charcoal)

### Typography

#### Fonts
- `--font-heading`: Playfair Display (serif)
- `--font-body`: Inter (sans-serif)
- `--font-mono`: JetBrains Mono (monospace)

#### Type Scale
- `--text-xs` (13px) to `--text-9xl` (140px)
- Based on 1.25 (Major Third) ratio with 17px base

### Spacing
- `--space-0` to `--space-32`
- Based on 4px increments (0.25rem)

### Border Radius
- `--radius-none` to `--radius-full`
- From sharp corners to pill shapes

### Shadows
- `--shadow-xs` to `--shadow-2xl`
- Subtle to dramatic elevation

## Customization

### Override CSS Variables

```css
:root {
  /* Override brand colors */
  --brand-500: #your-color;
  --accent-500: #your-accent;
  
  /* Override typography */
  --font-heading: 'Your Font', serif;
  --text-md: 1.125rem;
  
  /* Override spacing */
  --space-4: 1.5rem;
}
```

### Extend Components

```typescript
import { Button } from '@harmony/theme'

export const MyButton = ({ children, ...props }) => (
  <Button
    {...props}
    style={{
      ...props.style,
      borderRadius: 'var(--radius-full)',
    }}
  >
    {children}
  </Button>
)
```

## Theme Manifest

The theme includes a `manifest.json` with metadata:

```json
{
  "id": "harmony",
  "name": "Harmony Theme",
  "version": "0.2.0",
  "steeplVersion": ">=0.1.0",
  "author": "Harmony Team",
  "description": "A complete atomic design system...",
  "components": {
    "atoms": 18,
    "molecules": 20,
    "organisms": 11,
    "hasLayout": true
  }
}
```

## Browser Support

- Chrome/Edge (last 2 versions)
- Firefox (last 2 versions)
- Safari (last 2 versions)
- iOS Safari (last 2 versions)

## Development

```bash
# Install dependencies
pnpm install

# Build
pnpm build

# Watch mode
pnpm dev

# Type check
pnpm typecheck
```

## Contributing

Contributions are welcome! Please read our contributing guidelines before submitting PRs.

### Development Workflow

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Build and test (`pnpm build && pnpm typecheck`)
5. Commit your changes (`git commit -m 'Add amazing feature'`)
6. Push to the branch (`git push origin feature/amazing-feature`)
7. Open a Pull Request

## Versioning

We use [SemVer](https://semver.org/) for versioning.

- **0.2.0**: Current version with complete component library
- **0.1.0**: Initial release with basic components

## License

MIT © Steepl

## Credits

- Design System: Atomic Design by Brad Frost
- Typography: Playfair Display, Inter, JetBrains Mono
- Icons: Lucide React
- UI Framework: Chakra UI
- Animation: Framer Motion

## Links

- [Documentation](https://github.com/yourusername/harmony-theme)
- [Steepl CMS](https://github.com/yourusername/steepl)
- [Report Issues](https://github.com/yourusername/harmony-theme/issues)
- [Changelog](https://github.com/yourusername/harmony-theme/releases)

## Support

- 📧 Email: support@steepl.dev
- 💬 Discord: [Join our community]
- 🐛 Issues: [GitHub Issues](https://github.com/yourusername/harmony-theme/issues)

---

Made with ❤️ by the Steepl team
