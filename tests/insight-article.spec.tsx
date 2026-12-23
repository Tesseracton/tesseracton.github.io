import { test, expect } from '@playwright/test';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { publishedArticles } from '../src/data/articles';
import Page, { generateMetadata, generateStaticParams } from '../src/app/insights/[[...slug]]/page';
import sitemap from '../src/app/sitemap';

test('article template renders consistent HTML and JSON-LD without a public route', async ({ page }) => {
  const entry = {
    slug: 'test', title: 'Firmware review', intro: 'Review the baseline.',
    category: 'Hardware', readingMinutes: 3,
    author: { name: 'Test author', type: 'Person' as const }, datePublished: '2026-01-02',
    references: [{ title: 'RFC 9334', href: 'https://www.rfc-editor.org/rfc/rfc9334.html' }],
    faqs: [{ question: 'What changed?', answer: 'Firmware < 2.0' }],
    relatedProducts: ['tag' as const], children: <p>Review notes</p>,
  };
  const props = { params: Promise.resolve({ slug: [entry.slug] }) };
  publishedArticles.push(entry);
  try {
    const index = await Page({ params: Promise.resolve({}) });
    await page.setContent(renderToStaticMarkup(index));
    await expect(page.locator('section > h2')).toHaveText(['Research & Articles', 'Regulatory Intelligence', 'Infrastructure Guides']);
    const card = page.locator('article').filter({ hasText: entry.title });
    for (const value of [entry.category, entry.intro, entry.author.name, '3 min read']) await expect(card).toContainText(value);
    await expect(card.locator('time')).toHaveAttribute('datetime', entry.datePublished);
    const path = await card.locator('a').getAttribute('href');
    // Standalone React rendering does not load Next's trailingSlash config.
    expect(path).toMatch(/^\/insights\/test\/?$/);
    expect(generateStaticParams()).toContainEqual(await props.params);
    const canonical = (await generateMetadata(props)).alternates?.canonical;
    expect(new URL(String(canonical)).pathname).toBe('/insights/test/');
    expect(sitemap()).toContainEqual({ url: canonical });
    await page.setContent(renderToStaticMarkup(await Page(props)));
  } finally {
    publishedArticles.pop();
  }
  const [article, trail] = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!)['@graph'];
  expect(article['@type']).toBe('Article');
  expect(trail.itemListElement.at(-1).item).toBe(article.url);
  await expect(page.locator('h1')).toHaveText(article.headline);
  await expect(page.locator('article')).toContainText(article.author.name);
  await expect(page.locator('time')).toHaveAttribute('datetime', article.datePublished);
  await expect(page.getByText('RFC 9334')).toHaveAttribute('href', article.citation[0]);
  await expect(page.locator('details p')).toHaveText(article.hasPart[0].acceptedAnswer.text);
  await expect(page.getByText(/Assurance Grid/)).toHaveAttribute('href', /\/tag\/?$/);
});
