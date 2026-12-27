"use client";

import { useEffect } from "react";
import PageTop from "@/components/PageTop";
import { brokenPageCopy } from "@/content/every-page";
import { log } from "@/lib/log";

/** Next.js shows this in place of a page whose code fails in the browser. The menu and the footer stay. */
export default function BrokenPage() {
  useEffect(() => log("page broke", { path: location.pathname }), []);
  // Loads the page anew. Next's own way to try again keeps a script that did not arrive as failed.
  return (
    <div role="alert">
      <PageTop title={brokenPageCopy.title} lead={brokenPageCopy.text}>
        <button type="button" className="button" onClick={() => location.reload()}>
          {brokenPageCopy.button}
        </button>
      </PageTop>
    </div>
  );
}
