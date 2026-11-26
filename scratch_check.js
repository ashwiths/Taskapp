
const puppeteer = require('puppeteer');

(async () => {
  try {
    const browser = await puppeteer.launch({ headless: 'new' });
    const page = await browser.newPage();
    page.on('console', msg => console.log('PAGE LOG:', msg.text()));
    page.on('pageerror', err => console.log('PAGE ERROR:', err.toString()));
    await page.goto('http://localhost:5173', { waitUntil: 'networkidle0' });
    console.log('Page title:', await page.title());
    await browser.close();
  } catch (e) {
    console.log('Error launching puppeteer:', e.message);
  }
})();
