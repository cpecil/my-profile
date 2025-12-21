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
      colors: {
        'm3-primary': '#6750A4',
        'm3-on-primary': '#FFFFFF',
        'm3-primary-container': '#EADDFF',
        'm3-on-primary-container': '#21005D',
        
        'm3-secondary': '#625B71',
        'm3-on-secondary': '#FFFFFF',
        'm3-secondary-container': '#E8DEF8',
        'm3-on-secondary-container': '#1D192B',
        
        'm3-tertiary': '#7D5260',
        'm3-on-tertiary': '#FFFFFF',
        'm3-tertiary-container': '#FFD8E4',
        'm3-on-tertiary-container': '#31111D',
        
        'm3-error': '#B3261E',
        'm3-on-error': '#FFFFFF',
        'm3-error-container': '#F9DEDC',
        'm3-on-error-container': '#410E0B',
        
        'm3-surface': '#FFFBFE',
        'm3-on-surface': '#1C1B1F',
        'm3-surface-variant': '#E7E0EC',
        'm3-on-surface-variant': '#49454F',
        'm3-surface-container': '#F3EDF7',
        'm3-surface-container-high': '#ECE6F0',
        'm3-surface-container-highest': '#E6E0E9',
        
        'm3-background': '#FFFBFE',
        'm3-on-background': '#1C1B1F',
        
        'm3-outline': '#79747E',
        'm3-outline-variant': '#CAC4D0',
      },
      
      borderRadius: {
        'm3-xs': '4px',
        'm3-sm': '8px',
        'm3-md': '12px',
        'm3-lg': '16px',
        'm3-xl': '20px',
        'm3-2xl': '28px',
        'm3-full': '9999px',
      },
      
      boxShadow: {
        'm3-1': '0px 1px 2px 0px rgba(0, 0, 0, 0.3), 0px 1px 3px 1px rgba(0, 0, 0, 0.15)',
        'm3-2': '0px 1px 2px 0px rgba(0, 0, 0, 0.3), 0px 2px 6px 2px rgba(0, 0, 0, 0.15)',
        'm3-3': '0px 4px 8px 3px rgba(0, 0, 0, 0.15), 0px 1px 3px 0px rgba(0, 0, 0, 0.3)',
      },
    },
  },
  plugins: [],
};

export default config;
