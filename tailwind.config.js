/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./App.{js,ts,tsx}', './components/**/*.{js,ts,tsx}'],

  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        // Primary Brand Colors
        'femora-primary': {
          50: '#FDF2FF',
          100: '#FAE8FF',
          200: '#F5D0FE',
          300: '#F0ABFC',
          400: '#E879F9',
          500: '#D946EF',
          600: '#C026D3',
          700: '#A21CAF',
          800: '#86198F',
          900: '#701A75',
        },
        
        // Secondary Brand Colors
        'femora-secondary': {
          50: '#F5F3FF',
          100: '#EDE9FE',
          200: '#DDD6FE',
          300: '#C4B5FD',
          400: '#A78BFA',
          500: '#8B5CF6',
          600: '#7C3AED',
          700: '#6D28D9',
          800: '#5B21B6',
          900: '#4C1D95',
        },
        
        // Accent Colors
        'femora-accent': {
          50: '#FEF7FF',
          100: '#FDEFFF',
          200: '#FBD5FF',
          300: '#F7BAFF',
          400: '#F2A6FF',
          500: '#E7B8FF',
          600: '#D2AAF7',
          700: '#B794F4',
          800: '#9F7AEA',
          900: '#805AD5',
        },
        
        // Pink Variants
        'femora-pink': {
          50: '#FDF2F8',
          100: '#FCE7F3',
          200: '#FBCFE8',
          300: '#F9A8D4',
          400: '#F472B6',
          500: '#FF9DF1',
          600: '#EC4899',
          700: '#DB2777',
          800: '#BE185D',
          900: '#9D174D',
        },
        
        // Teal Variants
        'femora-teal': {
          50: '#F0FDFA',
          100: '#CCFBF1',
          200: '#99F6E4',
          300: '#5EEAD4',
          400: '#2DD4BF',
          500: '#14B8A6',
          600: '#0D9488',
          700: '#0F766E',
          800: '#115E59',
          900: '#134E4A',
        },
        
        // Background Colors
        'femora-bg': {
          primary: '#FFFFFF',
          secondary: '#F9F8F2',
          tertiary: '#F5F5F5',
        },
        
        // Text Colors
        'femora-text': {
          primary: '#171717',
          secondary: '#525252',
          tertiary: '#737373',
          inverse: '#FFFFFF',
          accent: '#FF9DF1',
        },
        
        // Status Colors
        'femora-status': {
          success: '#10B981',
          warning: '#F59E0B',
          error: '#EF4444',
          info: '#3B82F6',
        },
        
        // Border Colors
        'femora-border': {
          light: '#E5E5E5',
          medium: '#D4D4D4',
          dark: '#A3A3A3',
          accent: '#D2AAF7',
        },
        
        // Legacy color mappings for backward compatibility
        'femora-light-pink': '#E7B8FF',
        'femora-purple': '#D2AAF7',
      },
      
      // Custom spacing for consistent UI
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      
      // Custom border radius
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      
      // Custom shadows
      boxShadow: {
        'femora': '0 4px 6px -1px rgba(210, 170, 247, 0.25), 0 2px 4px -1px rgba(210, 170, 247, 0.1)',
        'femora-lg': '0 10px 15px -3px rgba(210, 170, 247, 0.25), 0 4px 6px -2px rgba(210, 170, 247, 0.1)',
        'femora-xl': '0 20px 25px -5px rgba(210, 170, 247, 0.25), 0 10px 10px -5px rgba(210, 170, 247, 0.1)',
      },
    },
  },
  plugins: [],
};
