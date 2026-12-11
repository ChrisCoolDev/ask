import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

export const GET: APIRoute = async () => {
  const entries = await getCollection('docs');

  const payload = entries.map((entry) => {
    const body = entry.body ?? '';
    const headings = Array.from(body.matchAll(/^#{2,3}\s+(.+)$/gm)).map((m) => m[1].trim());
    const plain = body
      .replace(/```[\s\S]*?```/g, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/[#*`>\[\]()]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 600);

    return {
      slug: entry.id,
      title: entry.data.title,
      section: entry.data.section,
      description: entry.data.description,
      headings,
      excerpt: plain,
    };
  });

  return new Response(JSON.stringify(payload), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
};
