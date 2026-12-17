import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

/** Google Analytics 4 ID, e.g. G-XXXXXXXXXX. Set NEXT_PUBLIC_GA_ID in the hosting environment to turn GA on. */
const gaId = process.env.NEXT_PUBLIC_GA_ID;
/** Vercel Analytics and Speed Insights only work on Vercel, so they load only there (no errors after a move to other hosting). */
const onVercel = Boolean(process.env.VERCEL);

export function SiteAnalytics() {
  return (
    <>
      {onVercel && (
        <>
          <Analytics />
          <SpeedInsights />
        </>
      )}
      {gaId && /^G-[A-Z0-9]+$/.test(gaId) && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
          <Script id="ga4" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}');`}
          </Script>
        </>
      )}
    </>
  );
}
