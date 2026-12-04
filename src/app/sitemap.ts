import { MetadataRoute } from 'next';
import { articlesData } from '@/data/articles';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.abbottlawcollegemansehra.com';
  
  const staticRoutes = [
    '',
    '/about',
    '/admissions',
    '/programs',
    '/programs/llb',
    '/programs/llm',
    '/apply',
    '/scholarships',
    '/faculty',
    '/news-events',
    '/articles',
    '/contact',
    '/downloads',
    '/downloads/datesheet',
    '/downloads/results',
    '/alumni',
    '/privacy',
    '/terms',
  ];

  const articleRoutes = articlesData.map((article) => `/articles/${article.slug}`);

  const allRoutes = [...staticRoutes, ...articleRoutes];

  return allRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route.startsWith('/articles') ? ('weekly' as const) : ('monthly' as const),
    priority: route === '' ? 1 : route.startsWith('/articles') ? 0.9 : 0.8,
  }));
}
