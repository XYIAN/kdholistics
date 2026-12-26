interface Theme {
  id: string;
  name: string;
}

/**
 * The themes a visitor can pick, in the order of the list in the footer. The first is what everyone sees at first.
 * Each has its colours in src/styles/themes/palettes/_<id>.scss.
 * An id never changes once the site is live: visitors' browsers remember it.
 * The button in the header goes from "<family>-dark" to "<family>-light" and back.
 */
export const themes: [Theme, ...Theme[]] = [
  { id: "moonlit-dark", name: "Moonlit night" },
  { id: "moonlit-light", name: "Moonlit day" },
  { id: "honey-light", name: "Honey day" },
  { id: "honey-dark", name: "Honey night" },
  { id: "sage-light", name: "Sage day" },
  { id: "sage-dark", name: "Sage night" },
];
