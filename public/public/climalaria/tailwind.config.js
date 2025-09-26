/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Blues from your color palette (light theme)
        blue: {
          900: '#0A1172', // Dark navy blue
          800: '#0E1E8B', // Deep blue
          700: '#1330C6', // Royal blue
          600: '#1E56FC', // Bright blue
          500: '#4178F3', // Primary blue
          400: '#6997F2', // Medium blue
          300: '#93C5FD', // Light blue
          200: '#BFDBFE', // Lighter blue
          100: '#E0F2FE', // Pale blue
          50: '#F0F9FF',  // Lightest blue
        },
        // Grayscales from your color palette (dark theme)
        slate: {
          950: '#0A0A0A', // Almost black
          900: '#121212', // Very dark gray
          800: '#202020', // Dark gray
          700: '#2E2E2E', // Medium-dark gray
          600: '#404040', // Medium gray
          500: '#575757', // Gray
          400: '#757575', // Medium-light gray
          300: '#939393', // Light gray
          200: '#BABABA', // Lighter gray
          100: '#E0E0E0', // Very light gray
          50: '#F7F7F7',  // Almost white
        },
        // Light mode specific colors
        primary: {
          DEFAULT: '#4178F3', // Primary blue
          dark: '#1330C6',    // Darker shade
          light: '#93C5FD',   // Lighter shade
        },
        background: {
          DEFAULT: '#ffffff',
          secondary: '#F0F9FF', // Lightest blue
          tertiary: '#E0F2FE', // Pale blue
          accent: '#BFDBFE',   // Lighter blue
        },
        text: {
          DEFAULT: '#0A1172', // Dark navy blue
          secondary: '#404040', // Medium gray
        },
        // Dark mode specific colors
        dark: {
          primary: {
            DEFAULT: '#6997F2', // Medium blue for dark mode
            dark: '#4178F3',    // Primary blue
            light: '#93C5FD',   // Light blue
          },
          background: {
            DEFAULT: '#121212',      // Very dark gray
            secondary: '#202020',    // Dark gray
            tertiary: '#2E2E2E',     // Medium-dark gray
            accent: '#404040',       // Medium gray
          },
          text: {
            DEFAULT: '#F7F7F7',     // Almost white
            secondary: '#BABABA',   // Lighter gray
          }
        }
      },
      backgroundImage: {
        'gradient-blue': 'linear-gradient(to bottom, #0A1172, #1E56FC, #93C5FD)',
        'gradient-slate': 'linear-gradient(to bottom, #0A0A0A, #404040, #BABABA)',
        'wave-pattern': "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 320'%3E%3Cpath fill='%234178F3' fill-opacity='0.1' d='M0,160L48,165.3C96,171,192,181,288,181.3C384,181,480,171,576,149.3C672,128,768,96,864,112C960,128,1056,192,1152,213.3C1248,235,1344,213,1392,202.7L1440,192L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z'%3E%3C/path%3E%3C/svg%3E\")",
      },
      boxShadow: {
        'blue': '0 4px 14px -2px rgba(65, 120, 243, 0.2)',
        'blue-lg': '0 10px 25px -3px rgba(65, 120, 243, 0.3)',
      },
      animation: {
        'gradient-shift': 'gradient-shift 8s ease infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        'gradient-shift': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    }
  },
  plugins: [],
}