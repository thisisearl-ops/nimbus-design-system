# Nimbus Design System - Project Structure

```
nimbus-design-system/
├── README.md                      # Main documentation and quick start
├── DESIGN_SYSTEM_SPEC.md          # Complete design specification
├── CONTRIBUTING.md                # Contribution guidelines
├── package.json                   # NPM package configuration
├── .gitignore                     # Git ignore rules
│
├── .github/
│   └── workflows/
│       └── ci.yml                 # GitHub Actions CI workflow
│
├── tokens/                        # Design tokens in multiple formats
│   ├── tokens.json                # JSON format (raw data)
│   ├── tokens.css                 # CSS custom properties
│   └── tailwind.config.js         # Tailwind CSS theme config
│
├── docs/                          # Detailed documentation (to be added)
│   ├── design-tokens.md           # Token documentation
│   ├── components.md              # Component specifications
│   ├── layouts.md                 # Layout pattern guides
│   └── guidelines.md              # Usage guidelines
│
├── components/                    # Component library (to be added)
│   ├── ui/                        # UI components
│   │   ├── button.tsx
│   │   ├── input.tsx
│   │   ├── card.tsx
│   │   ├── table.tsx
│   │   ├── alert.tsx
│   │   ├── chip.tsx
│   │   └── code-block.tsx
│   └── layout/                    # Layout components
│       ├── app-shell.tsx
│       ├── sidebar.tsx
│       ├── topbar.tsx
│       ├── page-header.tsx
│       └── docs-layout.tsx
│
└── figma/                         # Figma design files (links/exports)
    └── README.md                  # Figma file information
```

## File Descriptions

### Root Files

- **README.md** - Project overview, quick start guide, and key features
- **DESIGN_SYSTEM_SPEC.md** - Complete design system specification from your original document
- **CONTRIBUTING.md** - Guidelines for contributing to the project
- **package.json** - NPM package metadata and dependencies
- **.gitignore** - Files and directories to ignore in version control

### Tokens Directory

Contains design tokens in multiple formats for different use cases:

- **tokens.json** - Raw token data in JSON format, easily parseable
- **tokens.css** - CSS custom properties for vanilla CSS/HTML projects
- **tailwind.config.js** - Tailwind CSS configuration for Tailwind-based projects

### GitHub Workflow

- **ci.yml** - Automated validation for JSON syntax and file structure

### Future Additions

The `docs/`, `components/`, and `figma/` directories are placeholders for:
- Detailed component documentation
- React/TypeScript component implementations
- Figma file exports and specifications

## Usage

### As a Git Repository

```bash
git clone https://github.com/yourusername/nimbus-design-system.git
cd nimbus-design-system
```

### As an NPM Package

```bash
npm install nimbus-design-system
```

### Importing Tokens

```javascript
// JSON
import tokens from 'nimbus-design-system/tokens';

// CSS (in your stylesheet)
@import 'nimbus-design-system/tokens/css';

// Tailwind
import nimbusTheme from 'nimbus-design-system/tokens/tailwind';
```

## Next Steps

1. Add component implementations in `components/`
2. Create detailed documentation in `docs/`
3. Add Figma export scripts or links
4. Set up Storybook for component showcase
5. Add visual regression tests
