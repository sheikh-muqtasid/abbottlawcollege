import React from 'react';
import type { Metadata } from 'next';
import PageHero from "@/components/Common/PageHero/PageHero";
import ResultsClient from './ResultsClient';

export const metadata: Metadata = {
  title: 'Examination Results',
  description:
    'View official LLB semester examination results, merit lists, and academic announcements for students of Abbott Law College Mansehra.',
  keywords: [
    'Abbott Law College results',
    'Hazara University LLB results',
    'Law examination results Mansehra',
    'Semester results Abbott Law College',
  ],
  openGraph: {
    title: 'Examination Results',
    description:
      'Official examination results and academic gazettes for Abbott Law College Mansehra students.',
    url: 'https://www.abbottlawcollegemansehra.com/downloads/results',
    type: 'website',
  },
};

export default function ResultsPage() {
  return (
    <>
      <PageHero title="Examination Results" image="/images/academics-hero-v3.png" />
      <ResultsClient />
    </>
  );
}
