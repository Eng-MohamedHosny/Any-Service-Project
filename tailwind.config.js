/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Brand colors
        brand: {
          DEFAULT: '#156e57',
          dark: '#115745',
          light: '#16705a',
        },
        // Emerald / success green (used extensively as #059669)
        emerald: {
          DEFAULT: '#059669',
          dark: '#047857',
        },
        // Surface colors
        surface: {
          DEFAULT: '#ffffff',
          secondary: '#f5f6f6',
          tertiary: '#fafafa',
        },
        // Border colors
        border: {
          DEFAULT: '#eef0f2',
          hover: '#cbd5e1',
        },
        // Text colors
        text: {
          primary: '#1e293b',
          secondary: '#64748b',
          muted: '#8e9093',
          dark: '#1a1d1f',
          slate: '#475569',
        },
        // Footer dark
        footer: {
          bg: '#1a1d1f',
          accent: '#55e8a5',
          link: '#cbd5e1',
          subtle: '#94a3b8',
        },
        // Misc palette colors used across components
        slate: {
          50: '#f8fafc',
          100: '#f1f5f9',
          200: '#e2e8f0',
          300: '#cbd5e1',
          400: '#94a3b8',
          500: '#64748b',
          600: '#475569',
          700: '#334155',
          800: '#1e293b',
          900: '#0f172a',
        },
      },
      fontFamily: {
        suisse: ['"Suisse Intl"', '"IBM Plex Sans Arabic"', 'sans-serif'],
        ibm: ['"IBM Plex Sans Arabic"', 'sans-serif'],
      },
      borderRadius: {
        sm: '0.8rem',
        md: '1.2rem',
        lg: '1.6rem',
        xl: '2rem',
        '2xl': '2.4rem',
        '3xl': '3.2rem',
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '30': '7.5rem',
      },
      boxShadow: {
        sm: '0 4px 12px rgba(0, 0, 0, 0.05)',
        md: '0 8px 24px rgba(0, 0, 0, 0.08)',
        lg: '0 10px 40px rgba(0, 0, 0, 0.08)',
        xl: '0 12px 32px rgba(0, 0, 0, 0.06)',
        card: '0 4px 20px rgba(0, 0, 0, 0.03)',
      },
      transitionDuration: {
        '250': '250ms',
      },
      zIndex: {
        dropdown: '1000',
        sticky: '1020',
        fixed: '1030',
        'modal-backdrop': '1040',
        modal: '1050',
        popover: '1060',
        tooltip: '1070',
        chatbot: '10000',
      },
      keyframes: {
        floatDown: {
          '0%': { opacity: '0', transform: 'translateY(-150%)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideDown: {
          from: { opacity: '0', transform: 'translateY(-1rem)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          from: { opacity: '0', transform: 'translateY(10px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        typing: {
          '0%, 80%, 100%': { transform: 'scale(0)' },
          '40%': { transform: 'scale(1)' },
        },
        zigzagMove: {
          '0%': { backgroundPosition: '0 100%' },
          '100%': { backgroundPosition: '-40px 100%' },
        },
      },
      animation: {
        floatDown: 'floatDown 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        slideDown: 'slideDown 0.25s ease-out forwards',
        fadeIn: 'fadeIn 0.3s ease forwards',
        typing: 'typing 1.4s infinite ease-in-out both',
        zigzag: 'zigzagMove 3s linear infinite',
      },
    },
  },
  plugins: [],
}
