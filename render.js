// Render poster.html to a print-ready PDF at exactly 1210 x 910 mm (landscape).
// Usage:  npm install playwright && npx playwright install chromium && node render.js
const path = require('path');
const { chromium } = require('playwright');

(async () => {
  const dir = __dirname;
  const out = path.join(dir, 'ICML2026_poster_open_source_public_AI.pdf');
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('file://' + path.join(dir, 'poster.html'), { waitUntil: 'networkidle' });
  await page.pdf({
    path: out,
    width: '1210mm',
    height: '910mm',
    printBackground: true,
    margin: { top: '0', right: '0', bottom: '0', left: '0' },
    preferCSSPageSize: true,
  });
  await browser.close();
  console.log('Rendered ' + out);
})();
