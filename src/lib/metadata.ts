import type { Metadata } from "next";
import { siteName } from "@/content/every-page";

export const SITE_URL = "https://holistickas.com";

/** What the browser tab, search results and shared links show for one page. `path` starts and ends with "/". */
export const pageMetadata = (path: string, title: string, description: string): Metadata => ({
  title: { absolute: title === siteName ? title : `${title} | ${siteName}` },
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, siteName: siteName, type: "website" },
});
