import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
import { chromium } from '@playwright/test';

const root = resolve('out');
const routes = ['/', '/products/', '/solutions/', '/services/', '/insights/', '/company/', '/contact/', '/tag/', '/aegis-os/', '/infrastructure-intelligence/', '/ai-trust-fabric/'];
const mime = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.txt': 'text/plain', '.xml': 'application/xml', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
const server = createServer(async (req, res) => {
  try {
    const path = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    let file = resolve(root, '.' + path);
    if (file !== root && !file.startsWith(root + sep)) throw new Error('Invalid path');
    if ((await stat(file)).isDirectory()) {
      if (!path.endsWith('/')) { res.writeHead(301, { Location: path + '/' }); res.end(); return; }
      file = resolve(file, 'index.html');
    }
    res.writeHead(200, { 'Content-Type': file.endsWith('opengraph-image') ? 'image/png' : mime[extname(file)] || 'application/octet-stream' });
    res.end(await readFile(file));
  } catch {
    res.writeHead(404, { 'Content-Type': 'text/html' });
    res.end(await readFile(resolve(root, '404.html')));
  }
});
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
const origin = `http://127.0.0.1:${server.address().port}`;

async function checkAnalytics(browser) {
  const productionOrigin = 'https://tesseracton.com';
  const page = await browser.newPage();
  const pageViews = () => page.evaluate(() => (window.dataLayer || [])
    .filter(command => command[0] === 'event' && command[1] === 'page_view')
    .map(command => command[2].page_location));
  const waitForViews = count => page.waitForFunction(count => (window.dataLayer || [])
    .filter(command => command[0] === 'event' && command[1] === 'page_view').length === count, count);
  let tagRequests = 0;
  let clarityRequests = 0;
  try {
    await page.route(productionOrigin + '/**', async route => {
      const localUrl = route.request().url().replace(productionOrigin, origin);
      await route.fulfill({ response: await route.fetch({ url: localUrl }) });
    });
    await page.route('https://www.googletagmanager.com/gtag/js?id=G-PHM2NY375K', async route => {
      tagRequests++;
      await route.fulfill({ contentType: 'text/javascript', body: '/* GA4 test stub */' });
    });
    await page.route('https://www.clarity.ms/tag/znen3s3nof', async route => {
      clarityRequests++;
      await route.fulfill({ contentType: 'text/javascript', body: '/* Clarity test stub */' });
    });
    await page.goto(productionOrigin + '/?private=test');
    await page.evaluate(() => localStorage.setItem('tesseracton.analytics-consent.v1', 'accepted'));
    await page.reload();
    await page.getByRole('button', { name: 'Accept analytics' }).waitFor();
    assert.equal(clarityRequests, 0);
    await page.getByRole('button', { name: 'Reject analytics' }).click();
    await page.reload();
    await page.getByRole('button', { name: 'Cookie settings' }).waitFor();
    assert.equal(await page.getByRole('button', { name: 'Accept analytics' }).count(), 0);
    assert.equal(tagRequests, 0);
    assert.equal(clarityRequests, 0);

    await page.getByRole('button', { name: 'Cookie settings' }).click();
    await page.getByRole('button', { name: 'Accept analytics' }).click();
    await waitForViews(1);
    await page.waitForFunction(() => window.clarity?.q?.length === 1);
    assert.deepEqual(await page.evaluate(() => Array.from(window.clarity.q[0])), [
      'consentv2', { ad_Storage: 'denied', analytics_Storage: 'granted' },
    ]);
    await page.getByRole('link', { name: 'Request a Briefing', exact: true }).click();
    await page.waitForURL('**/contact/#inquiry-form');
    await waitForViews(2);
    await page.locator('#inquiry-form[data-clarity-mask="true"] form').waitFor();
    await page.goBack();
    await waitForViews(3);
    await page.getByRole('button', { name: 'Request a Pilot', exact: true }).click();
    await page.getByRole('dialog').locator('[data-clarity-mask="true"] form').waitFor();
    await page.getByRole('button', { name: 'Close pilot dialog' }).click();
    assert.deepEqual(await pageViews(), [productionOrigin + '/', productionOrigin + '/contact/', productionOrigin + '/']);
    assert.equal(tagRequests, 1);
    assert.equal(clarityRequests, 1);
    assert.equal(await page.evaluate(() => Array.from(window.dataLayer.find(command => command[0] === 'config'))[2].send_page_view), false);

    await page.context().addCookies(['_ga', '_ga_PHM2NY375K', '_clck', '_clsk'].map(name => ({
      name, value: 'test', domain: '.tesseracton.com', path: '/',
    })));
    await page.getByRole('button', { name: 'Cookie settings' }).click();
    await Promise.all([
      page.waitForEvent('framenavigated', frame => frame === page.mainFrame()),
      page.getByRole('button', { name: 'Reject analytics' }).click(),
    ]);
    await page.getByRole('button', { name: 'Cookie settings' }).waitFor();
    assert.equal(await page.evaluate(() => window['ga-disable-G-PHM2NY375K']), true);
    assert.deepEqual(await page.context().cookies(productionOrigin), []);
    await page.locator('.portfolio-hero').getByRole('link', { name: 'Explore Platform' }).click();
    await page.waitForURL('**/products/');
    assert.equal((await pageViews()).length, 0);
    await page.reload();
    await page.getByRole('button', { name: 'Cookie settings' }).waitFor();
    assert.equal(tagRequests, 1);
    assert.equal(clarityRequests, 1);
  } finally {
    await page.unrouteAll({ behavior: 'wait' });
    await page.close();
  }
}

let browser;
try {
  assert.equal((await readFile(resolve(root, 'CNAME'), 'utf8')).trim(), 'tesseracton.com');
  await stat(resolve(root, '.nojekyll'));
  browser = await chromium.launch();
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('response', response => {
    if (response.url().startsWith(origin) && response.status() >= 400 && !response.url().endsWith('/missing-page/')) errors.push(`${response.status()} ${response.url()}`);
  });
  for (const route of routes) {
    const response = await page.goto(origin + route);
    assert.equal(response.status(), 200, route);
    await page.locator('h1').waitFor();
    assert.ok((await page.locator('link[rel="canonical"]').getAttribute('href')).startsWith('https://tesseracton.com'), route);
  }
  assert.equal(await page.getByRole('button', { name: 'Cookie settings' }).count(), 0);
  await page.goto(origin);
  await page.locator('.portfolio-hero').getByRole('link', { name: 'Explore Platform' }).click();
  await page.waitForURL('**/products/');
  assert.equal(await page.getByRole('navigation').getByRole('link', { name: 'Products', exact: true }).getAttribute('aria-current'), 'page');
  await page.locator('.portfolio-row').first().click();
  await page.waitForURL('**/aegis-os/');
  await page.reload();
  await page.getByRole('link', { name: 'Back to Products', exact: true }).click();
  await page.waitForURL('**/products/');
  await page.goto(origin);
  await page.getByRole('link', { name: 'Request a Briefing', exact: true }).click();
  await page.waitForURL('**/contact/#inquiry-form');
  assert.equal(await page.locator('#inquiry-form').count(), 1);
  for (const route of ['/', '/products/', '/infrastructure-intelligence/', '/ai-trust-fabric/']) {
    await page.goto(origin + route);
    for (const width of [1440, 390]) {
      await page.setViewportSize({ width, height: 900 });
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${route} at ${width}px`);
    }
  }
  for (const path of ['/robots.txt', '/sitemap.xml', '/opengraph-image', '/images/compute-rack.webp']) {
    const response = await page.request.get(origin + path);
    assert.equal(response.status(), 200, path);
    if (path.endsWith('.xml') || path.endsWith('.txt')) assert.ok((await response.text()).includes('https://tesseracton.com'));
  }
  assert.equal((await page.request.get(origin + '/missing-page/')).status(), 404);
  assert.deepEqual(errors, []);
  await checkAnalytics(browser);
  console.log(`Static Pages checks passed: ${routes.length} routes, navigation, metadata, assets, domain and responsive layouts.`);
  console.log('Analytics checks passed: consent persistence, GA4 page views, Clarity script deduplication and form masking, and cookie removal on withdrawal.');
} finally {
  await browser?.close();
  await new Promise(resolve => server.close(resolve));
}
