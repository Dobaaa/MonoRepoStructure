const { createGlobPatternsForDependencies } = require('@nx/react/tailwind');
const { join } = require('path');

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    // كل ملفات الريأكت في التطبيقات (client + admin-panel)
    join(__dirname, 'apps/client/src/**/*.{js,jsx,ts,tsx,html}'),
    join(__dirname, 'apps/admin-panel/src/**/*.{js,jsx,ts,tsx,html}'),
    join(__dirname, 'apps/client/index.html'),
    join(__dirname, 'apps/admin-panel/index.html'),
    // أنماط المكتبات المشتركة في Nx
    ...createGlobPatternsForDependencies(__dirname),
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};


