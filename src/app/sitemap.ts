import { readdirSync } from "node:fs";
import path from "node:path";
import type { MetadataRoute } from "next";
import { servicePages } from "@/content/services";
import { SITE_URL } from "@/lib/metadata";

export const dynamic = "force-static";

/** Every page there is, found by looking, so that a new one needs no entry here. */
export default function sitemap(): MetadataRoute.Sitemap {
  const app = path.join(process.cwd(), "src/app");
  return readdirSync(app, { recursive: true, encoding: "utf8" })
    .filter((file) => path.basename(file) === "page.tsx")
    .map((file) => path.dirname(file).split(path.sep).join("/").toLowerCase()) // the live site redirects capitals to lower case
    .flatMap((route) => (route === "services/[slug]" ? servicePages.map(({ slug }) => `services/${slug}`) : route))
    .sort()
    .map((route) => ({ url: `${SITE_URL}/${route === "." ? "" : `${route}/`}` }));
}
