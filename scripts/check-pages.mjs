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
  console.log(`Static Pages checks passed: ${routes.length} routes, navigation, metadata, assets, domain and responsive layouts.`);
} finally {
  await browser?.close();
  await new Promise(resolve => server.close(resolve));
}
