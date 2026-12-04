import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: [
        '/admin/',
        '/university/',
        '/login/',
        '/test-auth/',
        '/api/',
      ],
    },
    sitemap: 'https://www.abbottlawcollegemansehra.com/sitemap.xml',
  };
}
