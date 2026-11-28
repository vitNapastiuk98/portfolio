import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';
import path from 'node:path';
import process from 'node:process';

const root = process.cwd();
const output = path.join(root, 'dist/portfolio/browser');
const manifestSource = await fs.readFile(
  path.join(root, 'src/generated/blog-posts.generated.ts'),
  'utf8',
);
const slugs = [...manifestSource.matchAll(/"slug": "([^"]+)"/g)].map((match) => match[1]);
const sitemap = await fs.readFile(path.join(root, 'public/sitemap.xml'), 'utf8');
const projectSlugs = [...sitemap.matchAll(/<loc>[^<]+\/work\/([^<]+)<\/loc>/g)].map(
  (match) => match[1],
);
const publicFiles = await fs.readdir(output);
assert.ok(
  !publicFiles.some((name) => /^[0-9]{2}_.*\.md$/.test(name)),
  'Private project source notes are excluded from distribution',
);
assert.ok(!publicFiles.includes('AGENTS.md'), 'Agent instructions are excluded from distribution');
const expected = [
  'engineering/index.html',
  'projects/index.html',
  'case-studies/angular-enterprise-architecture/index.html',
  'case-studies/design-systems/index.html',
  'case-studies/real-time-systems/index.html',
  'case-studies/workflow-architecture/index.html',
  'case-studies/ai-product-engineering/index.html',
  'case-studies/computer-vision/index.html',
  'case-studies/intermediary-service-application/index.html',
  'case-studies/connected-device-management/index.html',
  'case-studies/device-workflow-builder/index.html',
  'case-studies/restaurant-platform/index.html',
  'engineering/web-performance/index.html',
  'engineering/accessibility/index.html',
  'engineering/angular-architectures/index.html',
  'engineering/angular-dependency-injection/index.html',
  'performance-lab/index.html',
  'performance-lab/results.json',
  'performance-lab/README.md',
  'performance-lab/fonts/manrope-latin-wght-normal.woff2',
  'performance-lab/fonts/syne-latin-wght-normal.woff2',
  'performance-lab/fonts/ibm-plex-mono-latin-400-normal.woff2',
  'engineering/reactive-consistency/index.html',
  'engineering/resilient-real-time-sessions/index.html',
  'engineering/ai-interface-state/index.html',
  'engineering/opencv-anchored-annotations/index.html',
  'index.html',
  'expertise/index.html',
  'experience/index.html',
  'work/index.html',
  'blog/index.html',
  'contact/index.html',
  'sitemap.xml',
  'rss.xml',
  'llms.txt',
  'robots.txt',
  'og-default.png',
];

for (const slug of slugs) expected.push(`blog/${slug}/index.html`);
for (const slug of projectSlugs) expected.push(`work/${slug}/index.html`);

for (const relative of expected) {
  await fs.access(path.join(output, relative)).catch(() => {
    throw new Error(`Missing expected build output: ${relative}`);
  });
}

const feed = new JSDOM(await fs.readFile(path.join(output, 'rss.xml'), 'utf8'), {
  contentType: 'text/xml',
});
const channel = feed.window.document.querySelector('channel');
assert.ok(channel, 'RSS channel exists');
assert.equal(
  channel.querySelectorAll('item').length,
  slugs.length,
  'RSS includes published articles',
);
const origin = new URL(channel.querySelector('link').textContent).origin;
assert.equal(
  channel.getElementsByTagNameNS('http://www.w3.org/2005/Atom', 'link')[0]?.getAttribute('href'),
  `${origin}/rss.xml`,
  'RSS self-link uses the canonical origin',
);
for (const item of channel.querySelectorAll('item')) {
  const article = new URL(item.querySelector('link').textContent);
  assert.equal(article.origin, origin);
  assert.ok(slugs.includes(article.pathname.replace('/blog/', '')));
  assert.equal(item.querySelector('guid').textContent, article.href);
  assert.ok(Number.isFinite(Date.parse(item.querySelector('pubDate').textContent)));
}
feed.window.close();

const aiOverview = await fs.readFile(path.join(output, 'llms.txt'), 'utf8');
assert.ok(aiOverview.startsWith('# Vitalii Napastiuk'));
for (const [, href] of aiOverview.matchAll(/\]\((https?:\/\/[^)]+)\)/g)) {
  const target = new URL(href);
  assert.equal(target.origin, origin, 'AI overview links use the canonical origin');
  const file = path.extname(target.pathname)
    ? target.pathname.slice(1)
    : path.join(target.pathname.slice(1), 'index.html');
  await fs.access(path.join(output, file));
}

for (const slug of slugs) {
  const html = await fs.readFile(path.join(output, `blog/${slug}/index.html`), 'utf8');
  if (!html.includes('article-body') || html.length < 2_000) {
    throw new Error(`Prerendered article is incomplete: ${slug}`);
  }
}

for (const slug of projectSlugs) {
  const html = await fs.readFile(path.join(output, `work/${slug}/index.html`), 'utf8');
  if (!html.includes('project-study') || html.length < 2_000) {
    throw new Error(`Prerendered project study is incomplete: ${slug}`);
  }
}

const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => new URL(match[1]));
for (const url of urls) {
  const html = await fs.readFile(path.join(output, url.pathname, 'index.html'), 'utf8');
  const dom = new JSDOM();
  const document = new dom.window.DOMParser().parseFromString(html, 'text/html');
  assert.equal(document.head.querySelectorAll('title').length, 1, `${url}: one document title`);
  assert.ok(document.title.trim(), `${url}: non-empty title`);
  const canonicals = document.querySelectorAll('link[rel="canonical"]');
  assert.equal(canonicals.length, 1, `${url}: one canonical`);
  assert.equal(new URL(canonicals[0].href).href, url.href, `${url}: canonical matches sitemap`);
  for (const selector of [
    'meta[name="description"]',
    'meta[name="author"]',
    'meta[property="og:title"]',
    'meta[property="og:description"]',
    'meta[property="og:image:alt"]',
    'meta[name="twitter:card"]',
  ]) {
    assert.equal(document.querySelectorAll(selector).length, 1, `${url}: one ${selector}`);
    assert.ok(document.querySelector(selector).content.trim(), `${url}: non-empty ${selector}`);
  }
  assert.equal(
    document.querySelector('meta[property="og:image"]')?.content,
    `${url.origin}/og-default.png`,
  );
  assert.ok(document.querySelector('meta[name="robots"]')?.content.startsWith('index, follow'));
  for (const script of document.querySelectorAll('script[type="application/ld+json"]')) {
    assert.equal(JSON.parse(script.textContent)['@context'], 'https://schema.org');
  }
  if (url.pathname === '/') assert.ok(document.getElementById('profile-schema'));
  if (url.pathname.startsWith('/blog/')) assert.ok(document.getElementById('blog-posting-schema'));
  if (url.pathname.startsWith('/engineering/'))
    assert.ok(document.getElementById('engineering-study-schema'));
  if (url.pathname.startsWith('/case-studies/')) {
    assert.ok(document.getElementById('professional-study-schema'));
    assert.ok(
      document.querySelectorAll('.study-section').length >= 3,
      `${url}: product and technical narrative`,
    );
    assert.ok(
      document.querySelectorAll('.study-references a').length >= 2,
      `${url}: technical references`,
    );
    assert.ok(
      !/INPS|Sirio|HeyVista|Brochesia|Minsait|Indra|CSI Works|Clover|Patronati/i.test(
        document.querySelector('article').textContent,
      ),
      `${url}: anonymous professional narrative`,
    );
    for (const image of document.querySelectorAll('.professional-study__image img')) {
      assert.ok(image.alt.trim(), `${url}: descriptive image alternative`);
      assert.ok(
        document.querySelector('.professional-study__image figcaption').textContent.trim(),
        `${url}: product view has a descriptive caption`,
      );
      await fs.access(path.join(output, image.getAttribute('src')));
    }
  }
  if (url.pathname.startsWith('/work/') || url.pathname.startsWith('/engineering/')) {
    assert.ok(document.querySelectorAll('.study-section').length >= 3, `${url}: project narrative`);
    if (url.pathname.startsWith('/engineering/')) {
      assert.ok(
        document.querySelectorAll('.study-section').length >= 8,
        `${url}: substantial study sections`,
      );
      if (!document.querySelector('.engineering-article'))
        assert.ok(
          document.querySelectorAll('.study-flow li').length >= 4,
          `${url}: semantic system flow`,
        );
      if (!document.querySelector('.engineering-article'))
        assert.ok(
          document.querySelectorAll('.study-decisions tbody tr').length >= 3,
          `${url}: decision tradeoffs`,
        );
      if (!document.querySelector('.engineering-article'))
        assert.ok(
          document.querySelectorAll('.study-checks li').length >= 4,
          `${url}: failure scenarios`,
        );
    }
    if (document.querySelector('.engineering-article')) {
      assert.ok(document.querySelectorAll('figure').length > 0, `${url}: explanatory figures`);
      assert.ok(
        document.querySelectorAll('.study-code').length > 0,
        `${url}: Angular code examples`,
      );
      assert.equal(
        document.querySelector('.study-scope-note'),
        null,
        `${url}: article presentation`,
      );
      assert.equal(document.querySelector('.study-brief'), null, `${url}: no project-status panel`);
    }
    for (const link of document.querySelectorAll('.study-nav a')) {
      const target = new URL(link.href, url);
      assert.equal(target.pathname, url.pathname, `${url}: contents stay on the study route`);
      assert.ok(document.getElementById(target.hash.slice(1)), `${url}: contents target exists`);
    }
  }
  dom.window.close();
}
const preview = await fs.readFile(path.join(output, 'og-default.png'));
assert.equal(preview.subarray(1, 4).toString(), 'PNG');
assert.equal(preview.readUInt32BE(16), 1200);
assert.equal(preview.readUInt32BE(20), 630);

console.log(
  `Verified ${expected.length} static output files, ${slugs.length} full article page(s), ${projectSlugs.length} project study page(s), and ${urls.filter((url) => url.pathname.startsWith('/engineering/')).length} engineering study pages.`,
);
