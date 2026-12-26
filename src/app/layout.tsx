import type { Metadata } from "next";
import Footer from "@/components/Footer/Footer";
import Navigation from "@/components/Navigation/Navigation";
import Providers from "@/components/Providers";
import { siteImages } from "@/content/images";
import { SITE_NAME, SITE_URL } from "@/lib/metadata";
import { bodyFont } from "@/styles/fonts";

import "primereact/resources/themes/lara-light-indigo/theme.css";
import "primereact/resources/primereact.min.css";
import "primeicons/primeicons.css";
import "primeflex/primeflex.css";
import "./globals.css";
import "@/styles/theme.scss"; // first, and here, so every page has the theme however it is opened
import "@/styles/globalStyles.scss";

export const metadata: Metadata = { metadataBase: new URL(SITE_URL), title: SITE_NAME };

// Sections start out invisible and fade in. Without JavaScript nothing would ever show them.
const showWithoutScript = `[style*="opacity:0"]{opacity:1!important;transform:none!important}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={bodyFont.className}>
        <noscript>
          <style>{showWithoutScript}</style>
        </noscript>
        <Providers>
          <div className="global-background" style={{ backgroundImage: `url("${siteImages.background}")` }}></div>
          <div className="global-overlay"></div>
          <a className="skip-link" href="#content">
            Skip to content
          </a>
          <Navigation />
          <main id="content" tabIndex={-1}>
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
