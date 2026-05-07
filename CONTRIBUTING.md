# Contributing to Nimbus Design System

Thank you for your interest in contributing to Nimbus DS!

## Overview

Nimbus Design System is a capstone project created for Earl's 2026 Capstone. While this is primarily an educational project, thoughtful suggestions and improvements are welcome.

## How to Contribute

### Reporting Issues

If you find a bug or have a suggestion:

1. Check if the issue already exists in the [Issues](https://github.com/yourusername/nimbus-design-system/issues) tab
2. If not, create a new issue with:
   - Clear title and description
   - Steps to reproduce (for bugs)
   - Expected vs. actual behavior
   - Use cases and rationale (for enhancements)

### Suggesting Enhancements

When suggesting new features or changes:

1. **Explain the use case** - Why is this needed?
2. **Reference existing patterns** - How does it fit with current design system?
3. **Consider accessibility** - How does this maintain WCAG 2.2 AA compliance?
4. **Think about scale** - Will this work for enterprise applications?

### Design Token Changes

Changes to design tokens should:

- Maintain consistency with the Google Cloud–inspired aesthetic
- Not break existing component contracts
- Include updates to all token formats (JSON, CSS, Tailwind)
- Document the reasoning for the change

### Component Changes

New components or modifications should:

- Follow the existing component structure
- Include all states (default, hover, active, focus, disabled, loading)
- Meet accessibility requirements
- Provide clear documentation
- Work with the existing token system

## Development Setup

```bash
# Clone the repository
git clone https://github.com/yourusername/nimbus-design-system.git
cd nimbus-design-system

# Install dependencies (if any)
npm install

# Validate tokens
npm run validate
```

## Design Philosophy

When contributing, keep in mind Nimbus DS core principles:

1. **Clarity** - Clear hierarchy and information architecture
2. **Density** - Efficient use of space for enterprise workflows
3. **Consistency** - Predictable patterns and behaviors
4. **Accessibility** - WCAG 2.2 AA throughout
5. **AI-Native** - Optimized for AI-assisted development

## Code of Conduct

- Be respectful and constructive
- Focus on the design system's goals
- Provide helpful feedback
- Acknowledge that this is a learning project

## Questions?

Open an issue with your question, and I'll do my best to respond.

## License

By contributing, you agree that your contributions will be licensed under the same license as the project (MIT).
