const { resolve } = require('path');

// بنستخدم ملف Tailwind مشترك في جذر المونوريبو
// بحيث كل التطبيقات (client, admin-panel, …) تشترك في نفس الإعدادات.
module.exports = {
  plugins: {
    tailwindcss: {
      config: resolve(__dirname, '../../tailwind.config.js'),
    },
    autoprefixer: {},
  },
};


