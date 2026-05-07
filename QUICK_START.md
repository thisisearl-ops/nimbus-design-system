# ⚡ Quick Start Guide

Welcome to Nimbus Design System! This guide will get you up and running in minutes.

## What You Have

You now have a complete, production-ready design system with:

✅ **Design Tokens** in 3 formats (JSON, CSS, Tailwind)  
✅ **Complete Documentation** (README + Full Spec)  
✅ **GitHub Ready** structure with CI/CD  
✅ **NPM Package** configuration  
✅ **Figma Integration** links  

## Three Ways to Use Nimbus DS

### 1. As a GitHub Repository

**Best for:** Sharing, collaboration, version control

```bash
# Upload to GitHub (see GITHUB_SETUP.md)
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/nimbus-design-system.git
git push -u origin main
```

### 2. As Design Tokens

**Best for:** Importing into your projects

```javascript
// In your project
import tokens from './tokens/tokens.json';

const primaryColor = tokens.colors.primary.default; // #1A73E8
const spacing = tokens.spacing[4]; // 16
```

Or use CSS variables:
```html
<link rel="stylesheet" href="tokens/tokens.css">
<style>
  .my-button {
    background: var(--color-primary);
    padding: var(--spacing-4);
  }
</style>
```

### 3. With Tailwind CSS

**Best for:** Tailwind-based projects

```javascript
// tailwind.config.js
import nimbusTheme from './tokens/tailwind.config.js';

export default {
  ...nimbusTheme,
  // Your overrides
};
```

Then use in your components:
```jsx
<button className="bg-primary hover:bg-primary-hover text-white px-6 py-2 rounded-md">
  Click me
</button>
```

## File Guide

| File | Purpose |
|------|---------|
| `README.md` | Main documentation, features, quick start |
| `DESIGN_SYSTEM_SPEC.md` | **Complete specification** from your original doc |
| `tokens/tokens.json` | Design tokens in JSON format |
| `tokens/tokens.css` | CSS custom properties |
| `tokens/tailwind.config.js` | Tailwind theme configuration |
| `GITHUB_SETUP.md` | **Step-by-step GitHub upload guide** |
| `PROJECT_STRUCTURE.md` | Detailed file structure documentation |
| `CONTRIBUTING.md` | Contribution guidelines |

## Next Steps

### Immediate Actions

1. **Upload to GitHub**
   - Follow `GITHUB_SETUP.md` for step-by-step instructions
   - Takes ~5 minutes

2. **Update package.json**
   - Replace `YOUR_USERNAME` with your GitHub username
   - Update repository URLs

3. **Test the tokens**
   - Try importing `tokens.json` in a test project
   - Verify colors and spacing work correctly

### Future Enhancements

1. **Add Component Implementations**
   ```
   components/
     ui/
       button.tsx     # React button component
       input.tsx      # Form inputs
       card.tsx       # Card component
   ```

2. **Create Documentation Site**
   - Use GitHub Pages
   - Add Storybook for component showcase
   - Include live examples

3. **Expand Figma Integration**
   - Export design tokens automatically from Figma
   - Add component screenshots
   - Create design-to-code workflow

4. **Build NPM Package**
   - Publish to npm registry
   - Allow `npm install nimbus-design-system`

## Common Tasks

### Updating Design Tokens

1. Edit `tokens/tokens.json`
2. Update `tokens/tokens.css` manually or with a script
3. Update `tokens/tailwind.config.js`
4. Commit and push changes

### Adding a New Component Spec

1. Edit `DESIGN_SYSTEM_SPEC.md`
2. Add component anatomy, states, variants
3. Include accessibility notes
4. Update README if needed

### Creating a Release

```bash
# Tag a new version
git tag -a v1.1 -m "Version 1.1 - Added X feature"
git push origin v1.1

# Create release on GitHub
# Go to Releases → Draft new release
```

## Using with Cursor

Your design system is optimized for Cursor (your AI code editor):

1. **Reference the spec**
   ```
   @DESIGN_SYSTEM_SPEC.md create a button component following Nimbus DS
   ```

2. **Use the tokens**
   ```
   @tokens/tokens.json show me the primary color palette
   ```

3. **Generate components**
   ```
   Create a card component using Nimbus design tokens
   ```

## Using with Figma

Your Figma file: [Nimbus DS on Figma Make](https://www.figma.com/make/PPoBeYqXxSysKlnTuE5nVR/Visualize-Design-System)

- Inspect designs in Dev Mode
- Extract spacing and colors
- Export assets as needed

## Questions?

- **For usage questions:** Check `DESIGN_SYSTEM_SPEC.md`
- **For GitHub help:** See `GITHUB_SETUP.md`
- **For contributing:** Read `CONTRIBUTING.md`
- **For structure:** See `PROJECT_STRUCTURE.md`

## Summary

You have a **complete, professional design system** ready to:
- 📤 Upload to GitHub
- 🎨 Use in Figma
- 💻 Import into React/Next.js projects
- 🎯 Share with your team
- 📦 Publish as an NPM package

**Start with:** `GITHUB_SETUP.md` to get it online! 🚀
