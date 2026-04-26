const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();

  const htmlFile = path.join(__dirname, 'product-os-v2.html');
  const pdfFile = path.join(__dirname, 'product-os-v2.pdf');

  await page.goto(`file://${htmlFile}`, { waitUntil: 'networkidle2' });

  await page.pdf({
    path: pdfFile,
    format: 'A4',
    margin: { top: '10mm', right: '10mm', bottom: '10mm', left: '10mm' },
    scale: 1,
    printBackground: true
  });

  await browser.close();
  console.log(`✅ PDF created: ${pdfFile}`);
})();
