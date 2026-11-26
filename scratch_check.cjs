
const puppeteer = require('puppeteer');

(async () => {
  try {
    const browser = await puppeteer.launch({ headless: 'new' });
    const page = await browser.newPage();
    page.on('console', msg => console.log('PAGE LOG:', msg.text()));
    page.on('pageerror', err => console.log('PAGE ERROR:', err.toString()));
    await page.goto('http://localhost:5173', { waitUntil: 'networkidle0' });
    console.log('Page title:', await page.title());
    
    // Click Create New Web App
    console.log('Attempting to click Create New Web App button...');
    await page.evaluate(() => {
      const btn = Array.from(document.querySelectorAll('button')).find(b => b.textContent && b.textContent.includes('Create New Web App'));
      if (btn) {
        btn.click();
        console.log('Clicked button in page');
      } else {
        console.log('Button not found');
      }
    });

    await new Promise(r => setTimeout(r, 2000));
    console.log('Done waiting 2s');
    await browser.close();
  } catch (e) {
    console.log('Error launching puppeteer:', e.message);
  }
})();
