import { expect, test } from 'bun:test';
import { GET as robots } from '../src/pages/robots.txt';

test('robots.txt leaves pages crawlable and excludes the API', async () => {
  const rules = robots();
  expect(rules.headers.get('Content-Type')).toStartWith('text/plain');
  expect(await rules.text()).toBe('User-agent: *\nDisallow: /api/\n');
});

test('the shared layout marks the print queue and account pages as noindex', async () => {
  const layout = await Bun.file(new URL('../src/layouts/Layout.astro', import.meta.url)).text();
  expect(layout).toContain('<meta name="robots" content="noindex, follow" />');
});
