import { themes } from "@/themes";

const KEY = "theme";
const ids = themes.map(({ id }) => id);
const first = themes[0].id;

/** Runs in <head>, before anything is painted, so a remembered theme never flashes another one. */
export const themeScript = `try{var t=localStorage.getItem("${KEY}");if(${JSON.stringify(ids)}.indexOf(t)>=0)document.documentElement.dataset.theme=t}catch(e){}`;

export const firstTheme = () => first;
export const currentTheme = () => document.documentElement.dataset.theme ?? first;

export function chooseTheme(id: string): void {
  document.documentElement.dataset.theme = id;
  try {
    localStorage.setItem(KEY, id);
  } catch {
    // Storage is blocked: the choice lasts until the page is left.
  }
}

/** Dark to light and back, in the same family of colours. */
export function toggleTheme(): void {
  const now = currentTheme();
  chooseTheme(now.endsWith("dark") ? now.replace(/dark$/, "light") : now.replace(/light$/, "dark"));
}

/** Keeps up with a choice made in another tab. */
export function followTheme(): () => void {
  const follow = () => {
    let id: string | null = null;
    try {
      id = localStorage.getItem(KEY);
    } catch {
      return; // Storage is blocked: each page keeps its own.
    }
    if (id && ids.includes(id)) document.documentElement.dataset.theme = id;
    else delete document.documentElement.dataset.theme;
  };
  // The key is null when all storage was cleared.
  const otherTab = ({ key }: StorageEvent) => {
    if (key === KEY || key === null) follow();
  };
  addEventListener("storage", otherTab);
  // It may have changed after the script in <head> ran, and before anyone listened.
  follow();
  return () => removeEventListener("storage", otherTab);
}

/** Tells a control when the theme was changed by another one. */
export function watchTheme(changed: () => void): () => void {
  const observer = new MutationObserver(changed);
  observer.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}
