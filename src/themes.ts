interface Theme {
  id: string;
  name: string;
}

/**
 * The themes of the site. Until someone chooses, the first pair follows the visitor's device.
 * Each has its colours in src/styles/themes/palettes/_<id>.scss.
 * An id never changes once the site is live: visitors' browsers remember it.
 * The button in the header goes from "<family>-dark" to "<family>-light" and back.
 */
export const themes: [Theme, ...Theme[]] = [
  { id: "linen-light", name: "Linen by day" },
  { id: "linen-dark", name: "Linen by night" },
];
