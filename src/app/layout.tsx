import type { Metadata } from "next";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import SkipLink from "@/components/SkipLink";
import { siteName } from "@/content/every-page";
import { SITE_URL } from "@/lib/metadata";
import { motionScript } from "@/lib/motion";
import { themeScript } from "@/lib/theme";
import { fontVariables } from "@/styles/fonts";

import "primeicons/primeicons.css";
import "@/styles/index.scss";

export const metadata: Metadata = { metadataBase: new URL(SITE_URL), title: siteName };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // The script below changes this element before React starts, so React must not mind the difference.
    <html lang="en" className={fontVariables} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `${themeScript};${motionScript}` }} />
      </head>
      <body>
        <div className="ambient" aria-hidden="true">
          <div className="specks" />
        </div>
        <SkipLink />
        <SiteHeader />
        <main id="content" tabIndex={-1}>
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
