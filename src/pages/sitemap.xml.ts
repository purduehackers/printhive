import { config } from '../lib/server/config';

export function GET() {
  const guide = new URL('/guide', config().origin).href;
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${guide}</loc></url>
</urlset>
`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
