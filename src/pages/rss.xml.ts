// src/pages/rss.xml.ts
import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { siteConfig } from '@/lib/config';

export async function GET(context: { site: URL }) {
  const posts = await getCollection('blog');
  return rss({
    title: `${siteConfig.businessName} · Blog`,
    description: siteConfig.site.description,
    site: context.site,
    items: posts
      .filter((p) => !p.data.draft)
      .map((post) => ({
        title: post.data.title,
        description: post.data.excerpt,
        pubDate: post.data.date,
        link: `/blog/${post.slug}`,
      })),
  });
}
