import React from 'react';
import type { Metadata } from 'next';
import PageHero from "@/components/Common/PageHero/PageHero";
import DatesheetClient from './DatesheetClient';

export const metadata: Metadata = {
  title: 'Examination Date Sheets',
  description:
    'Access official LLB examination schedules, semester date sheets, and academic notices issued by Hazara University and Abbott Law College Mansehra.',
  keywords: [
    'Abbott Law College date sheet',
    'Hazara University LLB date sheet',
    'Law examination schedule Mansehra',
    'LLB exam dates',
  ],
  openGraph: {
    title: 'Examination Date Sheets',
    description:
      'Official examination date sheets and semester schedules for Abbott Law College Mansehra students.',
    url: 'https://www.abbottlawcollegemansehra.com/downloads/datesheet',
    type: 'website',
  },
};

export default function DatesheetPage() {
  return (
    <>
      <PageHero title="Examination Date Sheets" image="/images/academics-hero-v3.png" />
      <DatesheetClient />
    </>
  );
}
