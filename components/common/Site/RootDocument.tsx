import type { ReactNode } from "react";
import { Suspense } from "react";
import Script from "next/script";

import { ENV_NAME, GA_MEASUREMENT_ID } from "@constants/constants";
import { FacebookMeta } from "@components/common/Site/FacebookMeta";
import CookieConsentWrapper from "@side-effects/CookieConsentWrapper";
import MetaPixel from "@side-effects/MetaPixel";

import "@styles/tailwind.css";

export function RootDocument({
  lang,
  children,
}: {
  lang: "en" | "es";
  children: ReactNode;
}) {
  return (
    <html
      lang={lang}
      prefix="og: http://ogp.me/ns# fb: http://ogp.me/ns/fb# dcterms: http://purl.org/dc/terms/#"
    >
      <body className="cursor-default overflow-x-hidden antialiased">
        <FacebookMeta />
        {children}
        {GA_MEASUREMENT_ID && ENV_NAME !== "local" && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
              strategy="lazyOnload"
            />
            <Script id="google-analytics" strategy="lazyOnload">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${GA_MEASUREMENT_ID}');
              `}
            </Script>
          </>
        )}
        {/* No ad units remain anywhere on the site, so the ad loader is gone
            too; the verification meta tag in rootMetadata is what AdSense needs. */}
        <Suspense fallback={null}>
          <MetaPixel />
        </Suspense>
        <CookieConsentWrapper />
      </body>
    </html>
  );
}
