/** @type {import('tailwindcss').Config} */
module.exports = {
     content: [
          './src/pages/**/*.{js,jsx}',
          './src/components/**/*.{js,jsx}',
          './src/app/**/*.{js,jsx}',
     ],
     theme: {
          extend: {
               fontFamily: {
                    sans: ['var(--font-poppins)', 'system-ui', 'sans-serif'],
               },
          },
     },
     plugins: [],
}