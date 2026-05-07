# ☁️ Nimbus Design System

> Google Cloud–inspired, AI-native, enterprise-grade design system

**Version:** 1.0  
**Created for:** Earl's Capstone Project (2026)  
**Status:** Production Ready

---

## 🎯 Overview

Nimbus DS is a modern, AI-native design system inspired by Google Cloud's clarity, density, and enterprise UX patterns. It provides a comprehensive set of design tokens, components, and patterns optimized for building sophisticated web applications.

### Key Features

- 🎨 **Complete Token System** - Colors, typography, spacing, shadows, and motion
- 🧩 **Enterprise Components** - Full library of production-ready components
- 📱 **Responsive Layouts** - Docs, Console, and AI-native layout patterns
- ♿ **Accessibility First** - WCAG 2.2 AA compliant
- ⚡ **Developer Friendly** - Tailwind CSS and React/Next.js ready

### Designed For

- Multi-page web applications
- Dense information layouts
- AI-assisted workflows
- Technical dashboards
- Documentation experiences
- Multi-pane interfaces
- Data-heavy screens

### Tech Stack

- **Design:** Figma + Figma Make, Claude (Design + Code)
- **Development:** React / Next.js, Tailwind CSS, Framer Motion
- **Workflow:** Cursor

---

## 🚀 Quick Start

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/nimbus-design-system.git
cd nimbus-design-system

# Install dependencies (if using npm package)
npm install nimbus-design-system
```

### Using Design Tokens

```javascript
// Import tokens
import { colors, spacing, typography } from 'nimbus-design-system/tokens';

// Use in your components
const Button = styled.button`
  background: ${colors.primary};
  padding: ${spacing[4]} ${spacing[6]};
  font-family: ${typography.fontFamily};
`;
```

### Tailwind Configuration

```javascript
// tailwind.config.js
import nimbusTheme from './tokens/tailwind.config';

export default {
  ...nimbusTheme,
  // Your custom overrides
};
```

---

## 📚 Documentation

### Design Tokens

#### Colors

- **Primary:** `#1A73E8` (Google Blue)
- **Secondary:** `#5F6368` (Neutral Gray)
- **Success:** `#1E8E3E` | **Warning:** `#F9AB00` | **Error:** `#D93025`

[View full color palette →](./docs/design-tokens.md#colors)

#### Typography

- **Font Family:** Inter
- **Type Scale:** 9 levels from Label (12px) to Display L (48px)
- **Weights:** 400 (regular), 500 (medium), 600 (semibold), 700 (bold)

[View typography system →](./docs/design-tokens.md#typography)

#### Spacing

Hybrid 4/8 scale: `4, 8, 12, 16, 20, 24, 32, 40, 48, 64`

### Components

- [Buttons](./docs/components.md#buttons) - 5 variants with 6 states
- [Inputs](./docs/components.md#inputs) - Text fields, selects, checkboxes, radios, switches
- [Cards](./docs/components.md#cards) - Default, elevated, and section variants
- [Navigation](./docs/components.md#navigation) - Top bar, sidebar, breadcrumbs
- [Tables](./docs/components.md#tables) - Dense mode, sortable, sticky headers
- [Alerts](./docs/components.md#alerts) - 4 semantic variants
- [More →](./docs/components.md)

### Layout Patterns

1. **Docs Layout** - Google Cloud Docs inspired
2. **Console Layout** - Dense dashboard pattern
3. **AI-Native Layout** - Multi-pane workspace

[View layout documentation →](./docs/layouts.md)

---

## 📦 Repository Structure

```
nimbus-design-system/
├── README.md                 # This file
├── docs/                     # Full documentation
│   ├── design-tokens.md      # Token specifications
│   ├── components.md         # Component library
│   ├── layouts.md            # Layout patterns
│   └── guidelines.md         # Usage guidelines
├── tokens/                   # Design tokens
│   ├── tokens.json           # JSON format
│   ├── tokens.css            # CSS variables
│   ├── tokens.scss           # SCSS variables
│   └── tailwind.config.js    # Tailwind theme
├── components/               # Component examples (optional)
│   ├── ui/                   # UI components
│   └── layout/               # Layout components
└── figma/                    # Figma resources
    ├── nimbus-design-system.fig
    └── component-specs/
```

---

## 🎨 Design Resources

### Figma

- **Main File:** [Nimbus Design System on Figma Make](https://www.figma.com/make/PPoBeYqXxSysKlnTuE5nVR/Visualize-Design-System)
- **Component Library:** All components available as Figma components
- **Iconography:** Material Symbols (Outlined)

### Design Principles

1. **Clarity** - Clear hierarchy and information architecture
2. **Density** - Efficient use of space for enterprise workflows
3. **Consistency** - Predictable patterns and behaviors
4. **Accessibility** - WCAG 2.2 AA throughout
5. **AI-Native** - Optimized for AI-assisted development

---

## ♿ Accessibility

Nimbus DS follows **WCAG 2.2 Level AA** standards:

- ✅ Text contrast: 4.5:1 minimum
- ✅ Interactive elements: 3:1 minimum
- ✅ Visible focus indicators (2px ring)
- ✅ Full keyboard navigation
- ✅ Screen reader support
- ✅ Motion preferences respected

---

## 🛠️ Development

### Using with React/Next.js

```tsx
import { Button, Card, Input } from 'nimbus-design-system';

export default function MyComponent() {
  return (
    <Card>
      <Input label="Email" type="email" />
      <Button variant="primary">Submit</Button>
    </Card>
  );
}
```

### Using with Tailwind

```tsx
<button className="bg-primary hover:bg-primary-hover text-white px-6 py-2 rounded-md">
  Click me
</button>
```

---

## 📖 Full Specification

For complete design specifications, see [DESIGN_SYSTEM_SPEC.md](./DESIGN_SYSTEM_SPEC.md)

---

## 🤝 Contributing

This is a capstone project design system. For suggestions or improvements:

1. Open an issue describing the enhancement
2. Include use cases and rationale
3. Reference existing patterns when possible

---

## 📄 License

[Choose your license - MIT recommended]

---

## 📞 Contact

**Maintainer:** Earl  
**Project:** Capstone 2026  
**Last Updated:** May 2026

---

## 🙏 Acknowledgments

- Inspired by Google Cloud's design language
- Built with support from Claude (Anthropic)
- Developed using Cursor
- Icons from Material Symbols
