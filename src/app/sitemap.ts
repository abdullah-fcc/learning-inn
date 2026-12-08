import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';

const routes = [
  '', '/about', '/aitchison-preparation', '/aitchison-preparation/admission-guide',
  '/programmes', '/programmes/school-readiness', '/programmes/homework-help',
  '/programmes/o-a-level', '/programmes/english-ielts', '/programmes/summer-camp',
  '/reviews', '/admissions', '/contact', '/privacy',
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return routes.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency: path === '' ? 'weekly' : 'monthly',
    priority: path === '' ? 1 : path === '/aitchison-preparation' ? 0.9 : 0.7,
  }));
}
