"use client";

import { useEffect } from "react";
import { followTheme, toggleTheme } from "@/lib/theme";

/** Both icons are in the page and the stylesheet shows the right one, so it is right from the first frame. */
export default function ThemeButton() {
  useEffect(followTheme, []);
  return (
    <button type="button" className="button-icon needs-script" onClick={toggleTheme}>
      <span className="when-dark">
        <i className="pi pi-sun" aria-hidden="true" />
        <span className="only-heard">Switch to light colors</span>
      </span>
      <span className="when-light">
        <i className="pi pi-moon" aria-hidden="true" />
        <span className="only-heard">Switch to dark colors</span>
      </span>
    </button>
  );
}
