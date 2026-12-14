import type { Metadata } from "next";
import type { ReactNode } from "react";




import { MetaPixel } from "./meta-pixel";




// Keep in sync with META_PIXEL_ID in meta-pixel.tsx. Defined here as a plain
// server-side literal because the inline <head> script runs on the server and
// cannot read a value exported from a "use client" module.
const META_PIXEL_ID = "1081120314255601";




export const metadata: Metadata = {
  title: "HEREX — Post-Production, Video Editing & Web Development",
  description:
    "HEREX helps brands and businesses with consulting, content post-production, high-converting video editing, and web design & development. By Ivan Orozco.",
  // Server-rendered in <head> so Meta's crawler can read it (Business Settings > Domains).
  other: {
    "facebook-domain-verification": "t8ivc05ltrvj974ozkbf14d0j5gzc9",
    "google-site-verification": "d0gqdVO3v7gQYT60cMKsbG3Vw3TGIZP0FgrC4nB-N4k",
  },
};




// Base Meta Pixel code. Rendered inline in <head> so it runs during HTML parse,
// before React mounts — this guarantees window.fbq exists when mount-time events
// (InitiateCheckout on /checkout, Purchase on /payment/success) fire.
const metaPixelBaseCode = `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${META_PIXEL_ID}');fbq('track','PageView');`;




export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <head>
        {/* Meta Pixel — loads before React so no early event is lost. */}
        <script dangerouslySetInnerHTML={{ __html: metaPixelBaseCode }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* The legacy landing page intentionally keeps its existing Google Fonts request. */}
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        {children}
        <MetaPixel />
        <noscript>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            alt=""
            src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`}
          />
        </noscript>
      </body>
    </html>
  );
}



