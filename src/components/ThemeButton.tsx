"use client";

import { useEffect } from "react";
import { controls } from "@/content/every-page";
import { followTheme, toggleTheme } from "@/lib/theme";

/** Both icons are in the page and the stylesheet shows the right one, so it is right from the first frame. */
export default function ThemeButton() {
  useEffect(followTheme, []);
  return (
    <button type="button" className="button-icon needs-script" onClick={toggleTheme}>
      <span className="when-dark">
        <i className="pi pi-sun" aria-hidden="true" />
        <span className="only-heard">{controls.toLight}</span>
      </span>
      <span className="when-light">
        <i className="pi pi-moon" aria-hidden="true" />
        <span className="only-heard">{controls.toDark}</span>
      </span>
    </button>
  );
}
