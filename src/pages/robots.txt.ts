export function GET() {
  // Crawlers must be able to read the noindex directive on the queue and account pages.
  return new Response('User-agent: *\nDisallow: /api/\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
