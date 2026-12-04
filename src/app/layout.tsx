import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "@/components/Providers";
import MainLayoutWrapper from "@/components/MainLayoutWrapper";

export const metadata: Metadata = {
  metadataBase: new URL('https://www.abbottlawcollegemansehra.com'),
  title: {
    default: "Abbott Law College Mansehra | Premier Legal Education",
    template: "%s | Abbott Law College Mansehra",
  },
  description: "Abbott Law College Mansehra is a premier legal institution in Khyber Pakhtunkhwa providing top-quality legal education, shaping future legal professionals and advocates in Pakistan.",
  keywords: [
    "Abbott Law College",
    "Mansehra",
    "Law College Mansehra",
    "Law College Khyber Pakhtunkhwa",
    "LLB in Mansehra",
    "Legal Education Pakistan",
    "Law admissions Mansehra"
  ],
  alternates: {
    canonical: './',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  openGraph: {
    title: "Abbott Law College Mansehra",
    description: "Abbott Law College Mansehra is a premier institution providing top-quality legal education.",
    url: 'https://www.abbottlawcollegemansehra.com',
    siteName: 'Abbott Law College Mansehra',
    images: [
      {
        url: '/logo.png',
        width: 800,
        height: 600,
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Abbott Law College Mansehra",
    description: "Abbott Law College Mansehra is a premier institution providing top-quality legal education.",
    images: ['/logo.png'],
  },
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
  verification: {
    google: "VXlmWKKyjwQTwdV0V0eYADir36tS_x-X3Wx1s7iu5P4",
  },
  other: {
    "google-adsense-account": "ca-pub-4014176784394399",
  },
};

import Script from "next/script";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": ["EducationalOrganization", "CollegeOrUniversity"],
    "name": "Abbott Law College Mansehra",
    "url": "https://www.abbottlawcollegemansehra.com",
    "logo": "https://www.abbottlawcollegemansehra.com/icon.png",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Mansehra",
      "addressRegion": "Khyber Pakhtunkhwa",
      "addressCountry": "PK"
    },
    "sameAs": [
      "https://www.facebook.com/profile.php?id=61580726670529",
      "https://www.instagram.com/abbottlawcollagemansehra?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==",
      "https://www.tiktok.com/@alc_mansehra"
    ],
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+92-300-9113312",
      "contactType": "customer service",
      "areaServed": "PK",
      "availableLanguage": ["English", "Urdu"]
    }
  };

  return (
    <html lang="en">
      <head>
        <meta name="google-adsense-account" content="ca-pub-4014176784394399" />
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4014176784394399"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        <Script
          id="organization-jsonld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Providers>
          <MainLayoutWrapper>
            {children}
          </MainLayoutWrapper>
        </Providers>
      </body>
    </html>
  );
}
