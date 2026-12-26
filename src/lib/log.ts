/** Switched on by hand in one's own browser, to look for a fault: docs/code-style.md. */
const isOn = () => {
  try {
    return localStorage.getItem("site-log") === "on";
  } catch {
    return false; // Storage is blocked.
  }
};

/** Says what happened, to whoever switched it on. Takes numbers and yes or no, never text: it could be a visitor's. */
export function log(place: string, event: string, details: Record<string, number | boolean> = {}): void {
  if (isOn()) console.info(`[${place}] ${event}`, details);
}
