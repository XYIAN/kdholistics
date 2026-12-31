"use client";

import { usePathname } from "next/navigation";
import { everyPage, onePage } from "@/content/ambient";
import { layerOf } from "@/lib/ambient";

/** The quiet light behind every page. The layer is in the page as it is built, so it needs no script to be right. */
export default function Ambient() {
  return (
    <div className="ambient" data-layer={layerOf(usePathname(), onePage, everyPage)} aria-hidden="true">
      <div className="specks" />
    </div>
  );
}
