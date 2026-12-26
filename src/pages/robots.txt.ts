import { config } from '../lib/server/config';

export function GET() {
  return new Response([
    'User-agent: *',
    'Disallow: /api/',
    '',
    'Sitemap: ' + new URL('/sitemap.xml', config().origin).href,
    '',
  ].join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
