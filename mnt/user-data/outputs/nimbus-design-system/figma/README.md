# Figma Resources

## Main Design File

**Nimbus Design System** on Figma Make

🔗 [View in Figma Make](https://www.figma.com/make/PPoBeYqXxSysKlnTuE5nVR/Visualize-Design-System)

## What's Included

The Figma file contains:

- **Complete Component Library** - All components with variants and states
- **Design Tokens** - Visual representation of colors, typography, spacing
- **Layout Templates** - Docs, Console, and AI-Native layout patterns
- **Icon Library** - Material Symbols integration
- **Documentation** - Usage guidelines and specifications

## Using the Figma File

### For Designers

1. Open the Figma file using the link above
2. Duplicate the file to your own Figma account
3. Use components by dragging them from the Assets panel
4. Customize using the defined variables and styles

### For Developers

1. Inspect designs using Figma's Dev Mode
2. Extract design tokens from the variables panel
3. Export assets as SVG or PNG as needed
4. Use Code Connect (if configured) to link to React components

## Syncing with Code

The design tokens in this repository are manually synced from Figma. To update:

1. Export variables from Figma (JSON format)
2. Update `tokens/tokens.json`
3. Run token generation scripts to update CSS and Tailwind configs

## Component Specifications

For detailed component specs, see:
- [Component Documentation](../docs/components.md)
- [Design System Spec](../DESIGN_SYSTEM_SPEC.md)

## Material Symbols

Icons are sourced from Google's Material Symbols:
- **Default Style:** Outlined
- **Download:** [fonts.google.com/icons](https://fonts.google.com/icons)
- **Usage:** See [Iconography section](../DESIGN_SYSTEM_SPEC.md#17-iconography)

## Contributing to Designs

If you'd like to suggest design changes:

1. Create a branch or duplicate page in Figma
2. Document your changes
3. Open an issue in the GitHub repository with screenshots
4. Reference the Figma file and specific frames

## Questions?

For questions about the Figma file or design system, open an issue on GitHub.
