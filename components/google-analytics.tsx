import Script from "next/script";
import { GA_MEASUREMENT_ID } from "@/lib/analytics";

const VALID_GA4_ID = /^G-[A-Z0-9]+$/i;

export function GoogleAnalytics() {
  if (!GA_MEASUREMENT_ID || !VALID_GA4_ID.test(GA_MEASUREMENT_ID)) {
    return null;
  }

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('js', new Date());
          gtag('config', '${GA_MEASUREMENT_ID}');
        `}
      </Script>
    </>
  );
}
