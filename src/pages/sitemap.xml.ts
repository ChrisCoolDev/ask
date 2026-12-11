import type { APIRoute } from 'astro';
import { flatNavigation } from '../data/navigation';

export const GET: APIRoute = ({ site }) => {
  const baseUrl = (site ?? new URL('https://ask-framework.dev')).toString().replace(/\/$/, '');
  const urls = flatNavigation
    .map(
      (item) =>
        `  <url>\n    <loc>${baseUrl}/docs/${item.slug}</loc>\n    <changefreq>weekly</changefreq>\n    <priority>${item.slug === 'installation' ? '1.0' : '0.8'}</priority>\n  </url>`,
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
