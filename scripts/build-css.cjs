// Build static Tailwind styles using the same v3.4.17 release and per-page
// theme configurations previously passed to the runtime CDN.
const { execFileSync } = require('node:child_process');
const { resolve } = require('node:path');
const { writeFileSync } = require('node:fs');

const root = resolve(__dirname, '..');
const groups = {
  main: ['index.html', 'academy.html', 'booking.html', 'listings.html', 'property.html', 'request.html'],
  brochure: ['brochure.html'],
  legal: ['privacy.html', 'terms.html'],
};
const input = resolve(__dirname, 'tailwind-input.css');
const cli = require.resolve('tailwindcss/lib/cli.js');
for (const [group, pages] of Object.entries(groups)) {
  // HTML includes inline scripts; shared.js includes dynamically inserted
  // navigation, banners and toast. Keep those utilities in the compiled CSS.
  const config = require('./tailwind-' + group + '.json');
  config.content = [...pages, 'assets/js/shared.js'];
  const temp = resolve(__dirname, '.tailwind-' + group + '.generated.cjs');
  writeFileSync(temp, 'module.exports = ' + JSON.stringify(config) + ';\n');
  try {
    execFileSync(process.execPath, [cli, '-i', input, '-c', temp, '-o', 'assets/css/tailwind-' + group + '.css'], { cwd: root, stdio: 'inherit' });
  } finally {
    require('node:fs').unlinkSync(temp);
  }
}
