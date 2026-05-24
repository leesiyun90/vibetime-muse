// VibeTime Muse — PDF 생성 스크립트
// 슬라이드 = 1600x900 (16:9) · 17장

const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs');

const URL = process.env.TARGET_URL || 'http://localhost:3000/?print=1';
const OUTPUT = path.resolve(__dirname, '../dist-pdf/vibetime-muse.pdf');

(async () => {
  // ensure output dir
  fs.mkdirSync(path.dirname(OUTPUT), { recursive: true });

  const browser = await puppeteer.launch({
    headless: 'new',
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-dev-shm-usage',
      '--font-render-hinting=none',
    ],
  });

  try {
    const page = await browser.newPage();

    page.on('console', msg => console.log('  [page]', msg.type(), msg.text().slice(0, 200)));
    page.on('pageerror', err => console.log('  [page-err]', err.message));
    page.on('requestfailed', req => console.log('  [req-fail]', req.url(), req.failure()?.errorText));

    // Viewport matches slide size
    await page.setViewport({ width: 1600, height: 900, deviceScaleFactor: 2 });

    console.log('[pdf] navigating to', URL);
    const resp = await page.goto(URL, { waitUntil: 'domcontentloaded', timeout: 60000 });
    console.log('[pdf] page response status:', resp && resp.status());

    // Wait for last slide to be present
    await page.waitForSelector('.slide[data-index="16"]', { timeout: 30000 });

    // Wait for images to actually load
    await page.evaluate(async () => {
      const imgs = Array.from(document.images);
      await Promise.all(imgs.map(img => {
        if (img.complete && img.naturalHeight !== 0) return Promise.resolve();
        return new Promise((resolve) => {
          img.addEventListener('load', resolve, { once: true });
          img.addEventListener('error', resolve, { once: true });
          // safety timeout
          setTimeout(resolve, 8000);
        });
      }));
    });

    // Wait for webfonts to load
    await page.evaluate(async () => {
      if (document.fonts && document.fonts.ready) {
        await document.fonts.ready;
      }
    });

    // Additional safety wait for layout
    await new Promise(r => setTimeout(r, 2500));

    console.log('[pdf] generating PDF...');
    await page.pdf({
      path: OUTPUT,
      width: '1600px',
      height: '900px',
      printBackground: true,
      preferCSSPageSize: false,
      margin: { top: 0, right: 0, bottom: 0, left: 0 },
      pageRanges: '',
      displayHeaderFooter: false,
    });

    const stat = fs.statSync(OUTPUT);
    console.log(`[pdf] done → ${OUTPUT} (${(stat.size / 1024).toFixed(1)} KB)`);
  } finally {
    await browser.close();
  }
})().catch(err => {
  console.error('[pdf] error:', err);
  process.exit(1);
});
