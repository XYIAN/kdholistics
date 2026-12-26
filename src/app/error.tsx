"use client";

import { useEffect } from "react";
import PageTop from "@/components/PageTop";
import { brokenPageCopy } from "@/content/every-page";
import { log } from "@/lib/log";

/** Next.js shows this in place of a page whose code fails in the browser. The menu and the footer stay. */
export default function BrokenPage({ reset }: { reset: () => void }) {
  useEffect(() => log("page broke", { path: location.pathname }), []);
  return (
    <PageTop title={brokenPageCopy.title} lead={brokenPageCopy.text}>
      <button type="button" className="button" onClick={reset}>
        {brokenPageCopy.button}
      </button>
    </PageTop>
  );
}
