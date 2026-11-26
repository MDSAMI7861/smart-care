/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#FAF8F3', // Warm ivory
        card: '#FFFFFF',       // Clean white
        primary: {
          DEFAULT: '#3A9D91',  // Primary teal
          dark: '#2A7A70',
          light: '#53B5A9',
          50: '#F0F9F8',
          100: '#D5F0ED',
        },
        sage: {
          DEFAULT: '#A8C7B5',  // Secondary accent sage green
          dark: '#82A892',
          light: '#CBE0D4',
          50: '#F4F8F5',
        },
        navy: {
          DEFAULT: '#263B46',  // Deep warm navy
          light: '#374E5B',
          dark: '#1B2B34',
        },
        charcoal: {
          DEFAULT: '#59666A',  // Soft charcoal
          light: '#7B888D',
          dark: '#3E494C',
        },
        border: '#EAE6DE',     // Light beige border
        triage: {
          red: {
            bg: '#FEE2E2',
            border: '#F87171',
            text: '#991B1B',
            solid: '#EF4444'
          },
          orange: {
            bg: '#FFEDD5',
            border: '#FB923C',
            text: '#9A3412',
            solid: '#F97316'
          },
          yellow: {
            bg: '#FEF3C7',
            border: '#FBBF24',
            text: '#92400E',
            solid: '#F59E0B'
          },
          green: {
            bg: '#D1FAE5',
            border: '#34D399',
            text: '#065F46',
            solid: '#10B981'
          },
          blue: {
            bg: '#E0F2FE',
            border: '#38BDF8',
            text: '#0369A1',
            solid: '#0EA5E9'
          }
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 2px 10px rgba(38, 59, 70, 0.05)',
        'soft-md': '0 4px 20px rgba(38, 59, 70, 0.08)',
        'soft-lg': '0 10px 30px rgba(38, 59, 70, 0.12)',
      }
    },
  },
  plugins: [],
}
