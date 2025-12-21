import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // Material 3 Color System
      colors: {
        // Primary colors
        'm3-primary': 'var(--m3-primary)',
        'm3-on-primary': 'var(--m3-on-primary)',
        'm3-primary-container': 'var(--m3-primary-container)',
        'm3-on-primary-container': 'var(--m3-on-primary-container)',
        
        // Secondary colors
        'm3-secondary': 'var(--m3-secondary)',
        'm3-on-secondary': 'var(--m3-on-secondary)',
        'm3-secondary-container': 'var(--m3-secondary-container)',
        'm3-on-secondary-container': 'var(--m3-on-secondary-container)',
        
        // Tertiary colors
        'm3-tertiary': 'var(--m3-tertiary)',
        'm3-on-tertiary': 'var(--m3-on-tertiary)',
        'm3-tertiary-container': 'var(--m3-tertiary-container)',
        'm3-on-tertiary-container': 'var(--m3-on-tertiary-container)',
        
        // Error colors
        'm3-error': 'var(--m3-error)',
        'm3-on-error': 'var(--m3-on-error)',
        'm3-error-container': 'var(--m3-error-container)',
        'm3-on-error-container': 'var(--m3-on-error-container)',
        
        // Surface colors
        'm3-surface': 'var(--m3-surface)',
        'm3-on-surface': 'var(--m3-on-surface)',
        'm3-surface-variant': 'var(--m3-surface-variant)',
        'm3-on-surface-variant': 'var(--m3-on-surface-variant)',
        'm3-surface-container': 'var(--m3-surface-container)',
        'm3-surface-container-high': 'var(--m3-surface-container-high)',
        'm3-surface-container-highest': 'var(--m3-surface-container-highest)',
        
        // Background
        'm3-background': 'var(--m3-background)',
        'm3-on-background': 'var(--m3-on-background)',
        
        // Outline
        'm3-outline': 'var(--m3-outline)',
        'm3-outline-variant': 'var(--m3-outline-variant)',
      },
      
      // Material 3 Border Radius (Shape System)
      borderRadius: {
        'm3-none': '0px',
        'm3-xs': '4px',
        'm3-sm': '8px',
        'm3-md': '12px',
        'm3-lg': '16px',
        'm3-xl': '20px',
        'm3-2xl': '28px',
        'm3-full': '9999px',
      },
      
      // Material 3 Shadows (Elevation)
      boxShadow: {
        'm3-1': '0px 1px 2px 0px rgba(0, 0, 0, 0.3), 0px 1px 3px 1px rgba(0, 0, 0, 0.15)',
        'm3-2': '0px 1px 2px 0px rgba(0, 0, 0, 0.3), 0px 2px 6px 2px rgba(0, 0, 0, 0.15)',
        'm3-3': '0px 4px 8px 3px rgba(0, 0, 0, 0.15), 0px 1px 3px 0px rgba(0, 0, 0, 0.3)',
        'm3-4': '0px 6px 10px 4px rgba(0, 0, 0, 0.15), 0px 2px 3px 0px rgba(0, 0, 0, 0.3)',
        'm3-5': '0px 8px 12px 6px rgba(0, 0, 0, 0.15), 0px 4px 4px 0px rgba(0, 0, 0, 0.3)',
      },
      
      // Material 3 Typography Scale
      fontSize: {
        'm3-display-large': ['57px', { lineHeight: '64px', letterSpacing: '-0.25px' }],
        'm3-display-medium': ['45px', { lineHeight: '52px' }],
        'm3-display-small': ['36px', { lineHeight: '44px' }],
        'm3-headline-large': ['32px', { lineHeight: '40px' }],
        'm3-headline-medium': ['28px', { lineHeight: '36px' }],
        'm3-headline-small': ['24px', { lineHeight: '32px' }],
        'm3-title-large': ['22px', { lineHeight: '28px' }],
        'm3-title-medium': ['16px', { lineHeight: '24px', letterSpacing: '0.15px' }],
        'm3-title-small': ['14px', { lineHeight: '20px', letterSpacing: '0.1px' }],
        'm3-body-large': ['16px', { lineHeight: '24px', letterSpacing: '0.5px' }],
        'm3-body-medium': ['14px', { lineHeight: '20px', letterSpacing: '0.25px' }],
        'm3-body-small': ['12px', { lineHeight: '16px', letterSpacing: '0.4px' }],
        'm3-label-large': ['14px', { lineHeight: '20px', letterSpacing: '0.1px', fontWeight: '500' }],
        'm3-label-medium': ['12px', { lineHeight: '16px', letterSpacing: '0.5px', fontWeight: '500' }],
        'm3-label-small': ['11px', { lineHeight: '16px', letterSpacing: '0.5px', fontWeight: '500' }],
      },
      
      // Animation durations (Material Motion)
      transitionDuration: {
        'm3-short1': '50ms',
        'm3-short2': '100ms',
        'm3-short3': '150ms',
        'm3-short4': '200ms',
        'm3-medium1': '250ms',
        'm3-medium2': '300ms',
        'm3-medium3': '350ms',
        'm3-medium4': '400ms',
        'm3-long1': '450ms',
        'm3-long2': '500ms',
        'm3-long3': '550ms',
        'm3-long4': '600ms',
      },
      
      // Material 3 easing curves
      transitionTimingFunction: {
        'm3-standard': 'cubic-bezier(0.2, 0.0, 0, 1.0)',
        'm3-emphasized': 'cubic-bezier(0.2, 0.0, 0, 1.0)',
        'm3-emphasized-decelerate': 'cubic-bezier(0.05, 0.7, 0.1, 1.0)',
        'm3-emphasized-accelerate': 'cubic-bezier(0.3, 0.0, 0.8, 0.15)',
      },
    },
  },
  plugins: [],
};

export default config
