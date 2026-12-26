import type { Metadata } from "next";

export const SITE_URL = "https://holistickas.com";
export const SITE_NAME = "Holistic Kas";

/** What the browser tab, search results and shared links show for one page. `path` starts and ends with "/". */
export const pageMetadata = (path: string, title: string, description: string): Metadata => ({
  title: { absolute: title === SITE_NAME ? title : `${title} | ${SITE_NAME}` },
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, siteName: SITE_NAME, type: "website" },
});
