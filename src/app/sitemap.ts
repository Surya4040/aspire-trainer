import { MetadataRoute } from 'next';
import { blogArticles } from '@/lib/seo-content';
import { COURSE_SEO_MAP } from '@/lib/seo-metadata';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.aspireinfoedu.in';

  const coreRoutes = [
    '',
    '/college-training',
    '/trainers',
    '/web-services',
    '/courses',
    '/about',
    '/contact',
    '/portal',
    '/digital-marketing',
    '/application-development-coimbatore',
    '/training-vendors-coimbatore',
    '/training-vendors-chennai-bangalore',
    '/best-online-course-coimbatore',
    ...Object.keys(COURSE_SEO_MAP).map((slug) => `/courses/${slug}`),
    '/blog',
    ...blogArticles.map((article) => `/blog/${article.slug}`),
  ];

  const highPriorityRoutes = new Set([
    '/college-training',
    '/trainers',
    '/web-services',
    '/courses',
    '/about',
    '/contact',
  ]);

  return coreRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === '' || highPriorityRoutes.has(route) ? 'daily' : 'weekly',
    priority: route === '' ? 1.0 : route === '/college-training' ? 0.95 : highPriorityRoutes.has(route) ? 0.9 : 0.8,
  }));
}
