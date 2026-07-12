/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Paleta calmada: verde salvia (crecimiento/calma) + azul pizarra (tranquilidad) + ambar (semillas)
        sage: {
          50: '#F3F7F3',
          100: '#E4EEE6',
          200: '#C6DBCB',
          300: '#9FC2A8',
          400: '#71A17E',
          500: '#4F7965',
          600: '#3E6252',
          700: '#324F42',
          800: '#293F36',
          900: '#22332C'
        },
        slateblue: {
          50: '#F1F5F9',
          100: '#E1EAF2',
          200: '#C3D6E6',
          300: '#9BB9D2',
          400: '#729ABB',
          500: '#5B7FA6',
          600: '#496586',
          700: '#3B516C',
          800: '#304257',
          900: '#283749'
        },
        seed: {
          50: '#FBF6E9',
          100: '#F5E9C4',
          300: '#E7C978',
          500: '#D4A144',
          600: '#B58330',
          700: '#8F6626'
        },
        ink: '#263129'
      },
      fontFamily: {
        display: ['"Quicksand"', 'sans-serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif']
      },
      borderRadius: {
        xl2: '1.25rem',
        xl3: '1.75rem'
      },
      boxShadow: {
        soft: '0 8px 30px -12px rgba(41, 63, 54, 0.18)'
      }
    }
  },
  plugins: []
}
