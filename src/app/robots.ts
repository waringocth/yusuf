import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = 'https://www.kilincturizm.com';

  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin/', '/admin$', '/crm$', '/api/'],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
