import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile, readdir, stat } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
import { chromium } from '@playwright/test';

const root = resolve('out');
const routes = ['/', '/products/', '/solutions/', '/services/', '/insights/', '/insights/glossary/', '/insights/infrastructure-assurance/', '/company/', '/contact/', '/tag/', '/aegis-os/', '/infrastructure-intelligence/', '/ai-trust-fabric/'];
const articlePaths = [];
for (const entry of await readdir(resolve(root, 'insights'), { withFileTypes: true })) {
  const path = '/insights/' + entry.name + '/';
  if (entry.isDirectory() && !routes.includes(path) && !entry.name.startsWith('_')) articlePaths.push(path);
}
routes.push(...articlePaths);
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

async function checkCrawlability(browser) {
  const site = 'https://tesseracton.com';
  const robots = await readFile(resolve(root, 'robots.txt'), 'utf8');
  assert.ok(robots.includes('Sitemap: ' + site + '/sitemap.xml'));
  for (const agent of ['*', 'OAI-SearchBot', 'Claude-SearchBot', 'PerplexityBot']) {
    assert.ok(robots.split(/\r?\n\r?\n/).some(group =>
      group.includes('User-Agent: ' + agent) && group.includes('Allow: /') && !group.includes('Disallow:')));
  }
  const xml = await readFile(resolve(root, 'sitemap.xml'), 'utf8');
  assert.deepEqual([...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]).sort(), routes.map(r => site + r).sort());
  const page = await browser.newPage({ javaScriptEnabled: false });
  await page.route('https://**/*', route => route.abort());
  const titles = new Set();
  const descriptions = new Set();
  const ids = new Map();
  const links = [];
  const reachable = new Set(['/']);
  for (const route of routes) {
    await page.goto(origin + route);
    const url = site + route;
    assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'), url);
    assert.equal(await page.locator('meta[property="og:url"]').getAttribute('content'), url);
    assert.equal(await page.locator('meta[name=robots][content*="noindex" i], meta[name=robots][content*="nofollow" i]').count(), 0);
    const title = await page.title();
    assert.equal(title.split('Tesseracton').length, 2, route);
    titles.add(title);
    for (const name of ['description', 'keywords']) {
      const value = await page.locator('meta[name=' + name + ']').getAttribute('content');
      assert.ok(value?.trim(), route);
      if (name === 'description') descriptions.add(value);
    }
    assert.ok(await page.locator('main h1').isVisible(), route);
    assert.ok((await page.locator('main').innerText()).length > 150, route);
    const graph = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent())['@graph'];
    const node = type => graph.find(item => item['@type'] === type);
    assert.equal(node('Organization').url, site + '/');
    if (route === '/insights/') {
      assert.equal(await page.locator('main h1').textContent(), 'AI Infrastructure Insights');
      const sections = ['Research & Articles', 'Regulatory Intelligence', 'Infrastructure Guides'];
      assert.equal(await page.locator('main section > h2:visible').count(), 3);
      assert.equal(await page.locator('main section[aria-labelledby="guides"] a.glass-card').count(), 2);
      assert.deepEqual(await page.locator('main section > h2').allTextContents(), sections);
      assert.equal(await page.locator('main section[aria-labelledby="regulatory"] a[href^="https:"]').count(), 4);
      const cards = page.locator('main section[aria-labelledby="research"] article a');
      assert.deepEqual((await cards.evaluateAll(nodes => nodes.map(n => n.pathname))).sort(), [...articlePaths].sort());
    }
    if (articlePaths.includes(route)) {
      assert.equal(node('Article').url, url);
      assert.equal(node('Article').headline, await page.locator('main h1').textContent());
      assert.equal(node('Article').datePublished, await page.locator('main time').first().getAttribute('datetime'));
    }
    if (route === '/company/') assert.equal(node('AboutPage').mainEntity['@id'], node('Organization')['@id']);
    if (route.startsWith('/insights/')) {
      assert.equal(node('BreadcrumbList').itemListElement[1].item, site + '/insights/');
    }
    if (route === '/insights/glossary/') {
      const terms = node('DefinedTermSet').hasDefinedTerm;
      assert.equal(terms.length, await page.locator('main dt').count());
      for (const term of terms) {
        const entry = page.locator(new URL(term['@id']).hash);
        assert.equal(await entry.locator('dt').textContent(), term.name);
        assert.equal(await entry.locator('dd').textContent(), term.description);
      }
    }
    if (route === '/insights/infrastructure-assurance/') {
      assert.deepEqual(node('WebPage').mainEntity.itemListElement.map(item => item.name),
        await page.locator('main .glass-card h2').allTextContents());
    }
    if (route !== '/') assert.equal(node('BreadcrumbList').itemListElement.at(-1).item, url);
    if (['/aegis-os/', '/tag/', '/infrastructure-intelligence/', '/ai-trust-fabric/'].includes(route)) {
      assert.equal(node('Product').url, url);
    }
    if (route === '/aegis-os/') assert.equal(await page.locator('noscript details').count(), 4);
    ids.set(route, await page.locator('[id]').evaluateAll(nodes => nodes.map(n => n.id)));
    for (const href of await page.locator('a[href]').evaluateAll(nodes => nodes.map(n => n.href))) {
      const target = new URL(href);
      if ([origin, site].includes(target.origin)) links.push({ route, target });
    }
    for (const width of [390, 768, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      if (route === '/insights/') {
        const columns = await page.locator('main section > .grid').evaluateAll(grids =>
          grids.map(grid => getComputedStyle(grid).gridTemplateColumns.split(' ').length));
        assert.deepEqual(columns, Array(3).fill(width >= 768 ? 2 : 1));
      }
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), route + ' ' + width);
      if (route.startsWith('/insights/') || route === '/company/') {
        assert.ok(await page.locator('main h1, main h2, main dt, main dd').evaluateAll(nodes =>
          nodes.every(n => n.scrollWidth <= n.clientWidth + 1)), route + ' clipped content at ' + width);
      }
    }
  }
  for (const { route, target } of links) {
    assert.ok(ids.has(target.pathname), route + ' -> ' + target);
    if (target.hash) assert.ok(ids.get(target.pathname).includes(decodeURIComponent(target.hash.slice(1))), route + ' -> ' + target);
  }
  for (const source of reachable) {
    for (const { route, target } of links) if (source === route) reachable.add(target.pathname);
  }
  assert.equal(reachable.size, routes.length);
  assert.equal(titles.size, routes.length);
  assert.equal(descriptions.size, routes.length);
  await page.close();
  console.log('JavaScript-disabled crawl passed for ' + routes.length + ' pages and ' + links.length + ' internal links.');
}

let browser;
try {
  assert.equal((await readFile(resolve(root, 'CNAME'), 'utf8')).trim(), 'tesseracton.com');
  await stat(resolve(root, '.nojekyll'));
  browser = await chromium.launch();
  await checkCrawlability(browser);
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
