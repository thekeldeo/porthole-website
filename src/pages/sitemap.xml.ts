import type { APIRoute } from 'astro';
import { siteConfig } from '../data/site';

const pages = [
  '/',
  '/changelog/',
  '/guides/',
  '/guides/find-process-on-port-mac/',
  '/guides/git-worktree-local-servers/',
  '/guides/ai-agent-log-context/',
];

export const GET: APIRoute = () => {
  const urls = pages
    .map(
      (pathname) => `  <url>
    <loc>${new URL(pathname, siteConfig.siteUrl).href}</loc>
  </url>`
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
