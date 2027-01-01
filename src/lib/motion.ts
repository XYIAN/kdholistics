/**
 * Stop all motion:
 * <html data-motion="full"> or "still", from the visitor's choice or else from the system.
 */
const KEY = "motion";
const reduced = "(prefers-reduced-motion: reduce)";

/** Runs in <head>, before anything is painted, so a page never moves before it is stopped. */
export const motionScript = `(function(){var m;try{m=localStorage.getItem("${KEY}")}catch(e){}document.documentElement.dataset.motion=m==="still"||m==="full"?m:matchMedia("${reduced}").matches?"still":"full"})()`;

/** Ask this before a script moves anything. */
export const motionAllowed = () => document.documentElement.dataset.motion === "full";

export function toggleMotion(): void {
  const next = motionAllowed() ? "still" : "full";
  document.documentElement.dataset.motion = next;
  try {
    localStorage.setItem(KEY, next);
  } catch {
    // Storage is blocked: the choice lasts until the page is left.
  }
}

/** Keeps up with the system until the visitor chooses, and with a choice made in another tab. */
export function followMotion(): () => void {
  const query = matchMedia(reduced);
  const follow = () => {
    let choice: string | null = null;
    try {
      choice = localStorage.getItem(KEY);
    } catch {
      // Storage is blocked: the system decides.
    }
    document.documentElement.dataset.motion =
      choice === "still" || choice === "full" ? choice : query.matches ? "still" : "full";
  };
  // The key is null when all storage was cleared.
  const otherTab = ({ key }: StorageEvent) => {
    if (key === KEY || key === null) follow();
  };
  query.addEventListener("change", follow);
  addEventListener("storage", otherTab);
  // The setting may have changed after the script in <head> ran, and before anyone listened.
  follow();
  return () => {
    query.removeEventListener("change", follow);
    removeEventListener("storage", otherTab);
  };
}
