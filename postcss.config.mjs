// Tailwind CSS 4 via PostCSS. Used by the webpack build (`npm run build`), which runs PostCSS in-process.
// Hostinger's web app hosting blocks the loopback connections Turbopack uses for CSS loaders.
const config = {
  plugins: { "@tailwindcss/postcss": {} },
};

export default config;
