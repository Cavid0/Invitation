import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: 'https://wedus.vercel.app/', priority: 1 },
    { url: 'https://wedus.vercel.app/create', priority: 0.8 }
  ];
}
