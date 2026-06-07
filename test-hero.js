const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ 
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  const page = await browser.newPage();

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('http://localhost:5173', { waitUntil: 'networkidle', timeout: 10000 });

  await page.screenshot({ path: '/tmp/hero-section.png', fullPage: true });

  const title = await page.textContent('h1');
  console.log('✓ Page loaded successfully');
  console.log('✓ H1 text:', title);

  const eyebrow = await page.textContent('text=AI-POWERED TASK BOARD');
  console.log('✓ Eyebrow badge:', eyebrow);

  const buttons = await page.locator('button').count();
  console.log('✓ Number of buttons:', buttons);

  const primaryButton = await page.textContent('button >> text=Create Board in 10s');
  console.log('✓ Primary CTA:', primaryButton);

  const secondaryButton = await page.textContent('button >> text=See How It Works');
  console.log('✓ Secondary CTA:', secondaryButton);
  
  console.log('✓ Screenshot saved to /tmp/hero-section.png');

  await browser.close();
})();
