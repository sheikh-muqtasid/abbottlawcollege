'use client';

import React, { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";

export default function MainLayoutWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  // Automatically clean tracking query parameters (e.g. utm_source=chatgpt.com) so the browser shows only the clean page URL
  useEffect(() => {
    if (typeof window !== 'undefined' && window.location.search) {
      const params = new URLSearchParams(window.location.search);
      const trackingKeys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'fbclid', 'gclid'];
      let hasTracking = false;

      trackingKeys.forEach((key) => {
        if (params.has(key)) {
          params.delete(key);
          hasTracking = true;
        }
      });

      if (hasTracking) {
        const remaining = params.toString();
        const cleanUrl = remaining ? `${window.location.pathname}?${remaining}` : window.location.pathname;
        window.history.replaceState(null, '', cleanUrl);
      }
    }
  }, [pathname]);

  // Define routes that should NOT have the global header and footer
  const isInternalPage = pathname?.startsWith('/admin') ||
    pathname?.startsWith('/university') ||
    pathname === '/login';

  if (isInternalPage) {
    return <>{children}</>;
  }

  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  );
}
