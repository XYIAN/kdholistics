"use client";

import { useSyncExternalStore } from "react";
import { controls } from "@/content/every-page";
import { chooseTheme, currentTheme, firstTheme, watchTheme } from "@/lib/theme";
import { themes } from "@/themes";

/** The browser's own list, which every phone, keyboard and screen reader already knows. */
export default function ThemePicker() {
  const theme = useSyncExternalStore(watchTheme, currentTheme, firstTheme);
  return (
    <label className="picker needs-script">
      {controls.colors}
      <select value={theme} onChange={(event) => chooseTheme(event.target.value)}>
        {themes.map(({ id, name }) => (
          <option key={id} value={id}>
            {name}
          </option>
        ))}
      </select>
    </label>
  );
}
