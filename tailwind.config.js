/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/sections/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "20px",
        lg: "80px",
      },
      // screens: {
      //   sm: "475px",
      //   md: "768px",
      //   lg: "1024px",
      //   xl: "1276px",
      // },
    },
    // screens: {
    //   sm: "475px",
    //   md: "768px",
    //   lg: "1024px",
    //   xl:"1276px",
    // },
    extend: {},
  },
  plugins: [],
};
