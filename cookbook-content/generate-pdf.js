const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs');

async function generatePDF() {
  console.log('Launching browser...');
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();

  const htmlPath = path.join(__dirname, 'cookbook.html');
  const pdfPath = path.join(__dirname, '..', 'public', 'downloads', 'claude-code-cookbook.pdf');

  // Ensure downloads directory exists
  const downloadsDir = path.dirname(pdfPath);
  if (!fs.existsSync(downloadsDir)) {
    fs.mkdirSync(downloadsDir, { recursive: true });
  }

  console.log('Loading HTML...');
  await page.goto(`file://${htmlPath}`, {
    waitUntil: 'networkidle0',
    timeout: 60000
  });

  // Wait for fonts to load
  await page.evaluateHandle('document.fonts.ready');

  console.log('Generating PDF...');
  await page.pdf({
    path: pdfPath,
    format: 'A4',
    printBackground: true,
    margin: {
      top: '0',
      right: '0',
      bottom: '0',
      left: '0'
    },
    displayHeaderFooter: false
  });

  await browser.close();

  const stats = fs.statSync(pdfPath);
  const fileSizeInMB = (stats.size / (1024 * 1024)).toFixed(2);

  console.log(`\nPDF generated successfully!`);
  console.log(`Location: ${pdfPath}`);
  console.log(`Size: ${fileSizeInMB} MB`);
}

generatePDF().catch(console.error);
