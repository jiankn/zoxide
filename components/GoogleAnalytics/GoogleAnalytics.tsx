'use client';

import Script from 'next/script';
import { usePathname } from '@/i18n/routing';

const GA_MEASUREMENT_ID = 'G-417HF3TV3L';

export default function GoogleAnalytics() {
  const pathname = usePathname();
  if (/^\/kit\/success\/?$/.test(pathname)) return null;
  // The consent settings in the document head keep storage denied.
  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          gtag('js', new Date());
          gtag('config', '${GA_MEASUREMENT_ID}');
        `}
      </Script>
    </>
  );
}
