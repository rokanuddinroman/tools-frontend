// tailwind.config.js or tailwind.config.ts
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    // ...other paths
  ],
  theme: {
    extend: {},
  },
  plugins: [
    require('tw-animate-css'), // <--- Ensure this line is present
    // ...other plugins
  ],
};
