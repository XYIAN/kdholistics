/** Everything that can be said. A fixed list, so that nothing a visitor typed gets in by accident. */
type Happening = "calendar shown" | "calendar script missing" | "calendar gave up";
interface Details {
  height?: number;
  heard?: boolean;
}

/** Switched on by hand in one's own browser, to look for a fault: docs/code-style.md. */
const isOn = () => {
  try {
    return localStorage.getItem("site-log") === "on";
  } catch {
    return false; // Storage is blocked.
  }
};

/** Says what happened to whoever switched it on, and to nobody else. */
export function log(happening: Happening, details: Details = {}): void {
  if (isOn()) console.info(`[site] ${happening}`, details);
}
