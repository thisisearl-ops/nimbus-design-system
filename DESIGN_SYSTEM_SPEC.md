#  Nimbus Design System (v1.0)
Google Cloud–inspired, AInative, enterprisegrade design system  
Created for Earl's Capstone Project (2026)

---

# 0. Introduction

Nimbus DS is a modern, AInative design system inspired by Google Cloud's clarity, density, and enterprise UX patterns.  
It is designed to support:

- Multipage web applications  
- Dense information layouts  
- AIassisted workflows  
- Technical dashboards  
- Documentation experiences  
- Multipane interfaces  
- Dataheavy screens  

Nimbus DS is optimized for use with:

- Claude (Design + Code)  
- Cursor  
- Figma + Figma Makes  
- React / Next.js  
- Tailwind CSS  
- Framer Motion  

This file is the **single source of truth** for all visual, interaction, and component rules.

---

# 1. Design Tokens

Design tokens are the atomic values that define Nimbus DS.  
They must be used everywhere — no hardcoded values.

---

## 1.1 Colors

### Core Palette
| Token | Value | Usage |
|-------|--------|--------|
| `primary` | `#1A73E8` | Primary actions, links |
| `primary-hover` | `#1666CC` | Hover states |
| `primary-active` | `#0F4FA8` | Active states |
| `secondary` | `#5F6368` | Secondary actions |
| `secondary-hover` | `#4A4D52` | Hover |
| `secondary-active` | `#3C3F43` | Active |

### Semantic Colors
| Token | Value | Usage |
|-------|--------|--------|
| `success` | `#1E8E3E` | Success states |
| `warning` | `#F9AB00` | Warnings |
| `error` | `#D93025` | Errors |
| `info` | `#0288D1` | Informational UI |

### Surface Colors
| Token | Value |
|--------|--------|
| `surface` | `#FFFFFF` |
| `surface-subtle` | `#F8F9FA` |
| `surface-elevated` | `#FFFFFF` |
| `border` | `#E0E3E7` |

### Text Colors
| Token | Value |
|--------|--------|
| `text-primary` | `#202124` |
| `text-secondary` | `#5F6368` |
| `text-disabled` | `#9AA0A6` |

---

## 1.2 Typography

Nimbus DS uses **Inter** for clarity and modernity.

```
font-family: Inter, system-ui, sans-serif;
```

### Type Ramp
| Style | Size | Line Height | Weight |
|--------|--------|--------------|---------|
| Display L | 48 | 56 | 700 |
| Display M | 36 | 44 | 600 |
| Headline L | 28 | 36 | 600 |
| Headline M | 24 | 32 | 600 |
| Title L | 20 | 28 | 600 |
| Title M | 18 | 26 | 600 |
| Body L | 16 | 24 | 400 |
| Body M | 14 | 20 | 400 |
| Label | 12 | 16 | 500 |

---

## 1.3 Spacing Scale

Nimbus uses a hybrid 4/8 scale for flexibility.

```
4, 8, 12, 16, 20, 24, 32, 40, 48, 64
```

---

## 1.4 Radii

```
radii-sm: 4px
radii-md: 6px
radii-lg: 8px
radii-xl: 12px
```

---

## 1.5 Shadows

```
shadow-sm: 0 1px 2px rgba(0,0,0,0.06)
shadow-md: 0 2px 4px rgba(0,0,0,0.08)
shadow-lg: 0 4px 12px rgba(0,0,0,0.10)
```

---

## 1.6 Motion Tokens

```
motion-fast: 120ms ease-out
motion-medium: 180ms ease
motion-slow: 240ms ease-in-out
```

---
## 1.7 Iconography

Nimbus DS uses the Google Material Symbols icon set.

### Icon Source
Material Symbols (Outlined, Rounded, or Sharp)
https://fonts.google.com/icons

### Usage Rules
- Use the "Outlined" style by default.
- Use "Rounded" only for friendly or conversational UI.
- Use "Sharp" only for dense enterprise tables or dashboards.

### Sizing
- Small: 16px
- Medium: 20px (default)
- Large: 24px
- Extra Large: 32px (hero icons)

### Color
- Default: text-secondary
- Active: primary
- Disabled: text-disabled

### Placement
- Icon + Label spacing: 8px
- Icon-only buttons: 36x36 container, center aligned

### Do/Don't
- Do: keep icons monochrome
- Do: use consistent stroke weight
- Don't: mix icon styles (Outlined + Rounded)
- Don't: use filled icons unless explicitly needed

### Implementation Notes
- In design tools (Figma / Claude Design): upload Material Symbols as SVG or use Figma's built-in Material Icons plugin.
- In code (Cursor): use Material Symbols via @mui/icons-material or SVG imports.

---

# 2. Components

Nimbus DS includes a full enterprise component library.

Each component includes:
- Anatomy  
- States  
- Variants  
- Interaction rules  
- Accessibility notes  

---

## 2.1 Buttons

### Variants
- Primary  
- Secondary  
- Ghost  
- Destructive  
- Icon  

### Anatomy
- Container  
- Label  
- Optional icon  

### States
- Default  
- Hover  
- Active  
- Focus  
- Disabled  
- Loading  

### Rules
- Minimum width: 96px  
- Height: 36px (md)  
- Icon spacing: 8px  
- Focus ring: 2px `primary`  

---

## 2.2 Inputs

### Types
- TextField  
- TextArea  
- Select  
- Checkbox  
- Radio  
- Switch  

### Rules
- Border: 1px `border`  
- Radius: 6px  
- Focus ring: 2px `primary`  
- Label spacing: 4px  

---

## 2.3 Cards

### Variants
- Default  
- Elevated  
- Section Card  

### Rules
- Padding: 16–24  
- Shadow: `shadow-sm` or `shadow-md`  
- Title spacing: 12px  

---

## 2.4 Navigation

### Components
- Top App Bar  
- Sidebar  
- Breadcrumbs  
- Page Header  

### Rules
- Sidebar width: 240px  
- Top bar height: 56px  
- Breadcrumb spacing: 8px  

---

## 2.5 Tables

### Features
- Dense mode  
- Sortable columns  
- Sticky header  
- Optional row selection  

### Rules
- Row height: 40px  
- Header height: 48px  
- Border: 1px `border`  

---

## 2.6 Alerts

### Variants
- Success  
- Warning  
- Error  
- Info  

### Anatomy
- Icon  
- Title  
- Description  
- Optional actions  

---

## 2.7 Chips

### Variants
- Filled  
- Outlined  
- Filter  
- Input  

---

## 2.8 Code Blocks

### Features
- Syntax highlighting  
- Copy button  
- Line numbers (optional)  

---

# 3. Layout Patterns

Nimbus DS supports three primary layout patterns.

---

## 3.1 Docs Layout (Google Cloud Docs–inspired)

### Structure
- Left sidebar (sticky)  
- Main content column (max-width: 760px)  
- Optional right TOC  

### Rules
- Sidebar width: 240px  
- Content padding: 32px  
- TOC width: 200px  

---

## 3.2 Console Layout (Google Cloud Console–inspired)

### Structure
- Top bar  
- Left nav  
- Content area  
- Cards + tables  

### Rules
- Dense spacing  
- High information density  
- Minimal elevation  

---

## 3.3 AINative Layout

### Structure
- Assistant panel  
- Context panel  
- Multipane workspace  

### Rules
- Panels resizable  
- Persistent context  
- Smooth transitions  

---

# 4. Interaction Rules

---

## 4.1 Hover
- Increase background by 4–6%  
- Cursor: pointer  
- No color shifts for destructive actions  

---

## 4.2 Focus
- Always show a 2px focus ring  
- Color: `primary`  
- Offset: 2px  

---

## 4.3 Active
- Darken background by 8–10%  
- Compress shadow  

---

## 4.4 Disabled
- Reduce opacity to 40%  
- Remove shadows  
- Remove pointer events  

---

# 5. Motion Rules

Motion should be subtle, purposeful, and fast.

---

## 5.1 Page Transitions
- Fade + slide 8px  
- Duration: `motion-medium`  

---

## 5.2 Component Transitions
- Cards: shadow transition  
- Buttons: background + shadow  
- Inputs: focus ring expansion  

---

## 5.3 Microinteractions
- Chips: scale 0.98 on press  
- Toggles: 120ms slide  
- Dropdowns: 8px slide + fade  

---

# 6. Accessibility

Nimbus DS follows WCAG 2.2 AA.

---

## 6.1 Contrast
- Text: 4.5:1 minimum  
- Icons: 3:1 minimum  
- Buttons: 3:1 minimum  

---

## 6.2 Focus Rings
- Always visible  
- 2px  
- High contrast  

---

## 6.3 Keyboard Navigation
- Full tab order  
- Escape closes modals  
- Arrow keys for menus  

---

# 7. Component Library Structure (for Cursor)

```
/components
  /ui
    button.tsx
    input.tsx
    card.tsx
    table.tsx
    alert.tsx
    chip.tsx
    code-block.tsx
  /layout
    app-shell.tsx
    sidebar.tsx
    topbar.tsx
    page-header.tsx
    docs-layout.tsx
```

---

# 8. Tailwind Config Mapping (for Cursor)

```
theme: \
  colors: \ ...Nimbus tokens \,
  spacing: \ ...Nimbus scale \,
  borderRadius: \ ...Nimbus radii \,
  boxShadow: \ ...Nimbus shadows \,
  fontFamily: \ sans: ['Inter', ...] \,
  transitionDuration: \ ...motion tokens \
\
```

---

# 9. Usage Guidelines

- Never hardcode colors  
- Always use Nimbus components  
- Keep spacing consistent  
- Use motion sparingly  
- Maintain density for enterprise screens  

---

# 10. Versioning

Nimbus DS v1.0  
Updated: May 2026  
Maintainer: Earl