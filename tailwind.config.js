/**
 * Nimbus Design System - Tailwind Configuration
 * Version: 1.0
 * 
 * Import this into your Tailwind config:
 * import nimbusTheme from './tokens/tailwind.config.js';
 */

/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
      colors: {
        // Primary
        primary: {
          DEFAULT: '#1A73E8',
          hover: '#1666CC',
          active: '#0F4FA8',
        },
        // Secondary
        secondary: {
          DEFAULT: '#5F6368',
          hover: '#4A4D52',
          active: '#3C3F43',
        },
        // Semantic
        success: '#1E8E3E',
        warning: '#F9AB00',
        error: '#D93025',
        info: '#0288D1',
        // Surface
        surface: {
          DEFAULT: '#FFFFFF',
          subtle: '#F8F9FA',
          elevated: '#FFFFFF',
        },
        // Border
        border: '#E0E3E7',
        // Text
        text: {
          primary: '#202124',
          secondary: '#5F6368',
          disabled: '#9AA0A6',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display-l': ['48px', { lineHeight: '56px', fontWeight: '700' }],
        'display-m': ['36px', { lineHeight: '44px', fontWeight: '600' }],
        'headline-l': ['28px', { lineHeight: '36px', fontWeight: '600' }],
        'headline-m': ['24px', { lineHeight: '32px', fontWeight: '600' }],
        'title-l': ['20px', { lineHeight: '28px', fontWeight: '600' }],
        'title-m': ['18px', { lineHeight: '26px', fontWeight: '600' }],
        'body-l': ['16px', { lineHeight: '24px', fontWeight: '400' }],
        'body-m': ['14px', { lineHeight: '20px', fontWeight: '400' }],
        'label': ['12px', { lineHeight: '16px', fontWeight: '500' }],
      },
      spacing: {
        1: '4px',
        2: '8px',
        3: '12px',
        4: '16px',
        5: '20px',
        6: '24px',
        8: '32px',
        10: '40px',
        12: '48px',
        16: '64px',
      },
      borderRadius: {
        sm: '4px',
        md: '6px',
        lg: '8px',
        xl: '12px',
      },
      boxShadow: {
        sm: '0 1px 2px rgba(0, 0, 0, 0.06)',
        md: '0 2px 4px rgba(0, 0, 0, 0.08)',
        lg: '0 4px 12px rgba(0, 0, 0, 0.10)',
      },
      transitionDuration: {
        fast: '120ms',
        medium: '180ms',
        slow: '240ms',
      },
      transitionTimingFunction: {
        fast: 'ease-out',
        medium: 'ease',
        slow: 'ease-in-out',
      },
      // Component-specific utilities
      minWidth: {
        button: '96px',
      },
      height: {
        button: '36px',
        topbar: '56px',
        'table-row': '40px',
        'table-header': '48px',
      },
      width: {
        sidebar: '240px',
        toc: '200px',
      },
      maxWidth: {
        'content': '760px',
      },
    },
  },
  plugins: [
    // Add any Tailwind plugins you need
    // require('@tailwindcss/forms'),
    // require('@tailwindcss/typography'),
  ],
};
