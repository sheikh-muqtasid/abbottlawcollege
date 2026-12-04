import React from 'react';
import type { Metadata } from 'next';
import PageHero from "@/components/Common/PageHero/PageHero";
import ArticlesClient from './ArticlesClient';

export const metadata: Metadata = {
  title: 'Law Guides & Academic Articles',
  description:
    'Comprehensive legal education articles, LAT preparation guidelines, Pakistan Bar Council policies, and career paths for prospective and current law students.',
  keywords: [
    'LAT preparation Pakistan',
    'Law Admission Test guide',
    'LLB admission requirements Pakistan',
    'How to become a lawyer in Pakistan',
    'Law career options Pakistan',
    'Abbott Law College guides',
  ],
  openGraph: {
    title: 'Law Guides & Academic Articles',
    description:
      'Authoritative resources on HEC LAT preparation, Pakistan Bar Council regulations, and academic success in the 5-Year LLB degree.',
    url: 'https://www.abbottlawcollegemansehra.com/articles',
    type: 'website',
  },
};

export default function ArticlesPage() {
  return (
    <>
      <PageHero title="Law Guides & Academic Articles" image="/images/academics-hero-v3.png" />
      <ArticlesClient />
    </>
  );
}
