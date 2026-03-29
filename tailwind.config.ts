import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "primary-container": "#bcf537",
        "outline-variant": "#434935",
        "primary-fixed-dim": "#a1d80e",
        "on-primary-fixed-variant": "#384e00",
        "on-surface-variant": "#c3c9af",
        "inverse-surface": "#e5e2e1",
        "surface-tint": "#a1d80e",
        "on-primary": "#253500",
        "on-primary-container": "#506e00",
        "on-surface": "#e5e2e1",
        "on-error": "#690005",
        "surface-container-highest": "#353534",
        "secondary-fixed-dim": "#b3d272",
        "on-primary-fixed": "#141f00",
        "on-error-container": "#ffdad6",
        "secondary-fixed": "#ceee8b",
        "on-secondary": "#253500",
        "inverse-on-surface": "#313030",
        "tertiary-container": "#f0dcf6",
        "tertiary": "#ffffff",
        "surface-container-lowest": "#0e0e0e",
        "surface-container": "#201f1f",
        "surface-container-low": "#1c1b1b",
        "background": "#131313",
        "on-tertiary-fixed-variant": "#504256",
        "secondary": "#b3d272",
        "surface-container-high": "#2a2a2a",
        "on-tertiary-container": "#6f5f75",
        "primary-fixed": "#bcf537",
        "secondary-container": "#3f5801",
        "tertiary-fixed": "#f0dcf6",
        "on-tertiary": "#392c3f",
        "on-secondary-fixed-variant": "#384e00",
        "inverse-primary": "#4b6700",
        "surface": "#131313",
        "on-tertiary-fixed": "#231729",
        "tertiary-fixed-dim": "#d4c0d9",
        "primary": "#ffffff",
        "outline": "#8d937b",
        "surface-bright": "#393939",
        "error-container": "#93000a",
        "on-secondary-container": "#afce6e",
        "on-background": "#e5e2e1",
        "error": "#ffb4ab",
        "on-secondary-fixed": "#141f00",
        "surface-dim": "#131313",
        "surface-variant": "#353534"
      },
      fontFamily: {
        "headline": ["Inter"],
        "body": ["Inter"],
        "label": ["Inter"]
      },
      borderRadius: {
        "DEFAULT": "0.125rem", "lg": "0.25rem", "xl": "0.5rem", "full": "0.75rem"
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'pulse': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        }
      }
    },
  },
  plugins: [],
};

export default config;
