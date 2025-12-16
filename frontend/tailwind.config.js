/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg-primary': '#0a0a0a',
        'bg-secondary': '#141414',
        'bg-tertiary': '#1e1e1e',
        'text-primary': '#ffffff',
        'text-secondary': '#a3a3a3',
        'text-tertiary': '#666666',
        'accent-primary': '#3b82f6',
        'accent-secondary': '#8b5cf6',
        'accent-success': '#10b981',
        'accent-warning': '#f59e0b',
        'accent-error': '#ef4444',
        'border-default': '#262626',
        'hover-state': '#2a2a2a',
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'tiny': '0.75rem',
        'small': '0.875rem',
        'normal': '1rem',
        'large': '1.125rem',
      },
      spacing: {
        'xs': '0.25rem',
        'sm': '0.5rem',
        'md': '1rem',
        'lg': '1.5rem',
        'xl': '2rem',
        '2xl': '3rem',
        '3xl': '4rem',
      },
      borderRadius: {
        'small': '0.5rem',
        'medium': '0.75rem',
        'large': '1rem',
      },
      boxShadow: {
        'small': '0 1px 3px rgba(0, 0, 0, 0.5)',
        'medium': '0 4px 6px rgba(0, 0, 0, 0.5)',
        'large': '0 10px 25px rgba(0, 0, 0, 0.6)',
        'glow': '0 0 20px rgba(59, 130, 246, 0.3)',
        'glow-button': '0 4px 14px rgba(59, 130, 246, 0.4)',
      },
    },
  },
  plugins: [],
}
