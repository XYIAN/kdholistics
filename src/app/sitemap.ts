import { readdirSync } from "node:fs";
import path from "node:path";
import type { MetadataRoute } from "next";
import { readings } from "@/content/readings";
import { servicePages } from "@/content/services";
import { SITE_URL } from "@/lib/metadata";

export const dynamic = "force-static";

/** Folders that make one page for each entry of a list. */
const lists: Record<string, { slug: string }[]> = { "readings/[slug]": readings, "services/[slug]": servicePages };

/**
 * Left out until their words are right again: the first is about a ceremony in 2024, the second says the same as
 * /services/mooncircles (issue 112). No page leads to them. Also in scripts/known-issues.json, under "sitemap".
 */
const unlisted = ["events/mooncircles", "services/moon-circles"];

/** Every page there is, found by looking, so that a new one needs no entry here. */
export default function sitemap(): MetadataRoute.Sitemap {
  const app = path.join(process.cwd(), "src/app");
  return readdirSync(app, { recursive: true, encoding: "utf8" })
    .filter((file) => path.basename(file) === "page.tsx")
    .map((file) => path.dirname(file).split(path.sep).join("/").toLowerCase()) // the live site redirects capitals to lower case
    .flatMap((route) => lists[route]?.map(({ slug }) => route.replace("[slug]", slug)) ?? route)
    .filter((route) => !unlisted.includes(route))
    .sort()
    .map((route) => ({ url: `${SITE_URL}/${route === "." ? "" : `${route}/`}` }));
}
