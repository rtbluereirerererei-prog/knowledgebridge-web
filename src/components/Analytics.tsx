import Script from "next/script";

/**
 * Google Analytics 4（gtag）。
 * 測定IDは公開情報（全ページのソースに出る）のため既定値を直書き。
 * 変更時は環境変数 NEXT_PUBLIC_GA_ID で上書き可能。
 */
const DEFAULT_GA_ID = "G-P5WP33GK8R";

export function Analytics() {
  const gaId = process.env.NEXT_PUBLIC_GA_ID || DEFAULT_GA_ID;
  if (!gaId) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${gaId}');`}
      </Script>
    </>
  );
}
