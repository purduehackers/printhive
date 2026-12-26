import { expect, test } from 'bun:test';
import { GET as robots } from '../src/pages/robots.txt';
import { GET as sitemap } from '../src/pages/sitemap.xml';

test('discovery uses the configured origin and lists only the public guide', async () => {
  const saved = process.env.APP_ORIGIN;
  process.env.APP_ORIGIN = 'https://print.example.org';
  try {
    const rules = robots();
    expect(rules.headers.get('Content-Type')).toStartWith('text/plain');
    const text = await rules.text();
    expect(text).toContain('Disallow: /api/');
    expect(text).toContain('Sitemap: https://print.example.org/sitemap.xml');

    const map = sitemap();
    expect(map.headers.get('Content-Type')).toStartWith('application/xml');
    expect((await map.text()).match(/<loc>.*?<\/loc>/g)).toEqual([
      '<loc>https://print.example.org/guide</loc>',
    ]);
  } finally {
    if (saved === undefined) delete process.env.APP_ORIGIN;
    else process.env.APP_ORIGIN = saved;
  }
});
